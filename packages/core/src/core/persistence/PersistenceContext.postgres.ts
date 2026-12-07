import { AsyncLocalStorage } from "node:async_hooks";
import { inject, injectable } from "inversify";
import type { IPersistenceContext, Context, TransactionOptions } from "./types.js";
import type { IDatabaseManagerFactory } from "../databasemanager/types.js";
import { INVERSITY_TYPES } from "../types/inversifyTypes.js";
import { runInTypeormTransaction, type TransactionalManager } from "./typeormTransaction.js";

/**
 * PostgreSQL persistence context for transaction management.
 *
 * Works with PostgresDBManagerFactory. Every `inTransaction()` call runs inside a
 * real database transaction: committed when the callback resolves, rolled back
 * when it throws. Nested calls join the outermost transaction.
 *
 * @example
 * const result = await persistenceContext.inTransaction(async (em) => {
 *   return em.getRepository(User).find();
 * });
 */
@injectable()
class PostgresPersistenceContext implements IPersistenceContext<any> {
  private _databaseManagerFactory!: IDatabaseManagerFactory;
  private readonly _activeTransaction = new AsyncLocalStorage<unknown>();

  public constructor(
    @inject(INVERSITY_TYPES.DatabaseManagerFactory)
    entityManager: IDatabaseManagerFactory,
  ) {
    this._databaseManagerFactory = entityManager;
  }

  /**
   * Execute operations within a database transaction.
   *
   * Only work done through the `em` passed to the callback is part of the
   * transaction. If called while another `inTransaction()` is active in the same
   * async flow, the callback receives that transaction's EntityManager and
   * `options` are ignored.
   *
   * @typeParam R - The return type of the transaction
   * @param context - Function receiving the transactional TypeORM EntityManager
   *   (annotate it, e.g. `async (em: EntityManager) => ...`, for full typing)
   * @param options - Optional transaction settings (e.g. isolation level)
   * @returns Result of the callback, after commit
   */
  async inTransaction<R>(
    context: Context<any, R>,
    options?: TransactionOptions,
  ): Promise<R> {
    return runInTypeormTransaction(
      this._activeTransaction,
      async () => (await this._databaseManagerFactory.getConnection()) as TransactionalManager,
      context,
      options,
    );
  }
}

export { PostgresPersistenceContext };
