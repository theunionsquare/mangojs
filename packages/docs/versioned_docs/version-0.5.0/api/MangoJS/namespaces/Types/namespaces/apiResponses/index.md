---
sidebar_label: apiResponses
---

# apiResponses

Wire format of error responses (see apiResponses.ts).

## Interfaces

### Base

Defined in: [packages/core/src/core/types/apiResponses.ts:5](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L5)

Wire format of error responses produced by the error handler (`errorMessage`/`errorCode`).
Not the same shape as `api.ErrorResponse`; changing it would break clients, so it is kept.

#### Extended by

- [`Error`](#error)
- [`Success`](#success)

#### Properties

##### ok

```ts
ok: boolean;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L6)

##### requestId

```ts
requestId: string;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L8)

##### timestamp

```ts
timestamp: string;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L7)

***

### Error

Defined in: [packages/core/src/core/types/apiResponses.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L14)

Wire format used by the error handler.

#### Extends

- [`Base`](#base)

#### Properties

##### errorCode?

```ts
optional errorCode: string;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:16](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L16)

##### errorMessage?

```ts
optional errorMessage: string;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L15)

##### ok

```ts
ok: boolean;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L6)

###### Inherited from

[`Base`](#base).[`ok`](#ok)

##### requestId

```ts
requestId: string;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L8)

###### Inherited from

[`Base`](#base).[`requestId`](#requestid)

##### timestamp

```ts
timestamp: string;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L7)

###### Inherited from

[`Base`](#base).[`timestamp`](#timestamp)

***

### Success

Defined in: [packages/core/src/core/types/apiResponses.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L22)

Wire format used by the error handler.

#### Extends

- [`Base`](#base)

#### Type Parameters

##### D

`D`

#### Properties

##### data

```ts
data: D;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:23](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L23)

##### ok

```ts
ok: boolean;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L6)

###### Inherited from

[`Base`](#base).[`ok`](#ok)

##### requestId

```ts
requestId: string;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L8)

###### Inherited from

[`Base`](#base).[`requestId`](#requestid)

##### timestamp

```ts
timestamp: string;
```

Defined in: [packages/core/src/core/types/apiResponses.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/apiResponses.ts#L7)

###### Inherited from

[`Base`](#base).[`timestamp`](#timestamp)
