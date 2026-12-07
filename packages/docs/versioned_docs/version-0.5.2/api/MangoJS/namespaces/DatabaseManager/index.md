---
sidebar_label: DatabaseManager
---

# DatabaseManager

Database connection factories (PostgreSQL, CockroachDB, MongoDB)

## Classes

### CockRoachDBManagerFactory

Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:32](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L32)

CockroachDB database manager factory using TypeORM.

Supports both URL-based and connection object configuration. One DataSource
(connection pool) is created on first use and reused.

#### Example

```typescript
// URL-based connection
const factory = new CockRoachDBManagerFactory(
  { url: 'postgresql://user:pass@host:26257/db?sslmode=verify-full' },
  [UserEntity, OrderEntity]
);

// Connection object
const factory = new CockRoachDBManagerFactory(
  { host: 'localhost', port: 26257, username: 'root', password: '', database: 'mydb' },
  [UserEntity],
  true // synchronize: dev only, default false
);
```

#### Extends

- `TypeormDBManagerFactory`

#### Constructors

##### Constructor

```ts
new CockRoachDBManagerFactory(
   connection, 
   entities?, 
   synchronize?, 
   logging?, 
   options?): CockRoachDBManagerFactory;
```

Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:37](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L37)

###### Parameters

###### connection

`CockroachUrl` | `CockroachConnection`

###### entities?

`any`[] = `[]`

###### synchronize?

`boolean` = `false`

###### logging?

`boolean` = `false`

###### options?

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions) = `{}`

###### Returns

[`CockRoachDBManagerFactory`](#cockroachdbmanagerfactory)

###### Overrides

```ts
TypeormDBManagerFactory.constructor
```

#### Properties

##### driverType

```ts
protected readonly driverType: "cockroachdb";
```

Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:33](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L33)

TypeORM driver type.

###### Overrides

```ts
TypeormDBManagerFactory.driverType
```

##### logLabel

```ts
protected readonly logLabel: "COCKROACH" = "COCKROACH";
```

Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:34](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L34)

Prefix for log lines, e.g. "POSTGRES".

###### Overrides

```ts
TypeormDBManagerFactory.logLabel
```

#### Methods

##### close()

```ts
close(): Promise<void>;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:90](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L90)

Close the connection pool. Waits for an in-flight initialisation first.
Safe to call more than once; a later `getConnection()` connects again.

###### Returns

`Promise`\<`void`\>

###### Inherited from

```ts
TypeormDBManagerFactory.close
```

##### dbConnection()

```ts
dbConnection(): void;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:65](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L65)

Initialize the database connection.

###### Returns

`void`

###### Inherited from

```ts
TypeormDBManagerFactory.dbConnection
```

##### driverOptions()

```ts
protected driverOptions(): Record<string, unknown>;
```

Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:48](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L48)

Driver-specific DataSource options, merged before `typeormOptions`.

###### Returns

`Record`\<`string`, `unknown`\>

###### Overrides

```ts
TypeormDBManagerFactory.driverOptions
```

##### getConnection()

```ts
getConnection(): Promise<{
}>;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:67](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L67)

Get or create a database connection.

###### Returns

`Promise`\<\{
\}\>

The database connection/manager instance

###### Inherited from

```ts
TypeormDBManagerFactory.getConnection
```

##### getDataSourceOptions()

```ts
getDataSourceOptions(): Record<string, unknown>;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:107](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L107)

The TypeORM DataSource options this factory connects with. Pass them to
`new DataSource(...)` for the TypeORM CLI (migrations); see
`postgresDataSourceOptions` / `cockroachDataSourceOptions`.

###### Returns

`Record`\<`string`, `unknown`\>

###### Inherited from

```ts
TypeormDBManagerFactory.getDataSourceOptions
```

##### getStatus()

