import { SetUpDatabaseRecord } from '../../types/database/SetUpDataBaseRecord.js'

/**
 * Base class for database setup actions.
 */
export class SetUpDatabaseAction {
    onFileContent(
        file: SetUpDatabaseRecord,
        content: string,
        dropBeforeInsert: boolean
    ) {}
    onError(err: Error) {}
}
