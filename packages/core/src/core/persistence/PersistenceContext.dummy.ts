import { inject, injectable } from "inversify";
import type { IPersistenceContext, Context } from "./types.js";
import type { IDatabaseManagerFactory } from "../databasemanager/types.js";
import { INVERSITY_TYPES } from "../types/inversifyTypes.js";
import { frameworkLogger } from "../loggers/frameworkLogger.js";

/**
 * Dummy persistence context for testing without a real database.
 *
 * Returns empty results without executing actual transactions.
 */
@injectable()
class DummyPersistenceContext implements IPersistenceContext<unknown> {

    public constructor(
        @inject(INVERSITY_TYPES.DatabaseManagerFactory)
        entityManager: IDatabaseManagerFactory
    ) {
    }

    /**
     * Execute operations within a transaction context.
     * @typeParam R - The return type of the transaction
     * @param context - Function receiving the connection (unused in dummy)
     * @returns Empty object
     */
    async inTransaction<R>(context: Context<unknown, R>): Promise<R> {
        frameworkLogger().debug('Start dummy transaction')
        //TO DO: Start transaction and close it once done
        return {} as R
    }
}

export { DummyPersistenceContext }
