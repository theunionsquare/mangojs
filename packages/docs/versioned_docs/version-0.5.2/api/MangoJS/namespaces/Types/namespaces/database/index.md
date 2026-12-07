---
sidebar_label: database
---

# database

## Classes

### SetUpDatabaseAction

Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:6](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L6)

Base class for database setup actions.

#### Constructors

##### Constructor

```ts
new SetUpDatabaseAction(): SetUpDatabaseAction;
```

###### Returns

[`SetUpDatabaseAction`](#setupdatabaseaction)

#### Methods

##### onError()

```ts
onError(err): void;
```

Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:12](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L12)

###### Parameters

###### err

`Error`

###### Returns

`void`

##### onFileContent()

```ts
onFileContent(
   file, 
   content, 
   dropBeforeInsert): void;
```

Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:7](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L7)

###### Parameters

###### file

[`SetUpDatabaseRecord`](#setupdatabaserecord)

###### content

`string`

###### dropBeforeInsert

`boolean`

###### Returns

`void`

## Interfaces

### CockroachDatabaseOptions

Defined in: [packages/core/src/core/types/database/typeorm.ts:71](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L71)

#### Extends

- [`TypeormDatabaseOptions`](#typeormdatabaseoptions)

#### Extended by

- [`CockroachDBOptions`](../../../Container/index.md#cockroachdboptions)

#### Properties

##### applicationName?

```ts
optional applicationName: string;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:53](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L53)

Reported to the server as `application_name` (visible in `pg_stat_activity`).

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`applicationName`](#applicationname-1)

##### logging?

```ts
optional logging: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:42](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L42)

TypeORM query logging. Default `false`.

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`logging`](#logging-1)

##### migrations?

```ts
optional migrations: (string | Function)[];
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:55](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L55)

Migration classes or glob paths, e.g. `["dist/migrations/*.js"]`.

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`migrations`](#migrations-1)

##### migrationsRun?

```ts
optional migrationsRun: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:57](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L57)

Run pending migrations on connect. Default `false`.

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`migrationsRun`](#migrationsrun-1)

##### migrationsTableName?

```ts
optional migrationsTableName: string;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:59](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L59)

Table that records applied migrations. TypeORM default: `migrations`.

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`migrationsTableName`](#migrationstablename-1)

##### namingStrategy?

```ts
optional namingStrategy: object;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:61](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L61)

A TypeORM `NamingStrategyInterface` instance, e.g. `new SnakeNamingStrategy()`.

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`namingStrategy`](#namingstrategy-1)

##### pool?

```ts
optional pool: TypeormPoolOptions;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:49](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L49)

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`pool`](#pool-1)

##### ssl?

```ts
optional ssl: boolean | TypeormSslOptions;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:48](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L48)

TLS. Default for a `url` connection: `true` (verify the server certificate);
an `sslmode` parameter in the URL takes precedence. Default for a
host/port connection: off.

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`ssl`](#ssl-1)

##### statementTimeoutMs?

```ts
optional statementTimeoutMs: number;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:51](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L51)

Abort any statement running longer than this, in ms (server-side `statement_timeout`).

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`statementTimeoutMs`](#statementtimeoutms-1)

##### synchronize?

```ts
optional synchronize: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:40](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L40)

Let TypeORM alter the schema to match the entities on connect.
Can drop columns/tables. Default `false`; use in development only and
migrations in production.

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`synchronize`](#synchronize-1)

##### timeTravelQueries?

```ts
optional timeTravelQueries: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:76](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L76)

Make read-only transactions use follower reads (`AS OF SYSTEM TIME`), so
reads can be a few seconds stale. Default `false`.

##### typeormOptions?

```ts
optional typeormOptions: Record<string, unknown>;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:68](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L68)

