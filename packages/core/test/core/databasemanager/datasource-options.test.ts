import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { DatabaseManager } from "../../../dist/index.js";

const config = {
  connection: { url: "postgres://u:p@h:5432/db" },
  entities: [],
  pool: { max: 4 },
  migrations: ["dist/migrations/*.js"],
  migrationsRun: true,
  ssl: false,
};

test("postgresDataSourceOptions matches what withPostgres connects with", () => {
  const f = new DatabaseManager.PostgresDBManagerFactory(config.connection, [], false, false, {
    pool: config.pool,
    migrations: config.migrations,
    migrationsRun: true,
    ssl: false,
  });
  assert.deepEqual(DatabaseManager.postgresDataSourceOptions(config), f.getDataSourceOptions());
  const o = DatabaseManager.postgresDataSourceOptions(config);
  assert.equal(o.type, "postgres");
  assert.equal(o.synchronize, false);
  assert.deepEqual(o.migrations, config.migrations);
});

test("cockroachDataSourceOptions uses the cockroachdb driver and its defaults", () => {
  const o = DatabaseManager.cockroachDataSourceOptions({ ...config, timeTravelQueries: true });
  assert.equal(o.type, "cockroachdb");
  assert.equal(o.timeTravelQueries, true);
  assert.equal(DatabaseManager.cockroachDataSourceOptions(config).timeTravelQueries, false);
});

test("the TypeORM 1.x CLI loads a data source built with postgresDataSourceOptions", () => {
  const require = createRequire(import.meta.url);
  const cli = require.resolve("typeorm/cli.js");
  const fixture = fileURLToPath(new URL("../../fixtures/data-source.mjs", import.meta.url));
  const run = spawnSync(process.execPath, [cli, "migration:show", "-d", fixture], {
    encoding: "utf8",
    timeout: 30_000,
  });
  const output = `${run.stdout}\n${run.stderr}`;
  // The file was loaded and a DataSource found: the only failure is the refused connection.
  assert.doesNotMatch(output, /Unable to open file|must contain export of a DataSource/);
  assert.match(output, /ECONNREFUSED/, output);
});
