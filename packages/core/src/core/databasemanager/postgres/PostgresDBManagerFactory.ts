import { injectable } from "inversify";
import { TypeormDBManagerFactory } from "../TypeormDBManagerFactory.js";
import type { TypeormDatabaseOptions } from "../../types/database/typeorm.js";
import type {
  PostgresUrl,
  PostgresConnection,
} from "../../types/database/postgres.js";

/**
 * PostgreSQL database manager factory using TypeORM.
 *
 * Supports both URL-based and connection object configuration. One DataSource
 * (connection pool) is created on first use and reused.
 *
 * @example
 * ```typescript
 * // URL-based connection
 * const factory = new PostgresDBManagerFactory(
 *   { url: 'postgresql://user:pass@host:5432/db' },
 *   [UserEntity, OrderEntity]
 * );
 *
 * // Connection object, with pool and migrations
 * const factory = new PostgresDBManagerFactory(
 *   { host: 'localhost', port: 5432, username: 'postgres', password: 'secret', database: 'mydb' },
 *   [UserEntity],
 *   false, // synchronize: dev only, default false
 *   false, // logging
 *   { pool: { max: 20 }, migrations: ['dist/migrations/*.js'], migrationsRun: true }
 * );
 * ```
 */
@injectable()
export class PostgresDBManagerFactory extends TypeormDBManagerFactory {
  protected readonly driverType = "postgres" as const;
  protected readonly logLabel = "POSTGRES";

  constructor(
    connection: PostgresUrl | PostgresConnection,
    entities: any[] = [],
    synchronize: boolean = false,
    logging: boolean = false,
    options: TypeormDatabaseOptions = {},
  ) {
    super(connection, entities, { ...options, synchronize, logging });
  }
}