```ts
getStatus(): Promise<boolean>;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:82](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L82)

Get the current connection status.

###### Returns

`Promise`\<`boolean`\>

Connection status

###### Inherited from

```ts
TypeormDBManagerFactory.getStatus
```

***

### DummyDBManagerFactory

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:8](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L8)

Dummy database manager factory for testing purposes.

#### Implements

- [`IDatabaseManagerFactory`](#idatabasemanagerfactory)

#### Constructors

##### Constructor

```ts
new DummyDBManagerFactory(connection?): DummyDBManagerFactory;
```

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:11](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L11)

###### Parameters

###### connection?

`string` = `"dummy"`

###### Returns

[`DummyDBManagerFactory`](#dummydbmanagerfactory)

#### Methods

##### close()

```ts
close(): Promise<void>;
```

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:27](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L27)

Close the connection / pool. Safe to call more than once; a later
`getConnection()` connects again. Optional so custom factories keep compiling.

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`close`](#close-4)

##### dbConnection()

```ts
dbConnection(): void;
```

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:17](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L17)

Initialize the database connection.

###### Returns

`void`

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-5)

##### getConnection()

```ts
getConnection(): Promise<{
}>;
```

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:19](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L19)

Get or create a database connection.

###### Returns

`Promise`\<\{
\}\>

The database connection/manager instance

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-5)

##### getStatus()

```ts
getStatus(): Promise<boolean>;
```

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:23](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L23)

Get the current connection status.

###### Returns

`Promise`\<`boolean`\>

Connection status

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

***

### EmbeddedMongoDBManagerFactory

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:12](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L12)

Embedded MongoDB manager factory for testing purposes.

#### Implements

- [`IDatabaseManagerFactory`](#idatabasemanagerfactory)

#### Constructors

##### Constructor

```ts
new EmbeddedMongoDBManagerFactory(): EmbeddedMongoDBManagerFactory;
```

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:16](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L16)

###### Returns

[`EmbeddedMongoDBManagerFactory`](#embeddedmongodbmanagerfactory)

#### Methods

##### dbConnection()

```ts
dbConnection(): Promise<void>;
```

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:23](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L23)

Initialize the database connection.

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-5)

##### getConnection()

```ts
getConnection(): Promise<any>;
```

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:31](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L31)

Get or create a database connection.

###### Returns

`Promise`\<`any`\>

The database connection/manager instance

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-5)

##### getStatus()

```ts
getStatus(): void;
```

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:19](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L19)

Get the current connection status.

###### Returns

`void`

Connection status

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

***

### MongooseDBManagerFactory

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:15](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L15)

Mongoose database manager factory for MongoDB connections.

#### Implements

- [`IDatabaseManagerFactory`](#idatabasemanagerfactory)

#### Constructors

##### Constructor

```ts
new MongooseDBManagerFactory(
   mongoURI, 
   databaseName, 
   loggerFactory): MongooseDBManagerFactory;
```

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:27](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L27)

###### Parameters

###### mongoURI

`string`

###### databaseName

`string`

###### loggerFactory

[`ILoggerFactory`](../Loggers/index.md#iloggerfactory)

###### Returns

[`MongooseDBManagerFactory`](#mongoosedbmanagerfactory)

#### Methods

##### close()

```ts
close(): Promise<void>;
```

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:65](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L65)

Disconnect from MongoDB. Safe to call more than once.

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`close`](#close-4)

##### dbConnection()

```ts
dbConnection(): void;
```

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:39](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L39)

Initialize the database connection.

###### Returns

`void`

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-5)

##### getConnection()

```ts
getConnection(): Promise<any>;
```

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:41](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L41)

Get or create a database connection.

###### Returns

`Promise`\<`any`\>

The database connection/manager instance

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-5)

##### getStatus()

```ts
getStatus(): Promise<string>;
```

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:74](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L74)

Get the current connection status.

###### Returns

`Promise`\<`string`\>

Connection status

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

***

### PostgresDBManagerFactory

Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:34](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L34)

PostgreSQL database manager factory using TypeORM.

Supports both URL-based and connection object configuration. One DataSource
(connection pool) is created on first use and reused.

#### Example

```typescript
// URL-based connection
const factory = new PostgresDBManagerFactory(
  { url: 'postgresql://user:pass@host:5432/db' },
  [UserEntity, OrderEntity]
);

// Connection object, with pool and migrations
const factory = new PostgresDBManagerFactory(
  { host: 'localhost', port: 5432, username: 'postgres', password: 'secret', database: 'mydb' },
  [UserEntity],
  false, // synchronize: dev only, default false
  false, // logging
  { pool: { max: 20 }, migrations: ['dist/migrations/*.js'], migrationsRun: true }
);
```

#### Extends

- `TypeormDBManagerFactory`

#### Constructors

##### Constructor

```ts
new PostgresDBManagerFactory(
   connection, 
   entities?, 
   synchronize?, 
   logging?, 
   options?): PostgresDBManagerFactory;
```

Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:38](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L38)

###### Parameters

###### connection

`PostgresUrl` | `PostgresConnection`

###### entities?

`any`[] = `[]`

###### synchronize?

`boolean` = `false`

###### logging?

`boolean` = `false`

###### options?

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions) = `{}`

###### Returns

[`PostgresDBManagerFactory`](#postgresdbmanagerfactory)

###### Overrides

```ts
TypeormDBManagerFactory.constructor
```

#### Properties

##### driverType

```ts
protected readonly driverType: "postgres";
```

Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:35](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L35)

TypeORM driver type.

###### Overrides

```ts
TypeormDBManagerFactory.driverType
```

##### logLabel

```ts
protected readonly logLabel: "POSTGRES" = "POSTGRES";
```

Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:36](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L36)

Prefix for log lines, e.g. "POSTGRES".

###### Overrides

```ts
TypeormDBManagerFactory.logLabel
```

#### Methods

##### close()

```ts
close(): Promise<void>;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:90](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L90)

