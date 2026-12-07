---
sidebar_label: requestContext
---

# requestContext

## Interfaces

### RequestContextOptions

Defined in: [packages/core/src/core/middlewares/requestContext.ts:6](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/requestContext.ts#L6)

Options for [createRequestContext](#createrequestcontext) and `ServerBuilder.setRequestContext`.

#### Properties

##### trustIncomingRequestId?

```ts
optional trustIncomingRequestId: boolean;
```

Defined in: [packages/core/src/core/middlewares/requestContext.ts:12](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/requestContext.ts#L12)

Reuse a valid incoming `X-Request-Id` (1-128 chars of `A-Z a-z 0-9 . _ : -`)
instead of generating one, so IDs from a gateway or caller carry through.
Default `true`. Invalid values are ignored and a new ID is generated.

## Functions

### createRequestContext()

```ts
function createRequestContext(options?): RequestHandler;
```

Defined in: [packages/core/src/core/middlewares/requestContext.ts:26](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/requestContext.ts#L26)

Middleware that gives each request an ID and timestamp:
sets `X-Request-Id` and `X-Request-Timestamp` response headers (read by
`Errors.errorHandler` for the error envelope), `req.requestId`,
`req.requestTime`, and runs the rest of the request inside an
AsyncLocalStorage context (`Utils.getRequestId()`).

`ServerBuilder` installs it first by default.

#### Parameters

##### options?

[`RequestContextOptions`](#requestcontextoptions) = `{}`

#### Returns

`RequestHandler`
