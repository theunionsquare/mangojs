import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import type { Request } from "express";
import { Authentication } from "../../../dist/index.js";
const { JWTStrategy } = Authentication;

const secret = "s".repeat(32);
const req = (headers: Record<string, string> = {}, cookies?: Record<string, string>) =>
  ({ headers, cookies }) as unknown as Request;

test("generateToken/verifyToken round trip preserves the user id", async () => {
  const jwt = new JWTStrategy({ secret });
  const { accessToken } = await jwt.generateToken({ id: "u1", userType: "user" });
  const user = await jwt.verifyToken(accessToken);
  assert.equal(user?.id, "u1");
});

test("verifyToken rejects garbage and tokens signed with another secret", async () => {
  const jwt = new JWTStrategy({ secret });
  assert.equal(await jwt.verifyToken("not-a-token"), null);
  const other = new JWTStrategy({ secret: "x".repeat(32) });
  const { accessToken } = await other.generateToken({ id: "u1", userType: "user" });
  assert.equal(await jwt.verifyToken(accessToken), null);
});

test("expired tokens are rejected unless ignoreExpiration is set", async () => {
  const jwt = new JWTStrategy({ secret });
  const { accessToken } = await jwt.generateToken({ id: "u1", userType: "user" }, { expiresIn: -10 });
  assert.equal(await jwt.verifyToken(accessToken), null);
  const lax = new JWTStrategy({ secret, ignoreExpiration: true });
  assert.equal((await lax.verifyToken(accessToken))?.id, "u1");
});

test("issuer mismatch is rejected", async () => {
  const a = new JWTStrategy({ secret, issuer: "a" });
  const b = new JWTStrategy({ secret, issuer: "b" });
  const { accessToken } = await a.generateToken({ id: "u1", userType: "user" });
  assert.equal((await a.verifyToken(accessToken))?.id, "u1");
  assert.equal(await b.verifyToken(accessToken), null);
});

test("header extraction: Bearer scheme required, canHandle reflects presence", async () => {
  const jwt = new JWTStrategy({ secret });
  const { accessToken } = await jwt.generateToken({ id: "u1", userType: "user" });
  assert.equal(jwt.canHandle(req()), false);
  assert.equal(jwt.canHandle(req({ authorization: `Bearer ${accessToken}` })), true);
  assert.equal((await jwt.authenticate(req({ authorization: `Bearer ${accessToken}` })))?.id, "u1");
  assert.equal(await jwt.authenticate(req({ authorization: accessToken })), null);
});

test("cookie extraction", async () => {
  const jwt = new JWTStrategy({ secret, extractFrom: "cookie", cookieName: "sess" });
  const { accessToken } = await jwt.generateToken({ id: "u2", userType: "user" });
  assert.equal(jwt.canHandle(req({}, { sess: accessToken })), true);
  assert.equal((await jwt.authenticate(req({}, { sess: accessToken })))?.id, "u2");
  assert.equal(jwt.canHandle(req({ authorization: `Bearer ${accessToken}` })), false);
});
