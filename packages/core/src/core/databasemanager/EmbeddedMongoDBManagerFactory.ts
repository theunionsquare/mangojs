import { injectable } from 'inversify'
import { IDatabaseManagerFactory } from './types.js'
import type mongoose from 'mongoose'
import { requireOptional } from '../utils/optionalDependency.js'
import { ConnectionError } from '../errors/databaseErrors.js'
import { frameworkLogger, describeError } from '../loggers/frameworkLogger.js'

/**
 * Embedded MongoDB manager factory for testing purposes.
 */
@injectable()
export class EmbeddedMongoDBManagerFactory implements IDatabaseManagerFactory {
    private _instance = 0
    private signature = 'EMBEDDED-MONGODB'

    constructor() {
        frameworkLogger().debug(`${this.signature}-CONSTRUCTOR`)
    }
    getStatus() {
        throw new Error('Method not implemented.')
    }

    async dbConnection(): Promise<void> {
        frameworkLogger().debug(`MONGOOSE-START-CONNECTION`)
        // const tingoDB = tingoDb().Db;
        // var db = new tingoDB("./tmp/embeddeddb/", {});

        // return this._mongooseConn;
    }

    async getConnection(): Promise<any> {
        const m = requireOptional<typeof mongoose>('mongoose', 'MongoDB support')
        try {
            frameworkLogger().debug(`${this.signature}-GET-CONNECTION`)
            const connection = await m.connect('')
            frameworkLogger().debug(`${this.signature}: connected`)
            return connection
        } catch (e) {
            throw new ConnectionError(`${this.signature}: connection failed (${describeError(e)})`)
        }
    }
}
