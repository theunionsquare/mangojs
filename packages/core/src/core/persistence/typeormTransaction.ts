import { AsyncLocalStorage } from "node:async_hooks";
import type { Context, IsolationLevel, TransactionOptions } from "./types.js";

/**
 * Structural subset of TypeORM's EntityManager used here. Kept local so the
 * published declarations do not import the optional `typeorm` peer.
 */
export interface TransactionalManager {
  transaction<T>(work: (em: any) => Promise<T>): Promise<T>;
  transaction<T>(isolationLevel: IsolationLevel, work: (em: any) => Promise<T>): Promise<T>;
}

/**
 * Runs `context` inside a TypeORM transaction, reusing the active one when nested.
 *
 * - Outermost call: opens a transaction on the root manager (BEGIN), commits when the
 *   callback resolves, rolls back when it throws, and releases the connection.
 * - Nested call (same async flow, same `storage`): passes the already-open
 *   transactional EntityManager to the callback, so all work joins the outer
 *   transaction. The outer call owns commit/rollback; `options` are ignored.
 *
 * @internal Shared by the TypeORM-based persistence contexts.
 */
export async function runInTypeormTransaction<R>(
  storage: AsyncLocalStorage<unknown>,
  getRootManager: () => Promise<TransactionalManager>,
  context: Context<any, R>,
  options?: TransactionOptions,
): Promise<R> {
  const active = storage.getStore();
  if (active) {
    return context(active);
  }

  const rootManager = await getRootManager();
  const work = (em: unknown) => storage.run(em, async () => context(em));

  return options?.isolationLevel
    ? rootManager.transaction(options.isolationLevel, work)
    : rootManager.transaction(work);
}
