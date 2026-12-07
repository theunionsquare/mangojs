/**
 * Persistence layer types for database transactions.
 *
 * The persistence layer works with DatabaseManager to provide
 * transaction support for different database backends.
 */

/**
 * Context function type for transaction execution.
 * Receives an entity manager/connection and executes operations within it.
 *
 * @typeParam T - The connection/entity manager type (e.g., mongoose.Connection, EntityManager)
 * @typeParam R - The return type of the context function
 */
export type Context<T, R = unknown> = (em: T) => R | Promise<R>;

/**
 * Transaction isolation levels (SQL standard names).
 */
export type IsolationLevel =
  | "READ UNCOMMITTED"
  | "READ COMMITTED"
  | "REPEATABLE READ"
  | "SERIALIZABLE";

/**
 * Options for `inTransaction()`. Backends that do not support an option ignore it.
 */
export interface TransactionOptions {
  /** Isolation level for the transaction. Defaults to the database default. Ignored for nested calls. */
  isolationLevel?: IsolationLevel;
}

/**
 * Interface for persistence context implementations.
 * Provides transaction management for database operations.
 *
 * @typeParam T - The entity manager type (defaults to unknown for flexibility)
 *
 * @example
 * class MyPersistenceContext implements IPersistenceContext<EntityManager> {
 *   async inTransaction<R>(context: Context<EntityManager, R>): Promise<R> {
 *     const connection = await this.dbManager.getConnection();
 *     return context(connection);
 *   }
 * }
 */
export interface IPersistenceContext<T = any> {
  /**
   * Executes operations within a transaction context.
   *
   * SQL backends (Postgres, CockroachDB) commit when `process` resolves and roll
   * back when it throws; nested calls join the outer transaction.
   *
   * @typeParam R - The return type of the transaction
   * @param process - Function receiving the connection/entity manager
   * @param options - Optional transaction settings
   * @returns Result of the transaction
   */
  inTransaction<R>(process: Context<T, R>, options?: TransactionOptions): Promise<R>;
}
