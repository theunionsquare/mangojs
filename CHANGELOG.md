# Changelog

All notable changes to `@theunionsquare/mangojs-core`. Format based on
[Keep a Changelog](https://keepachangelog.com/); versions follow SemVer (0.x: API may change).

## [Unreleased]

## [0.5.2] - 2026-12-07

### Upgrading from 0.5.1

Changed defaults, in order of impact:

1. **Routes deny by default** with `setUserAuthentication(true)`: undecorated routes return 401 to anonymous users. Add `@NoAuth()` to every public route (health, login, webhooks); `Utils.getRoutes(Controller)` lists routes still on the default (`auth: "default"`). Temporary escape hatch: `setUserAuthentication(true, { defaultRouteAccess: "public" })`.
2. **Auth errors are 401/403/503**, not `400 GENERIC-ERROR`: anonymous → 401 `AUTHENTICATION_REQUIRED` (or the strategy's code, e.g. `TOKEN_EXPIRED`), forbidden → 403 `NOT_AUTHORIZED`, identity provider down → 503 with `Retry-After`. Update clients that branched on 400.
3. **`synchronize` defaults to `false`** in `withPostgres()` / `withCockroachDB()`: run migrations, or pass `synchronize: true` for local development.
4. **Cookies are parsed by default** into `req.cookies` (string values only). `setCookieParser(false)` if you install your own parser.
5. **`withPostgres()` production options**: `ssl` (`true` or `{ ca, cert, key, rejectUnauthorized, servername }`), `pool: { max, min, idleTimeoutMs, connectionTimeoutMs }`, `statementTimeoutMs`, `applicationName`, `migrations`, `migrationsRun`, `migrationsTableName`, `namingStrategy`, `uuidExtension`, and `typeormOptions` for anything else (`parseInt8`, `installExtensions`, ...). URL connections default to TLS; connection objects do not, so set `ssl` there.
6. **Logs**: framework code no longer writes to `console`; output goes through the container's logger (`withCore({ logLevel })`). The startup route table is now `debug` lines.
7. `inTransaction()` is now a real transaction: only work through the `em` it passes is transactional.

### Changes

- `JWTStrategy`: configurable claim mapping. `claims: { id, userType, groups, permissions, email }` (claim name, dot path such as `realm_access.roles`, or a list tried in order), `defaultUserType`, and `mapClaims(payload)` for full control. An array `userType` claim gives its first string; a space-separated `scope` claim now fills `permissions` when `permissions`/`scopes` are absent. Defaults are unchanged otherwise.
- `JWTStrategy`: JWKS support. `jwksUri` (with RS*/ES* algorithms) instead of `publicKey`: keys are fetched with Node's `fetch`, cached (`jwks: { cacheTtlMs, cooldownMs, timeoutMs }`), selected by `kid`, and kept in use while the provider is down; with no cached key the request gets 503 `AUTH_PROVIDER_UNAVAILABLE`. No new dependency.
- Handbook: 11 pages imported from `@mangojs/core` and used `Auth.*`, `Containers.getContainer()`, lowercase `errors`/`utils` and non-exported root names; they now use `@theunionsquare/mangojs-core`, `Authentication`, `Container.ContainerRegistry`, `Errors`, `Utils`, `Types.api.Request`. These blocks are now type-checked, which found `ServerBuilder.useContainer()` (does not exist) in the auth example; the example's raw inversify container was also never seen by `middlewareAuthContext` and is replaced with `ContainerBuilder`. New page `guides/server-builder.context.md` (middleware order, request ID, cookies, raw body, auth status codes, rate limiting, shutdown). The package README names the handbook entry point (`handbook/index.context.md`).
- Decisions, no code change: (a) TypeORM connection objects (`{ host, ... }`) still default to no TLS, URL connections to TLS: object form is mostly local development, and production can set `ssl: true | { ca, rejectUnauthorized }` (0.5.2) or use a URL with `sslmode`. (b) No ESM migration runner is shipped: the TypeORM 1.x CLI works with the `-d` data-source file built by `postgresDataSourceOptions()`, verified against 1.1.4 (see the migrations guide).

- Fixed: scheduled tasks ignored dependency injection (`new TaskClass()`), so the handbook's `@inject()` task examples failed. `ScheduleRegistry` resolves tasks from a container (`setContainer()`); `ServerBuilder.setTasks()` uses the default container. Unbound task classes are bound to themselves as singletons.
- New `WorkerBuilder.setTasks()`: scheduled tasks in worker services, resolved from the worker's container, started by `run()` and stopped by `shutdown()`.
- New cross-instance task locking: `Scheduler.createRedisTaskLock(redisConfig | client)` with `ServerBuilder.setTaskLock()` / `WorkerBuilder.setTaskLock()` runs each tick on one instance (lock key = task + scheduled fire time). Per task: `@Schedule(cron, { lock: { ttlMs } })` or `lock: false`. Task failures are now logged.
- `WorkerBuilder`: new `onShutdown(hook)` and `setGracefulShutdown({ signals } | false)`; with `false`, `run()` installs no SIGTERM/SIGINT handlers. `shutdown()` now also stops scheduled tasks and runs the hooks before closing the container. Signal handling stays on by default.

- Redis: `RedisConfig` (queues, workers, rate limiter) and `QueueOptions` accept `url` (`redis://`, or `rediss://` for TLS), `username`, `tls` (`true` or TLS options; `false` to disable) and `options` (any ioredis option). `host` and `port` are now optional (default `localhost:6379`). New `Queue.toIORedisOptions(config)`. Log lines name the Redis target without credentials.
- `QueueClient.addJob` / `addBulk` pass every BullMQ `JobsOptions` field through (they kept only seven); `JobOptions` types `removeOnComplete/removeOnFail: { age, count }` and numeric `backoff`. New `QueueClient.upsertJobScheduler()` / `removeJobScheduler()` (repeatable jobs, one schedule across instances) and `addFlow()` (parent/child jobs).
- Fixed: `QueueClient.getJobStatus` could report a job `completed` with `returnValue: null` when it completed between loading the job and reading its state. It now reads the state first, then the job, and returns `null` for unknown jobs.
- `@QueueWorker` accepts classes whose constructors take parameters (the type only allowed `new (...args: unknown[])`), an options factory (`@QueueWorker('q', () => ({ concurrency: Number(process.env.N) }))`, called at registration), `limiter`, and any other BullMQ `WorkerOptions` (passed through). An `@injectable()` applied before it no longer throws. Handbook: removed `@injectable()` from `@QueueWorker` examples (above it, it throws "Cannot apply @injectable decorator multiple times").
- `createRateLimiter` accepts an existing ioredis client (`redis: client`, not closed by MangoJS), `onRedisError`, and `passOnStoreError`. Its Redis clients now always have an error listener (errors logged by class and code), so ioredis no longer reports unhandled error events.

- **Behaviour change** (auth status codes): `Errors.errorHandler` now answers auth-decorator denials with `403 NOT_AUTHORIZED` for authenticated users and `401 AUTHENTICATION_REQUIRED` for anonymous ones; both got `400 GENERIC-ERROR` before. `AuthenticationError` is mapped to its `statusCode` and `code`. Clients that branched on 400 for auth failures must handle 401/403.
- Strategies can set the HTTP status: an `AuthenticationError` thrown by a strategy is kept as `req.authFailure` (the request continues anonymously, so `@NoAuth` routes still work) and protected routes answer with its status, code and `Retry-After`. `AuthenticationError` gains an optional third argument `{ statusCode, retryAfter }` (also on `custom()`), and `AuthenticationError.unavailable(retryAfterSeconds?)` gives `503 AUTH_PROVIDER_UNAVAILABLE`.
- Fixed: the error envelope's `requestId` and `timestamp` were always empty (nothing set the headers `errorHandler` reads). `ServerBuilder` now installs a request-context middleware first: it sets `X-Request-Id` (a valid incoming one is reused; `setRequestContext({ trustIncomingRequestId: false })` to always generate) and `X-Request-Timestamp`, `req.requestId`, and an AsyncLocalStorage context: new `Utils.getRequestId()`, `Utils.getRequestContext()`, `Utils.runWithRequestContext()`. `LoggerPino` adds `requestId` to lines logged during a request. `Utils.LogRequest` reuses the request's ID instead of generating a second one. `setRequestContext(false)` disables it.
- **Behaviour change** (cookie parsing): `ServerBuilder` parses cookies into `req.cookies` by default (0.5.x installed no parser, so `BaseAuthStrategy.extractCookieToken` always returned null). Built in, no dependency; values are always strings (`j:` JSON cookies are not decoded into objects). `setCookieParser({ secret })` verifies signed cookies (`cookie-parser`-compatible) into `req.signedCookies`; `setCookieParser(false)` disables it. `extractCookieToken` now ignores non-string values.
- Webhooks: the global JSON parser keeps the unparsed body as `req.rawBody` (Buffer) for signature checks (Stripe, Meta, GitHub). New `setJsonBodyParser({ limit, rawBody })`, or `false` to install your own parsers.
- New `ServerBuilder.onShutdown(hook)`: hooks run during `shutdown()` after the HTTP server closes and before the container's connections close. New `getServer()` returns the server started by `run()`.

- **Breaking, security** (fail-closed routes): with `ServerBuilder.setUserAuthentication(true)`, a route with no auth decorator now requires an authenticated user; anonymous requests get `401` `AUTHENTICATION_REQUIRED` in the standard error envelope. Before, such routes were public. **Upgrade**: add `@NoAuth()` to every public route (health checks, login, webhooks), or pass `setUserAuthentication(true, { defaultRouteAccess: 'public' })` to keep the old behaviour while migrating. Routes with an auth decorator, and servers without user authentication, are unchanged. New `Middlewares.routeAuth.requireAuthentication` is the middleware applied.
- New `Utils.getRoutes(controller)`: each route's `method`, `path`, `fullPath`, `handlerName`, validator names and `auth` (`protected` | `public` | `default`), e.g. to assert in a test that no route is left on the default.
- Fixed: `@NoAuth()` on a method was overridden by `@ClassHasUserType` on its class (class decorators run after method decorators), so the "public" method still required the class's user type. `@NoAuth()` now marks the method and `@ClassHasUserType` skips it. **Behaviour change**: `@NoAuth()` no longer clears method-level auth decorators written below it; combining both keeps the route protected and logs a warning at startup.
- **Security** fixed: library code no longer writes to `console`. `AuthConfig.trackUnauthorized` printed `req.authContext` (user, claims) on every denied request when an `onUnauthorized` tracker was set, and `AuthConfig.configure` printed its options. Every framework log now goes through the default container's `LoggerFactory` (fallback before a container exists: pino named `mangojs`, level `MANGOJS_LOG_LEVEL` or `info`). Messages never include auth contexts, claims, tokens or raw error messages: errors are logged by class and code only (`AuthenticationError(TOKEN_INVALID)`). Audit logs (`enableAuditLog`) keep PASS/FAIL per validator but no longer include user types, groups or failure reasons; `[RequiresAccess]` per-request "checking"/"granted" lines moved to `debug`; `DummyProvider` no longer logs recipient and subject.
- The route table printed at startup (via `console-table-printer`, now removed from dependencies) is replaced by one `debug` line per route, showing its access (`protected`, `public`, `authenticated`), and an `info` summary. `MANGOJS_SILENT_ROUTES` is no longer needed; use the log level.
- Removed the unused duplicate `decorators/auth/core/authConfig.ts` and `authErrors.ts` (not exported).

- Graceful shutdown. New `ServerBuilder.shutdown({ timeoutMs })`: stops accepting connections, closes idle keep-alive sockets, stops scheduled tasks, waits for in-flight requests (force-closing after `timeoutMs`, default 10 s), then closes the default container's database pool and queue client and the rate-limit Redis clients. Every step is attempted; failures are rethrown as one `AggregateError`; repeated calls return the same promise. New opt-in `ServerBuilder.setGracefulShutdown({ timeoutMs?, signals? })` runs it on SIGTERM/SIGINT and exits (0, or 1 on error); a second signal exits immediately. `run()` now returns the `http.Server`.
- New `close()` on `PostgresDBManagerFactory`, `CockRoachDBManagerFactory`, `MongooseDBManagerFactory` and `DummyDBManagerFactory` (optional on `IDatabaseManagerFactory`, so custom factories still compile), `ContainerManager.close()` (closes the database factory and queue client bound in that container, not its parent's) and `Middlewares.rateLimit.closeRateLimitRedisClients()`. All are safe to call twice.
- `WorkerBuilder.shutdown()` now also closes the container's database factory and queue client. Its signal handlers run once per signal and exit 1 if shutdown fails.
- Handbook: the worker and scheduler examples registered their own SIGTERM/SIGINT handlers next to the ones `WorkerBuilder.run()` installs (double shutdown, racing `process.exit`); they now rely on the built-in handling or call `server.shutdown()`.
- Internal: TypeScript `lib` raised from ES2020 to ES2021 (for `AggregateError`; runtime requirement unchanged, Node >= 22).

- New `DatabaseManager.postgresDataSourceOptions(config)` / `cockroachDataSourceOptions(config)` and `getDataSourceOptions()` on both TypeORM factories: the exact DataSource options MangoJS connects with, for the TypeORM CLI's `-d` data-source file, so migrations no longer need a second, hand-copied config. Verified against the TypeORM 1.1.4 CLI.
- Handbook: the migrations guide is rewritten for TypeORM 1.x. It used 0.2-era syntax (`migration:generate -- -n Name`; 1.x requires a path and `-d <data-source>`) and an undefined `npm run typeorm` script. It now covers the shared `db.config.ts` + `data-source.ts` setup, package scripts, `--check` for CI, `migrationsRun`, and when `uuid_generate_v4()` (default `uuid-ossp`) vs `gen_random_uuid()` (`uuidExtension: "pgcrypto"`) is generated.

- `withPostgres()` / `withCockroachDB()` (and the factories' new 5th constructor argument) accept `ssl` (boolean or `{ ca, cert, key, rejectUnauthorized, servername }`), `pool` (`max`, `min`, `idleTimeoutMs`, `connectionTimeoutMs`), `statementTimeoutMs`, `applicationName`, `migrations`, `migrationsRun`, `migrationsTableName`, `namingStrategy`, `uuidExtension`, and `typeormOptions` for any other TypeORM DataSource option (applied last, `extra` merged; cannot change `type`, `entities` or the connection target). New exported types `types.database.TypeormDatabaseOptions`, `CockroachDatabaseOptions`, `TypeormSslOptions`, `TypeormPoolOptions`. `ssl` still defaults to `true` for URL connections (an `sslmode` in the URL wins), so no connection silently loses TLS.
- Fixed: `CockRoachDBManagerFactory` created a new DataSource (connection pool) on every `getConnection()`, so every transaction opened a new pool that was never closed. It now creates one and reuses it, like Postgres (shared `TypeormDBManagerFactory` base).
- **Behaviour change** (in 0.5.2 by decision): CockroachDB `timeTravelQueries` now defaults to `false` for connection-object configs too (it was `true`, which made TypeORM enable follower reads, so reads could be seconds stale). Opt in with `timeTravelQueries: true`.

- **Breaking** (shipped in 0.5.2 by decision): `synchronize` now defaults to `false` in `withPostgres()`, `withCockroachDB()` and the `PostgresDBManagerFactory` / `CockRoachDBManagerFactory` constructors. With `true`, TypeORM alters the schema on every connect and can drop columns or tables (e.g. on a column rename), which is unsafe in production. **Upgrade**: run migrations, or for local development pass `synchronize: true` explicitly; otherwise queries fail with `relation "..." does not exist` on a fresh database. When `synchronize: true`, a warning is logged once per factory.
- Fixed: CockroachDB ignored `synchronize` (always `true`) and `logging` (always `false`); both options are now honoured. Combined with the per-call DataSource of `CockRoachDBManagerFactory`, this meant the schema was synchronized on every transaction.

- **Security** fixed: database passwords leaked into logs and errors. Postgres and CockroachDB logged the full connection URL, password included, at `debug` (the default log level). Mongoose logged its URI at `info` on every startup and at `debug` on connect, and put it in the `ConnectionError` message on connection failure. Because `Errors.errorHandler` returns the message of non-`APIError` errors to the client, that error could also reach the HTTP response. All these sites now redact credentials (`user:***@host`, plus sensitive query parameters such as `password`, `sslpassword`, `sslkey`, `options`). The CockroachDB connection error no longer prints `[object Object]`. If you ran 0.5.1 or earlier with `debug` logs, or with MongoDB, consider rotating the database passwords that appear in retained logs.
- New `Utils.redactConnectionString(url)`: masks credentials in `postgres://`, `mongodb://`, `mongodb+srv://` (multi-host included) and libpq `key=value` connection strings, for your own logs.
- Fixed: `inTransaction()` on Postgres and CockroachDB did not open a database transaction; the callback ran on the shared connection, so an error left earlier writes committed, contradicting the handbook. It now runs in a real transaction (COMMIT on success, ROLLBACK and rethrow on error) and passes the transactional `EntityManager` to the callback. **Behaviour change**: only work done through that `em` is transactional, and each top-level call holds one pooled connection until it finishes.
- `inTransaction()` calls nested in the same async flow (e.g. a service method calling another service method) now join the outermost transaction instead of opening a separate one; concurrent requests never share a transaction.
- `inTransaction(cb, { isolationLevel })`: new optional `TransactionOptions` (`READ UNCOMMITTED` | `READ COMMITTED` | `REPEATABLE READ` | `SERIALIZABLE`), ignored on nested calls. Exported types `TransactionOptions`, `IsolationLevel` under `Persistence`.
- MongoDB's `inTransaction()` is unchanged and still does not open a transaction (now documented). CockroachDB `40001` serialization errors are not retried automatically.

## [0.5.1] - 2026-12-07

- Fixed (#84): the sources and tests of `create-mangojs`, `@theunionsquare/mangojs-mcp` and `@theunionsquare/eslint-plugin-mangojs` (and the evals scoring test) were never committed because the root `.gitignore` ignored every `*.js`. The blanket `*.js`, `*.d.ts`, `*.test.js` and `*.spec.js` rules are removed (stray compiler output next to `packages/core/src` stays ignored). New guard `scripts/check-package-files.mjs` (bin/main/exports exist, test globs match files) and a `clean-clone` CI job (install without ENOENT, `pnpm -r test`, eval reference run).
- New route decorators `@Patch`, `@Head` and `@Options` (and `Methods.PATCH/HEAD/OPTIONS`) (#87). `@Patch` works with `@Use`, auth and rate limiting like the other verbs. Express already answers HEAD from a `@Get` route, so `@Head` is only for custom handlers (declare it before the `@Get`); MangoJS has no CORS module, `@Options` is for custom handling. New eval task `partial-update-patch`.
- Root `docs/` folder with a redirect page and `.nojekyll` so the repository's GitHub Pages build (source: `/docs`) stops failing; it redirects to mangojs.tech/docs (#56).
- Handbook snippets that import from the package are now type-checked against the built API (`check:handbook-types`, ratchet; #58 child 6). It found and this release fixes documentation that used nonexistent APIs: `ServerBuilder`/`ContainerRegistry`/`AuthConfig`/`ScheduledTask` imported from the package root, `getLogger(name)`, `setControllers`/`registerControllers` (the API is `setRoutes`), `setContainer` on `ServerBuilder`, `server.start()`/`server.shutdown()` (use `build()` then `run()`), `setCheck(fn)` (takes `{ startCheck }`). `IPersistenceContext` now defaults its type parameter to `any`, so the documented `inTransaction(async (em: EntityManager) => ...)` compiles under `strict`.
- New private workspace package `@mangojs/evals` (#58, child 1): eval harness scoring an assistant's change on compile + layering + behaviour; 13 tasks, reference solutions pass 13/13. No assistant results yet (needs an API key and a decision on cost). The generated starter now reads `PORT`.
- `create-mangojs` gains per-file generators `mangojs-g controller|service|entity|worker <name>` (#58); the MCP `scaffold` tool now shares this code and supports `worker`.
- MCP server gains `validate_project` (#58); the layering check is shared with the ESLint plugin (`checkSource` export).
- Benchmark now also measures NestJS (Express adapter) (#58); about 0.9x MangoJS throughput on a hello endpoint in the documented run.
- New workspace package `create-mangojs` (#58, child 2): `npm create mangojs <dir>` scaffolds a layered service plus `CLAUDE.md`, `AGENTS.md` and `.cursor/rules` pointing at the packaged handbook. Verified: the generated project compiles strict against the packed core tarball and serves a request. Not published yet; `mangojs g ...` per-file generators are available as the MCP `scaffold` tool only.
- New workspace package `@theunionsquare/mangojs-mcp` (#58, child 3): MCP server with `list_handbook_topics`, `get_handbook_topic`, `get_api_surface` (reads `mangojs.manifest.json`) and `scaffold`. Not published yet.
- Optional integration tests against real Redis (`REDIS_URL`), MongoDB (`MONGO_URL`) and PostgreSQL (`PG_URL`), skipped when unset, plus an optional non-blocking `integration` CI job with service containers (#65). Fixed `test`/`test:coverage` globs to be quoted so Node expands them (the shell expansion silently narrowed the run as soon as `test/<dir>/*.test.ts` existed).
- New workspace package `@theunionsquare/eslint-plugin-mangojs` (#58, child 4): rule `mangojs/layering` enforces Controllers -> Services -> Entities on relative imports. Not published yet.
- Unit tests for `@QueueWorker`, `QueueClient` lifecycle and the database factories (#65); coverage gate raised to 69%.
- Benchmark now includes a plain Fastify reference (#58): about 3x MangoJS throughput on a hello endpoint, documented in `benchmark/README.md`. NestJS is still missing.
- Tests for routing/controllers, error wire format, JWT auth and the scheduler registry (#53); line-coverage gate (68%, ratchet upward) in `test:coverage`. Queue and database-manager tests tracked in #65.
- Fixed: stacking several `@Use` middlewares on one handler silently kept only the last; `JWTStrategy.verifyToken` now honours issuer, audience, clock tolerance and `ignoreExpiration` like `authenticate`; the route table is no longer printed when `MANGOJS_SILENT_ROUTES` or the node test runner is active (it corrupted test-runner output, the cause of the earlier flaky `uncaughtException`).
- Every optional peer is now smoke-tested (#54): the packed-tarball test asserts an actionable "install X" error for each absent peer (bullmq, swagger-ui-express, ioredis, mongoose, typeorm) and then installs all six at their declared ranges and checks they load (CJS `require` for bullmq/ioredis/mongoose/node-schedule/swagger-ui-express, `import()` for ESM-only typeorm 1.x), serve `/docs/`, and schedule. Fixed: a missing `mongoose`/`typeorm` was reported as "Can't connect" (and the Postgres/Cockroach path crashed on the logger lookup); it now throws the install hint.
- Published `.d.ts` files no longer import the optional peers' types (#57): `Queue.Job`/`JobProgress` and the scheduler job handle are local structural types, and `inTransaction` contexts/`getConnection()` of the Postgres, Cockroach and Mongoose classes are typed `any` (annotate your callback, e.g. `(em: EntityManager) => ...`, to keep full typing). A strict TypeScript consumer without the peers compiles without `skipLibCheck`. `@types/jsonwebtoken` moved to `devDependencies`.
- The package now compiles with `"strict": true` (no `noImplicitAny` / `strictPropertyInitialization` overrides) (#51). `IQueueWorkerHandler.onProgress` takes BullMQ's `JobProgress` (a superset of the previous `number | object`).

## [0.5.0] - 2026-12-05

Breaking release. 0.4.4 was never published; its fixes ship here (see "Fixes and tooling" below).

### Breaking: removal of deprecated exports (#17)

Removed (#17):

| Removed | Replacement |
|---|---|
| root `Databases`, `BaseRepository` | TypeORM repositories with `PostgresDBManagerFactory`/`CockRoachDBManagerFactory` |
| root `Mappers` | `BaseMapper` from `Utils` |
| root `IPersistenceContext`, `PersistenceContext2` (and `persistence/PersistenceContext`) | `Persistence.IPersistenceContext`, `MongoosePersistenceContext` |
| root `Request`/`Response`, `Types.v1` | `Types.api.Request` / `Types.api.Response` |
| `Clients` (`ClientAPI`) | use `axios` directly |
| `EmailServiceBrevo`, `EmailServiceDummy`, `IEmailService` | `BrevoProvider`/`DummyProvider` with `EmailServiceFactory`, `IEmailProvider` |
| `Errors.DecoratorErrors`, `Errors.utils` | `AuthorizationError`; native `instanceof Error` |
| `loggedMethod` decorator | the `Loggers` module |
| `ControllerInterface`, `ExpressDecoratorFunction`, `randomString` | decorators; Express types; `generateRandomString` |
| `INVERSITY_TYPES.AuthorizationContext` token | `INVERSITY_TYPES.AuthStrategyRegistry` |
| re-export shims (`Context.generics`, `IPersistenceContext`, `IQueueClient`, `queue/decorators`, `scheduler/schedule.decorator`, `IEmailProvider`) | the module `types.js` / `decorators/*` |

Also removed (#17): the `Types.enums.AuthUserType` enum (use plain strings; `RequiresAccess`, `ClassHasUserType` and `IAuthUser.userType` accept any string), `databases/` (`IRead`, `IWrite`, `BaseRepository`, `MongoSetUpDatabaseAction`), the `loggers/ILoggerFactory` shim.

Deprecations retracted: `INVERSITY_TYPES` (primary DI token export), `Types.apiResponses` (real error wire format), the Mongoose/Embedded/Dummy DB managers and `ContainerBuilder.withMongo` (MongoDB through Mongoose is the supported Mongo path), `SetUpDatabaseAction`. No `@deprecated` symbol remains in `src`.

Removed so far (#9): `MongoDBEntityManagerFactory` and the direct `mongodb` dependency. MongoDB is now accessed only through Mongoose, so a single driver is installed. Migration: use `MongooseDBManagerFactory`.

Changed (#10, slices 1-2): `bullmq`, `node-schedule`, `swagger-ui-express`, `typeorm`, `mongoose` and `ioredis` are now optional peer dependencies, loaded lazily with an actionable error. Install the ones you use (queues, `@Schedule`, Swagger UI, Postgres/Cockroach, MongoDB, Redis rate limiting). Apps that use `QueueClient`, `QueueManager` or `WorkerBuilder` must `npm install bullmq`; others no longer install it. Packed install of a minimal app: 110 packages / 22 MB (was ~250 / 126 MB). (Update: since #57 the declarations no longer import any peer types, so `skipLibCheck` is not needed.)

Open before removal: several handbook pages (database, queue, quick-start) still show `Databases.*`/`Mappers.*`; update them first.

### Fixes and tooling (formerly planned as 0.4.4)

#### Fixed
- `JWTStrategy` threw under ESM because it used `require()` (#6).
- `ScheduleRegistry`/`TaskRunner` threw `__dirname is not defined`; `task.worker.js` is now shipped (#6).
- Removed leftover debug logging of the JWT payload.

#### Changed
- `engines.node` is now `>=22` (#13).
- `typeorm` bumped to 1.x; removed unused dependencies (`passport`, `swagger-jsdoc`, `cookie-parser`, `cookie-session`, `dotenv`, `openapi-types`) (#7, #8).
- `exports` lists `types` first.

#### Added
- CI (Node 22/24), packed-tarball smoke test, `knip`, `publint`, `attw`.
