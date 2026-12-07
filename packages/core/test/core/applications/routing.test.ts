import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import type { Request, Response, NextFunction } from "express";
import { Builders, Controller, Get, Post, Delete, Patch, Head, Options, Use, Middlewares, Errors } from "../../../dist/index.js";
const { APIError, errorHandler } = Errors;
const { ServerBuilder } = Builders;

const order: string[] = [];
const first = (_q: Request, _r: Response, next: NextFunction) => (order.push("first"), next());
const second = (_q: Request, _r: Response, next: NextFunction) => (order.push("second"), next());

class ItemController {
  list(_req: Request, res: Response) {
    return res.json({ items: [] });
  }
  get(req: Request, res: Response) {
    return res.json({ id: req.params.id, q: req.query.q ?? null });
  }
  create(_req: Request, res: Response) {
    return res.status(201).json({ created: true });
  }
  remove(req: Request, res: Response) {
    return errorHandler(res, new APIError(404, "ITEM-NOT-FOUND", `no item ${req.params.id}`));
  }
  boom(_req: Request, res: Response) {
    return errorHandler(res, new Error("plain failure"));
  }
  ordered(_req: Request, res: Response) {
    return res.json({ order });
  }
}

// node --experimental-strip-types cannot parse decorator syntax, so apply them as functions
const method = (dec: MethodDecorator, name: string) =>
  dec(ItemController.prototype, name, Object.getOwnPropertyDescriptor(ItemController.prototype, name)!);
Controller("/api/v1/items")(ItemController);
method(Get("/"), "list");
method(Get("/:id"), "get");
method(Post("/"), "create");
method(Delete("/:id"), "remove");
method(Get("/boom/generic"), "boom");
method(Use(first), "ordered");
method(Use(second), "ordered");
method(Get("/ordered/check"), "ordered");

async function withApp<T>(fn: (base: string) => Promise<T>): Promise<T> {
  const built = await new ServerBuilder().setRoutes([ItemController]).build();
  const server = http.createServer(built.express!.instance);
  await new Promise<void>((r) => server.listen(0, r));
  try {
    return await fn(`http://127.0.0.1:${(server.address() as AddressInfo).port}`);
  } finally {
    server.close();
  }
}

test("routes registered by @Controller/@Get/@Post/@Delete are served under the base path", async () => {
  await withApp(async (base) => {
    assert.deepEqual(await (await fetch(`${base}/api/v1/items/`)).json(), { items: [] });
    const created = await fetch(`${base}/api/v1/items/`, { method: "POST" });
    assert.equal(created.status, 201);
    assert.deepEqual(await created.json(), { created: true });
  });
});

test("path params and query strings reach the handler", async () => {
  await withApp(async (base) => {
    const r = await fetch(`${base}/api/v1/items/42?q=hello`);
    assert.deepEqual(await r.json(), { id: "42", q: "hello" });
  });
});

test("unknown routes return 404", async () => {
  await withApp(async (base) => {
    assert.equal((await fetch(`${base}/api/v1/nope`)).status, 404);
  });
});

test("APIError maps to its status code with the documented wire format", async () => {
  await withApp(async (base) => {
    const r = await fetch(`${base}/api/v1/items/7`, { method: "DELETE" });
    assert.equal(r.status, 404);
    const body = await r.json();
    assert.equal(body.ok, false);
    assert.equal(body.errorCode, "ITEM-NOT-FOUND");
    assert.equal(body.errorMessage, "no item 7");
    assert.ok("timestamp" in body && "requestId" in body);
  });
});

test("a non-APIError becomes 400 GENERIC-ERROR", async () => {
  await withApp(async (base) => {
    const r = await fetch(`${base}/api/v1/items/boom/generic`);
    assert.equal(r.status, 400);
    const body = await r.json();
    assert.equal(body.errorCode, "GENERIC-ERROR");
    assert.equal(body.errorMessage, "plain failure");
  });
});

test("@Use middleware runs before the handler", async () => {
  await withApp(async (base) => {
    order.length = 0;
    const body = await (await fetch(`${base}/api/v1/items/ordered/check`)).json();
    assert.equal(body.order.length, 2);
    assert.deepEqual(body.order, ["first", "second"]);
  });
});

