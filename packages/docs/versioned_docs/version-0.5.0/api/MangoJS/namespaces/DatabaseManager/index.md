---
sidebar_label: DatabaseManager
---

# DatabaseManager

Database connection factories (PostgreSQL, CockroachDB, MongoDB)

## Classes

### CockRoachDBManagerFactory

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L36)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L36)
========
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:36](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L36)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:53](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L53)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:53](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L53)
========
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:55](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L55)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:65](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L65)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:65](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L65)
========
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:67](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L67)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Initialize the database connection.

###### Returns

`void`

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-6)
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-5)
>>>>>>> origin/main

##### getConnection()

```ts
getConnection(): Promise<{
}>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:67](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L67)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:67](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L67)
========
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:69](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L69)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get or create a database connection.

###### Returns

`Promise`\<\{
\}\>

The database connection/manager instance

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-6)
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-5)
>>>>>>> origin/main

##### getStatus()

```ts
getStatus(): Promise<boolean>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:111](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L111)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:111](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L111)
========
Defined in: [packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts:115](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/cockroachdb/CockroachDBManagerFactory.ts#L115)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get the current connection status.

###### Returns

`Promise`\<`boolean`\>

Connection status

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-6)

***

### ~~DummyDBManagerFactory~~

Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L11)

Dummy database manager factory for testing purposes.

#### Deprecated

This class will be removed in a future version.
Use PostgresDBManagerFactory or CockRoachDBManagerFactory instead.

=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

***

### DummyDBManagerFactory

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L11)
========
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md

Dummy database manager factory for testing purposes.

>>>>>>> origin/main
#### Implements

- [`IDatabaseManagerFactory`](#idatabasemanagerfactory)

#### Constructors

##### Constructor

```ts
new DummyDBManagerFactory(connection?): DummyDBManagerFactory;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L14)
========
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

###### Parameters

###### connection?

`string` = `"dummy"`

###### Returns

[`DummyDBManagerFactory`](#dummydbmanagerfactory)

#### Methods

<<<<<<< HEAD
##### ~~dbConnection()~~
=======
##### dbConnection()
>>>>>>> origin/main

```ts
dbConnection(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L20)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L20)
========
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:17](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L17)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Initialize the database connection.

###### Returns

`void`

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-6)

##### ~~getConnection()~~
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-5)

##### getConnection()
>>>>>>> origin/main

```ts
getConnection(): Promise<{
}>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L22)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L22)
========
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:19](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L19)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get or create a database connection.

###### Returns

`Promise`\<\{
\}\>

The database connection/manager instance

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-6)

##### ~~getStatus()~~
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-5)

##### getStatus()
>>>>>>> origin/main

```ts
getStatus(): Promise<boolean>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L26)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L26)
========
Defined in: [packages/core/src/core/databasemanager/DummyDBManagerFactory.ts:23](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/DummyDBManagerFactory.ts#L23)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get the current connection status.

###### Returns

`Promise`\<`boolean`\>

Connection status

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-6)

***

### ~~EmbeddedMongoDBManagerFactory~~

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L13)

Embedded MongoDB manager factory for testing purposes.

#### Deprecated

This class will be removed in a future version.
Use PostgresDBManagerFactory or CockRoachDBManagerFactory instead.

=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

***

### EmbeddedMongoDBManagerFactory

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L13)
========
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md

Embedded MongoDB manager factory for testing purposes.

>>>>>>> origin/main
#### Implements

- [`IDatabaseManagerFactory`](#idatabasemanagerfactory)

#### Constructors

##### Constructor

```ts
new EmbeddedMongoDBManagerFactory(): EmbeddedMongoDBManagerFactory;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L17)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L17)
========
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

###### Returns

[`EmbeddedMongoDBManagerFactory`](#embeddedmongodbmanagerfactory)

#### Methods

<<<<<<< HEAD
##### ~~dbConnection()~~
=======
##### dbConnection()
>>>>>>> origin/main

```ts
dbConnection(): Promise<void>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:24](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L24)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:24](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L24)
========
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L22)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Initialize the database connection.

###### Returns

`Promise`\<`void`\>

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-6)

##### ~~getConnection()~~

```ts
getConnection(): Promise<__module>;
```

Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L32)
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-5)

##### getConnection()

```ts
getConnection(): Promise<any>;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L32)
========
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L30)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get or create a database connection.

###### Returns

<<<<<<< HEAD
`Promise`\<`__module`\>
=======
`Promise`\<`any`\>
>>>>>>> origin/main

The database connection/manager instance

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-6)

##### ~~getStatus()~~
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-5)

##### getStatus()
>>>>>>> origin/main

```ts
getStatus(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L20)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L20)
========
Defined in: [packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts:18](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/EmbeddedMongoDBManagerFactory.ts#L18)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get the current connection status.

###### Returns

`void`

Connection status

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-6)

***

### ~~MongoDBEntityManagerFactory~~

=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)

***

