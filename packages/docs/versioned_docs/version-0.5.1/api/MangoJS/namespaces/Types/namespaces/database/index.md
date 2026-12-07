---
sidebar_label: database
---

# database

## Classes

### SetUpDatabaseAction

Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:6](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L6)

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

Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:12](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L12)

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

Defined in: [packages/core/src/core/databases/setup/SetUpDatabaseAction.ts:7](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/databases/setup/SetUpDatabaseAction.ts#L7)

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

Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:1](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L1)

#### Properties

##### collection

```ts
collection: string;
```

Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:3](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L3)

##### file

```ts
file: string;
```

Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:2](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L2)

##### key

```ts
key: string;
```

Defined in: [packages/core/src/core/types/database/SetUpDataBaseRecord.ts:4](https://github.com/theunionsquare/mangojs/blob/9f867308d977b2c9d0a530e6bac166c5b3647438/packages/core/src/core/types/database/SetUpDataBaseRecord.ts#L4)
