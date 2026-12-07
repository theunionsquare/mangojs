---
sidebar_label: Container
---

# Container

Dependency injection container (Inversify)

## Classes

### ContainerBuilder

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:209](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L209)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:209](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L209)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:209](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L209)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:251](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L251)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:251](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L251)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:251](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L251)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:266](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L266)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:266](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L266)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:266](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L266)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:310](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L310)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:310](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L310)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:310](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L310)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:293](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L293)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:293](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L293)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:293](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L293)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:555](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L555)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:555](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L555)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:553](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L553)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Build and register the configured ContainerManager

###### Returns

[`ContainerManager`](#containermanager)

##### setAsDefault()

```ts
setAsDefault(): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:232](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L232)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:232](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L232)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:232](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L232)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Mark this container to be set as the default when built

###### Returns

`this`

##### useModule()

```ts
useModule(module): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:331](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L331)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:331](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L331)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:331](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L331)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:502](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L502)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:502](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L502)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:500](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L500)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:405](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L405)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:405](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L405)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:405](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L405)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:348](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L348)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:348](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L348)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:348](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L348)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:475](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L475)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:475](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L475)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:473](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L473)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Configure a dummy/in-memory database (useful for testing)

###### Returns

`this`

###### Example

```typescript
builder.withDummyDB()
```

<<<<<<< HEAD
##### ~~withMongoDB()~~
=======
##### withMongoDB()
>>>>>>> origin/main

```ts
withMongoDB(options): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:440](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L440)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:440](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L440)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:438](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L438)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Configure MongoDB database and persistence

###### Parameters

###### options

[`MongoDBOptions`](#mongodboptions)

###### Returns

`this`

<<<<<<< HEAD
###### Deprecated

MongoDB support is deprecated. Use PostgreSQL or CockroachDB instead.

=======
>>>>>>> origin/main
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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:372](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L372)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:372](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L372)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:372](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L372)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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
  synchronize: true
})
```

##### withQueueClient()

```ts
withQueueClient(options): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:533](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L533)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:533](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L533)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:531](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L531)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:225](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L225)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:225](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L225)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:225](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L225)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerManager.ts:19](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L19)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerManager.ts:19](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L19)
========
Defined in: [packages/core/src/core/container/ContainerManager.ts:19](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerManager.ts#L19)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerManager.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L23)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerManager.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L23)
========
Defined in: [packages/core/src/core/container/ContainerManager.ts:23](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerManager.ts#L23)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

###### Parameters

###### container

`Container`

###### name

`string`

###### Returns

[`ContainerManager`](#containermanager)

#### Methods

##### createChild()

```ts
createChild(childName): ContainerManager;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerManager.ts:66](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L66)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerManager.ts:66](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L66)
========
Defined in: [packages/core/src/core/container/ContainerManager.ts:66](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerManager.ts#L66)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerManager.ts:31](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L31)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerManager.ts:31](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L31)
========
Defined in: [packages/core/src/core/container/ContainerManager.ts:31](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerManager.ts#L31)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerManager.ts:45](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L45)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerManager.ts:45](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L45)
========
Defined in: [packages/core/src/core/container/ContainerManager.ts:45](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerManager.ts#L45)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerManager.ts:59](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L59)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerManager.ts:59](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L59)
========
Defined in: [packages/core/src/core/container/ContainerManager.ts:59](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerManager.ts#L59)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Get the container name

###### Returns

`string`

##### getRawContainer()

```ts
getRawContainer(): Container;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerManager.ts:52](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L52)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerManager.ts:52](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L52)
========
Defined in: [packages/core/src/core/container/ContainerManager.ts:52](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerManager.ts#L52)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Get the underlying Inversify container

###### Returns

`Container`

##### isBound()

```ts
isBound(serviceIdentifier): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerManager.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L38)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerManager.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerManager.ts#L38)
========
Defined in: [packages/core/src/core/container/ContainerManager.ts:38](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerManager.ts#L38)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Check if a service is bound

###### Parameters

###### serviceIdentifier

[`ServiceIdentifier`](#serviceidentifier)

###### Returns

`boolean`

## Interfaces

### CockroachDBOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:76](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L76)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:76](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L76)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:76](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L76)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Options for CockroachDB connection

#### Properties

##### connection

```ts
connection: CockroachUrl | CockroachConnection;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:77](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L77)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:77](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L77)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:77](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L77)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

##### entities

```ts
entities: any[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L78)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L78)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:78](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L78)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

##### logging?

```ts
optional logging: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:80](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L80)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:80](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L80)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:80](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L80)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

##### synchronize?

```ts
optional synchronize: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:79](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L79)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:79](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L79)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:79](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L79)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

***

### CoreOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:48](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L48)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:48](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L48)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:48](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L48)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Options for core module

#### Properties

##### loggerName?

```ts
optional loggerName: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:50](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L50)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:50](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L50)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:50](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L50)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Logger name (default: 'server')

##### logLevel?

```ts
optional logLevel: "error" | "debug" | "info" | "warn";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:52](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L52)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:52](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L52)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:52](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L52)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Log level (default: 'debug')

***

### MongoDBOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:58](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L58)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:58](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L58)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:58](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L58)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Options for MongoDB connection

#### Properties

##### databaseName

```ts
databaseName: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L60)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L60)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:60](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L60)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

##### uri

```ts
uri: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:59](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L59)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:59](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L59)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:59](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L59)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

***

### PostgresOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:66](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L66)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:66](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L66)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:66](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L66)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Options for Postgres connection

#### Properties

##### connection

```ts
connection: PostgresUrl | PostgresConnection;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:67](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L67)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:67](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L67)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:67](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L67)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

##### entities

```ts
entities: any[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:68](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L68)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:68](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L68)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:68](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L68)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

##### logging?

```ts
optional logging: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:70](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L70)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:70](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L70)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:70](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L70)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

##### synchronize?

```ts
optional synchronize: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L69)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L69)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:69](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L69)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

## Type Aliases

### ContainerModule()

```ts
type ContainerModule = (builder) => void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:100](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L100)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:100](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerBuilder.ts#L100)
========
Defined in: [packages/core/src/core/container/ContainerBuilder.ts:100](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerBuilder.ts#L100)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/types.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/types.ts#L8)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/types.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/types.ts#L8)
========
Defined in: [packages/core/src/core/container/types.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/types.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/container/ContainerRegistry.ts:104](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerRegistry.ts#L104)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Container/index.md
Defined in: [packages/core/src/core/container/ContainerRegistry.ts:104](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/container/ContainerRegistry.ts#L104)
========
Defined in: [packages/core/src/core/container/ContainerRegistry.ts:104](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/container/ContainerRegistry.ts#L104)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Container/index.md
>>>>>>> origin/main

Singleton instance