### MongooseDBManagerFactory

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main
Defined in: [packages/core/src/core/databasemanager/MongoDBEntityManagerFactory.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongoDBEntityManagerFactory.ts#L13)

MongoDB native driver manager factory.

#### Deprecated

This class will be removed in a future version.
Use PostgresDBManagerFactory or CockRoachDBManagerFactory instead.

#### Implements

- [`IDatabaseManagerFactory`](#idatabasemanagerfactory)

#### Constructors

##### Constructor

```ts
new MongoDBEntityManagerFactory(): MongoDBEntityManagerFactory;
```

Defined in: [packages/core/src/core/databasemanager/MongoDBEntityManagerFactory.ts:19](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongoDBEntityManagerFactory.ts#L19)

###### Returns

[`MongoDBEntityManagerFactory`](#mongodbentitymanagerfactory)

#### Methods

##### ~~dbConnection()~~

```ts
dbConnection(): Promise<MongoClient>;
```

Defined in: [packages/core/src/core/databasemanager/MongoDBEntityManagerFactory.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongoDBEntityManagerFactory.ts#L30)

Initialize the database connection.

###### Returns

`Promise`\<`MongoClient`\>

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-6)

##### ~~getConnection()~~

```ts
getConnection(): Promise<MongoClient>;
```

Defined in: [packages/core/src/core/databasemanager/MongoDBEntityManagerFactory.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongoDBEntityManagerFactory.ts#L36)

Get or create a database connection.

###### Returns

`Promise`\<`MongoClient`\>

The database connection/manager instance

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-6)

##### ~~getStatus()~~

```ts
getStatus(): void;
```

Defined in: [packages/core/src/core/databasemanager/MongoDBEntityManagerFactory.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongoDBEntityManagerFactory.ts#L26)

Get the current connection status.

###### Returns

`void`

Connection status

###### Implementation of

[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-6)

***

### ~~MongooseDBManagerFactory~~

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L15)
<<<<<<< HEAD

Mongoose database manager factory for MongoDB connections.

#### Deprecated

This class will be removed in a future version.
Use PostgresDBManagerFactory or CockRoachDBManagerFactory instead.

=======
========
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L14)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md

Mongoose database manager factory for MongoDB connections.

>>>>>>> origin/main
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

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L25)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L25)
========
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:24](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L24)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
##### ~~dbConnection()~~
=======
##### dbConnection()
>>>>>>> origin/main

```ts
dbConnection(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L37)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L37)
========
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:36](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L36)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Initialize the database connection.

###### Returns

`void`

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-6)

##### ~~getConnection()~~

```ts
getConnection(): Promise<__module>;
```

Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L39)
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-5)

##### getConnection()

```ts
getConnection(): Promise<any>;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L39)
========
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:38](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L38)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get or create a database connection.

###### Returns

<<<<<<< HEAD
`Promise`\<`__module`\>
=======
`Promise`\<`any`\>
>>>>>>> origin/main

The database connection/manager instance

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-6)

##### ~~getStatus()~~
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-5)

##### getStatus()
>>>>>>> origin/main

```ts
getStatus(): Promise<string>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:59](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L59)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:59](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L59)
========
Defined in: [packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts:60](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/MongooseDBManagerFactory.ts#L60)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get the current connection status.

###### Returns

`Promise`\<`string`\>

Connection status

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-6)
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)
>>>>>>> origin/main

***

### PostgresDBManagerFactory

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L38)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L38)
========
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:38](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L38)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L60)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L60)
========
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:62](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L62)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:72](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L72)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:72](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L72)
========
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:74](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L74)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Initialize the database connection.

###### Returns

`void`

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-6)
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`dbConnection`](#dbconnection-5)
>>>>>>> origin/main

##### getConnection()

```ts
getConnection(): Promise<{
}>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:74](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L74)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:74](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L74)
========
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:76](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L76)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get or create a database connection.

###### Returns

`Promise`\<\{
\}\>

The database connection/manager instance

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-6)
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getConnection`](#getconnection-5)
>>>>>>> origin/main

##### getStatus()

```ts
getStatus(): Promise<boolean>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:140](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L140)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:140](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L140)
========
Defined in: [packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts:145](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/postgres/PostgresDBManagerFactory.ts#L145)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get the current connection status.

###### Returns

`Promise`\<`boolean`\>

Connection status

###### Implementation of

<<<<<<< HEAD
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-6)
=======
[`IDatabaseManagerFactory`](#idatabasemanagerfactory).[`getStatus`](#getstatus-5)
>>>>>>> origin/main

## Interfaces

### IDatabaseManagerFactory

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/types.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/types.ts#L5)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/types.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/types.ts#L5)
========
Defined in: [packages/core/src/core/databasemanager/types.ts:5](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/types.ts#L5)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Interface for database manager factories.
Implementations provide database connection management for different database types.

#### Methods

##### dbConnection()

```ts
dbConnection(): void | Promise<void> | Promise<unknown>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/types.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/types.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/types.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/types.ts#L9)
========
Defined in: [packages/core/src/core/databasemanager/types.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/types.ts#L9)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Initialize the database connection.

###### Returns

`void` \| `Promise`\<`void`\> \| `Promise`\<`unknown`\>

##### getConnection()

```ts
getConnection(): Promise<unknown>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/types.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/types.ts#L15)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/types.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/types.ts#L15)
========
Defined in: [packages/core/src/core/databasemanager/types.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/types.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get or create a database connection.

###### Returns

`Promise`\<`unknown`\>

The database connection/manager instance

##### getStatus()

```ts
getStatus(): unknown;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databasemanager/types.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/types.ts#L21)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/DatabaseManager/index.md
Defined in: [packages/core/src/core/databasemanager/types.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databasemanager/types.ts#L21)
========
Defined in: [packages/core/src/core/databasemanager/types.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databasemanager/types.ts#L21)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/DatabaseManager/index.md
>>>>>>> origin/main

Get the current connection status.

###### Returns

`unknown`

Connection status
