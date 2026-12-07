---
sidebar_label: Errors
---

# Errors

Error types and handling

## Namespaces

- [DatabaseErrors](namespaces/DatabaseErrors/index.md)
<<<<<<< HEAD
- [~~DecoratorErrors~~](namespaces/DecoratorErrors/index.md)
- [~~utils~~](namespaces/utils/index.md)
=======
>>>>>>> origin/main

## Classes

### APIError

<<<<<<< HEAD
Defined in: [packages/core/src/core/errors/baseErrors.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Errors/index.md
Defined in: [packages/core/src/core/errors/baseErrors.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L9)
========
Defined in: [packages/core/src/core/errors/baseErrors.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/errors/baseErrors.ts#L9)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Errors/index.md
>>>>>>> origin/main

Base API error class for HTTP error responses.

#### Example

```typescript
throw new APIError(404, 'NOT_FOUND', 'Resource not found');
```

#### Extends

- `Error`

<<<<<<< HEAD
#### Extended by

- [`Unauthorized`](namespaces/DecoratorErrors/index.md#unauthorized)

=======
>>>>>>> origin/main
#### Constructors

##### Constructor

```ts
new APIError(
   statusCode, 
   errorCode, 
   errorMessage): APIError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/errors/baseErrors.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L15)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Errors/index.md
Defined in: [packages/core/src/core/errors/baseErrors.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L15)
========
Defined in: [packages/core/src/core/errors/baseErrors.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/errors/baseErrors.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Errors/index.md
>>>>>>> origin/main

###### Parameters

###### statusCode

`number`

###### errorCode

`string`

###### errorMessage

`string`

###### Returns

[`APIError`](#apierror)

###### Overrides

```ts
Error.constructor
```

#### Properties

##### errorCode

```ts
readonly errorCode: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/errors/baseErrors.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L11)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Errors/index.md
Defined in: [packages/core/src/core/errors/baseErrors.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L11)
========
Defined in: [packages/core/src/core/errors/baseErrors.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/errors/baseErrors.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Errors/index.md
>>>>>>> origin/main

##### errorMessage

```ts
readonly errorMessage: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/errors/baseErrors.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L12)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Errors/index.md
Defined in: [packages/core/src/core/errors/baseErrors.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L12)
========
Defined in: [packages/core/src/core/errors/baseErrors.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/errors/baseErrors.ts#L12)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Errors/index.md
>>>>>>> origin/main

##### errorName

```ts
readonly errorName: string = 'APIError';
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/errors/baseErrors.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L13)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Errors/index.md
Defined in: [packages/core/src/core/errors/baseErrors.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L13)
========
Defined in: [packages/core/src/core/errors/baseErrors.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/errors/baseErrors.ts#L13)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Errors/index.md
>>>>>>> origin/main

##### message

```ts
message: string;
```

Defined in: node\_modules/.pnpm/typescript@5.6.3/node\_modules/typescript/lib/lib.es5.d.ts:1077

###### Inherited from

```ts
Error.message
```

##### name

```ts
name: string;
```

Defined in: node\_modules/.pnpm/typescript@5.6.3/node\_modules/typescript/lib/lib.es5.d.ts:1076

###### Inherited from

```ts
Error.name
```

##### stack?

```ts
optional stack: string;
```

Defined in: node\_modules/.pnpm/typescript@5.6.3/node\_modules/typescript/lib/lib.es5.d.ts:1078

###### Inherited from

```ts
Error.stack
```

##### statusCode

```ts
readonly statusCode: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/errors/baseErrors.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L10)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Errors/index.md
Defined in: [packages/core/src/core/errors/baseErrors.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/baseErrors.ts#L10)
========
Defined in: [packages/core/src/core/errors/baseErrors.ts:10](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/errors/baseErrors.ts#L10)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Errors/index.md
>>>>>>> origin/main

##### stackTraceLimit

```ts
static stackTraceLimit: number;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/globals.d.ts:68
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/globals.d.ts:68
>>>>>>> origin/main

The `Error.stackTraceLimit` property specifies the number of stack frames
collected by a stack trace (whether generated by `new Error().stack` or
`Error.captureStackTrace(obj)`).

The default value is `10` but may be set to any valid JavaScript number. Changes
will affect any stack trace captured _after_ the value has been changed.

If set to a non-number value, or set to a negative number, stack traces will
not capture any frames.

###### Inherited from

```ts
Error.stackTraceLimit
```

#### Methods

##### captureStackTrace()

```ts
static captureStackTrace(targetObject, constructorOpt?): void;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/globals.d.ts:52
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/globals.d.ts:52
>>>>>>> origin/main

Creates a `.stack` property on `targetObject`, which when accessed returns
a string representing the location in the code at which
`Error.captureStackTrace()` was called.

```js
const myObject = {};
Error.captureStackTrace(myObject);
myObject.stack;  // Similar to `new Error().stack`
```

The first line of the trace will be prefixed with
`${myObject.name}: ${myObject.message}`.

The optional `constructorOpt` argument accepts a function. If given, all frames
above `constructorOpt`, including `constructorOpt`, will be omitted from the
generated stack trace.

The `constructorOpt` argument is useful for hiding implementation
details of error generation from the user. For instance:

```js
function a() {
  b();
}

function b() {
  c();
}

function c() {
  // Create an error without stack trace to avoid calculating the stack trace twice.
  const { stackTraceLimit } = Error;
  Error.stackTraceLimit = 0;
  const error = new Error();
  Error.stackTraceLimit = stackTraceLimit;

  // Capture the stack trace above function b
  Error.captureStackTrace(error, b); // Neither function c, nor b is included in the stack trace
  throw error;
}

a();
```

###### Parameters

###### targetObject

`object`

###### constructorOpt?

`Function`

###### Returns

`void`

###### Inherited from

```ts
Error.captureStackTrace
```

##### prepareStackTrace()

```ts
static prepareStackTrace(err, stackTraces): any;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/globals.d.ts:56
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/globals.d.ts:56
>>>>>>> origin/main

###### Parameters

###### err

`Error`

###### stackTraces

`CallSite`[]

###### Returns

`any`

###### See

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

###### Inherited from

```ts
Error.prepareStackTrace
```

***

### ConnectionError

<<<<<<< HEAD
Defined in: [packages/core/src/core/errors/databaseErrors.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/databaseErrors.ts#L5)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Errors/index.md
Defined in: [packages/core/src/core/errors/databaseErrors.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/databaseErrors.ts#L5)
========
Defined in: [packages/core/src/core/errors/databaseErrors.ts:5](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/errors/databaseErrors.ts#L5)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Errors/index.md
>>>>>>> origin/main

Database connection error.
Thrown when database connection fails.

#### Extends

- `Error`

#### Constructors

##### Constructor

```ts
new ConnectionError(message): ConnectionError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/errors/databaseErrors.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/databaseErrors.ts#L6)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Errors/index.md
Defined in: [packages/core/src/core/errors/databaseErrors.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/databaseErrors.ts#L6)
========
Defined in: [packages/core/src/core/errors/databaseErrors.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/errors/databaseErrors.ts#L6)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Errors/index.md
>>>>>>> origin/main

###### Parameters

###### message

`string`

###### Returns

[`ConnectionError`](#connectionerror)

###### Overrides

```ts
Error.constructor
```

#### Properties

##### message

```ts
message: string;
```

Defined in: node\_modules/.pnpm/typescript@5.6.3/node\_modules/typescript/lib/lib.es5.d.ts:1077

###### Inherited from

```ts
Error.message
```

##### name

```ts
name: string;
```

Defined in: node\_modules/.pnpm/typescript@5.6.3/node\_modules/typescript/lib/lib.es5.d.ts:1076

###### Inherited from

```ts
Error.name
```

##### stack?

```ts
optional stack: string;
```

Defined in: node\_modules/.pnpm/typescript@5.6.3/node\_modules/typescript/lib/lib.es5.d.ts:1078

###### Inherited from

```ts
Error.stack
```

##### stackTraceLimit

```ts
static stackTraceLimit: number;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/globals.d.ts:68
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/globals.d.ts:68
>>>>>>> origin/main

The `Error.stackTraceLimit` property specifies the number of stack frames
collected by a stack trace (whether generated by `new Error().stack` or
`Error.captureStackTrace(obj)`).

The default value is `10` but may be set to any valid JavaScript number. Changes
will affect any stack trace captured _after_ the value has been changed.

If set to a non-number value, or set to a negative number, stack traces will
not capture any frames.

###### Inherited from

```ts
Error.stackTraceLimit
```

#### Methods

##### captureStackTrace()

```ts
static captureStackTrace(targetObject, constructorOpt?): void;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/globals.d.ts:52
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/globals.d.ts:52
>>>>>>> origin/main

Creates a `.stack` property on `targetObject`, which when accessed returns
a string representing the location in the code at which
`Error.captureStackTrace()` was called.

```js
const myObject = {};
Error.captureStackTrace(myObject);
myObject.stack;  // Similar to `new Error().stack`
```

The first line of the trace will be prefixed with
`${myObject.name}: ${myObject.message}`.

The optional `constructorOpt` argument accepts a function. If given, all frames
above `constructorOpt`, including `constructorOpt`, will be omitted from the
generated stack trace.

The `constructorOpt` argument is useful for hiding implementation
details of error generation from the user. For instance:

```js
function a() {
  b();
}

function b() {
  c();
}

function c() {
  // Create an error without stack trace to avoid calculating the stack trace twice.
  const { stackTraceLimit } = Error;
  Error.stackTraceLimit = 0;
  const error = new Error();
  Error.stackTraceLimit = stackTraceLimit;

  // Capture the stack trace above function b
  Error.captureStackTrace(error, b); // Neither function c, nor b is included in the stack trace
  throw error;
}

a();
```

###### Parameters

###### targetObject

`object`

###### constructorOpt?

`Function`

###### Returns

`void`

###### Inherited from

```ts
Error.captureStackTrace
```

##### prepareStackTrace()

```ts
static prepareStackTrace(err, stackTraces): any;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/globals.d.ts:56
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/globals.d.ts:56
>>>>>>> origin/main

###### Parameters

###### err

`Error`

###### stackTraces

`CallSite`[]

###### Returns

`any`

###### See

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

###### Inherited from

```ts
Error.prepareStackTrace
```

## Functions

### errorHandler()

```ts
function errorHandler(res, error): Response<any, Record<string, any>>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/errors/errorHandler.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/errorHandler.ts#L21)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Errors/index.md
Defined in: [packages/core/src/core/errors/errorHandler.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/errors/errorHandler.ts#L21)
========
Defined in: [packages/core/src/core/errors/errorHandler.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/errors/errorHandler.ts#L21)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Errors/index.md
>>>>>>> origin/main

Express error handler that formats API error responses.

#### Parameters

##### res

`Response`

Express response object

##### error

`Error`

Error to handle

#### Returns

`Response`\<`any`, `Record`\<`string`, `any`\>\>

#### Example

```typescript
try {
  // ... operation
} catch (error) {
  errorHandler(res, error);
}
```
