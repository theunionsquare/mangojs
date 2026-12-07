import "reflect-metadata";
import { afterEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { once } from "node:events";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { Container as InversifyContainer } from "inversify";
import { Builders, Container, DatabaseManager, INVERSITY_TYPES } from "../../../dist/index.js";

const { ContainerBuilder, ContainerRegistry } = Container;

function fakeClosable(name: string, calls: string[], fail = false) {
  return {
    dbConnection() {},
    async getConnection() { return {}; },
    getStatus() { return true; },
    async close() {
      calls.push(name);
      if (fail) throw new Error(`${name} close failed`);
    },
  };
}

/** Server with /slow (responds after `ms`), /hang (never responds) and / (immediate). */
async function startServer(slowMs = 300) {
  const builder = await new Builders.ServerBuilder()
    .setPort(0)
    .setRoutes([])
    .expressUse((req, res, next) => {
      if (req.path === "/slow") return void setTimeout(() => res.send("slow-done"), slowMs);
      if (req.path === "/hang") return; // never responds
      if (req.path === "/") return void res.send("ok");
      next();
    })
    .build();
  const server = builder.run();
  await once(server, "listening");
  const port = (server.address() as { port: number }).port;
  return { builder, server, port };
}

function get(port: number, path: string, agent?: http.Agent): Promise<{ status: number; body: string }> {
  return new Promise((resolve, reject) => {
    http
      .get({ host: "127.0.0.1", port, path, agent }, (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () => resolve({ status: res.statusCode ?? 0, body }));
      })
      .on("error", reject);
  });
}

afterEach(() => ContainerRegistry.reset());

describe("ServerBuilder.shutdown", () => {
  test("lets an in-flight request finish and refuses new connections", async () => {
    const { builder, port } = await startServer(300);
    const inFlight = get(port, "/slow");
    await new Promise((r) => setTimeout(r, 50));
    const done = builder.shutdown();
    await assert.rejects(get(port, "/"), /ECONNREFUSED/);
    assert.deepEqual(await inFlight, { status: 200, body: "slow-done" });
    await done;
  });

  test("does not wait for idle keep-alive connections", async () => {
    const { builder, port } = await startServer();
    const agent = new http.Agent({ keepAlive: true });
    await get(port, "/", agent);
    const started = Date.now();
    await builder.shutdown({ timeoutMs: 5000 });
    assert.ok(Date.now() - started < 1000, `took ${Date.now() - started}ms`);
    agent.destroy();
  });

  test("closes a keep-alive connection once its in-flight response is sent", async () => {
    const { builder, port } = await startServer(200);
    const agent = new http.Agent({ keepAlive: true });
    const inFlight = get(port, "/slow", agent);
    await new Promise((r) => setTimeout(r, 50));
    const started = Date.now();
    await builder.shutdown({ timeoutMs: 5000 });
    assert.equal((await inFlight).body, "slow-done");
    assert.ok(Date.now() - started < 1500, `took ${Date.now() - started}ms`);
    agent.destroy();
  });

  test("force-closes requests still running after timeoutMs", async () => {
    const { builder, port } = await startServer();
    const hanging = get(port, "/hang").then(
      () => "responded",
      (e: Error) => e.message,
    );
    await new Promise((r) => setTimeout(r, 50));
    const started = Date.now();
    await builder.shutdown({ timeoutMs: 200 });
    const elapsed = Date.now() - started;
    assert.ok(elapsed >= 150 && elapsed < 1500, `took ${elapsed}ms`);
    assert.match(await hanging, /socket hang up|ECONNRESET/);
  });

  test("closes the default container's database factory and queue client once, and is idempotent", async () => {
    const calls: string[] = [];
    ContainerBuilder.create()
      .bind(INVERSITY_TYPES.DatabaseManagerFactory).toValue(fakeClosable("db", calls))
      .bind(INVERSITY_TYPES.QueueClient).toValue(fakeClosable("queue", calls) as any)
      .build();
    const { builder } = await startServer();
    const a = builder.shutdown();
    const b = builder.shutdown();
    assert.equal(a, b);
    await a;
    assert.deepEqual(calls.sort(), ["db", "queue"]);
  });

  test("works without run() and attempts every step even when one fails", async () => {
    const calls: string[] = [];
    ContainerBuilder.create()
      .bind(INVERSITY_TYPES.QueueClient).toValue(fakeClosable("queue", calls, true) as any)
      .bind(INVERSITY_TYPES.DatabaseManagerFactory).toValue(fakeClosable("db", calls))
      .build();
    const builder = await new Builders.ServerBuilder().setRoutes([]).build();
    await assert.rejects(builder.shutdown(), (e: unknown) => {
      assert.ok(e instanceof AggregateError);
      return true;
    });
    assert.deepEqual(calls.sort(), ["db", "queue"]);
  });
});

