---
sidebar_label: Container
---

# Container

Dependency injection container (Inversify)

## Classes

### ContainerBuilder

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:197](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L197)

Fluent builder for creating and configuring dependency injection containers.

Provides both framework presets (for common setups like databases, auth)
and generic binding methods (for application-specific classes).

#### Example

```typescript
// Default container (automatically set as default)
ContainerBuilder.create()
  .withCore()
  .withPostgres({ connection: { url: DATABASE_URL }, entities: [User, Order] })
  .withAuth([JWTStrategy, ApiKeyStrategy])
  .build();

// Named container (not default)
ContainerBuilder.create("test")
  .withCore()
  .withDummyDB()
  .build();

// Named container, explicitly set as default
ContainerBuilder.create("other")
  .withCore()
  .setAsDefault()
  .build();
```

#### Methods

##### bind()

```ts
bind<T>(identifier): BindingBuilder<T>;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:239](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L239)

Start a binding for a service identifier

###### Type Parameters

###### T

`T`

###### Parameters

###### identifier

[`ServiceIdentifier`](#serviceidentifier)\<`T`\>

###### Returns

`BindingBuilder`\<`T`\>

###### Example

```typescript
builder.bind(TYPES.UserService).to(UserService)
builder.bind(TYPES.Config).toValue(config)
builder.bind(TYPES.Factory).toFactory(() => new MyClass())
```

##### bindAll()

```ts
bindAll(bindings): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:254](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L254)

Bind multiple classes at once

###### Parameters

###### bindings

`Record`\<`string` \| `symbol`, `Newable`\<`any`\>\>

###### Returns

`this`

###### Example

```typescript
builder.bindAll({
  [TYPES.UserService]: UserService,
  [TYPES.OrderService]: OrderService,
})
```

##### bindAllTagged()

```ts
bindAllTagged<T>(tag, implementations): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:298](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L298)

Bind multiple tagged implementations at once

###### Type Parameters

###### T

`T`

###### Parameters

###### tag

`symbol`

###### implementations

`Newable`\<`T`\>[]

###### Returns

`this`

###### Example

```typescript
builder.bindAllTagged(AUTH_STRATEGY_TAG, [
  JWTStrategy,
  ApiKeyStrategy,
  SessionStrategy
])
```

##### bindTagged()

```ts
bindTagged<T>(tag, implementation): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:281](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L281)

Bind a tagged implementation (for multi-inject patterns)

###### Type Parameters

###### T

`T`

###### Parameters

###### tag

`symbol`

###### implementation

`Newable`\<`T`\>

###### Returns

`this`

###### Example

```typescript
builder
  .bindTagged(AUTH_STRATEGY_TAG, JWTStrategy)
  .bindTagged(AUTH_STRATEGY_TAG, ApiKeyStrategy)
```

##### build()

```ts
build(): ContainerManager;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:534](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L534)

Build and register the configured ContainerManager

###### Returns

[`ContainerManager`](#containermanager)

##### setAsDefault()

```ts
setAsDefault(): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:220](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L220)

Mark this container to be set as the default when built

###### Returns

`this`

##### useModule()

```ts
useModule(module): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:319](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L319)

Use a custom module to configure bindings

###### Parameters

###### module

[`ContainerModule`](#containermodule)

###### Returns

`this`

###### Example

```typescript
const PaymentModule: ContainerModule = (builder) => {
  builder
    .bind(TYPES.PaymentGateway).to(StripeGateway)
    .bind(TYPES.PaymentService).to(PaymentService);
};

builder.useModule(PaymentModule)
```

##### withAuth()

```ts
withAuth(strategies): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:488](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L488)

Configure authentication with strategies

Binds all provided strategies to the AUTH_STRATEGY_TAG for multi-inject,
then binds the AuthStrategyRegistry that collects them.

###### Parameters

###### strategies

`Newable`\<[`IAuthStrategy`](../Authentication/index.md#iauthstrategy)\>[]

###### Returns

`this`

###### Example

```typescript
builder.withAuth([JWTStrategy, ApiKeyStrategy])
```

##### withCockroachDB()

```ts
withCockroachDB(options): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:393](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L393)

Configure CockroachDB database and persistence

###### Parameters

###### options

[`CockroachDBOptions`](#cockroachdboptions)

###### Returns

`this`

###### Example

```typescript
builder.withCockroachDB({
  connection: { url: 'postgresql://user:pass@host:26257/db' },
  entities: [User, Order]
})
```

##### withCore()

```ts
withCore(options?): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:336](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L336)

Add core framework bindings (logger)

###### Parameters

###### options?

