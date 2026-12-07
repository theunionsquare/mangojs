import { test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { generateKeyPairSync } from "node:crypto";
import type { AddressInfo } from "node:net";
import jwt from "jsonwebtoken";
import { Authentication } from "../../../dist/index.js";

const { JWTStrategy, AuthenticationError } = Authentication;
const SECRET = "test-secret-at-least-32-characters-long!!";
const sign = (payload: object) => jwt.sign(payload, SECRET, { algorithm: "HS256" });

test("default mapping is unchanged: userType from userType/type/role", async () => {
  const s = new JWTStrategy({ secret: SECRET });
  const u = await s.verifyToken(sign({ sub: "u1", role: "ADMIN", groups: ["g"], scopes: ["a:read"] }));
  assert.equal(u?.id, "u1");
  assert.equal(u?.userType, "ADMIN");
  assert.deepEqual(u?.groups, ["g"]);
  assert.deepEqual(u?.permissions, ["a:read"]);
});

test("claims maps userType, groups and permissions from custom claims (#26)", async () => {
  const s = new JWTStrategy({
    secret: SECRET,
    claims: {
      userType: "platformRole",
      groups: "https://example.com/groups",
      permissions: "realm_access.roles",
    },
  });
  const u = await s.verifyToken(sign({
    sub: "u2",
    role: "IGNORED",
    platformRole: "PARTNER",
    "https://example.com/groups": ["sales"],
    realm_access: { roles: ["orders:write"] },
    tenant: "t1",
  }));
  assert.equal(u?.userType, "PARTNER");
  assert.deepEqual(u?.groups, ["sales"]);
  assert.deepEqual(u?.permissions, ["orders:write"]);
  assert.equal((u as any).tenant, "t1");
  assert.equal((u as any).platformRole, undefined, "mapped claim copied again");
});

test("an array userType claim gives its first string; defaultUserType applies when absent; scope strings split", async () => {
  const s = new JWTStrategy({ secret: SECRET, claims: { userType: "roles" }, defaultUserType: "ANON" });
  assert.equal((await s.verifyToken(sign({ sub: "a", roles: ["EDITOR", "VIEWER"] })))?.userType, "EDITOR");
  const none = await s.verifyToken(sign({ sub: "b", scope: "read write" }));
  assert.equal(none?.userType, "ANON");
  assert.deepEqual(none?.permissions, ["read", "write"]);
});

test("mapClaims overrides the mapped fields", async () => {
  const s = new JWTStrategy({
    secret: SECRET,
    mapClaims: (p) => ({ userType: p.isAdmin ? "ADMIN" : "USER" }),
  });
  assert.equal((await s.verifyToken(sign({ sub: "c", isAdmin: true })))?.userType, "ADMIN");
});

/** Serve a JWKS; `state.down` makes it answer 503. */
async function jwksServer() {
  const { publicKey, privateKey } = generateKeyPairSync("rsa", { modulusLength: 2048 });
  const jwk = { ...publicKey.export({ format: "jwk" }), kid: "k1", use: "sig", alg: "RS256" };
  const state = { down: false, hits: 0 };
  const server = http.createServer((_req, res) => {
    state.hits += 1;
    if (state.down) { res.statusCode = 503; res.end(); return; }
    res.setHeader("content-type", "application/json");
    res.end(JSON.stringify({ keys: [jwk] }));
  });
  await new Promise<void>((r) => server.listen(0, r));
  const uri = `http://127.0.0.1:${(server.address() as AddressInfo).port}/jwks.json`;
  const signRs = (payload: object, kid = "k1") => jwt.sign(payload, privateKey, { algorithm: "RS256", keyid: kid });
  return { uri, state, signRs, close: () => new Promise<void>((r) => server.close(() => r())) };
}

test("jwksUri verifies RS256 tokens by kid and caches the keys (#26)", async () => {
  const j = await jwksServer();
  try {
    const s = new JWTStrategy({ jwksUri: j.uri, algorithm: "RS256" });
    const req = (token: string) => ({ headers: { authorization: `Bearer ${token}` }, cookies: {} }) as any;
    const u = await s.authenticate(req(j.signRs({ sub: "u1", userType: "ADMIN" })));
    assert.equal(u?.userType, "ADMIN");
    await s.authenticate(req(j.signRs({ sub: "u2" })));
    assert.equal(j.state.hits, 1, "keys not cached");

    // Unknown kid: rejected as an invalid token (401), not a provider outage
    await assert.rejects(s.authenticate(req(j.signRs({ sub: "u3" }, "other"))), (e: any) => {
      assert.ok(e instanceof AuthenticationError);
      assert.equal(e.statusCode, 401);
      return true;
    });

    // Provider down: cached keys keep working
    j.state.down = true;
    assert.equal((await s.authenticate(req(j.signRs({ sub: "u4" }))))?.id, "u4");
  } finally {
    await j.close();
  }
});

test("an unreachable JWKS with no cached key fails with 503 AUTH_PROVIDER_UNAVAILABLE", async () => {
  const j = await jwksServer();
  j.state.down = true;
  try {
    const s = new JWTStrategy({ jwksUri: j.uri, algorithm: "RS256" });
    const token = j.signRs({ sub: "u1" });
    await assert.rejects(
      s.authenticate({ headers: { authorization: `Bearer ${token}` }, cookies: {} } as any),
      (e: any) => e instanceof AuthenticationError && e.statusCode === 503 && e.code === "AUTH_PROVIDER_UNAVAILABLE",
    );
  } finally {
    await j.close();
  }
});

test("jwksUri requires an asymmetric algorithm", () => {
  assert.throws(() => new JWTStrategy({ jwksUri: "https://x/jwks", algorithm: "HS256", secret: SECRET }), /asymmetric/);
  assert.doesNotThrow(() => new JWTStrategy({ jwksUri: "https://x/jwks", algorithm: "ES256" }));
});
