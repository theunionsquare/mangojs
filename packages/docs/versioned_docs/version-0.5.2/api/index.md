---
sidebar_label: MangoJS
---

# MangoJS

## Namespaces

- [Applications](MangoJS/namespaces/Applications/index.md)
- [Authentication](MangoJS/namespaces/Authentication/index.md)
- [Authorization](MangoJS/namespaces/Authorization/index.md)
- [Builders](MangoJS/namespaces/Builders/index.md)
- [Cache](MangoJS/namespaces/Cache/index.md)
- [Container](MangoJS/namespaces/Container/index.md)
- [DatabaseManager](MangoJS/namespaces/DatabaseManager/index.md)
- [Decorators](MangoJS/namespaces/Decorators/index.md)
- [Errors](MangoJS/namespaces/Errors/index.md)
- [Integrations](MangoJS/namespaces/Integrations/index.md)
- [Loggers](MangoJS/namespaces/Loggers/index.md)
- [Middlewares](MangoJS/namespaces/Middlewares/index.md)
- [Persistence](MangoJS/namespaces/Persistence/index.md)
- [Queue](MangoJS/namespaces/Queue/index.md)
- [Scheduler](MangoJS/namespaces/Scheduler/index.md)
- [Types](MangoJS/namespaces/Types/index.md)
- [Utils](MangoJS/namespaces/Utils/index.md)

## Enumerations

### Methods

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:6](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L6)

HTTP VERB ENUM

#### Enumeration Members

##### DELETE

```ts
DELETE: "delete";
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:10](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L10)

##### GET

```ts
GET: "get";
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:7](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L7)

##### HEAD

```ts
HEAD: "head";
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:12](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L12)

##### OPTIONS

```ts
OPTIONS: "options";
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:13](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L13)

##### PATCH

```ts
PATCH: "patch";
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:11](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L11)

##### POST

```ts
POST: "post";
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:8](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L8)

##### PUT

```ts
PUT: "put";
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:9](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L9)

## Interfaces

### IRouter

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:19](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L19)

Router interface

#### Properties

##### handlerName

```ts
handlerName: string | symbol;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:22](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L22)

##### method

```ts
method: Methods;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:20](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L20)

##### path

```ts
path: string;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:21](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L21)

## Variables

### Delete()

```ts
const Delete: (path) => MethodDecorator;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:61](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L61)

#### Parameters

##### path

`string`

#### Returns

`MethodDecorator`

***

### Get()

```ts
const Get: (path) => MethodDecorator;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:55](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L55)

#### Parameters

##### path

`string`

#### Returns

`MethodDecorator`

***

### Head()

```ts
const Head: (path) => MethodDecorator;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:66](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L66)

#### Parameters

##### path

`string`

#### Returns

`MethodDecorator`

***

### INVERSITY\_TYPES

```ts
const INVERSITY_TYPES: object;
```

Defined in: [packages/core/src/core/types/inversifyTypes.ts:1](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/types/inversifyTypes.ts#L1)

#### Type Declaration

##### ApplicationPreCheck

```ts
ApplicationPreCheck: symbol;
```

##### AuthStrategyRegistry

```ts
AuthStrategyRegistry: symbol;
```

Registry that collects all auth strategies via

###### Multi Inject

##### DatabaseManagerFactory

```ts
DatabaseManagerFactory: symbol;
```

##### EmailServiceFactory

```ts
EmailServiceFactory: symbol;
```

##### LoggerFactory

```ts
LoggerFactory: symbol;
```

##### PersistenceContext

```ts
PersistenceContext: symbol;
```

##### QueueClient

```ts
QueueClient: symbol;
```

##### QueueManager

```ts
QueueManager: symbol;
```

##### ScheduleRegistry

```ts
ScheduleRegistry: symbol;
```

##### SetUpDatabaseAction

```ts
SetUpDatabaseAction: symbol;
```

***

### Options()

```ts
const Options: (path) => MethodDecorator;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:68](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L68)

#### Parameters

##### path

`string`

#### Returns

