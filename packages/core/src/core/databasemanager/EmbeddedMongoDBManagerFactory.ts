import { injectable } from 'inversify'
import { IDatabaseManagerFactory } from './types.js'
import type mongoose from 'mongoose'
import { requireOptional } from '../utils/optionalDependency.js'
import { ConnectionError } from '../errors/databaseErrors.js'

/**
 * Embedded MongoDB manager factory for testing purposes.
 */
@injectable()
export class EmbeddedMongoDBManagerFactory implements IDatabaseManagerFactory {
    private _instance = 0
    private signature = 'EMBEDDED-MONGODB'

    constructor() {
        console.log(`${this.signature}-CONSTRUCTOR`)
    }
    getStatus() {
        throw new Error('Method not implemented.')
    }

    async dbConnection(): Promise<void> {
        console.log(`MONGOOSE-START-CONNECTION`)
        // const tingoDB = tingoDb().Db;
        // var db = new tingoDB("./tmp/embeddeddb/", {});

        // return this._mongooseConn;
    }

    async getConnection(): Promise<any> {
        const m = requireOptional<typeof mongoose>('mongoose', 'MongoDB support')
        try {
            console.log(`${this.signature}-GET-CONNECTION`)
            const connection = await m.connect('')
            console.log(
                `${this.signature}:Successfully connected to ${'asdas'}`
            )
            return connection
        } catch (e) {
            throw new ConnectionError(`${JSON.stringify(e)}`)
        }
    }
}
