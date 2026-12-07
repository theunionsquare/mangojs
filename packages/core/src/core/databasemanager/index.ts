/**
 * @module DatabaseManager
 * @description Database connection management factories for different database types.
 */

// Interface
export type { IDatabaseManagerFactory } from "./types.js";

// Active implementations
export { CockRoachDBManagerFactory } from "./cockroachdb/CockroachDBManagerFactory.js";
export { PostgresDBManagerFactory } from "./postgres/PostgresDBManagerFactory.js";

// Other implementations (Mongoose-based MongoDB, embedded MongoDB for dev/test, no-op)
export { DummyDBManagerFactory } from "./DummyDBManagerFactory.js";
export { MongooseDBManagerFactory } from "./MongooseDBManagerFactory.js";
export { EmbeddedMongoDBManagerFactory } from "./EmbeddedMongoDBManagerFactory.js";
