import { injectable } from "inversify";
import type { DataSource, DataSourceOptions } from "typeorm";
import type { IDatabaseManagerFactory } from "./types.js";
import { ContainerRegistry } from "../container/ContainerRegistry.js";
import { INVERSITY_TYPES } from "../types/inversifyTypes.js";
import type { ILogger, ILoggerFactory } from "../loggers/types.js";
import { ConnectionError } from "../errors/databaseErrors.js";
import { redactConnectionString } from "../utils/redact.js";
import { SYNCHRONIZE_WARNING } from "./synchronizeWarning.js";
import type { TypeormDatabaseOptions } from "../types/database/typeorm.js";

/** Connection target accepted by the TypeORM factories. */
export type TypeormConnection =
  | { url: string }
  | { host: string; port: number; username: string; password: string; database: string };

/**
 * Shared implementation of the TypeORM-based factories (Postgres, CockroachDB):
 * one cached DataSource per factory, initialised once (concurrent callers wait
 * for the same initialisation), options built in one place.
 *
 * @internal Use PostgresDBManagerFactory or CockRoachDBManagerFactory.
 */
@injectable()
export abstract class TypeormDBManagerFactory implements IDatabaseManagerFactory {
  private readonly _connection: TypeormConnection;
  private readonly _entities: any[];
  private readonly _options: TypeormDatabaseOptions;
  private _logger: ILogger | null = null;
  private _synchronizeWarned = false;
  /** Cached DataSource, reused by every getConnection() call. */
  private _dataSource: DataSource | null = null;
  /** In-flight initialisation, shared by concurrent callers. */
  private _initializingPromise: Promise<DataSource> | null = null;

  /** TypeORM driver type. */
  protected abstract readonly driverType: "postgres" | "cockroachdb";
  /** Prefix for log lines, e.g. "POSTGRES". */
  protected abstract readonly logLabel: string;

  protected constructor(
    connection: TypeormConnection,
    entities: any[],
    options: TypeormDatabaseOptions,
  ) {
    this._connection = connection;
    this._entities = entities;
    this._options = options;
  }

  /** Driver-specific DataSource options, merged before `typeormOptions`. */
  protected driverOptions(): Record<string, unknown> {
    return {};
  }

  private get logger(): ILogger {
    if (!this._logger) {
      this._logger = ContainerRegistry.getDefault()
        .get<ILoggerFactory>(INVERSITY_TYPES.LoggerFactory)
        .getLogger();
    }
    return this._logger as ILogger;
  }

  dbConnection(): void {}

  async getConnection(): Promise<{}> {
    if (this._dataSource?.isInitialized) {
      return this._dataSource.manager;
    }
    if (!this._initializingPromise) {
      this._initializingPromise = this.initializeDataSource();
    }
    try {
      this._dataSource = await this._initializingPromise;
      return this._dataSource.manager;
    } finally {
      this._initializingPromise = null;
    }
  }

  async getStatus() {
    return true;
  }

  /**
   * Close the connection pool. Waits for an in-flight initialisation first.
   * Safe to call more than once; a later `getConnection()` connects again.
   */
  async close(): Promise<void> {
    let dataSource = this._dataSource;
    if (!dataSource && this._initializingPromise) {
      dataSource = await this._initializingPromise.catch(() => null);
    }
    this._dataSource = null;
    if (dataSource?.isInitialized) {
      await dataSource.destroy();
      this.logger.debug(`${this.logLabel}-CONNECTION-CLOSED`);
    }
  }

  /**
   * The TypeORM DataSource options this factory connects with. Pass them to
   * `new DataSource(...)` for the TypeORM CLI (migrations); see
   * `postgresDataSourceOptions` / `cockroachDataSourceOptions`.
   */
  getDataSourceOptions(): Record<string, unknown> {
    return this.buildDataSourceOptions() as unknown as Record<string, unknown>;
  }

  private async initializeDataSource(): Promise<DataSource> {
    // Outside the try: a missing peer must surface as such, not as a connection failure
    const typeorm = await loadTypeorm();
    try {
      if ("url" in this._connection) {
        this.logger.debug(`${this.logLabel}-URL: ${redactConnectionString(this._connection.url)}`);
      }
      this.warnIfSynchronize();
      const dataSource = new typeorm.DataSource(this.buildDataSourceOptions());
      await dataSource.initialize();
      this.logger.debug(`${this.logLabel}-SUCCESSFULLY-CONNECTED`);
      return dataSource;
    } catch (e) {
      const target =
        "url" in this._connection ? redactConnectionString(this._connection.url) : this._connection.host;
      const message = `Can't connect to ${target}: ${e}`;
      this.logger.error(message);
      throw new ConnectionError(message);
    }
  }

  private warnIfSynchronize(): void {
    if (!this._options.synchronize || this._synchronizeWarned) return;
    this._synchronizeWarned = true;
    this.logger.warn(SYNCHRONIZE_WARNING);
  }

  /** TypeORM DataSource options for this factory's configuration. */
  private buildDataSourceOptions(): DataSourceOptions {
    const o = this._options;
    const isUrl = "url" in this._connection;

    const extra = omitUndefined({
      max: o.pool?.max,
      min: o.pool?.min,
      idleTimeoutMillis: o.pool?.idleTimeoutMs,
      connectionTimeoutMillis: o.pool?.connectionTimeoutMs,
      statement_timeout: o.statementTimeoutMs,
      application_name: o.applicationName,
    });

    const built: Record<string, unknown> = {
      ...omitUndefined({
        migrations: o.migrations,
        migrationsRun: o.migrationsRun,
        migrationsTableName: o.migrationsTableName,
        namingStrategy: o.namingStrategy,
        uuidExtension: o.uuidExtension,
      }),
      ...this.driverOptions(),
      synchronize: o.synchronize ?? false,
      logging: o.logging ?? false,
      ssl: isUrl ? (o.ssl ?? true) : o.ssl,
    };
    if (Object.keys(extra).length > 0) built.extra = extra;

    // Escape hatch last; `extra` is merged rather than replaced.
    const { extra: userExtra, ...userRest } = (o.typeormOptions ?? {}) as Record<string, unknown>;
    Object.assign(built, userRest);
    if (userExtra && typeof userExtra === "object") {
      built.extra = { ...(built.extra as object | undefined), ...userExtra };
    }

    // The connection target comes only from `connection`; driver type and
    // entities only from the factory. Other keys of a connection object are
    // overridden by the factory's options.
    for (const key of ["url", "host", "port", "username", "password", "database"]) {
      delete built[key];
    }
    const base = isUrl ? { url: (this._connection as { url: string }).url } : { ...this._connection };
    const target = isUrl
      ? {}
      : Object.fromEntries(
          ["host", "port", "username", "password", "database"]
            .filter((k) => k in this._connection)
            .map((k) => [k, (this._connection as Record<string, unknown>)[k]]),
        );
    return {
      ...base,
      ...built,
      ...target,
      type: this.driverType,
      entities: this._entities,
    } as DataSourceOptions;
  }
}

function omitUndefined<T extends Record<string, unknown>>(obj: T): Partial<T> {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined)) as Partial<T>;
}

/** typeorm is an optional peer dependency (ESM-only), loaded on first connection. */
async function loadTypeorm(): Promise<typeof import("typeorm")> {
  try {
    return await import("typeorm");
  } catch (e) {
    throw Object.assign(
      new Error("PostgreSQL/CockroachDB support requires the optional peer dependency 'typeorm'. Install it with: npm install typeorm"),
      { cause: e },
    );
  }
}