// --- PATCH / HEAD / OPTIONS (#87) ---
const requireToken = (req: Request, res: Response, next: NextFunction) =>
  req.headers["x-token"] === "ok" ? next() : res.status(401).json({ ok: false });
const limiter = Middlewares.rateLimit.createRateLimiter({ windowMs: 60_000, limit: 2 });

class VerbController {
  patch(req: Request, res: Response) {
    return res.json({ patched: req.params.id, body: req.body });
  }
  head(_req: Request, res: Response) {
    return res.set("x-custom-head", "1").status(200).end();
  }
  get(_req: Request, res: Response) {
    return res.json({ got: true });
  }
  options(_req: Request, res: Response) {
    return res.set("allow", "GET, HEAD, PATCH, OPTIONS").status(204).end();
  }
  limited(_req: Request, res: Response) {
    return res.json({ ok: true });
  }
}
const vmethod = (dec: MethodDecorator, name: string) =>
  dec(VerbController.prototype, name, Object.getOwnPropertyDescriptor(VerbController.prototype, name)!);
Controller("/api/v1/verbs")(VerbController);
vmethod(Use(requireToken), "patch");
vmethod(Patch("/:id"), "patch");
vmethod(Head("/thing"), "head"); // declared before the GET of the same path
vmethod(Get("/thing"), "get");
vmethod(Options("/"), "options");
vmethod(Use(limiter), "limited");
vmethod(Patch("/limited/x"), "limited");

async function withVerbApp<T>(fn: (base: string) => Promise<T>): Promise<T> {
  const built = await new ServerBuilder().setRoutes([VerbController]).build();
  const server = http.createServer(built.express!.instance);
  await new Promise<void>((r) => server.listen(0, r));
  try {
    return await fn(`http://127.0.0.1:${(server.address() as AddressInfo).port}`);
  } finally {
    server.close();
  }
}

test("@Patch is registered, parses a JSON body and honours @Use (auth stand-in)", async () => {
  await withVerbApp(async (base) => {
    const denied = await fetch(`${base}/api/v1/verbs/7`, { method: "PATCH", body: "{}", headers: { "content-type": "application/json" } });
    assert.equal(denied.status, 401);
    const ok = await fetch(`${base}/api/v1/verbs/7`, {
      method: "PATCH",
      body: JSON.stringify({ name: "x" }),
      headers: { "content-type": "application/json", "x-token": "ok" },
    });
    assert.equal(ok.status, 200);
    assert.deepEqual(await ok.json(), { patched: "7", body: { name: "x" } });
  });
});

test("@Patch works with the rate limiter: third request is 429", async () => {
  await withVerbApp(async (base) => {
    const codes: number[] = [];
    for (let i = 0; i < 3; i++) codes.push((await fetch(`${base}/api/v1/verbs/limited/x`, { method: "PATCH" })).status);
    assert.deepEqual(codes, [200, 200, 429]);
  });
});

test("@Head custom handler wins when declared before @Get; GET still works", async () => {
  await withVerbApp(async (base) => {
    const head = await fetch(`${base}/api/v1/verbs/thing`, { method: "HEAD" });
    assert.equal(head.headers.get("x-custom-head"), "1");
    assert.deepEqual(await (await fetch(`${base}/api/v1/verbs/thing`)).json(), { got: true });
  });
});

test("@Options registers a custom OPTIONS handler", async () => {
  await withVerbApp(async (base) => {
    const r = await fetch(`${base}/api/v1/verbs/`, { method: "OPTIONS" });
    assert.equal(r.status, 204);
    assert.equal(r.headers.get("allow"), "GET, HEAD, PATCH, OPTIONS");
  });
});

test("HEAD is answered from a plain @Get route by Express", async () => {
  await withApp(async (base) => {
    const r = await fetch(`${base}/api/v1/items/`, { method: "HEAD" });
    assert.equal(r.status, 200);
    assert.equal(await r.text(), "");
  });
});
