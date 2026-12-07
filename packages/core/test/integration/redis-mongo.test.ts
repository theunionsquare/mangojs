// Integration tests; skipped unless REDIS_URL / MONGO_URL / PG_URL point at a live service
// (CI runs them in the optional "integration" job with service containers).
import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import { Queue, DatabaseManager } from "../../dist/index.js";

const redis = process.env.REDIS_URL ? new URL(process.env.REDIS_URL) : null;
const mongo = process.env.MONGO_URL;
const pg = process.env.PG_URL ? new URL(process.env.PG_URL) : null;

test("QueueClient adds a job and reads its status from real Redis", { skip: !redis && "REDIS_URL not set" }, async () => {
  const client = new Queue.QueueClient({ host: redis!.hostname, port: Number(redis!.port || 6379) });
  try {
    const name = `it-${Date.now()}`;
    const id = await client.addJob(name, "hello", { n: 1 });
    const status = await client.getJobStatus(name, id);
    assert.equal(status?.name, "hello");
    assert.deepEqual(status?.data, { n: 1 });
    assert.equal((await client.getQueueStatus(name)).waiting, 1);
  } finally {
    await client.close();
  }
});

test("MongooseDBManagerFactory connects to real MongoDB", { skip: !mongo && "MONGO_URL not set" }, async () => {
  const noop = () => {};
  const loggerFactory = { getLogger: () => ({ info: noop, debug: noop, warn: noop, error: noop }) };
  const factory = new DatabaseManager.MongooseDBManagerFactory(mongo!, "mangojs_it", loggerFactory as any);
  const conn = await factory.getConnection();
  try {
    assert.ok(conn);
    assert.equal(await factory.getStatus(), "connected");
  } finally {
    await conn.disconnect();
  }
});

test("PostgresDBManagerFactory connects to real PostgreSQL via TypeORM", { skip: !pg && "PG_URL not set" }, async () => {
  const factory = new DatabaseManager.PostgresDBManagerFactory(
    {
      host: pg!.hostname,
      port: Number(pg!.port || 5432),
      username: decodeURIComponent(pg!.username),
      password: decodeURIComponent(pg!.password),
      database: pg!.pathname.slice(1),
    } as any,
    [],
    false,
  );
  const manager: any = await factory.getConnection();
  try {
    assert.deepEqual(await manager.query("select 1 as one"), [{ one: 1 }]);
    assert.equal(await factory.getConnection(), manager, "connection is cached");
  } finally {
    await manager.connection.destroy();
  }
});
