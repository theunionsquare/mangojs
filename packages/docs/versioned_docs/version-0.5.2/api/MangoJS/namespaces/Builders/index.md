---
sidebar_label: Builders
---

# Builders

Builder patterns

## Classes

### ServerBuilder

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:94](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L94)

ServerBuilder - Builder pattern for Express HTTP server configuration.

Provides a fluent API for configuring and starting an Express server
with support for routes, middleware, scheduled tasks, and Swagger documentation.

#### Examples

```typescript
const server = await new ServerBuilder()
  .setName('api-server')
  .setPort(3000)
  .setRoutes([UserController, ProductController])
  .setUserAuthentication(true)
  .enableSwagger(true)
  .setSwaggerSpec(swaggerSpec)
  .build()

server.run()
```

```typescript
// Graceful shutdown on SIGTERM / SIGINT (opt-in)
const server = await new ServerBuilder()
  .setRoutes([UserController])
  .setGracefulShutdown({ timeoutMs: 10_000 })
  .build()
server.run()
```

#### Constructors

##### Constructor

```ts
new ServerBuilder(): ServerBuilder;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:117](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L117)

###### Returns

[`ServerBuilder`](#serverbuilder)

#### Properties

##### express

```ts
express: 
  | ApplicationExpress
  | undefined;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:115](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L115)

#### Methods

##### build()

```ts
build(): Promise<ServerBuilder>;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:307](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L307)

Build the server with all configured options.
Must be called before run().

###### Returns

`Promise`\<[`ServerBuilder`](#serverbuilder)\>

##### enableSwagger()

```ts
enableSwagger(enable): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:479](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L479)

Enable or disable Swagger documentation.

###### Parameters

###### enable

`boolean`

Whether to enable Swagger UI at /docs

###### Returns

`this`

##### expressUse()

```ts
expressUse(handler): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:298](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L298)

Add an Express middleware handler.

###### Parameters

###### handler

`Handler`

Express middleware function

###### Returns

`this`

##### getScheduleRegistry()

```ts
getScheduleRegistry(): 
  | ScheduleRegistry
  | undefined;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:452](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L452)

Get the schedule registry instance.

###### Returns

  \| [`ScheduleRegistry`](../Scheduler/index.md#scheduleregistry)
  \| `undefined`

##### getServer()

```ts
getServer(): 
  | Server<typeof IncomingMessage, typeof ServerResponse>
  | undefined;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:259](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L259)

The Node HTTP server, once [run](#run) has been called (e.g. to attach a
WebSocket server). `undefined` before.

###### Returns

  \| `Server`\<*typeof* `IncomingMessage`, *typeof* `ServerResponse`\>
  \| `undefined`

##### onShutdown()

```ts
onShutdown(hook): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:250](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L250)

Register a function to run during [shutdown](#shutdown), after the HTTP server
has closed and before the container's connections are closed (so it can
still use the database). Hooks run in registration order; a failing hook
does not stop the others. Use it for WebSocket servers, consumers, flushes.

###### Parameters

###### hook

[`ShutdownHook`](#shutdownhook)

###### Returns

`this`

##### run()

```ts
run(): Server;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:126](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L126)

Start the HTTP server and begin listening for requests.
Installs the signal handlers when `setGracefulShutdown()` was called.

###### Returns

`Server`

The Node HTTP server

##### setCheck()

```ts
setCheck(check): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:399](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L399)

Set pre-flight check handler.

###### Parameters

###### check

[`IApplicationPreCheck`](../Applications/index.md#iapplicationprecheck)

Application pre-check instance

###### Returns

`this`

##### setCookieParser()

```ts
setCookieParser(options): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:279](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L279)

Configure cookie parsing (`req.cookies`, `req.signedCookies`), on by
default. Values are always strings. Pass `{ secret }` for signed
cookies, or `false` to disable (e.g. to install your own parser).

###### Parameters

###### options

`false` | [`CookieParserOptions`](../Middlewares/namespaces/cookies/index.md#cookieparseroptions)

###### Returns

`this`

##### setGracefulShutdown()

```ts
setGracefulShutdown(options?): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:166](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L166)

