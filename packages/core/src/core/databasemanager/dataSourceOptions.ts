import type { PostgresOptions, CockroachDBOptions } from "../container/ContainerBuilder.js";
import { PostgresDBManagerFactory } from "./postgres/PostgresDBManagerFactory.js";
import { CockRoachDBManagerFactory } from "./cockroachdb/CockroachDBManagerFactory.js";

/**
 * TypeORM DataSource options for the same config you pass to
 * `ContainerBuilder.withPostgres()`. Use it to give the TypeORM CLI a
 * DataSource without duplicating the configuration.
 *
 * Typed loosely so the published declarations do not import `typeorm`; pass the
 * result straight to `new DataSource(...)`.
 *
 * @example
 * ```typescript
 * // src/data-source.ts
 * import { DataSource, type DataSourceOptions } from "typeorm";
 * import { DatabaseManager } from "@theunionsquare/mangojs-core";
 * import { dbConfig } from "./db.config.js";
 *
 * export default new DataSource(
 *   DatabaseManager.postgresDataSourceOptions(dbConfig) as DataSourceOptions,
 * );
 * ```
 */
export function postgresDataSourceOptions(options: PostgresOptions): Record<string, unknown> {
  const { connection, entities, synchronize = false, logging = false, ...rest } = options;
  return new PostgresDBManagerFactory(connection, entities, synchronize, logging, rest).getDataSourceOptions();
}

/** Same as `postgresDataSourceOptions`, for `ContainerBuilder.withCockroachDB()` configs. */
export function cockroachDataSourceOptions(options: CockroachDBOptions): Record<string, unknown> {
  const { connection, entities, synchronize = false, logging = false, ...rest } = options;
  return new CockRoachDBManagerFactory(connection, entities, synchronize, logging, rest).getDataSourceOptions();
}
