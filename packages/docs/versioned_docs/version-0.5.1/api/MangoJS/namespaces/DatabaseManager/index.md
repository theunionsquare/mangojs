---
sidebar_label: DatabaseManager
---

# DatabaseManager

Database connection factories (PostgreSQL, CockroachDB, MongoDB)

## Classes

### CockRoachDBManagerFactory

Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:36](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L36)

CockroachDB database manager factory using TypeORM.

Supports both URL-based and connection object configuration.

#### Example

```typescript
// URL-based connection
const factory = new CockRoachDBManagerFactory(
  { url: 'postgresql://user:pass@host:26257/db?sslmode=verify-full' },
  [UserEntity, OrderEntity]
);

// Connection object
const factory = new CockRoachDBManagerFactory(
  { host: 'localhost', port: 26257, username: 'root', database: 'mydb' },
  [UserEntity]
);
```

#### Implements

- [`IDatabaseManagerFactory`](#idatabasemanagerfactory)

#### Constructors

##### Constructor

```ts
new CockRoachDBManagerFactory(
   connection, 
   entities?, 
   synchronize?, 
   logging?): CockRoachDBManagerFactory;
```

Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:55](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L55)

###### Parameters

###### connection

`CockroachUrl` | `CockroachConnection`

###### entities?

`any`[] = `[]`

###### synchronize?

`boolean` = `true`

###### logging?

`boolean` = `false`

###### Returns

[`CockRoachDBManagerFactory`](#cockroachdbmanagerfactory)

#### Methods

##### dbConnection()

```ts
dbConnection(): void;
```

Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:67](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L67)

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

Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:69](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L69)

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

Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:115](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L115)

Get the current connection status.

###### Returns

`Promise`\<`boolean`\>

Connection status

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

***

### DummyDBManagerFactory

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:8](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L8)

Dummy database manager factory for testing purposes.

#### Implements

- [`IDatabaseManagerFactory`](#idatabasemanagerfactory)

#### Constructors

##### Constructor

```ts
new DummyDBManagerFactory(connection?): DummyDBManagerFactory;
```

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:11](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L11)

###### Parameters

###### connection?

`string` = `"dummy"`

###### Returns

[`DummyDBManagerFactory`](#dummydbmanagerfactory)

#### Methods

##### dbConnection()

```ts
dbConnection(): void;
```

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:17](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L17)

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

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:19](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L19)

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

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:23](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L23)

Get the current connection status.

###### Returns

`Promise`\<`boolean`\>

Connection status

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

***

### EmbeddedMongoDBManagerFactory

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:11](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L11)

Embedded MongoDB manager factory for testing purposes.

#### Implements

- [`IDatabaseManagerFactory`](#idatabasemanagerfactory)

#### Constructors

##### Constructor

```ts
new EmbeddedMongoDBManagerFactory(): EmbeddedMongoDBManagerFactory;
```

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:15](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L15)

###### Returns

[`EmbeddedMongoDBManagerFactory`](#embeddedmongodbmanagerfactory)

#### Methods

##### dbConnection()

```ts
dbConnection(): Promise<void>;
```

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:22](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L22)

Initialize the database connection.

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-5)

##### getConnection()

```ts
getConnection(): Promise<any>;
```

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:30](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L30)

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

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:18](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L18)

Get the current connection status.

###### Returns

`void`

Connection status

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

***

### MongooseDBManagerFactory

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:14](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L14)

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

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:24](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L24)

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

##### dbConnection()

```ts
dbConnection(): void;
```

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:36](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L36)

Initialize the database connection.

###### Returns

`void`

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-5)

##### getConnection()

```ts
getConnection(): Promise<any>;
```

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:38](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L38)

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

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:60](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L60)

Get the current connection status.

###### Returns

`Promise`\<`string`\>

Connection status

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

***

### PostgresDBManagerFactory

Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:38](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L38)

PostgreSQL database manager factory using TypeORM.

Supports both URL-based and connection object configuration.

#### Example

```typescript
// URL-based connection
const factory = new PostgresDBManagerFactory(
  { url: 'postgresql://user:pass@host:5432/db' },
  [UserEntity, OrderEntity]
);

// Connection object
const factory = new PostgresDBManagerFactory(
  { host: 'localhost', port: 5432, username: 'postgres', database: 'mydb' },
  [UserEntity],
  true,  // synchronize
  true   // logging
);
```

#### Implements

- [`IDatabaseManagerFactory`](#idatabasemanagerfactory)

#### Constructors

##### Constructor

```ts
new PostgresDBManagerFactory(
   connection, 
   entities?, 
   synchronize?, 
   logging?): PostgresDBManagerFactory;
```

Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:62](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L62)

###### Parameters

###### connection

`PostgresUrl` | `PostgresConnection`

###### entities?

`any`[] = `[]`

###### synchronize?

`boolean` = `true`

###### logging?

`boolean` = `false`

###### Returns

[`PostgresDBManagerFactory`](#postgresdbmanagerfactory)

#### Methods

##### dbConnection()

```ts
dbConnection(): void;
```

Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:74](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L74)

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

Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:76](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L76)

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

Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:145](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L145)

Get the current connection status.

###### Returns

`Promise`\<`boolean`\>

Connection status

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

## Interfaces

### IDatabaseManagerFactory

Defined in: [packages/core/src/core/databasemanager/types.ts:5](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/types.ts#L5)

Interface for database manager factories.
Implementations provide database connection management for different database types.

#### Methods

##### dbConnection()

```ts
dbConnection(): void | Promise<void> | Promise<unknown>;
```

Defined in: [packages/core/src/core/databasemanager/types.ts:9](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/types.ts#L9)

Initialize the database connection.

###### Returns

`void` \| `Promise`\<`void`\> \| `Promise`\<`unknown`\>

##### getConnection()

```ts
getConnection(): Promise<unknown>;
```

Defined in: [packages/core/src/core/databasemanager/types.ts:15](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/types.ts#L15)

Get or create a database connection.

###### Returns

`Promise`\<`unknown`\>

The database connection/manager instance

##### getStatus()

```ts
getStatus(): unknown;
```

Defined in: [packages/core/src/core/databasemanager/types.ts:21](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databasemanager/types.ts#L21)

Get the current connection status.

###### Returns

`unknown`

Connection status