Close the connection pool. Waits for an in-flight initialisation first.
Safe to call more than once; a later `getConnection()` connects again.

###### Returns

`Promise`\<`void`\>

###### Inherited from

```ts
TypeormDBManagerFactory.close
```

##### dbConnection()

```ts
dbConnection(): void;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:65](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L65)

Initialize the database connection.

###### Returns

`void`

###### Inherited from

```ts
TypeormDBManagerFactory.dbConnection
```

##### driverOptions()

```ts
protected driverOptions(): Record<string, unknown>;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:52](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L52)

Driver-specific DataSource options, merged before `typeormOptions`.

###### Returns

`Record`\<`string`, `unknown`\>

###### Inherited from

```ts
TypeormDBManagerFactory.driverOptions
```

##### getConnection()

```ts
getConnection(): Promise<{
}>;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:67](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L67)

Get or create a database connection.

###### Returns

`Promise`\<\{
\}\>

The database connection/manager instance

###### Inherited from

```ts
TypeormDBManagerFactory.getConnection
```

##### getDataSourceOptions()

```ts
getDataSourceOptions(): Record<string, unknown>;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:107](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L107)

The TypeORM DataSource options this factory connects with. Pass them to
`new DataSource(...)` for the TypeORM CLI (migrations); see
`postgresDataSourceOptions` / `cockroachDataSourceOptions`.

###### Returns

`Record`\<`string`, `unknown`\>

###### Inherited from

```ts
TypeormDBManagerFactory.getDataSourceOptions
```

##### getStatus()

```ts
getStatus(): Promise<boolean>;
```

Defined in: [packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts:82](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/TypeormDBManagerFactory.ts#L82)

Get the current connection status.

###### Returns

`Promise`\<`boolean`\>

Connection status

###### Inherited from

```ts
TypeormDBManagerFactory.getStatus
```

## Interfaces

### IDatabaseManagerFactory

Defined in: [packages/core/src/core/databasemanager/types.ts:5](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/types.ts#L5)

Interface for database manager factories.
Implementations provide database connection management for different database types.

#### Methods

##### close()?

```ts
optional close(): Promise<void>;
```

Defined in: [packages/core/src/core/databasemanager/types.ts:27](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/types.ts#L27)

Close the connection / pool. Safe to call more than once; a later
`getConnection()` connects again. Optional so custom factories keep compiling.

###### Returns

`Promise`\<`void`\>

##### dbConnection()

```ts
dbConnection(): void | Promise<void> | Promise<unknown>;
```

Defined in: [packages/core/src/core/databasemanager/types.ts:9](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/types.ts#L9)

Initialize the database connection.

###### Returns

`void` \| `Promise`\<`void`\> \| `Promise`\<`unknown`\>

##### getConnection()

```ts
getConnection(): Promise<unknown>;
```

Defined in: [packages/core/src/core/databasemanager/types.ts:15](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/types.ts#L15)

Get or create a database connection.

###### Returns

`Promise`\<`unknown`\>

The database connection/manager instance

##### getStatus()

```ts
getStatus(): unknown;
```

Defined in: [packages/core/src/core/databasemanager/types.ts:21](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/types.ts#L21)

Get the current connection status.

###### Returns

`unknown`

Connection status

## Functions

### cockroachDataSourceOptions()

```ts
function cockroachDataSourceOptions(options): Record<string, unknown>;
```

Defined in: [packages/core/src/core/databasemanager/dataSourceOptions.ts:31](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/dataSourceOptions.ts#L31)

Same as `postgresDataSourceOptions`, for `ContainerBuilder.withCockroachDB()` configs.

#### Parameters

##### options

[`CockroachDBOptions`](../Container/index.md#cockroachdboptions)

#### Returns

`Record`\<`string`, `unknown`\>

***

### postgresDataSourceOptions()

```ts
function postgresDataSourceOptions(options): Record<string, unknown>;
```

Defined in: [packages/core/src/core/databasemanager/dataSourceOptions.ts:25](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databasemanager/dataSourceOptions.ts#L25)

TypeORM DataSource options for the same config you pass to
`ContainerBuilder.withPostgres()`. Use it to give the TypeORM CLI a
DataSource without duplicating the configuration.

Typed loosely so the published declarations do not import `typeorm`; pass the
result straight to `new DataSource(...)`.

#### Parameters

##### options

[`PostgresOptions`](../Container/index.md#postgresoptions)

#### Returns

`Record`\<`string`, `unknown`\>

#### Example

```typescript
// src/data-source.ts
import { DataSource, type DataSourceOptions } from "typeorm";
import { DatabaseManager } from "@theunionsquare/mangojs-core";
import { dbConfig } from "./db.config.js";

export default new DataSource(
  DatabaseManager.postgresDataSourceOptions(dbConfig) as DataSourceOptions,
);
```
