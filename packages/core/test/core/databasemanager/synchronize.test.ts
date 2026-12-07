import "reflect-metadata";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { Container, DatabaseManager, INVERSITY_TYPES } from "../../../dist/index.js";

const { ContainerBuilder } = Container;

function captureLogger() {
  const warnings: string[] = [];
  const noop = () => {};
  return { warnings, logger: { info: noop, debug: noop, error: noop, warn: (m: string) => warnings.push(m) } };
}

const options = (f: unknown) => (f as any).buildDataSourceOptions();

const backends = [
  ["Postgres", DatabaseManager.PostgresDBManagerFactory, "postgres"],
  ["Cockroach", DatabaseManager.CockRoachDBManagerFactory, "cockroachdb"],
] as const;

for (const [name, Factory, type] of backends) {
  describe(`${name} factory synchronize`, () => {
    test("defaults to false (URL and connection object)", () => {
      assert.equal(options(new Factory({ url: "postgres://u:p@h/db" })).synchronize, false);
      assert.equal(options(new Factory({ host: "h", port: 1, username: "u", database: "d" } as any)).synchronize, false);
    });

    test("honours explicit true/false and logging in both connection forms", () => {
      for (const sync of [true, false]) {
        for (const conn of [{ url: "postgres://u:p@h/db" }, { host: "h", port: 1, username: "u", database: "d" }]) {
          const o = options(new Factory(conn as any, [], sync, true));
          assert.equal(o.synchronize, sync);
          assert.equal(o.logging, true);
          assert.equal(o.type, type);
        }
      }
    });

    test("connection object cannot override type/synchronize", () => {
      const o = options(new Factory({ host: "h", type: "mysql", synchronize: true } as any, [], false));
      assert.equal(o.type, type);
      assert.equal(o.synchronize, false);
    });

    test("warns once when synchronize is true, not at all when false", async () => {
      for (const sync of [true, false]) {
        const { warnings, logger } = captureLogger();
        const f = new Factory({ url: "postgres://u:p@127.0.0.1:1/db?sslmode=disable" }, [], sync);
        (f as any)._logger = logger;
        await f.getConnection().catch(() => {});
        await f.getConnection().catch(() => {});
        assert.equal(warnings.length, sync ? 1 : 0, `sync=${sync}: ${warnings.join(" | ")}`);
        if (sync) assert.match(warnings[0], /synchronize: true/);
      }
    });
  });
}

test("ContainerBuilder.withPostgres / withCockroachDB default synchronize to false", () => {
  const pg = ContainerBuilder.create("sync-pg").withPostgres({ connection: { url: "postgres://u:p@h/db" }, entities: [] }).build();
  const crdb = ContainerBuilder.create("sync-crdb").withCockroachDB({ connection: { url: "postgres://u:p@h/db" }, entities: [] }).build();
  for (const c of [pg, crdb]) {
    const factory = c.getRawContainer().get(INVERSITY_TYPES.DatabaseManagerFactory);
    assert.equal(options(factory).synchronize, false);
  }
  const explicit = ContainerBuilder.create("sync-explicit")
    .withPostgres({ connection: { url: "postgres://u:p@h/db" }, entities: [], synchronize: true })
    .build();
  assert.equal(options(explicit.getRawContainer().get(INVERSITY_TYPES.DatabaseManagerFactory)).synchronize, true);
});
