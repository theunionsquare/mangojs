import "reflect-metadata";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { Container, DatabaseManager, INVERSITY_TYPES } from "../../../dist/index.js";

const { ContainerBuilder } = Container;
const URL_CONN = { url: "postgres://u:p@h:5432/db" };
const OBJ_CONN = { host: "h", port: 5432, username: "u", password: "p", database: "db" };
const options = (f: unknown) => (f as any).buildDataSourceOptions();

const backends = [
  ["Postgres", DatabaseManager.PostgresDBManagerFactory, "postgres"],
  ["Cockroach", DatabaseManager.CockRoachDBManagerFactory, "cockroachdb"],
] as const;

for (const [name, Factory, type] of backends) {
  const make = (conn: object, opts: object = {}) => new Factory(conn as any, [], false, false, opts as any);

  describe(`${name} factory options`, () => {
    test("no extra options: no `extra`, no migration keys", () => {
      const o = options(make(URL_CONN));
      assert.equal(o.extra, undefined);
      for (const k of ["migrations", "migrationsRun", "migrationsTableName", "namingStrategy", "uuidExtension"]) {
        assert.ok(!(k in o), `${k} should be absent`);
      }
    });

    test("pool, statement timeout and application name map to pg settings", () => {
      const o = options(
        make(URL_CONN, {
          pool: { max: 20, min: 2, idleTimeoutMs: 30000, connectionTimeoutMs: 5000 },
          statementTimeoutMs: 15000,
          applicationName: "orders-api",
        }),
      );
      assert.deepEqual(o.extra, {
        max: 20,
        min: 2,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 5000,
        statement_timeout: 15000,
        application_name: "orders-api",
      });
    });

    test("migrations, naming strategy and uuid extension pass through", () => {
      const naming = { tableName: () => "x" };
      const o = options(
        make(OBJ_CONN, {
          migrations: ["dist/migrations/*.js"],
          migrationsRun: true,
          migrationsTableName: "_migrations",
          namingStrategy: naming,
          uuidExtension: "pgcrypto",
        }),
      );
      assert.deepEqual(o.migrations, ["dist/migrations/*.js"]);
      assert.equal(o.migrationsRun, true);
      assert.equal(o.migrationsTableName, "_migrations");
      assert.equal(o.namingStrategy, naming);
      assert.equal(o.uuidExtension, "pgcrypto");
    });

    test("ssl: URL defaults to true, can be disabled or configured; object form defaults off", () => {
      assert.equal(options(make(URL_CONN)).ssl, true);
      assert.equal(options(make(URL_CONN, { ssl: false })).ssl, false);
      assert.deepEqual(options(make(URL_CONN, { ssl: { ca: "PEM", rejectUnauthorized: true } })).ssl, {
        ca: "PEM",
        rejectUnauthorized: true,
      });
      assert.equal(options(make(OBJ_CONN)).ssl, undefined);
      assert.equal(options(make(OBJ_CONN, { ssl: true })).ssl, true);
    });

    test("typeormOptions are applied last and `extra` is merged", () => {
      const o = options(
        make(URL_CONN, {
          pool: { max: 20 },
          migrationsRun: false,
          typeormOptions: { migrationsRun: true, cache: true, extra: { keepAlive: true, max: 5 } },
        }),
      );
      assert.equal(o.cache, true);
      assert.equal(o.migrationsRun, true);
      assert.deepEqual(o.extra, { max: 5, keepAlive: true });
    });

    test("typeormOptions cannot change type, entities or connection target", () => {
      const entities = [class A {}];
      const urlF = new Factory(URL_CONN as any, entities, false, false, {
        typeormOptions: { type: "mysql", entities: [], url: "postgres://evil/db", host: "evil" },
      } as any);
      const u = options(urlF);
      assert.equal(u.type, type);
      assert.equal(u.entities, entities);
      assert.equal(u.url, URL_CONN.url);
      assert.equal(u.host, undefined);

      const objF = new Factory(OBJ_CONN as any, entities, false, false, {
        typeormOptions: { host: "evil", database: "other", url: "postgres://evil/db" },
      } as any);
      const b = options(objF);
      assert.equal(b.host, "h");
      assert.equal(b.database, "db");
      assert.equal(b.url, undefined);
    });

    test("reuses one DataSource across sequential and concurrent getConnection()", async () => {
      const f = make(URL_CONN);
      let inits = 0;
      const fake = { isInitialized: true, manager: { id: "em" } };
      (f as any).initializeDataSource = async () => {
        inits++;
        await new Promise((r) => setTimeout(r, 5));
        return fake;
      };
      const results = await Promise.all([f.getConnection(), f.getConnection(), f.getConnection()]);
      await f.getConnection();
      assert.equal(inits, 1);
      for (const r of results) assert.equal(r, fake.manager);
    });

    test("a failed initialisation is retried on the next call", async () => {
      const f = make(URL_CONN);
      let inits = 0;
      (f as any).initializeDataSource = async () => {
        inits++;
        if (inits === 1) throw new Error("down");
        return { isInitialized: true, manager: {} };
      };
      await assert.rejects(f.getConnection(), /down/);
      await f.getConnection();
      assert.equal(inits, 2);
    });
  });
}

describe("Cockroach timeTravelQueries", () => {
  const F = DatabaseManager.CockRoachDBManagerFactory;
  test("defaults to false for URL and connection object", () => {
    assert.equal(options(new F(URL_CONN as any)).timeTravelQueries, false);
    assert.equal(options(new F(OBJ_CONN as any)).timeTravelQueries, false);
  });
  test("can be enabled", () => {
    assert.equal(options(new F(OBJ_CONN as any, [], false, false, { timeTravelQueries: true })).timeTravelQueries, true);
  });
  test("Postgres never sets it", () => {
    assert.ok(!("timeTravelQueries" in options(new DatabaseManager.PostgresDBManagerFactory(URL_CONN as any))));
  });
});

test("ContainerBuilder passes the new options to the factories", () => {
  const pg = ContainerBuilder.create("opts-pg")
    .withPostgres({ connection: URL_CONN, entities: [], pool: { max: 7 }, migrationsRun: true, ssl: false })
    .build();
  const o = options(pg.getRawContainer().get(INVERSITY_TYPES.DatabaseManagerFactory));
  assert.equal(o.extra.max, 7);
  assert.equal(o.migrationsRun, true);
  assert.equal(o.ssl, false);

  const crdb = ContainerBuilder.create("opts-crdb")
    .withCockroachDB({ connection: OBJ_CONN, entities: [], timeTravelQueries: true, logging: true })
    .build();
  const c = options(crdb.getRawContainer().get(INVERSITY_TYPES.DatabaseManagerFactory));
  assert.equal(c.timeTravelQueries, true);
  assert.equal(c.logging, true);
});
