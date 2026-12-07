import { injectable } from "inversify";
import { IDatabaseManagerFactory } from "../types.js";
import { ContainerRegistry } from "../../container/index.js";
import { INVERSITY_TYPES } from "../../types/inversifyTypes.js";
import { Loggers } from "../../index.js";
import { ConnectionError } from "../../errors/databaseErrors.js";
import type { DataSource, DataSourceOptions } from "typeorm";
import { redactConnectionString } from "../../utils/redact.js";
import { SYNCHRONIZE_WARNING } from "../synchronizeWarning.js";

import type {
  PostgresUrl,
  PostgresConnection,
} from "../../types/database/postgres.js";

/**
 * PostgreSQL database manager factory using TypeORM.
 *
 * Supports both URL-based and connection object configuration.
 *
 * @example
 * ```typescript
 * // URL-based connection
 * const factory = new PostgresDBManagerFactory(
 *   { url: 'postgresql://user:pass@host:5432/db' },
 *   [UserEntity, OrderEntity]
 * );
 *
 * // Connection object
 * const factory = new PostgresDBManagerFactory(
 *   { host: 'localhost', port: 5432, username: 'postgres', database: 'mydb' },
 *   [UserEntity],
 *   true,  // synchronize: dev only, default false
 *   true   // logging
 * );
 * ```
 */
@injectable()
export class PostgresDBManagerFactory implements IDatabaseManagerFactory {
  private _instance = 0;
  private connection: PostgresUrl | PostgresConnection;
  private entities: any[];
  private synchronize: boolean;
  private logging: boolean;
  private _logger: Loggers.ILogger | null = null;
  private _synchronizeWarned = false;

  /** Cached DataSource instance - reused across all getConnection() calls */
  private _dataSource: DataSource | null = null;
  /** Promise to prevent race conditions during initialization */
  private _initializingPromise: Promise<DataSource> | null = null;

  private get logger(): Loggers.ILogger {
    if (!this._logger) {
      const logger: Loggers.ILogger = ContainerRegistry.getDefault()
        .get<Loggers.ILoggerFactory>(INVERSITY_TYPES.LoggerFactory)
        .getLogger();
      this._logger = logger;
      return logger;
    }
    return this._logger;
  }

  constructor(
    connection: PostgresUrl | PostgresConnection,
    entities: any[] = [],
    synchronize: boolean = false,
    logging: boolean = false,
  ) {
    this.connection = connection;
    this.entities = entities;
    this.synchronize = synchronize;
    this.logging = logging;
  }

  dbConnection(): void {}

  async getConnection(): Promise<{}> {
    // Return cached connection if already initialized
    if (this._dataSource?.isInitialized) {
      return this._dataSource.manager;
    }

    // If initialization is in progress, wait for it
    if (this._initializingPromise) {
      const dataSource = await this._initializingPromise;
      return dataSource.manager;
    }

    // Start initialization
    this._initializingPromise = this.initializeDataSource();

    try {
      this._dataSource = await this._initializingPromise;
      return this._dataSource.manager;
    } finally {
      this._initializingPromise = null;
    }
  }

  /**
   * Initialize the DataSource (called only once)
   */
  private async initializeDataSource(): Promise<DataSource> {
    // Outside the try: a missing peer must surface as such, not as a connection failure
    const typeorm = await loadTypeorm();
    try {
      if ("url" in this.connection) {
        this.logger.debug(`POSTGRES-URL: ${redactConnectionString(this.connection.url)}`);
      }
      this.warnIfSynchronize();
      const dataSource = new typeorm.DataSource(this.buildDataSourceOptions());

      await dataSource.initialize();
      //this.logger.info("POSTGRES-DATASOURCE-INITIALIZED");

      return dataSource;
    } catch (e) {
      const target =
        "url" in this.connection ? redactConnectionString(this.connection.url) : this.connection.host;
      const message = `Can't connect to ${target}: ${e}`;
      this.logger.error(message);
      throw new ConnectionError(message);
    }
  }

  private warnIfSynchronize(): void {
    if (!this.synchronize || this._synchronizeWarned) return;
    this._synchronizeWarned = true;
    this.logger.warn(SYNCHRONIZE_WARNING);
  }

  /** TypeORM DataSource options for this factory's configuration. */
  private buildDataSourceOptions(): DataSourceOptions {
    const common = {
      type: "postgres" as const,
      entities: this.entities,
      synchronize: this.synchronize,
      logging: this.logging,
    };
    if ("url" in this.connection) {
      return { ...common, url: this.connection.url, ssl: true };
    }
    return { ...this.connection, ...common } as DataSourceOptions;
  }

  async getStatus() {
    return true;
  }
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
