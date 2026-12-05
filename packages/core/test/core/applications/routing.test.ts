import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import type { AddressInfo } from "node:net";
import type { Request, Response, NextFunction } from "express";
import { Builders, Controller, Get, Post, Delete, Use, Errors } from "../../../dist/index.js";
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
