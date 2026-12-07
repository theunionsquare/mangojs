---
sidebar_label: "ServerBuilder Options"
---

# ServerBuilder: Request Pipeline and Options

What `ServerBuilder.build()` installs, in order, and how to change each step.

---

## Middleware Order

| #   | Step                                   | Default | Change with                                 |
| --- | -------------------------------------- | ------- | ------------------------------------------- |
| 1   | Request context (ID, timestamp)        | on      | `setRequestContext(options \| false)`       |
| 2   | Security headers                       | on      | `setSecurityHeaders(options \| false)`      |
| 3   | Cookie parser (`req.cookies`)          | on      | `setCookieParser(options \| false)`         |
| 4   | JSON body parser (+ `req.rawBody`)     | on      | `setJsonBodyParser(options \| false)`       |
| 5   | Your `expressUse()` handlers           | -       | `expressUse(handler)`                       |
| 6   | Authentication (`req.authContext`)     | off     | `setUserAuthentication(true, options?)`     |
| 7   | Routes (`setRoutes`)                   | -       | -                                           |

---

## Request Context

Every request gets an ID and timestamp, sent as `X-Request-Id` / `X-Request-Timestamp`, used in the error envelope (`requestId`, `timestamp`) and available as `req.requestId`.

- A valid incoming `X-Request-Id` (1-128 chars of `A-Z a-z 0-9 . _ : -`) is reused. Disable with `setRequestContext({ trustIncomingRequestId: false })`.
- `Utils.getRequestId()` returns the ID anywhere in the request's async flow (services, repositories).
- The default pino logger (`withCore()`) adds `requestId` to every line logged during a request.

<!-- skip-check -->
```typescript
import { Utils } from "@theunionsquare/mangojs-core";

// In a service
logger.info({ requestId: Utils.getRequestId() }, "charging card");
```

---

## Cookies

`req.cookies` is parsed by default. Values are always **strings**: `j:` JSON cookies are not decoded (the `cookie-parser` package decodes them into objects).

<!-- skip-check -->
```typescript
new ServerBuilder().setCookieParser({ secret: process.env.COOKIE_SECRET! });
// Signed cookies -> req.signedCookies (false when the signature is wrong)
// res.cookie(name, value, { signed: true }) uses the first secret
```

In a custom strategy, read cookies with `this.extractCookieToken(req, name)`: it only returns non-empty strings.

---

## JSON Body and Webhooks

JSON bodies are parsed globally and the raw bytes are kept as `req.rawBody` (Buffer), so webhook signatures can be verified:

<!-- skip-check -->
```typescript
@Post("/webhooks/stripe")
@Decorators.auth.NoAuth()
async stripe(req: Request, res: Response) {
  const event = stripe.webhooks.constructEvent(
    (req as any).rawBody, req.headers["stripe-signature"] as string, secret,
  );
}
```

- `setJsonBodyParser({ limit: "1mb" })` raises the size limit (default `100kb`).
- `setJsonBodyParser({ rawBody: false })` stops keeping the raw body.
- `setJsonBodyParser(false)` removes the global parser; add your own, per path, with `expressUse()`.

---

## User Authentication

`setUserAuthentication(true)` runs the auth strategies on every request and makes routes **deny by default**: see [Auth Decorators: Default access](../decorators/auth.context.md#default-access-deny-unless-decorated).

Status codes from `Errors.errorHandler`:

| Situation                                              | Status | `errorCode`                 |
| ------------------------------------------------------ | ------ | --------------------------- |
| No credentials, route needs a user                     | 401    | `AUTHENTICATION_REQUIRED`   |
| Credentials rejected by a strategy (expired, invalid)  | 401    | the strategy's code         |
| Identity provider down (`AuthenticationError.unavailable(30)`) | 503 + `Retry-After: 30` | `AUTH_PROVIDER_UNAVAILABLE` |
| Authenticated, but a decorator denies access           | 403    | `NOT_AUTHORIZED`            |

---

## Rate Limiting

<!-- skip-check -->
```typescript
const limiter = Middlewares.rateLimit.createRateLimiter({
  windowMs: 60_000,
  limit: 100,
  redis: { url: process.env.REDIS_URL! },  // RedisConfig (rediss:// = TLS), or your own ioredis client
  onRedisError: (e) => metrics.increment("ratelimit.redis_error"),
  passOnStoreError: false,                 // true = let requests through while Redis is down
});
new ServerBuilder().expressUse(limiter);
```

Clients MangoJS creates are closed by `shutdown()`; a client you pass in is yours to close.

---

## Server and Shutdown

<!-- skip-check -->
```typescript
const builder = await new ServerBuilder()
  .setRoutes([UserController])
  .onShutdown(async () => wss.close())   // after HTTP closes, before DB closes
  .setGracefulShutdown({ timeoutMs: 10_000 })
  .build();

const server = builder.run();            // also builder.getServer()
const wss = new WebSocketServer({ server });

// Or own shutdown yourself (no setGracefulShutdown):
process.on("SIGTERM", () => builder.shutdown().finally(() => process.exit(0)));
```

`shutdown()`: stop accepting connections → stop scheduled tasks → wait for in-flight requests (force-close after `timeoutMs`) → run `onShutdown` hooks in order → close the default container (database, queue client) and rate-limit Redis clients. Failures are collected into one `AggregateError`.

---

## Related

- [Auth Decorators](../decorators/auth.context.md)
- [Error Handling](../common/error-handling.context.md)
- [Troubleshooting](./troubleshooting.context.md)
