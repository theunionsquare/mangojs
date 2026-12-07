import { injectable } from 'inversify'
import { IDatabaseManagerFactory } from './types.js'

/**
 * Dummy database manager factory for testing purposes.
 */
@injectable()
export class DummyDBManagerFactory implements IDatabaseManagerFactory {
    private connection: string;

    constructor(
        connection: string = "dummy",
    ) {
        this.connection = connection
    }

    dbConnection(): void {}

    async getConnection(): Promise<{}> {
        return {}
    }

    async getStatus() {
        return true
    }

    async close(): Promise<void> {}
}