[`CoreOptions`](#coreoptions) = `{}`

###### Returns

`this`

###### Example

```typescript
builder.withCore({ loggerName: 'my-app', logLevel: 'info' })
```

##### withDummyDB()

```ts
withDummyDB(): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:461](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L461)

Configure a dummy/in-memory database (useful for testing)

###### Returns

`this`

###### Example

```typescript
builder.withDummyDB()
```

##### withMongoDB()

```ts
withMongoDB(options): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:426](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L426)

Configure MongoDB database and persistence

###### Parameters

###### options

[`MongoDBOptions`](#mongodboptions)

###### Returns

`this`

###### Example

```typescript
builder.withMongoDB({
  uri: 'mongodb://localhost:27017',
  databaseName: 'mydb'
})
```

##### withPostgres()

```ts
withPostgres(options): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:360](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L360)

Configure PostgreSQL database and persistence

###### Parameters

###### options

[`PostgresOptions`](#postgresoptions)

###### Returns

`this`

###### Example

```typescript
builder.withPostgres({
  connection: { url: 'postgresql://user:pass@host:5432/db' },
  entities: [User, Order],
  synchronize: true // dev only; default false
})
```

##### withQueueClient()

```ts
withQueueClient(options): this;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:519](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L519)

Configure QueueClient with Redis connection

###### Parameters

###### options

`QueueOptions`

###### Returns

`this`

###### Example

```typescript
builder.withQueueClient({
  host: 'localhost',
  port: 6379,
  password: 'secret',
  db: 0
})
```

##### create()

```ts
static create(name?, parent?): ContainerBuilder;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:213](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L213)

Create a new ContainerBuilder

###### Parameters

###### name?

`string`

Optional container name. If not provided, container becomes default.

###### parent?

[`ContainerManager`](#containermanager)

Optional parent container for hierarchical DI

###### Returns

[`ContainerBuilder`](#containerbuilder)

***

### ContainerManager

Defined in: [packages/core/src/core/container/ContainerManager.ts:20](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerManager.ts#L20)

Wrapper class for an Inversify container.

Provides a clean API for dependency injection operations on a single container.

#### Example

```typescript
// Get a service from the container
const service = containerManager.get<MyService>(TYPES.MyService);

// Check if a service is bound
if (containerManager.isBound(TYPES.MyService)) { ... }
```

#### Constructors

##### Constructor

```ts
new ContainerManager(container, name): ContainerManager;
```

Defined in: [packages/core/src/core/container/ContainerManager.ts:24](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerManager.ts#L24)

###### Parameters

###### container

`Container`

###### name

`string`

###### Returns

[`ContainerManager`](#containermanager)

#### Methods

##### close()

```ts
close(): Promise<void>;
```

Defined in: [packages/core/src/core/container/ContainerManager.ts:76](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerManager.ts#L76)

Close the connections this container owns: the database manager factory
(`withPostgres`, `withCockroachDB`, `withMongoDB`) and the queue client
(`withQueueClient`). Bindings inherited from a parent container are not
closed. Every resource is attempted; failures are rethrown together as an
AggregateError.

###### Returns

`Promise`\<`void`\>

###### Example

```typescript
await Container.ContainerRegistry.getDefault().close();
```

##### createChild()

```ts
createChild(childName): ContainerManager;
```

Defined in: [packages/core/src/core/container/ContainerManager.ts:83](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerManager.ts#L83)

Create a child container

###### Parameters

###### childName

`string`

###### Returns

[`ContainerManager`](#containermanager)

##### get()

```ts
get<T>(serviceIdentifier, options?): T;
```

Defined in: [packages/core/src/core/container/ContainerManager.ts:32](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerManager.ts#L32)

Get a service from this container

###### Type Parameters

###### T

`T`

###### Parameters

###### serviceIdentifier

[`ServiceIdentifier`](#serviceidentifier)\<`T`\>

###### options?

`GetOptions`

###### Returns

`T`

##### getAll()

```ts
getAll<T>(serviceIdentifier, options?): T[];
```

Defined in: [packages/core/src/core/container/ContainerManager.ts:46](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerManager.ts#L46)

Get all services bound to an identifier

###### Type Parameters

###### T

`T`

###### Parameters

###### serviceIdentifier

[`ServiceIdentifier`](#serviceidentifier)\<`T`\>

###### options?

`GetOptions`

###### Returns

`T`[]

##### getName()

```ts
getName(): string;
```

Defined in: [packages/core/src/core/container/ContainerManager.ts:60](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerManager.ts#L60)

Get the container name

###### Returns

`string`

##### getRawContainer()

```ts
getRawContainer(): Container;
```

Defined in: [packages/core/src/core/container/ContainerManager.ts:53](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerManager.ts#L53)

Get the underlying Inversify container

###### Returns

`Container`

##### isBound()

```ts
isBound(serviceIdentifier): boolean;
```

Defined in: [packages/core/src/core/container/ContainerManager.ts:39](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerManager.ts#L39)

Check if a service is bound

###### Parameters

###### serviceIdentifier

[`ServiceIdentifier`](#serviceidentifier)

###### Returns

`boolean`

## Interfaces

### CockroachDBOptions

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:75](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L75)

Options for CockroachDB connection

#### Extends

- [`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions)