Shut down gracefully (see [shutdown](#shutdown)) and exit when the process
receives SIGTERM or SIGINT. Opt-in: without it the process keeps Node's
default signal behaviour. Do not combine with your own handlers that call
`process.exit`. A second signal of the same kind exits immediately.

###### Parameters

###### options?

[`GracefulShutdownOptions`](#gracefulshutdownoptions) = `{}`

###### Returns

`this`

##### setJsonBodyParser()

```ts
setJsonBodyParser(options): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:289](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L289)

Configure the global JSON body parser, on by default with `req.rawBody`
kept for webhook signature checks. Pass `false` to install your own body
parsers (e.g. per path) with `expressUse()`.

###### Parameters

###### options

`false` | [`JsonBodyParserOptions`](#jsonbodyparseroptions)

###### Returns

`this`

##### setName()

```ts
setName(name): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:417](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L417)

Set the server name for logging.

###### Parameters

###### name

`string`

Server name

###### Returns

`this`

##### setPort()

```ts
setPort(port): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:408](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L408)

Set the server port.

###### Parameters

###### port

`number`

Port number to listen on

###### Returns

`this`

##### setRequestContext()

```ts
setRequestContext(options): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:269](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L269)

Configure the request-context middleware, installed first by default:
request ID and timestamp headers (used by the error envelope),
`req.requestId`, and `Utils.getRequestId()` for log correlation.
Pass `false` to disable it.

###### Parameters

###### options

`false` | [`RequestContextOptions`](../Middlewares/namespaces/requestContext/index.md#requestcontextoptions)

###### Returns

`this`

##### setRoutes()

```ts
setRoutes(routes): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:426](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L426)

Set controller classes for route registration.

###### Parameters

###### routes

`unknown`[]

Array of controller classes decorated with

###### Returns

`this`

###### Controller

##### setSecurityHeaders()

```ts
setSecurityHeaders(options): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:502](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L502)

Configure HTTP security headers (CSP, HSTS, X-Frame-Options, etc.).
Applied by default with a strict policy even if this is never called —
pass `false` to disable them entirely, or an options object to override
the defaults. See `Middlewares.securityHeaders.createSecurityHeaders`
for the full set of options, including the `/docs` carve-out for
Swagger UI.

###### Parameters

###### options

Security header overrides, or `false` to disable

`false` | [`SecurityHeadersOptions`](../Middlewares/namespaces/securityHeaders/index.md#securityheadersoptions)

###### Returns

`this`

##### setSwaggerSpec()

```ts
setSwaggerSpec(swaggerSpec): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:488](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L488)

Set the Swagger/OpenAPI specification.

###### Parameters

###### swaggerSpec

`Record`\<`string`, `unknown`\>

OpenAPI specification object

###### Returns

`this`

##### setTaskLock()

```ts
setTaskLock(lock): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:444](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L444)

Lock scheduled runs across instances, so a task runs once per tick when
several instances share a schedule. See `Scheduler.createRedisTaskLock`.

###### Parameters

###### lock

[`ITaskLock`](../Scheduler/index.md#itasklock)

###### Returns

`this`

##### setTasks()

```ts
setTasks(tasks): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:435](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L435)

Set scheduled task classes.

###### Parameters

###### tasks

[`ScheduledTaskConstructor`](../Scheduler/index.md#scheduledtaskconstructor-1)[]

Array of task classes decorated with

###### Returns

`this`

###### Schedule

##### setUserAuthentication()

```ts
setUserAuthentication(enable, options?): this;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:469](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L469)

Enable or disable user authentication.

When enabled, every request runs the registered auth strategies
(`req.authContext`), and routes are **deny by default**: a route with no
auth decorator requires an authenticated user (401 otherwise). Mark
public routes with `@NoAuth()`. Pass `{ defaultRouteAccess: 'public' }`
to keep the pre-0.5.2 behaviour (undecorated routes are public) while
migrating; `Utils.getRoutes(controller)` lists the routes affected.

###### Parameters

###### enable

`boolean`

Whether to enable authentication

###### options?

[`UserAuthenticationOptions`](#userauthenticationoptions) = `{}`

Default access for undecorated routes

###### Returns

`this`

##### shutdown()

```ts
shutdown(options?): Promise<void>;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:151](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L151)

Stop the server gracefully:
1. stop accepting connections and close idle keep-alive sockets;
2. stop scheduled tasks (future runs; a run in progress is not awaited);
3. wait for in-flight requests, force-closing their sockets after `timeoutMs`;
4. run the hooks registered with `onShutdown()`, in order;
5. close the default container's connections (database, queue client) and
   the rate-limit Redis clients.

Every step is attempted even if an earlier one fails; failures are rethrown
together as an AggregateError. Calling it again returns the same promise.
Does not exit the process.

###### Parameters

###### options?

[`ShutdownOptions`](#shutdownoptions) = `{}`

###### Returns

`Promise`\<`void`\>

***

### WorkerBuilder

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:39](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L39)

WorkerBuilder - Builder for Worker Service
Similar to ServerBuilder but for queue workers

#### Example

```typescript
const workerBuilder = new WorkerBuilder()
  .setName('email-worker')
  .setRedisConfig({ host: 'localhost', port: 6379 })
  .setWorkers([EmailWorker, NotificationWorker])
  .setTasks([NightlyCleanup])          // scheduled tasks, resolved from the container
  .setContainer(container)
  .onShutdown(() => metrics.flush())
  .build()

workerBuilder.run()
```

By default `run()` handles SIGTERM/SIGINT: it awaits [shutdown](#shutdown-1) and
exits (0, or 1 on error). `setGracefulShutdown(false)` leaves signals to you.

#### Constructors

##### Constructor

```ts
new WorkerBuilder(): WorkerBuilder;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:52](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L52)

###### Returns

[`WorkerBuilder`](#workerbuilder)

#### Methods

##### build()

```ts
build(): Promise<WorkerBuilder>;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:92](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L92)

Build the worker service

###### Returns

`Promise`\<[`WorkerBuilder`](#workerbuilder)\>

##### getQueueManager()

```ts
getQueueManager(): QueueManager | undefined;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:261](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L261)

Get the queue manager instance

###### Returns

[`QueueManager`](../Queue/index.md#queuemanager) \| `undefined`

##### getScheduleRegistry()

```ts
getScheduleRegistry(): 
  | ScheduleRegistry
  | undefined;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:246](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L246)

The schedule registry, after `build()` when tasks were set.

###### Returns

  \| [`ScheduleRegistry`](../Scheduler/index.md#scheduleregistry)
  \| `undefined`

##### onShutdown()

```ts
onShutdown(hook): this;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:230](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L230)

Register a function to run during [shutdown](#shutdown-1), after workers close and before the container closes.

###### Parameters

###### hook

[`ShutdownHook`](#shutdownhook)

###### Returns

`this`

##### run()

```ts
run(): void;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:57](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L57)

Start the worker service

###### Returns

`void`

##### setCheck()

```ts
setCheck(check): this;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:181](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L181)

Set pre-check handler

###### Parameters

###### check

[`IApplicationPreCheck`](../Applications/index.md#iapplicationprecheck)

###### Returns

`this`

##### setContainer()

```ts
setContainer(container): this;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:253](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L253)

Set Inversify container for dependency injection

###### Parameters

###### container

`Container`

###### Returns

`this`

##### setGracefulShutdown()

```ts
setGracefulShutdown(options): this;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:240](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L240)

Configure the signal handling `run()` installs: which signals (default
SIGTERM and SIGINT), or `false` to install none and call
[shutdown](#shutdown-1) yourself.

###### Parameters

###### options

`false` | [`WorkerShutdownOptions`](#workershutdownoptions)

###### Returns

`this`

##### setName()

```ts
setName(name): this;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:189](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L189)

Set the worker service name

###### Parameters

###### name

`string`

###### Returns

`this`

##### setRedisConfig()

```ts
setRedisConfig(config): this;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:197](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L197)

Set Redis configuration

###### Parameters

###### config

[`RedisConfig`](../Queue/index.md#redisconfig)

###### Returns

`this`

##### setTaskLock()

```ts
setTaskLock(lock): this;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:224](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L224)

Lock scheduled runs across instances (see `Scheduler.createRedisTaskLock`),
so a task runs once per tick when several workers share a schedule.

###### Parameters

###### lock

[`ITaskLock`](../Scheduler/index.md#itasklock)

###### Returns

`this`

##### setTasks()

```ts
setTasks(tasks): this;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:215](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L215)

Set scheduled task classes (decorated with `@Schedule`). They are resolved
from the container set with `setContainer()`, so `@inject()` works, and
start when `run()` is called.

###### Parameters

###### tasks

[`ScheduledTaskConstructor`](../Scheduler/index.md#scheduledtaskconstructor-1)[]

###### Returns

`this`

##### setWorkers()

```ts
setWorkers(workers): this;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:205](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L205)

Set worker classes to register

###### Parameters

###### workers

[`QueueWorkerConstructor`](../Queue/index.md#queueworkerconstructor)[]

###### Returns

`this`

##### shutdown()

```ts
shutdown(): Promise<void>;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:137](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L137)

Gracefully shut down: stop scheduled tasks, close all workers (waits for
jobs in progress), run the `onShutdown` hooks in order, then close the
container's connections (database, queue client) when a container was
set. Every step is attempted; failures are rethrown as one AggregateError.
Calling it again returns the same promise.

###### Returns

`Promise`\<`void`\>

## Interfaces

### GracefulShutdownOptions

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:26](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L26)

Options for [ServerBuilder.setGracefulShutdown](#setgracefulshutdown).

#### Properties

##### signals?

```ts
optional signals: Signals[];
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:30](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L30)

Signals that trigger shutdown. Default `['SIGTERM', 'SIGINT']`.

##### timeoutMs?

```ts
optional timeoutMs: number;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:28](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L28)

How long to wait for in-flight requests before closing their sockets. Default 10000 ms.

***

### JsonBodyParserOptions

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:34](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L34)

Options for [ServerBuilder.setJsonBodyParser](#setjsonbodyparser).

#### Properties

##### limit?

```ts
optional limit: string | number;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:36](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L36)

Maximum body size, as accepted by `express.json` (e.g. `'1mb'`). Default `'100kb'`.

##### rawBody?

```ts
optional rawBody: boolean;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:42](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L42)

Keep the unparsed body as `req.rawBody` (a Buffer) for webhook signature
checks (Stripe, Meta, GitHub). Default `true`. Only set for bodies the JSON
parser handled (`Content-Type: application/json`).

***

### ShutdownOptions

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:59](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L59)

