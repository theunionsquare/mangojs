/**
 * Options shared by the TypeORM-based database factories (Postgres, CockroachDB).
 *
 * Kept free of `typeorm` type imports so the published declarations do not
 * require the optional peer.
 */

/** TLS settings passed to the `pg` driver. */
export interface TypeormSslOptions {
  /** CA certificate(s), PEM. */
  ca?: string | Buffer | Array<string | Buffer>;
  /** Client certificate, PEM. */
  cert?: string | Buffer;
  /** Client private key, PEM. */
  key?: string | Buffer;
  /** Verify the server certificate. Default `true`. */
  rejectUnauthorized?: boolean;
  /** Server name for SNI / certificate check. */
  servername?: string;
}

/** Connection pool settings (node-postgres `Pool`). */
export interface TypeormPoolOptions {
  /** Maximum connections in the pool (pg default: 10). */
  max?: number;
  /** Minimum idle connections kept open. */
  min?: number;
  /** Close a connection idle for this long, in ms (pg default: 10000). */
  idleTimeoutMs?: number;
  /** Fail acquiring a new connection after this long, in ms (pg default: no timeout). */
  connectionTimeoutMs?: number;
}

export interface TypeormDatabaseOptions {
  /**
   * Let TypeORM alter the schema to match the entities on connect.
   * Can drop columns/tables. Default `false`; use in development only and
   * migrations in production.
   */
  synchronize?: boolean;
  /** TypeORM query logging. Default `false`. */
  logging?: boolean;
  /**
   * TLS. Default for a `url` connection: `true` (verify the server certificate);
   * an `sslmode` parameter in the URL takes precedence. Default for a
   * host/port connection: off.
   */
  ssl?: boolean | TypeormSslOptions;
  pool?: TypeormPoolOptions;
  /** Abort any statement running longer than this, in ms (server-side `statement_timeout`). */
  statementTimeoutMs?: number;
  /** Reported to the server as `application_name` (visible in `pg_stat_activity`). */
  applicationName?: string;
  /** Migration classes or glob paths, e.g. `["dist/migrations/*.js"]`. */
  migrations?: Array<string | Function>;
  /** Run pending migrations on connect. Default `false`. */
  migrationsRun?: boolean;
  /** Table that records applied migrations. TypeORM default: `migrations`. */
  migrationsTableName?: string;
  /** A TypeORM `NamingStrategyInterface` instance, e.g. `new SnakeNamingStrategy()`. */
  namingStrategy?: object;
  /** Extension used for `uuid` primary keys. TypeORM default: `uuid-ossp`. */
  uuidExtension?: "uuid-ossp" | "pgcrypto";
  /**
   * Any other TypeORM DataSource option, applied last (an `extra` object is
   * merged). Cannot change `type`, `entities` or the connection target.
   */
  typeormOptions?: Record<string, unknown>;
}

export interface CockroachDatabaseOptions extends TypeormDatabaseOptions {
  /**
   * Make read-only transactions use follower reads (`AS OF SYSTEM TIME`), so
   * reads can be a few seconds stale. Default `false`.
   */
  timeTravelQueries?: boolean;
}
