---
sidebar_label: Persistence
---

# Persistence

Transaction management for database operations

## Classes

### CockroachPersistenceContext

Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:20](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L20)

CockroachDB persistence context for transaction management.

Works with CockRoachDBManagerFactory (TypeORM). Every `inTransaction()` call runs
inside a real database transaction: committed when the callback resolves,
rolled back when it throws. Nested calls join the outermost transaction.

Note: CockroachDB may abort transactions with serialization errors (SQLSTATE
40001) under contention. These are not retried automatically; the error
propagates to the caller.

#### Implements

- [`IPersistenceContext`](#ipersistencecontext)\<`any`\>

#### Constructors

##### Constructor

```ts
new CockroachPersistenceContext(entityManager): CockroachPersistenceContext;
```

Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:24](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L24)

###### Parameters

###### entityManager

[`IDatabaseManagerFactory`](../DatabaseManager/index.md#idatabasemanagerfactory)

###### Returns

[`CockroachPersistenceContext`](#cockroachpersistencecontext)

#### Methods

##### inTransaction()

```ts
inTransaction<R>(context, options?): Promise<R>;
```

Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:45](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L45)

Execute operations within a database transaction.

Only work done through the `em` passed to the callback is part of the
transaction. If called while another `inTransaction()` is active in the same
async flow, the callback receives that transaction's EntityManager and
`options` are ignored.

###### Type Parameters

###### R

`R`

The return type of the transaction

###### Parameters

###### context

[`Context`](#context)\<`any`, `R`\>

Function receiving the transactional TypeORM EntityManager
  (annotate it, e.g. `async (em: EntityManager) => ...`, for full typing)

###### options?

[`TransactionOptions`](#transactionoptions)

Optional transaction settings (e.g. isolation level)

###### Returns

`Promise`\<`R`\>

Result of the callback, after commit

###### Implementation of

[`IPersistenceContext`](#ipersistencecontext).[`inTransaction`](#intransaction-4)

***

### DummyPersistenceContext

Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:13](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L13)

Dummy persistence context for testing without a real database.

Returns empty results without executing actual transactions.

#### Implements

- [`IPersistenceContext`](#ipersistencecontext)\<`unknown`\>

#### Constructors

##### Constructor

```ts
new DummyPersistenceContext(entityManager): DummyPersistenceContext;
```

Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:15](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L15)

###### Parameters

###### entityManager

[`IDatabaseManagerFactory`](../DatabaseManager/index.md#idatabasemanagerfactory)

###### Returns

[`DummyPersistenceContext`](#dummypersistencecontext)

#### Methods

##### inTransaction()

```ts
inTransaction<R>(context): Promise<R>;
```

Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:27](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L27)

Execute operations within a transaction context.

###### Type Parameters

###### R

`R`

The return type of the transaction

###### Parameters

###### context

[`Context`](#context)\<`unknown`, `R`\>

Function receiving the connection (unused in dummy)

###### Returns

`Promise`\<`R`\>

Empty object

###### Implementation of

[`IPersistenceContext`](#ipersistencecontext).[`inTransaction`](#intransaction-4)

***

### MongoosePersistenceContext

Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:15](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L15)

Mongoose persistence context for transaction management.

Works with MongooseDBManagerFactory to execute operations
within a Mongoose connection context.

#### Implements

- [`IPersistenceContext`](#ipersistencecontext)\<`any`\>

#### Constructors

##### Constructor

```ts
new MongoosePersistenceContext(entityManager): MongoosePersistenceContext;
```

Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:18](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L18)

###### Parameters

###### entityManager

[`IDatabaseManagerFactory`](../DatabaseManager/index.md#idatabasemanagerfactory)

###### Returns

[`MongoosePersistenceContext`](#mongoosepersistencecontext)

#### Methods

##### inTransaction()

```ts
inTransaction<R>(context): Promise<R>;
```

Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:31](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L31)

Execute operations within a transaction context.

###### Type Parameters

###### R

`R`

The return type of the transaction

###### Parameters

###### context

[`Context`](#context)\<`any`, `R`\>

Function receiving the mongoose Connection

###### Returns

`Promise`\<`R`\>

Result of the transaction

###### Implementation of

[`IPersistenceContext`](#ipersistencecontext).[`inTransaction`](#intransaction-4)

***

### PostgresPersistenceContext

Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:21](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L21)

PostgreSQL persistence context for transaction management.

Works with PostgresDBManagerFactory. Every `inTransaction()` call runs inside a
real database transaction: committed when the callback resolves, rolled back
when it throws. Nested calls join the outermost transaction.

#### Example

```ts
const result = await persistenceContext.inTransaction(async (em) => {
  return em.getRepository(User).find();
});
```

#### Implements

- [`IPersistenceContext`](#ipersistencecontext)\<`any`\>

#### Constructors

##### Constructor

```ts
new PostgresPersistenceContext(entityManager): PostgresPersistenceContext;
```

Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:25](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L25)

###### Parameters

###### entityManager

[`IDatabaseManagerFactory`](../DatabaseManager/index.md#idatabasemanagerfactory)

###### Returns

[`PostgresPersistenceContext`](#postgrespersistencecontext)

#### Methods

##### inTransaction()

```ts
inTransaction<R>(context, options?): Promise<R>;
```

Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:46](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L46)

Execute operations within a database transaction.

Only work done through the `em` passed to the callback is part of the
transaction. If called while another `inTransaction()` is active in the same
async flow, the callback receives that transaction's EntityManager and
`options` are ignored.

###### Type Parameters

###### R

`R`

The return type of the transaction

###### Parameters

###### context

[`Context`](#context)\<`any`, `R`\>

Function receiving the transactional TypeORM EntityManager
  (annotate it, e.g. `async (em: EntityManager) => ...`, for full typing)

###### options?

[`TransactionOptions`](#transactionoptions)

Optional transaction settings (e.g. isolation level)

###### Returns

`Promise`\<`R`\>

Result of the callback, after commit

###### Implementation of

[`IPersistenceContext`](#ipersistencecontext).[`inTransaction`](#intransaction-4)

## Interfaces

### IPersistenceContext

Defined in: [packages/core/src/core/persistence/types.ts:48](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/types.ts#L48)

Interface for persistence context implementations.
Provides transaction management for database operations.

#### Example

```ts
class MyPersistenceContext implements IPersistenceContext<EntityManager> {
  async inTransaction<R>(context: Context<EntityManager, R>): Promise<R> {
    const connection = await this.dbManager.getConnection();
    return context(connection);
  }
}
```

#### Type Parameters

##### T

`T` = `any`

The entity manager type (defaults to unknown for flexibility)

#### Methods

##### inTransaction()

```ts
inTransaction<R>(process, options?): Promise<R>;
```

Defined in: [packages/core/src/core/persistence/types.ts:60](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/types.ts#L60)

Executes operations within a transaction context.

SQL backends (Postgres, CockroachDB) commit when `process` resolves and roll
back when it throws; nested calls join the outer transaction.

###### Type Parameters

###### R

`R`

The return type of the transaction

###### Parameters

###### process

[`Context`](#context)\<`T`, `R`\>

Function receiving the connection/entity manager

###### options?

[`TransactionOptions`](#transactionoptions)

Optional transaction settings

###### Returns

`Promise`\<`R`\>

Result of the transaction

***

### TransactionOptions

Defined in: [packages/core/src/core/persistence/types.ts:29](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/types.ts#L29)

Options for `inTransaction()`. Backends that do not support an option ignore it.

#### Properties

##### isolationLevel?

```ts
optional isolationLevel: IsolationLevel;
```

Defined in: [packages/core/src/core/persistence/types.ts:31](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/types.ts#L31)

Isolation level for the transaction. Defaults to the database default. Ignored for nested calls.

## Type Aliases

### Context()

```ts
type Context<T, R> = (em) => R | Promise<R>;
```

Defined in: [packages/core/src/core/persistence/types.ts:15](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/types.ts#L15)

Context function type for transaction execution.
Receives an entity manager/connection and executes operations within it.

#### Type Parameters

##### T

`T`

The connection/entity manager type (e.g., mongoose.Connection, EntityManager)

##### R

`R` = `unknown`

The return type of the context function

#### Parameters

##### em

`T`

#### Returns

`R` \| `Promise`\<`R`\>

***

### IsolationLevel

```ts
type IsolationLevel = 
  | "READ UNCOMMITTED"
  | "READ COMMITTED"
  | "REPEATABLE READ"
  | "SERIALIZABLE";
```

Defined in: [packages/core/src/core/persistence/types.ts:20](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/persistence/types.ts#L20)

Transaction isolation levels (SQL standard names).
