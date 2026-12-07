---
sidebar_label: Builders
---

# Builders

Builder patterns

## Classes

### ServerBuilder

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L37)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L37)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:38](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L38)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

ServerBuilder - Builder pattern for Express HTTP server configuration.

Provides a fluent API for configuring and starting an Express server
with support for routes, middleware, scheduled tasks, and Swagger documentation.

#### Example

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

#### Constructors

##### Constructor

```ts
new ServerBuilder(): ServerBuilder;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:51](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L51)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:51](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L51)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:52](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L52)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

###### Returns

[`ServerBuilder`](#serverbuilder)

#### Properties

##### express

```ts
<<<<<<< HEAD
express: ApplicationExpress;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:49](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L49)
=======
express: 
  | ApplicationExpress
  | undefined;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:49](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L49)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:50](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L50)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

#### Methods

##### build()

```ts
build(): Promise<ServerBuilder>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L78)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L78)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:79](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L79)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Build the server with all configured options.
Must be called before run().

###### Returns

`Promise`\<[`ServerBuilder`](#serverbuilder)\>

##### enableSwagger()

```ts
enableSwagger(enable): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:199](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L199)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:199](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L199)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:201](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L201)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L69)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L69)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:70](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L70)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Add an Express middleware handler.

###### Parameters

###### handler

`Handler`

Express middleware function

###### Returns

`this`

##### getScheduleRegistry()

```ts
<<<<<<< HEAD
getScheduleRegistry(): ScheduleRegistry;
```

Defined in: [packages/core/src/core/builders/ServerBuilder.ts:182](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L182)
=======
getScheduleRegistry(): 
  | ScheduleRegistry
  | undefined;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:182](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L182)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:184](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L184)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Get the schedule registry instance.

###### Returns

<<<<<<< HEAD
[`ScheduleRegistry`](../Scheduler/index.md#scheduleregistry)
=======
  \| [`ScheduleRegistry`](../Scheduler/index.md#scheduleregistry)
  \| `undefined`
>>>>>>> origin/main

##### run()

```ts
run(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:58](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L58)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:58](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L58)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:59](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L59)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Start the HTTP server and begin listening for requests.

###### Returns

`void`

##### setCheck()

```ts
setCheck(check): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:138](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L138)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:138](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L138)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:140](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L140)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Set pre-flight check handler.

###### Parameters

###### check

[`IApplicationPreCheck`](../Applications/index.md#iapplicationprecheck)

Application pre-check instance

###### Returns

`this`

##### setName()

```ts
setName(name): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:156](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L156)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:156](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L156)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:158](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L158)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:147](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L147)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:147](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L147)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:149](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L149)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Set the server port.

###### Parameters

###### port

`number`

Port number to listen on

###### Returns

`this`

##### setRoutes()

```ts
setRoutes(routes): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:165](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L165)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:165](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L165)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:167](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L167)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:222](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L222)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:222](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L222)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:224](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L224)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:208](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L208)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:208](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L208)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:210](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L210)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Set the Swagger/OpenAPI specification.

###### Parameters

###### swaggerSpec

`Record`\<`string`, `unknown`\>

OpenAPI specification object

###### Returns

`this`

##### setTasks()

```ts
setTasks(tasks): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:174](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L174)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:174](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L174)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:176](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L176)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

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
setUserAuthentication(enable): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:190](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L190)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:190](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/ServerBuilder.ts#L190)
========
Defined in: [packages/core/src/core/builders/ServerBuilder.ts:192](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/ServerBuilder.ts#L192)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Enable or disable user authentication middleware.

###### Parameters

###### enable

`boolean`

Whether to enable authentication

###### Returns

`this`

***

### WorkerBuilder

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L22)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L22)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L22)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

WorkerBuilder - Builder for Worker Service
Similar to ServerBuilder but for queue workers

#### Example

```typescript
const workerBuilder = new WorkerBuilder()
  .setName('email-worker')
  .setRedisConfig({ host: 'localhost', port: 6379 })
  .setWorkers([EmailWorker, NotificationWorker])
  .setContainer(container)
  .build()

workerBuilder.run()
```

#### Constructors

##### Constructor

```ts
new WorkerBuilder(): WorkerBuilder;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L30)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L30)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L30)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

###### Returns

[`WorkerBuilder`](#workerbuilder)

#### Methods

##### build()

```ts
build(): Promise<WorkerBuilder>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L60)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L60)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:60](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L60)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Build the worker service

###### Returns

`Promise`\<[`WorkerBuilder`](#workerbuilder)\>

##### getQueueManager()

```ts
<<<<<<< HEAD
getQueueManager(): QueueManager;
```

Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:139](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L139)
=======
getQueueManager(): QueueManager | undefined;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:139](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L139)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:139](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L139)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Get the queue manager instance

###### Returns

<<<<<<< HEAD
[`QueueManager`](../Queue/index.md#queuemanager)
=======
[`QueueManager`](../Queue/index.md#queuemanager) \| `undefined`
>>>>>>> origin/main

##### run()

```ts
run(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:35](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L35)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:35](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L35)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:35](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L35)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Start the worker service

###### Returns

`void`

##### setCheck()

```ts
setCheck(check): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:99](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L99)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:99](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L99)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:99](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L99)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:131](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L131)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:131](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L131)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:131](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L131)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Set Inversify container for dependency injection

###### Parameters

###### container

`Container`

###### Returns

`this`

##### setName()

```ts
setName(name): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:107](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L107)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:107](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L107)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:107](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L107)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:115](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L115)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:115](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L115)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:115](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L115)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Set Redis configuration

###### Parameters

###### config

[`RedisConfig`](../Queue/index.md#redisconfig)

###### Returns

`this`

##### setWorkers()

```ts
setWorkers(workers): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:123](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L123)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:123](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L123)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:123](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L123)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:89](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L89)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Builders/index.md
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:89](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/builders/WorkerBuilder.ts#L89)
========
Defined in: [packages/core/src/core/builders/WorkerBuilder.ts:89](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/builders/WorkerBuilder.ts#L89)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Builders/index.md
>>>>>>> origin/main

Gracefully shutdown all workers

###### Returns

`Promise`\<`void`\>
