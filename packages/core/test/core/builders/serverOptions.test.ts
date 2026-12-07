import "reflect-metadata";
import { afterEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { createHmac } from "node:crypto";
import type { AddressInfo } from "node:net";
import type { Request, Response } from "express";
import {
  Authentication,
  Builders,
  Container,
  Controller,
  Decorators,
  Get,
  INVERSITY_TYPES,
  Post,
  Utils,
} from "../../../dist/index.js";

const { ContainerBuilder, ContainerRegistry } = Container;
const { NoAuth, HasUserType } = Decorators.auth;
const { AuthContext, AuthenticationError } = Authentication;

function decorate(cls: any, name: string, ...decs: MethodDecorator[]) {
  for (const dec of decs.reverse()) {
    dec(cls.prototype, name, Object.getOwnPropertyDescriptor(cls.prototype, name)!);
  }
}

class Api {
  admin(_req: Request, res: Response) { res.json({ ok: true }); }
  me(_req: Request, res: Response) { res.json({ ok: true }); }
  open(_req: Request, res: Response) { res.json({ ok: true }); }
  async ctx(req: Request, res: Response) {
    await new Promise((r) => setTimeout(r, 5));
    res.json({ als: Utils.getRequestId(), req: (req as any).requestId });
  }
  cookies(req: Request, res: Response) {
    res.json({ cookies: (req as any).cookies, signed: (req as any).signedCookies });
  }
  webhook(req: Request, res: Response) {
    res.json({ raw: (req as any).rawBody?.toString("utf8") ?? null, parsed: req.body });
  }
}
decorate(Api, "admin", Get("/admin"), HasUserType(["ADMIN"]));
decorate(Api, "me", Get("/me"));
decorate(Api, "open", Get("/open"), NoAuth());
decorate(Api, "ctx", Get("/ctx"), NoAuth());
decorate(Api, "cookies", Get("/cookies"), NoAuth());
decorate(Api, "webhook", Post("/webhook"), NoAuth());
Controller("/api")(Api);

/** Registry: `x-user: TYPE` authenticates; `x-idp: down` throws 503; `x-token: expired` throws 401. */
function fakeAuth() {
  ContainerBuilder.create()
    .bind(INVERSITY_TYPES.AuthStrategyRegistry)
    .toValue({
      async authenticate(req: Request) {
        if (req.headers["x-idp"] === "down") throw AuthenticationError.unavailable(30);
        if (req.headers["x-token"] === "expired") throw AuthenticationError.tokenExpired();
        const type = req.headers["x-user"];
        return typeof type === "string"
          ? AuthContext.authenticated({ id: "u1", userType: type } as any, "fake")
          : AuthContext.anonymous();
      },
    } as any)
    .build();
}

async function serve(
  configure: (b: InstanceType<typeof Builders.ServerBuilder>) => void = () => {},
) {
  const builder = new Builders.ServerBuilder().setRoutes([Api]).setUserAuthentication(true);
  configure(builder);
  await builder.build();
  const server = http.createServer(builder.express!.instance);
  await new Promise<void>((r) => server.listen(0, r));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  return {
    async call(path: string, init: RequestInit = {}) {
      const res = await fetch(base + path, init);
      const text = await res.text();
      return { status: res.status, headers: res.headers, body: text ? JSON.parse(text) : null };
    },
    close: () => new Promise<void>((r) => server.close(() => r())),
  };
}

afterEach(() => ContainerRegistry.reset());

describe("auth status codes (#8, #9)", () => {
  test("anonymous request to a decorated route: 401 AUTHENTICATION_REQUIRED", async () => {
    fakeAuth();
    const s = await serve();
    try {
      const r = await s.call("/api/admin");
      assert.equal(r.status, 401);
      assert.equal(r.body.errorCode, "AUTHENTICATION_REQUIRED");
    } finally { await s.close(); }
  });

  test("authenticated request without the right user type: 403 NOT_AUTHORIZED", async () => {
    fakeAuth();
    const s = await serve();
    try {
      const r = await s.call("/api/admin", { headers: { "x-user": "USER" } });
      assert.equal(r.status, 403);
      assert.equal(r.body.errorCode, "NOT_AUTHORIZED");
    } finally { await s.close(); }
  });

  test("a strategy's AuthenticationError keeps its status, code and Retry-After", async () => {
    fakeAuth();
    const s = await serve();
    try {
      for (const path of ["/api/admin", "/api/me"]) {
        const r = await s.call(path, { headers: { "x-idp": "down" } });
        assert.equal(r.status, 503, path);
        assert.equal(r.body.errorCode, "AUTH_PROVIDER_UNAVAILABLE");
        assert.equal(r.headers.get("retry-after"), "30");
      }
      const expired = await s.call("/api/me", { headers: { "x-token": "expired" } });
      assert.equal(expired.status, 401);
      assert.equal(expired.body.errorCode, "TOKEN_EXPIRED");
      // Public routes still serve the request anonymously
      assert.equal((await s.call("/api/open", { headers: { "x-idp": "down" } })).status, 200);
    } finally { await s.close(); }
  });
});

describe("request context (#11, #22)", () => {
  test("error envelope carries the request ID and timestamp from the response headers", async () => {
    fakeAuth();
    const s = await serve();
    try {
      const r = await s.call("/api/me");
      assert.ok(r.body.requestId, "requestId empty");
      assert.equal(r.body.requestId, r.headers.get("x-request-id"));
      assert.ok(!Number.isNaN(Date.parse(r.body.timestamp)), "timestamp not ISO");
    } finally { await s.close(); }
  });

  test("a valid incoming X-Request-Id is reused; an invalid one is replaced", async () => {
    fakeAuth();
    const s = await serve();
    try {
      const ok = await s.call("/api/ctx", { headers: { "x-request-id": "gw-123.abc" } });
      assert.equal(ok.headers.get("x-request-id"), "gw-123.abc");
      const bad = await s.call("/api/ctx", { headers: { "x-request-id": "bad id\twith<html>" } });
      assert.notEqual(bad.headers.get("x-request-id"), "bad id\twith<html>");
      assert.match(bad.headers.get("x-request-id")!, /^[0-9a-f-]{36}$/);
    } finally { await s.close(); }
  });

  test("Utils.getRequestId() returns the request's ID across awaits", async () => {
    fakeAuth();
    const s = await serve();
    try {
      const r = await s.call("/api/ctx");
      assert.equal(r.body.als, r.headers.get("x-request-id"));
      assert.equal(r.body.req, r.body.als);
      assert.equal(Utils.getRequestId(), undefined);
    } finally { await s.close(); }
  });

  test("trustIncomingRequestId: false always generates an ID", async () => {
    fakeAuth();
    const s = await serve((b) => b.setRequestContext({ trustIncomingRequestId: false }));
    try {
      const r = await s.call("/api/ctx", { headers: { "x-request-id": "gw-123" } });
      assert.notEqual(r.headers.get("x-request-id"), "gw-123");
    } finally { await s.close(); }
  });
});

describe("cookies (#12)", () => {
  const sign = (v: string, secret: string) =>
    `s:${v}.${createHmac("sha256", secret).update(v).digest("base64").replace(/=+$/, "")}`;

  test("parses cookies as strings, never JSON-decoding j: values", async () => {
    fakeAuth();
    const s = await serve();
    try {
      const r = await s.call("/api/cookies", {
        headers: { cookie: `token=abc%20def; evil=${encodeURIComponent('j:{"$ne":null}')}` },
      });
      assert.deepEqual(r.body.cookies, { token: "abc def", evil: 'j:{"$ne":null}' });
    } finally { await s.close(); }
  });

  test("verifies signed cookies with the configured secret", async () => {
    fakeAuth();
    const s = await serve((b) => b.setCookieParser({ secret: "k1" }));
    try {
      const good = encodeURIComponent(sign("u1", "k1"));
      const bad = encodeURIComponent(sign("u1", "other"));
      const r = await s.call("/api/cookies", { headers: { cookie: `sid=${good}; forged=${bad}` } });
      assert.deepEqual(r.body.signed, { sid: "u1", forged: false });
    } finally { await s.close(); }
  });

  test("setCookieParser(false) disables it", async () => {
    fakeAuth();
    const s = await serve((b) => b.setCookieParser(false));
    try {
      const r = await s.call("/api/cookies", { headers: { cookie: "a=1" } });
      assert.equal(r.body.cookies, undefined);
    } finally { await s.close(); }
  });
});

test("JSON routes keep the raw body for signature checks (#13)", async () => {
  fakeAuth();
  const s = await serve();
  try {
    const raw = '{"id":"evt_1",  "amount": 10}';
    const r = await s.call("/api/webhook", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: raw,
    });
    assert.equal(r.body.raw, raw);
    assert.deepEqual(r.body.parsed, { id: "evt_1", amount: 10 });
  } finally { await s.close(); }
});

test("onShutdown hooks run after the server closes and before the container closes (#14)", async () => {
  const calls: string[] = [];
  ContainerBuilder.create()
    .bind(INVERSITY_TYPES.DatabaseManagerFactory)
    .toValue({
      dbConnection() {}, async getConnection() { return {}; }, getStatus() { return true; },
      async close() { calls.push("db"); },
    } as any)
    .build();
  const builder = await new Builders.ServerBuilder()
    .setPort(0)
    .setRoutes([])
    .onShutdown(async () => {
      calls.push(`hook1:${builder.getServer()!.listening}`);
    })
    .onShutdown(() => {
      calls.push("hook2");
      throw new Error("hook2 failed");
    })
    .build();
  assert.equal(builder.getServer(), undefined);
  const server = builder.run();
  assert.equal(builder.getServer(), server);
  await new Promise((r) => server.once("listening", r));
  await assert.rejects(builder.shutdown(), AggregateError);
  assert.deepEqual(calls, ["hook1:false", "hook2", "db"]);
});