`MethodDecorator`

***

### Patch()

```ts
const Patch: (path) => MethodDecorator;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:63](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L63)

#### Parameters

##### path

`string`

#### Returns

`MethodDecorator`

***

### Post()

```ts
const Post: (path) => MethodDecorator;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:57](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L57)

#### Parameters

##### path

`string`

#### Returns

`MethodDecorator`

***

### Put()

```ts
const Put: (path) => MethodDecorator;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:59](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L59)

#### Parameters

##### path

`string`

#### Returns

`MethodDecorator`

***

### Use()

```ts
const Use: (handler) => MethodDecorator;
```

Defined in: [packages/core/src/core/decorators/http/handlers.decorator.ts:93](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/handlers.decorator.ts#L93)

#### Parameters

##### handler

`Function`

#### Returns

`MethodDecorator`

## Functions

### Controller()

```ts
function Controller(basePath): ClassDecorator;
```

Defined in: [packages/core/src/core/decorators/http/controller.decorator.ts:8](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/controller.decorator.ts#L8)

Define the base API address

#### Parameters

##### basePath

`string`

string

#### Returns

`ClassDecorator`

***

### Middleware()

```ts
function Middleware(middleware): MethodDecorator;
```

Defined in: [packages/core/src/core/decorators/http/middleware.decorator.ts:11](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/http/middleware.decorator.ts#L11)

Generic Middleware decoratoor

#### Parameters

##### middleware

`RequestHandler`

function in the form (req: Request, res: Response, next: NextFunction) =\> \{
       next();
   \})

#### Returns

`MethodDecorator`

***

### QueueWorker()

```ts
function QueueWorker(queueName, options?): <T>(target) => T;
```

Defined in: [packages/core/src/core/decorators/queue/queueWorker.decorator.ts:31](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/queue/queueWorker.decorator.ts#L31)

#### Parameters

##### queueName

`string`

Name of the queue to consume from

##### options?

[`WorkerOptionsInput`](MangoJS/namespaces/Queue/index.md#workeroptionsinput) = `{}`

Worker options, or a function returning them, called when
  the worker is registered (so values can come from env or config).
  Do not add `@injectable()` above it: the class is made injectable here,
  and inversify throws if it is applied twice.

#### Returns

```ts
<T>(target): T;
```

##### Type Parameters

###### T

`T` *extends* (...`args`) => `unknown`

##### Parameters

###### target

`T`

##### Returns

`T`

#### Queue Worker

decorator
Marks a class as a queue worker handler.

#### Example

```typescript
@QueueWorker('email-queue', { concurrency: 5 })
export class EmailWorker implements IQueueWorkerHandler {
  constructor(@inject(TYPES.Mailer) private mailer: Mailer) {}
  async process(job: Job<EmailPayload>): Promise<void> {
    await this.mailer.send(job.data)
  }
}

// Options read at registration time
@QueueWorker('email-queue', () => ({ concurrency: Number(process.env.EMAIL_CONCURRENCY ?? 5) }))
```

***

### Schedule()

```ts
function Schedule(cron, options?): ClassDecorator;
```

Defined in: [packages/core/src/core/decorators/scheduler/schedule.decorator.ts:32](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/decorators/scheduler/schedule.decorator.ts#L32)

Decorator to mark a class as a scheduled task.

#### Parameters

##### cron

`string`

Cron expression (e.g., '0 * * * *' for every hour)

##### options?

[`ScheduleOptions`](MangoJS/namespaces/Scheduler/index.md#scheduleoptions)

Optional configuration for the scheduled task

#### Returns

`ClassDecorator`

#### Examples

```typescript
@Schedule('0 * * * *') // Every hour
@injectable()
export class HourlyTask extends ScheduledTask {
  async run(): Promise<void> {
    // Task logic
  }
}
```

```typescript
@Schedule('0 0 * * *', { timezone: 'UTC', runOnStart: true })
@injectable()
export class DailyTask extends ScheduledTask {
  async run(): Promise<void> {
    // Task logic
  }
}
```
