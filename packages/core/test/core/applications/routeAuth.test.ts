import "reflect-metadata";
import { afterEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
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
  Utils,
} from "../../../dist/index.js";

const { ContainerBuilder, ContainerRegistry } = Container;
const { NoAuth, HasUserType, ClassHasUserType } = Decorators.auth;
const { AuthContext } = Authentication;

// node --experimental-strip-types cannot parse decorator syntax, so apply them as functions.
// Method decorators first, then class decorators: the order TypeScript uses.
function decorate(cls: any, name: string, ...decs: MethodDecorator[]) {
  for (const dec of decs.reverse()) {
    dec(cls.prototype, name, Object.getOwnPropertyDescriptor(cls.prototype, name)!);
  }
}
const ok = (_req: Request, res: Response) => res.json({ ok: true });

class OpenController {
  undecorated(req: Request, res: Response) { return ok(req, res); }
  open(req: Request, res: Response) { return ok(req, res); }
  admin(req: Request, res: Response) { return ok(req, res); }
}
decorate(OpenController, "undecorated", Get("/undecorated"));
decorate(OpenController, "open", Get("/open"), NoAuth());
decorate(OpenController, "admin", Get("/admin"), HasUserType(["ADMIN"]));
Controller("/a")(OpenController);

// @NoAuth on a method of a class with @ClassHasUserType (#25)
class PartnerController {
  list(req: Request, res: Response) { return ok(req, res); }
  magic(req: Request, res: Response) { return ok(req, res); }
}
decorate(PartnerController, "list", Get("/"));
decorate(PartnerController, "magic", Get("/magic"), NoAuth());
ClassHasUserType(["PARTNER"])(PartnerController);
Controller("/p")(PartnerController);

/** Container whose auth registry authenticates requests carrying `x-user: <type>`. */
function containerWithFakeAuth() {
  ContainerBuilder.create()
    .bind(INVERSITY_TYPES.AuthStrategyRegistry)
    .toValue({
      async authenticate(req: Request) {
        const type = req.headers["x-user"];
        return typeof type === "string"
          ? AuthContext.authenticated({ id: "u1", userType: type } as any, "fake")
          : AuthContext.anonymous();
      },
    } as any)
    .build();
}

async function withServer<T>(
  configure: (b: InstanceType<typeof Builders.ServerBuilder>) => void,
  fn: (get: (path: string, user?: string) => Promise<number>) => Promise<T>,
): Promise<T> {
  const builder = new Builders.ServerBuilder().setRoutes([OpenController, PartnerController]);
  configure(builder);
  await builder.build();
  const server = http.createServer(builder.express!.instance);
  await new Promise<void>((r) => server.listen(0, r));
  const base = `http://127.0.0.1:${(server.address() as AddressInfo).port}`;
  try {
    return await fn(async (path, user) => {
      const res = await fetch(base + path, { headers: user ? { "x-user": user } : {} });
      await res.arrayBuffer();
      return res.status;
    });
  } finally {
    server.close();
  }
}

afterEach(() => ContainerRegistry.reset());

describe("route auth with setUserAuthentication(true)", () => {
  test("an undecorated route rejects anonymous requests with 401", async () => {
    containerWithFakeAuth();
    await withServer((b) => b.setUserAuthentication(true), async (get) => {
      assert.equal(await get("/a/undecorated"), 401);
      assert.equal(await get("/a/undecorated", "USER"), 200);
    });
  });

  test("the 401 uses the standard error envelope", async () => {
    containerWithFakeAuth();
    const builder = new Builders.ServerBuilder().setRoutes([OpenController]).setUserAuthentication(true);
    await builder.build();
    const server = http.createServer(builder.express!.instance);
    await new Promise<void>((r) => server.listen(0, r));
    try {
      const res = await fetch(`http://127.0.0.1:${(server.address() as AddressInfo).port}/a/undecorated`);
      const body = await res.json();
      assert.equal(body.ok, false);
      assert.equal(body.errorCode, "AUTHENTICATION_REQUIRED");
    } finally {
      server.close();
    }
  });

  test("@NoAuth() makes a route public", async () => {
    containerWithFakeAuth();
    await withServer((b) => b.setUserAuthentication(true), async (get) => {
      assert.equal(await get("/a/open"), 200);
    });
  });

  test("decorated routes keep their own checks", async () => {
    containerWithFakeAuth();
    await withServer((b) => b.setUserAuthentication(true), async (get) => {
      assert.equal(await get("/a/admin", "ADMIN"), 200);
      assert.notEqual(await get("/a/admin", "USER"), 200);
      assert.notEqual(await get("/a/admin"), 200);
    });
  });

  test("defaultRouteAccess: 'public' keeps the pre-0.5.2 behaviour", async () => {
    containerWithFakeAuth();
    await withServer((b) => b.setUserAuthentication(true, { defaultRouteAccess: "public" }), async (get) => {
      assert.equal(await get("/a/undecorated"), 200);
      assert.notEqual(await get("/a/admin"), 200);
    });
  });

  test("@NoAuth() on a method wins over @ClassHasUserType", async () => {
    containerWithFakeAuth();
    await withServer((b) => b.setUserAuthentication(true), async (get) => {
      assert.equal(await get("/p/magic"), 200);
      assert.equal(await get("/p/", "PARTNER"), 200);
      assert.notEqual(await get("/p/", "USER"), 200);
      assert.notEqual(await get("/p/"), 200);
    });
  });
});

test("without user authentication, undecorated routes stay public", async () => {
  await withServer(() => {}, async (get) => {
    assert.equal(await get("/a/undecorated"), 200);
  });
});

test("Utils.getRoutes lists method, path and auth per route", () => {
  const routes = Utils.getRoutes(OpenController);
  const byName = Object.fromEntries(routes.map((r: any) => [r.handlerName, r]));
  assert.deepEqual(
    { method: byName.undecorated.method, fullPath: byName.undecorated.fullPath, auth: byName.undecorated.auth },
    { method: "get", fullPath: "/a/undecorated", auth: "default" },
  );
  assert.equal(byName.open.auth, "public");
  assert.equal(byName.admin.auth, "protected");
  assert.deepEqual(byName.admin.validators, ["HasUserType([ADMIN])"]);

  const partner = Object.fromEntries(Utils.getRoutes(PartnerController).map((r: any) => [r.handlerName, r.auth]));
  assert.deepEqual(partner, { list: "protected", magic: "public" });
});
