import { injectable } from "inversify";
import { TypeormDBManagerFactory } from "../TypeormDBManagerFactory.js";
import type { CockroachDatabaseOptions } from "../../types/database/typeorm.js";
import type {
  CockroachUrl,
  CockroachConnection,
} from "../../types/database/cockroach.js";

/**
 * CockroachDB database manager factory using TypeORM.
 *
 * Supports both URL-based and connection object configuration. One DataSource
 * (connection pool) is created on first use and reused.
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
 *   { host: 'localhost', port: 26257, username: 'root', password: '', database: 'mydb' },
 *   [UserEntity],
 *   true // synchronize: dev only, default false
 * );
 * ```
 */
@injectable()
export class CockRoachDBManagerFactory extends TypeormDBManagerFactory {
  protected readonly driverType = "cockroachdb" as const;
  protected readonly logLabel = "COCKROACH";
  private readonly _timeTravelQueries: boolean;

  constructor(
    connection: CockroachUrl | CockroachConnection,
    entities: any[] = [],
    synchronize: boolean = false,
    logging: boolean = false,
    options: CockroachDatabaseOptions = {},
  ) {
    super(connection, entities, { ...options, synchronize, logging });
    this._timeTravelQueries = options.timeTravelQueries ?? false;
  }

  protected override driverOptions(): Record<string, unknown> {
    return { timeTravelQueries: this._timeTravelQueries };
  }
}