Options for [ServerBuilder.shutdown](#shutdown).

#### Properties

##### timeoutMs?

```ts
optional timeoutMs: number;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:61](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L61)

How long to wait for in-flight requests before closing their sockets. Default 10000 ms (or the `setGracefulShutdown` value).

***

### UserAuthenticationOptions

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:49](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L49)

Options for [ServerBuilder.setUserAuthentication](#setuserauthentication).

#### Properties

##### defaultRouteAccess?

```ts
optional defaultRouteAccess: DefaultRouteAccess;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:55](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L55)

Access for routes with no auth decorator and no `@NoAuth()`.
`authenticated` (default): anonymous requests get 401. `public`: no check,
the behaviour before 0.5.2; use it only while migrating.

***

### WorkerShutdownOptions

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:13](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L13)

Options for [WorkerBuilder.setGracefulShutdown](#setgracefulshutdown-1).

#### Properties

##### signals?

```ts
optional signals: Signals[];
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:15](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/WorkerBuilder.ts#L15)

Signals that trigger shutdown. Default `['SIGTERM', 'SIGINT']`.

## Type Aliases

### ShutdownHook()

```ts
type ShutdownHook = () => void | Promise<void>;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:46](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/builders/ServerBuilder.ts#L46)

A function run by [ServerBuilder.shutdown](#shutdown).

#### Returns

`void` \| `Promise`\<`void`\>