describe("setGracefulShutdown", () => {
  test("SIGTERM shuts down, closes the container and exits 0", async () => {
    const fixture = fileURLToPath(new URL("../../fixtures/graceful-server.mjs", import.meta.url));
    const child = spawn(process.execPath, [fixture], { stdio: ["ignore", "pipe", "pipe"] });
    let out = "";
    child.stdout.on("data", (c) => (out += c));
    child.stderr.on("data", (c) => (out += c));
    await new Promise<void>((resolve, reject) => {
      const t = setTimeout(() => reject(new Error(`server not ready: ${out}`)), 10_000);
      child.stdout.on("data", () => {
        if (out.includes("READY")) {
          clearTimeout(t);
          resolve();
        }
      });
    });
    child.kill("SIGTERM");
    const [code] = await once(child, "exit");
    assert.equal(code, 0, out);
    assert.match(out, /SIGTERM received, shutting down gracefully/);
    assert.match(out, /DB_CLOSED/);
  });

  test("without setGracefulShutdown, run() installs no signal handlers", async () => {
    const before = process.listenerCount("SIGTERM");
    const { builder } = await startServer();
    assert.equal(process.listenerCount("SIGTERM"), before);
    await builder.shutdown();
  });
});

describe("ContainerManager.close", () => {
  test("closes its own bindings, not the parent's", async () => {
    const calls: string[] = [];
    const parent = ContainerBuilder.create("parent")
      .bind(INVERSITY_TYPES.DatabaseManagerFactory).toValue(fakeClosable("parent-db", calls))
      .build();
    const child = ContainerBuilder.create("child", parent)
      .bind(INVERSITY_TYPES.QueueClient).toValue(fakeClosable("child-queue", calls) as any)
      .build();
    await child.close();
    assert.deepEqual(calls, ["child-queue"]);
    await parent.close();
    assert.deepEqual(calls, ["child-queue", "parent-db"]);
  });
});

describe("database factory close()", () => {
  test("TypeORM factory destroys the DataSource once and reconnects afterwards", async () => {
    const f = new DatabaseManager.PostgresDBManagerFactory({ url: "postgres://u:p@h/db" });
    (f as any)._logger = { debug() {}, info() {}, warn() {}, error() {} };
    let destroyed = 0;
    let inits = 0;
    const makeDs = () => ({
      isInitialized: true,
      manager: {},
      async destroy() {
        destroyed++;
        this.isInitialized = false;
      },
    });
    (f as any).initializeDataSource = async () => {
      inits++;
      return makeDs();
    };
    await f.getConnection();
    await f.close();
    await f.close();
    assert.equal(destroyed, 1);
    await f.getConnection();
    assert.equal(inits, 2);
  });

  test("TypeORM factory close() waits for an in-flight initialisation", async () => {
    const f = new DatabaseManager.CockRoachDBManagerFactory({ url: "postgres://u:p@h/db" });
    (f as any)._logger = { debug() {}, info() {}, warn() {}, error() {} };
    let destroyed = false;
    (f as any).initializeDataSource = async () => {
      await new Promise((r) => setTimeout(r, 30));
      return { isInitialized: true, manager: {}, async destroy() { destroyed = true; } };
    };
    const pending = f.getConnection();
    await f.close();
    await pending;
    assert.equal(destroyed, true);
  });

  test("Mongoose factory disconnects once; Dummy close is a no-op", async () => {
    const logger = { debug() {}, info() {}, warn() {}, error() {} };
    const f = new DatabaseManager.MongooseDBManagerFactory("mongodb://h", "db", { getLogger: () => logger } as any);
    let disconnects = 0;
    (f as any)._connected = { async disconnect() { disconnects++; } };
    await f.close();
    await f.close();
    assert.equal(disconnects, 1);
    await new DatabaseManager.DummyDBManagerFactory().close();
  });
});

describe("WorkerBuilder.shutdown", () => {
  test("closes the container's resources", async () => {
    const calls: string[] = [];
    const container = new InversifyContainer();
    container.bind(INVERSITY_TYPES.DatabaseManagerFactory).toConstantValue(fakeClosable("db", calls));
    const worker = new Builders.WorkerBuilder().setContainer(container);
    await worker.shutdown();
    await worker.shutdown();
    assert.deepEqual(calls, ["db"]);
  });
});
