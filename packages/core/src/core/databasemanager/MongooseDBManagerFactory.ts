import { inject, injectable } from "inversify";
import { IDatabaseManagerFactory } from "./types.js";
import type mongoose from "mongoose";
import type { Mongoose } from "mongoose";
import { requireOptional } from "../utils/optionalDependency.js";
import { INVERSITY_TYPES } from "../types/inversifyTypes.js";
import { Loggers } from "../index.js";
import { ConnectionError } from "../errors/databaseErrors.js";
import { redactConnectionString } from "../utils/redact.js";

/**
 * Mongoose database manager factory for MongoDB connections.
 */
@injectable()
export class MongooseDBManagerFactory implements IDatabaseManagerFactory {
  private _instance = 0;
  private mongoURI: string;
  private databaseName: string;
  private connectOptions: mongoose.ConnectOptions = {
    // connectTimeoutMS: 1000,
    // serverSelectionTimeoutMS: 1000,
  };
  private logger;
  /** Mongoose instance returned by connect(), kept so close() can disconnect it. */
  private _connected: Mongoose | null = null;

  constructor(
    mongoURI: string,
    databaseName: string,
    @inject(INVERSITY_TYPES.LoggerFactory)
    loggerFactory: Loggers.ILoggerFactory
  ) {
    this.logger = loggerFactory.getLogger();
    this.logger.info({ mongoURI: redactConnectionString(mongoURI) }, "MONGOOSE-CONSTRUCTOR");
    this.mongoURI = mongoURI;
    this.databaseName = databaseName;
  }

  dbConnection(): void {}

  async getConnection(): Promise<any> {
    // Outside the try: a missing peer must surface as such, not as a connection failure
    const m = requireOptional<typeof mongoose>("mongoose", "MongoDB support");
    try {
      this.logger.debug(
        { mongoURI: redactConnectionString(this.mongoURI), mongoDB: this.databaseName },
        "MONGOOSE-START-CONNECTION"
      );
      const connection = await m.connect(
        `${this.mongoURI}/${this.databaseName}`,
        this.connectOptions
      );
      this.logger.debug("SUCCESSFULLY CONNECTED");
      this._connected = connection;

      return connection;
    } catch (e) {
      const message = `Can't connect to ${redactConnectionString(this.mongoURI)}/${this.databaseName}`;
      this.logger.error(message);
      throw new ConnectionError(message);
    }
  }

  /** Disconnect from MongoDB. Safe to call more than once. */
  async close(): Promise<void> {
    const connected = this._connected;
    this._connected = null;
    if (connected) {
      await connected.disconnect();
      this.logger.debug("MONGOOSE-CONNECTION-CLOSED");
    }
  }

  async getStatus() {
    const m = requireOptional<typeof mongoose>("mongoose", "MongoDB support");
    return m.STATES[m.connection.readyState];
  }
}
