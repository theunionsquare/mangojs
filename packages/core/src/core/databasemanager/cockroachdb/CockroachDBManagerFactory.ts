import { injectable } from "inversify";
import { IDatabaseManagerFactory } from "../types.js";
import { ContainerRegistry } from "../../container/index.js";
import { INVERSITY_TYPES } from "../../types/inversifyTypes.js";
import { Loggers } from "../../index.js";
import { ConnectionError } from "../../errors/databaseErrors.js";
import type { DataSourceOptions } from "typeorm";
import { redactConnectionString } from "../../utils/redact.js";
import { SYNCHRONIZE_WARNING } from "../synchronizeWarning.js";

import type {
  CockroachUrl,
  CockroachConnection,
} from "../../types/database/cockroach.js";

/**
 * CockroachDB database manager factory using TypeORM.
 *
 * Supports both URL-based and connection object configuration.
 *
 * @example
 * ```typescript
 * // URL-based connection
 * const factory = new CockRoachDBManagerFactory(
 *   { url: 'postgresql://user:pass@host:26257/db?sslmode=verify-full' },
 *   [UserEntity, OrderEntity]
 * );
 *
 * // Connection object
 * const factory = new CockRoachDBManagerFactory(
 *   { host: 'localhost', port: 26257, username: 'root', database: 'mydb' },
 *   [UserEntity],
 *   true // synchronize: dev only, default false
 * );
 * ```
 */
@injectable()
export class CockRoachDBManagerFactory implements IDatabaseManagerFactory {
  private _instance = 0;
  private connection: CockroachUrl | CockroachConnection;
  private entities: any[];
  private synchronize: boolean;
  private logging: boolean;
  private _logger: Loggers.ILogger | null = null;
  private _synchronizeWarned = false;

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
    connection: CockroachUrl | CockroachConnection,
    entities: any[] = [],
    synchronize: boolean = false,
    logging: boolean = false
  ) {
    this.connection = connection;
    this.entities = entities;
    this.synchronize = synchronize;
    this.logging = logging;
  }

  dbConnection(): void {}

  async getConnection(): Promise<{}> {
    // Outside the try: a missing peer must surface as such, not as a connection failure
    const typeorm = await loadTypeorm();
    try {
      this.logger.debug("COCKROACH-START-CONNECTION");

      if ("url" in this.connection) {
        this.logger.debug(`COCKROACH-URL: ${redactConnectionString(this.connection.url)}`);
      }
      this.warnIfSynchronize();
      const AppDataSource = new typeorm.DataSource(this.buildDataSourceOptions());
      await AppDataSource.initialize();
      this.logger.debug("COCKROACH-SUCCESSFULLY-CONNECTED");

      return AppDataSource.manager;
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
      type: "cockroachdb" as const,
      entities: this.entities,
      synchronize: this.synchronize,
      logging: this.logging,
    };
    if ("url" in this.connection) {
      return { ...common, url: this.connection.url, ssl: true, timeTravelQueries: false };
    }
    return { ...this.connection, ...common, timeTravelQueries: true } as DataSourceOptions;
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
