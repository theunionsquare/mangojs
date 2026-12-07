---
sidebar_label: apiResponses
---

<<<<<<< HEAD
# ~~apiResponses~~

## Deprecated

Use `api` instead.

## Interfaces

### ~~Base~~

Defined in: [packages/core/src/core/types/apiResponses.ts:4](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L4)

#### Deprecated

Use types from './api/index.js' instead.
=======
# apiResponses

Wire format of error responses (see apiResponses.ts).

## Interfaces

### Base

Defined in: [packages/core/src/core/types/apiResponses.ts:5](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L5)

Wire format of error responses produced by the error handler (`errorMessage`/`errorCode`).
Not the same shape as `api.ErrorResponse`; changing it would break clients, so it is kept.
>>>>>>> origin/main

#### Extended by

- [`Error`](#error)
- [`Success`](#success)

#### Properties

<<<<<<< HEAD
##### ~~ok~~
=======
##### ok
>>>>>>> origin/main

```ts
ok: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L5)

##### ~~requestId~~
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L6)

##### requestId
>>>>>>> origin/main

```ts
requestId: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:7](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L7)

##### ~~timestamp~~
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L8)

##### timestamp
>>>>>>> origin/main

```ts
timestamp: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L6)

***

### ~~Error~~

Defined in: [packages/core/src/core/types/apiResponses.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L13)

#### Deprecated

Use types from './api/index.js' instead.
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L7)

***

### Error

Defined in: [packages/core/src/core/types/apiResponses.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L14)

Wire format used by the error handler.
>>>>>>> origin/main

#### Extends

- [`Base`](#base)

#### Properties

<<<<<<< HEAD
##### ~~errorCode?~~
=======
##### errorCode?
>>>>>>> origin/main

```ts
optional errorCode: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L15)

##### ~~errorMessage?~~
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:16](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L16)

##### errorMessage?
>>>>>>> origin/main

```ts
optional errorMessage: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L14)

##### ~~ok~~
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L15)

##### ok
>>>>>>> origin/main

```ts
ok: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L5)
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L6)
>>>>>>> origin/main

###### Inherited from

[`Base`](#base).[`ok`](#ok)

<<<<<<< HEAD
##### ~~requestId~~
=======
##### requestId
>>>>>>> origin/main

```ts
requestId: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:7](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L7)
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L8)
>>>>>>> origin/main

###### Inherited from

[`Base`](#base).[`requestId`](#requestid)

<<<<<<< HEAD
##### ~~timestamp~~
=======
##### timestamp
>>>>>>> origin/main

```ts
timestamp: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L6)
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L7)
>>>>>>> origin/main

###### Inherited from

[`Base`](#base).[`timestamp`](#timestamp)

***

<<<<<<< HEAD
### ~~Success~~

Defined in: [packages/core/src/core/types/apiResponses.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L21)

#### Deprecated

Use types from './api/index.js' instead.
=======
### Success

Defined in: [packages/core/src/core/types/apiResponses.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L22)

Wire format used by the error handler.
>>>>>>> origin/main

#### Extends

- [`Base`](#base)

#### Type Parameters

##### D

`D`

#### Properties

<<<<<<< HEAD
##### ~~data~~
=======
##### data
>>>>>>> origin/main

```ts
data: D;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L22)

##### ~~ok~~
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:23](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L23)

##### ok
>>>>>>> origin/main

```ts
ok: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L5)
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L6)
>>>>>>> origin/main

###### Inherited from

[`Base`](#base).[`ok`](#ok)

<<<<<<< HEAD
##### ~~requestId~~
=======
##### requestId
>>>>>>> origin/main

```ts
requestId: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:7](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L7)
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L8)
>>>>>>> origin/main

###### Inherited from

[`Base`](#base).[`requestId`](#requestid)

<<<<<<< HEAD
##### ~~timestamp~~
=======
##### timestamp
>>>>>>> origin/main

```ts
timestamp: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/apiResponses.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/apiResponses.ts#L6)
=======
Defined in: [packages/core/src/core/types/apiResponses.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L7)
>>>>>>> origin/main

###### Inherited from

[`Base`](#base).[`timestamp`](#timestamp)