#### Properties

##### applicationName?

```ts
optional applicationName: string;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:53](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L53)

Reported to the server as `application_name` (visible in `pg_stat_activity`).

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`applicationName`](../Types/namespaces/database/index.md#applicationname)

##### connection

```ts
connection: CockroachUrl | CockroachConnection;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:76](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L76)

##### entities

```ts
entities: any[];
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:77](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L77)

##### logging?

```ts
optional logging: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:42](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L42)

TypeORM query logging. Default `false`.

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`logging`](../Types/namespaces/database/index.md#logging)

##### migrations?

```ts
optional migrations: (string | Function)[];
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:55](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L55)

Migration classes or glob paths, e.g. `["dist/migrations/*.js"]`.

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`migrations`](../Types/namespaces/database/index.md#migrations)

##### migrationsRun?

```ts
optional migrationsRun: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:57](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L57)

Run pending migrations on connect. Default `false`.

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`migrationsRun`](../Types/namespaces/database/index.md#migrationsrun)

##### migrationsTableName?

```ts
optional migrationsTableName: string;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:59](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L59)

Table that records applied migrations. TypeORM default: `migrations`.

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`migrationsTableName`](../Types/namespaces/database/index.md#migrationstablename)

##### namingStrategy?

```ts
optional namingStrategy: object;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:61](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L61)

A TypeORM `NamingStrategyInterface` instance, e.g. `new SnakeNamingStrategy()`.

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`namingStrategy`](../Types/namespaces/database/index.md#namingstrategy)

##### pool?

```ts
optional pool: TypeormPoolOptions;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:49](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L49)

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`pool`](../Types/namespaces/database/index.md#pool)

##### ssl?

```ts
optional ssl: 
  | boolean
  | TypeormSslOptions;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:48](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L48)

TLS. Default for a `url` connection: `true` (verify the server certificate);
an `sslmode` parameter in the URL takes precedence. Default for a
host/port connection: off.

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`ssl`](../Types/namespaces/database/index.md#ssl)

##### statementTimeoutMs?

```ts
optional statementTimeoutMs: number;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:51](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L51)

Abort any statement running longer than this, in ms (server-side `statement_timeout`).

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`statementTimeoutMs`](../Types/namespaces/database/index.md#statementtimeoutms)

##### synchronize?

```ts
optional synchronize: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:40](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L40)

Let TypeORM alter the schema to match the entities on connect.
Can drop columns/tables. Default `false`; use in development only and
migrations in production.

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`synchronize`](../Types/namespaces/database/index.md#synchronize)

##### timeTravelQueries?

```ts
optional timeTravelQueries: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:76](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L76)

Make read-only transactions use follower reads (`AS OF SYSTEM TIME`), so
reads can be a few seconds stale. Default `false`.

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`timeTravelQueries`](../Types/namespaces/database/index.md#timetravelqueries)

##### typeormOptions?

```ts
optional typeormOptions: Record<string, unknown>;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:68](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L68)

Any other TypeORM DataSource option, applied last (an `extra` object is
merged). Cannot change `type`, `entities` or the connection target.

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`typeormOptions`](../Types/namespaces/database/index.md#typeormoptions)

##### uuidExtension?

```ts
optional uuidExtension: "uuid-ossp" | "pgcrypto";
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:63](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L63)

Extension used for `uuid` primary keys. TypeORM default: `uuid-ossp`.

###### Inherited from

[`CockroachDatabaseOptions`](../Types/namespaces/database/index.md#cockroachdatabaseoptions).[`uuidExtension`](../Types/namespaces/database/index.md#uuidextension)

***

### CoreOptions

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:49](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L49)

Options for core module

#### Properties

##### loggerName?

```ts
optional loggerName: string;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:51](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L51)

Logger name (default: 'server')

##### logLevel?

```ts
optional logLevel: "error" | "debug" | "info" | "warn";
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:53](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L53)

Log level (default: 'debug')

***

### MongoDBOptions

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:59](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L59)

Options for MongoDB connection

#### Properties

##### databaseName

```ts
databaseName: string;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:61](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L61)

##### uri

