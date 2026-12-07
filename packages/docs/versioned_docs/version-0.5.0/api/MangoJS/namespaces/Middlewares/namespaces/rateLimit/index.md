---
sidebar_label: rateLimit
---

# rateLimit

## Interfaces

### RateLimitOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L12)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L12)
========
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/rateLimit.ts#L13)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
>>>>>>> origin/main

Configuration for a MangoJS rate limiter.

#### Properties

##### keyGenerator()?

```ts
optional keyGenerator: (req) => string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L23)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L23)
========
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:24](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/rateLimit.ts#L24)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
>>>>>>> origin/main

Derives the bucket key for a request. Defaults to the client IP.
Combine the IP with an account identifier (email, user id) so a single
shared IP isn't globally locked out while per-account attempts still
stay capped.

###### Parameters

###### req

`Request`

###### Returns

`string`

##### limit

```ts
limit: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L16)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L16)
========
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:17](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/rateLimit.ts#L17)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
>>>>>>> origin/main

Maximum number of requests allowed per window, per key.

##### redis?

```ts
optional redis: RedisConfig;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L32)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L32)
========
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:33](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/rateLimit.ts#L33)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
>>>>>>> origin/main

Redis connection to share the limit across every instance of a
service. Omit to fall back to an in-memory store (per-process only).

##### skipFailedRequests?

```ts
optional skipFailedRequests: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L25)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L25)
========
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:26](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/rateLimit.ts#L26)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
>>>>>>> origin/main

Only count failed (\>=400) responses toward the limit.

##### skipSuccessfulRequests?

```ts
optional skipSuccessfulRequests: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L27)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L27)
========
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:28](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/rateLimit.ts#L28)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
>>>>>>> origin/main

Only count successful (\<400) responses toward the limit.

##### storeKeyPrefix?

```ts
optional storeKeyPrefix: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:34](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L34)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:34](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L34)
========
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:35](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/rateLimit.ts#L35)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
>>>>>>> origin/main

Namespaces the Redis keys when several limiters share one Redis instance.

##### windowMs

```ts
windowMs: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L14)
========
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/rateLimit.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
>>>>>>> origin/main

How long to remember requests, in milliseconds.

## Functions

### createRateLimiter()

```ts
function createRateLimiter(options): RequestHandler;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:126](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L126)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:126](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/rateLimit.ts#L126)
========
Defined in: [packages/core/src/core/middlewares/rateLimit.ts:128](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/rateLimit.ts#L128)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/rateLimit/index.md
>>>>>>> origin/main

Creates a rate-limiting Express middleware with MangoJS's standard error
response shape (via `Errors.errorHandler`, so a 429 looks like every
other API error). Use it directly with `.expressUse(...)` for an
app-wide limit, or via the `@RateLimit` decorator for a single route.

#### Parameters

##### options

[`RateLimitOptions`](#ratelimitoptions)

#### Returns

`RequestHandler`

#### Examples

```ts
// App-wide, in-memory
new ServerBuilder().expressUse(
  Middlewares.rateLimit.createRateLimiter({ windowMs: 15 * 60_000, limit: 100 }),
);
```

```ts
// Per-route, keyed by account, shared across instances via Redis
class AuthController {
  @Post("/login")
  @RateLimit({
    windowMs: 15 * 60_000,
    limit: 10,
    skipSuccessfulRequests: true,
    keyGenerator: (req) => `${req.ip}:${req.body.email}`,
    redis: { host: "localhost", port: 6379 },
    storeKeyPrefix: "auth-login",
  })
  public async login() { ... }
}
```
