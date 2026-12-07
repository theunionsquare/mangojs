---
sidebar_label: Persistence
---

# Persistence

Transaction management for database operations

## Classes

### CockroachPersistenceContext

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L14)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L14)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

CockroachDB persistence context for transaction management.

Works with CockRoachDBManagerFactory to execute operations
within a transaction context.

#### Implements

<<<<<<< HEAD
- [`IPersistenceContext`](#ipersistencecontext)\<`mongoose.Connection`\>
=======
- [`IPersistenceContext`](#ipersistencecontext)\<`any`\>
>>>>>>> origin/main

#### Constructors

##### Constructor

```ts
new CockroachPersistenceContext(entityManager): CockroachPersistenceContext;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L17)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L17)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:17](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L17)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

###### Parameters

###### entityManager

[`IDatabaseManagerFactory`](../DatabaseManager/index.md#idatabasemanagerfactory)

###### Returns

[`CockroachPersistenceContext`](#cockroachpersistencecontext)

#### Methods

##### inTransaction()

```ts
inTransaction<R>(context): Promise<R>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L30)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L30)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.cockroach.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.cockroach.ts#L30)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

Execute operations within a transaction context.

###### Type Parameters

###### R

`R`

The return type of the transaction

###### Parameters

###### context

<<<<<<< HEAD
[`Context`](#context)\<`Connection`, `R`\>
=======
[`Context`](#context)\<`any`, `R`\>
>>>>>>> origin/main

Function receiving the mongoose Connection

###### Returns

`Promise`\<`R`\>

Result of the transaction

###### Implementation of

[`IPersistenceContext`](#ipersistencecontext).[`inTransaction`](#intransaction-4)

***

### DummyPersistenceContext

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L12)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L12)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L12)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

Dummy persistence context for testing without a real database.

Returns empty results without executing actual transactions.

#### Implements

- [`IPersistenceContext`](#ipersistencecontext)\<`unknown`\>

#### Constructors

##### Constructor

```ts
new DummyPersistenceContext(entityManager): DummyPersistenceContext;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L14)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L14)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L26)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L26)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.dummy.ts:26](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.dummy.ts#L26)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L14)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L14)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

Mongoose persistence context for transaction management.

Works with MongooseDBManagerFactory to execute operations
within a Mongoose connection context.

#### Implements

<<<<<<< HEAD
- [`IPersistenceContext`](#ipersistencecontext)\<`mongoose.Connection`\>
=======
- [`IPersistenceContext`](#ipersistencecontext)\<`any`\>
>>>>>>> origin/main

#### Constructors

##### Constructor

```ts
new MongoosePersistenceContext(entityManager): MongoosePersistenceContext;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L17)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L17)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:17](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L17)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L30)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L30)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.mongoose.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.mongoose.ts#L30)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

Execute operations within a transaction context.

###### Type Parameters

###### R

`R`

The return type of the transaction

###### Parameters

###### context

<<<<<<< HEAD
[`Context`](#context)\<`Connection`, `R`\>
=======
[`Context`](#context)\<`any`, `R`\>
>>>>>>> origin/main

Function receiving the mongoose Connection

###### Returns

`Promise`\<`R`\>

Result of the transaction

###### Implementation of

[`IPersistenceContext`](#ipersistencecontext).[`inTransaction`](#intransaction-4)

***

### PostgresPersistenceContext

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L20)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L20)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:20](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L20)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

PostgreSQL persistence context for transaction management.

Works with PostgresDBManagerFactory to execute operations
within a TypeORM EntityManager context.

#### Example

```ts
const result = await persistenceContext.inTransaction(async (em) => {
  return em.getRepository(User).find();
});
```

#### Implements

<<<<<<< HEAD
- [`IPersistenceContext`](#ipersistencecontext)\<`EntityManager`\>
=======
- [`IPersistenceContext`](#ipersistencecontext)\<`any`\>
>>>>>>> origin/main

#### Constructors

##### Constructor

```ts
new PostgresPersistenceContext(entityManager): PostgresPersistenceContext;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L23)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L23)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:23](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L23)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

###### Parameters

###### entityManager

[`IDatabaseManagerFactory`](../DatabaseManager/index.md#idatabasemanagerfactory)

###### Returns

[`PostgresPersistenceContext`](#postgrespersistencecontext)

#### Methods

##### inTransaction()

```ts
inTransaction<R>(context): Promise<R>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L36)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L36)
========
Defined in: [packages/core/src/core/persistence/PersistenceContext.postgres.ts:36](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/PersistenceContext.postgres.ts#L36)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

Execute operations within a transaction context.

###### Type Parameters

###### R

`R`

The return type of the transaction

###### Parameters

###### context

<<<<<<< HEAD
[`Context`](#context)\<`EntityManager`, `R`\>
=======
[`Context`](#context)\<`any`, `R`\>
>>>>>>> origin/main

Function receiving the EntityManager

###### Returns

`Promise`\<`R`\>

Result of the transaction

###### Implementation of

[`IPersistenceContext`](#ipersistencecontext).[`inTransaction`](#intransaction-4)

## Interfaces

### IPersistenceContext

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/types.ts:31](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/types.ts#L31)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/types.ts:31](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/types.ts#L31)
========
Defined in: [packages/core/src/core/persistence/types.ts:31](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/types.ts#L31)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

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

`T` = `unknown`

The entity manager type (defaults to unknown for flexibility)

#### Methods

##### inTransaction()

```ts
inTransaction<R>(process): Promise<R>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/types.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/types.ts#L38)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/types.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/types.ts#L38)
========
Defined in: [packages/core/src/core/persistence/types.ts:38](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/types.ts#L38)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

Executes operations within a transaction context.

###### Type Parameters

###### R

`R`

The return type of the transaction

###### Parameters

###### process

[`Context`](#context)\<`T`, `R`\>

Function receiving the connection/entity manager

###### Returns

`Promise`\<`R`\>

Result of the transaction

## Type Aliases

### Context()

```ts
type Context<T, R> = (em) => R | Promise<R>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/persistence/types.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/types.ts#L15)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Persistence/index.md
Defined in: [packages/core/src/core/persistence/types.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/persistence/types.ts#L15)
========
Defined in: [packages/core/src/core/persistence/types.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/persistence/types.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Persistence/index.md
>>>>>>> origin/main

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
<<<<<<< HEAD

## References

### ~~PersistenceContext2~~

Re-exports [PersistenceContext2](../../../index.md#persistencecontext2)
=======
>>>>>>> origin/main