Any other TypeORM DataSource option, applied last (an `extra` object is
merged). Cannot change `type`, `entities` or the connection target.

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`typeormOptions`](#typeormoptions-1)

##### uuidExtension?

```ts
optional uuidExtension: "uuid-ossp" | "pgcrypto";
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:63](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L63)

Extension used for `uuid` primary keys. TypeORM default: `uuid-ossp`.

###### Inherited from

[`TypeormDatabaseOptions`](#typeormdatabaseoptions).[`uuidExtension`](#uuidextension-1)

***

### SetUpDatabaseRecord

Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:1](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L1)

#### Properties

##### collection

```ts
collection: string;
```

Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:3](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L3)

##### file

```ts
file: string;
```

Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:2](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L2)

##### key

```ts
key: string;
```

Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:4](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L4)

***

### TypeormDatabaseOptions

Defined in: [packages/core/src/core/types/database/typeorm.ts:34](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L34)

#### Extended by

- [`PostgresOptions`](../../../Container/index.md#postgresoptions)
- [`CockroachDatabaseOptions`](#cockroachdatabaseoptions)

#### Properties

##### applicationName?

```ts
optional applicationName: string;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:53](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L53)

Reported to the server as `application_name` (visible in `pg_stat_activity`).

##### logging?

```ts
optional logging: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:42](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L42)

TypeORM query logging. Default `false`.

##### migrations?

```ts
optional migrations: (string | Function)[];
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:55](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L55)

Migration classes or glob paths, e.g. `["dist/migrations/*.js"]`.

##### migrationsRun?

```ts
optional migrationsRun: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:57](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L57)

Run pending migrations on connect. Default `false`.

##### migrationsTableName?

```ts
optional migrationsTableName: string;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:59](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L59)

Table that records applied migrations. TypeORM default: `migrations`.

##### namingStrategy?

```ts
optional namingStrategy: object;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:61](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L61)

A TypeORM `NamingStrategyInterface` instance, e.g. `new SnakeNamingStrategy()`.

##### pool?

```ts
optional pool: TypeormPoolOptions;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:49](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L49)

##### ssl?

```ts
optional ssl: boolean | TypeormSslOptions;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:48](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L48)

TLS. Default for a `url` connection: `true` (verify the server certificate);
an `sslmode` parameter in the URL takes precedence. Default for a
host/port connection: off.

##### statementTimeoutMs?

```ts
optional statementTimeoutMs: number;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:51](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L51)

Abort any statement running longer than this, in ms (server-side `statement_timeout`).

##### synchronize?

```ts
optional synchronize: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:40](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L40)

Let TypeORM alter the schema to match the entities on connect.
Can drop columns/tables. Default `false`; use in development only and
migrations in production.

##### typeormOptions?

```ts
optional typeormOptions: Record<string, unknown>;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:68](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L68)

Any other TypeORM DataSource option, applied last (an `extra` object is
merged). Cannot change `type`, `entities` or the connection target.

##### uuidExtension?

```ts
optional uuidExtension: "uuid-ossp" | "pgcrypto";
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:63](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L63)

Extension used for `uuid` primary keys. TypeORM default: `uuid-ossp`.

***

### TypeormPoolOptions

Defined in: [packages/core/src/core/types/database/typeorm.ts:23](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L23)

Connection pool settings (node-postgres `Pool`).

#### Properties

##### connectionTimeoutMs?

```ts
optional connectionTimeoutMs: number;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:31](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L31)

Fail acquiring a new connection after this long, in ms (pg default: no timeout).

##### idleTimeoutMs?

```ts
optional idleTimeoutMs: number;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:29](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L29)

Close a connection idle for this long, in ms (pg default: 10000).

##### max?

```ts
optional max: number;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:25](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L25)

Maximum connections in the pool (pg default: 10).

##### min?

```ts
optional min: number;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:27](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L27)

Minimum idle connections kept open.

***

### TypeormSslOptions

Defined in: [packages/core/src/core/types/database/typeorm.ts:9](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L9)

TLS settings passed to the `pg` driver.

#### Properties

##### ca?

```ts
optional ca: string | Buffer | (string | Buffer)[];
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:11](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L11)

CA certificate(s), PEM.

##### cert?

```ts
optional cert: string | Buffer;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:13](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L13)

Client certificate, PEM.

##### key?

```ts
optional key: string | Buffer;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:15](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L15)

Client private key, PEM.

##### rejectUnauthorized?

```ts
optional rejectUnauthorized: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:17](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L17)

Verify the server certificate. Default `true`.

##### servername?

```ts
optional servername: string;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:19](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L19)

Server name for SNI / certificate check.
