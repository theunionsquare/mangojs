import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseManager } from "../../../dist/index.js";

test("DummyDBManagerFactory connects and reports healthy", async () => {
  const f = new DatabaseManager.DummyDBManagerFactory();
  assert.deepEqual(await f.getConnection(), {});
  assert.equal(await f.getStatus(), true);
});

test("Postgres and Cockroach factories construct without connecting", async () => {
  const pg = new DatabaseManager.PostgresDBManagerFactory({ url: "postgres://u:p@127.0.0.1:1/x" });
  const crdb = new DatabaseManager.CockRoachDBManagerFactory({ url: "postgres://u:p@127.0.0.1:1/x" });
  assert.equal(await pg.getStatus(), true);
  assert.ok(crdb);
});
