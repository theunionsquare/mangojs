---
sidebar_label: database
---

# database

## Classes

<<<<<<< HEAD
### ~~SetUpDatabaseAction~~

Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L8)

Base class for database setup actions.

#### Deprecated

This class will be removed in a future version.

=======
### SetUpDatabaseAction

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Types/namespaces/database/index.md
Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L8)
========
Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L6)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Types/namespaces/database/index.md

Base class for database setup actions.

>>>>>>> origin/main
#### Constructors

##### Constructor

```ts
new SetUpDatabaseAction(): SetUpDatabaseAction;
```

###### Returns

[`SetUpDatabaseAction`](#setupdatabaseaction)

#### Methods

<<<<<<< HEAD
##### ~~onError()~~
=======
##### onError()
>>>>>>> origin/main

```ts
onError(err): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Types/namespaces/database/index.md
Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L14)
========
Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L12)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Types/namespaces/database/index.md
>>>>>>> origin/main

###### Parameters

###### err

`Error`

###### Returns

`void`

<<<<<<< HEAD
##### ~~onFileContent()~~
=======
##### onFileContent()
>>>>>>> origin/main

```ts
onFileContent(
   file, 
   content, 
   dropBeforeInsert): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Types/namespaces/database/index.md
Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L9)
========
Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L7)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Types/namespaces/database/index.md
>>>>>>> origin/main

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

### SetUpDatabaseRecord

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:1](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L1)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Types/namespaces/database/index.md
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:1](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L1)
========
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:1](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L1)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Types/namespaces/database/index.md
>>>>>>> origin/main

#### Properties

##### collection

```ts
collection: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:3](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L3)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Types/namespaces/database/index.md
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:3](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L3)
========
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:3](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L3)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Types/namespaces/database/index.md
>>>>>>> origin/main

##### file

```ts
file: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:2](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L2)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Types/namespaces/database/index.md
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:2](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L2)
========
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:2](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L2)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Types/namespaces/database/index.md
>>>>>>> origin/main

##### key

```ts
key: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:4](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L4)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Types/namespaces/database/index.md
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:4](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L4)
========
Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:4](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L4)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Types/namespaces/database/index.md
>>>>>>> origin/main
