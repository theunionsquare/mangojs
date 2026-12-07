---
sidebar_label: rateLimit
---

# rateLimit

## Interfaces

### RateLimitOptions

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:15](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L15)

Configuration for a MangoJS rate limiter.

#### Properties

##### keyGenerator()?

```ts
optional keyGenerator: (req) => string;
```

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:26](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L26)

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

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:19](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L19)

Maximum number of requests allowed per window, per key.

##### onRedisError()?

```ts
optional onRedisError: (error) => void;
```

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:43](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L43)

Called on Redis client errors (connection lost, auth failure). Errors are
also logged (class and code only). Requests fail with 500 while Redis is
unreachable unless `passOnStoreError` is set.

###### Parameters

###### error

`Error`

###### Returns

`void`

##### passOnStoreError?

```ts
optional passOnStoreError: boolean;
```

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:45](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L45)

Let requests through (unlimited) when the Redis store fails. Default `false`.

##### redis?

```ts
optional redis: 
  | RedisClientLike
  | RedisConfig;
```

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:37](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L37)

Redis connection to share the limit across every instance of a
service: a [RedisConfig](../../../Queue/index.md#redisconfig) (`url` with `rediss://`, `tls`, `username`
supported) or an existing ioredis client you own (MangoJS does not close
it). Omit to fall back to an in-memory store (per-process only).

##### skipFailedRequests?

```ts
optional skipFailedRequests: boolean;
```

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:28](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L28)

Only count failed (\>=400) responses toward the limit.

##### skipSuccessfulRequests?

```ts
optional skipSuccessfulRequests: boolean;
```

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:30](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L30)

Only count successful (\<400) responses toward the limit.

##### storeKeyPrefix?

```ts
optional storeKeyPrefix: string;
```

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:47](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L47)

Namespaces the Redis keys when several limiters share one Redis instance.

##### windowMs

```ts
windowMs: number;
```

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:17](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L17)

How long to remember requests, in milliseconds.

## Functions

### closeRateLimitRedisClients()

```ts
function closeRateLimitRedisClients(): Promise<void>;
```

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:95](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L95)

Close the shared Redis clients created for Redis-backed rate limiting.
Called by `ServerBuilder.shutdown()`; safe to call more than once.

#### Returns

`Promise`\<`void`\>

***

### createRateLimiter()

```ts
function createRateLimiter(options): RequestHandler;
```

Defined in: [packages/core/src/core/middlewares/rateLimit.ts:173](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/rateLimit.ts#L173)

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