```ts
uri: string;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:60](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L60)

***

### PostgresOptions

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:67](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L67)

Options for Postgres connection

#### Extends

- [`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions)

#### Properties

##### applicationName?

```ts
optional applicationName: string;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:53](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L53)

Reported to the server as `application_name` (visible in `pg_stat_activity`).

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`applicationName`](../Types/namespaces/database/index.md#applicationname-1)

##### connection

```ts
connection: PostgresUrl | PostgresConnection;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:68](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L68)

##### entities

```ts
entities: any[];
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:69](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L69)

##### logging?

```ts
optional logging: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:42](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L42)

TypeORM query logging. Default `false`.

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`logging`](../Types/namespaces/database/index.md#logging-1)

##### migrations?

```ts
optional migrations: (string | Function)[];
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:55](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L55)

Migration classes or glob paths, e.g. `["dist/migrations/*.js"]`.

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`migrations`](../Types/namespaces/database/index.md#migrations-1)

##### migrationsRun?

```ts
optional migrationsRun: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:57](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L57)

Run pending migrations on connect. Default `false`.

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`migrationsRun`](../Types/namespaces/database/index.md#migrationsrun-1)

##### migrationsTableName?

```ts
optional migrationsTableName: string;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:59](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L59)

Table that records applied migrations. TypeORM default: `migrations`.

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`migrationsTableName`](../Types/namespaces/database/index.md#migrationstablename-1)

##### namingStrategy?

```ts
optional namingStrategy: object;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:61](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L61)

A TypeORM `NamingStrategyInterface` instance, e.g. `new SnakeNamingStrategy()`.

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`namingStrategy`](../Types/namespaces/database/index.md#namingstrategy-1)

##### pool?

```ts
optional pool: TypeormPoolOptions;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:49](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L49)

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`pool`](../Types/namespaces/database/index.md#pool-1)

##### ssl?

```ts
optional ssl: 
  | boolean
  | TypeormSslOptions;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:48](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L48)

TLS. Default for a `url` connection: `true` (verify the server certificate);
an `sslmode` parameter in the URL takes precedence. Default for a
host/port connection: off.

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`ssl`](../Types/namespaces/database/index.md#ssl-1)

##### statementTimeoutMs?

```ts
optional statementTimeoutMs: number;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:51](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L51)

Abort any statement running longer than this, in ms (server-side `statement_timeout`).

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`statementTimeoutMs`](../Types/namespaces/database/index.md#statementtimeoutms-1)

##### synchronize?

```ts
optional synchronize: boolean;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:40](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L40)

Let TypeORM alter the schema to match the entities on connect.
Can drop columns/tables. Default `false`; use in development only and
migrations in production.

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`synchronize`](../Types/namespaces/database/index.md#synchronize-1)

##### typeormOptions?

```ts
optional typeormOptions: Record<string, unknown>;
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:68](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L68)

Any other TypeORM DataSource option, applied last (an `extra` object is
merged). Cannot change `type`, `entities` or the connection target.

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`typeormOptions`](../Types/namespaces/database/index.md#typeormoptions-1)

##### uuidExtension?

```ts
optional uuidExtension: "uuid-ossp" | "pgcrypto";
```

Defined in: [packages/core/src/core/types/database/typeorm.ts:63](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/database/typeorm.ts#L63)

Extension used for `uuid` primary keys. TypeORM default: `uuid-ossp`.

###### Inherited from

[`TypeormDatabaseOptions`](../Types/namespaces/database/index.md#typeormdatabaseoptions).[`uuidExtension`](../Types/namespaces/database/index.md#uuidextension-1)

## Type Aliases

### ContainerModule()

```ts
type ContainerModule = (builder) => void;
```

Defined in: [packages/core/src/core/container/ContainerBuilder.ts:88](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerBuilder.ts#L88)

Container module function type

#### Parameters

##### builder

[`ContainerBuilder`](#containerbuilder)

#### Returns

`void`

***

### ServiceIdentifier

```ts
type ServiceIdentifier<TInstance> = 
  | string
  | symbol
  | Newable<TInstance>
| AbstractNewable<TInstance>;
```

Defined in: [packages/core/src/core/container/types.ts:8](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/types.ts#L8)

Service identifier for dependency injection.
Can be a string, symbol, constructor, or abstract constructor.

#### Type Parameters

##### TInstance

`TInstance` = `unknown`

The type of the service instance

## Variables

### ContainerRegistry

```ts
const ContainerRegistry: ContainerRegistryImpl;
```

Defined in: [packages/core/src/core/container/ContainerRegistry.ts:105](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/container/ContainerRegistry.ts#L105)

Singleton instance
