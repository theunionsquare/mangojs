---
sidebar_label: Scheduler
---

# Scheduler

Cron-based task scheduling

## Classes

### `abstract` ScheduledTask

Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:35](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduledTask.ts#L35)

Abstract base class for scheduled tasks.
Extend this class to create a scheduled task.

#### Example

```typescript
@Schedule('0 * * * *')
@injectable()
export class MyTask extends ScheduledTask {
  @inject(INVERSITY_TYPES.LoggerFactory)
  private loggerFactory: ILoggerFactory;

  async run(): Promise<void> {
    const logger = this.loggerFactory.create('MyTask');
    logger.info('Task running...');
    // Your task logic here
  }

  onStart(): void {
    console.log('Task starting');
  }

  onComplete(): void {
    console.log('Task completed');
  }

  onError(error: Error): void {
    console.error('Task failed:', error);
  }
}
```

#### Implements

- [`IScheduledTask`](#ischeduledtask)

#### Constructors

##### Constructor

```ts
new ScheduledTask(): ScheduledTask;
```

###### Returns

[`ScheduledTask`](#abstract-scheduledtask)

#### Methods

##### onComplete()

```ts
onComplete(): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:54](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduledTask.ts#L54)

Lifecycle hook called after task execution completes successfully.
Override to add post-execution logic.

###### Returns

`void`

###### Implementation of

[`IScheduledTask`](#ischeduledtask).[`onComplete`](#oncomplete-1)

##### onError()

```ts
onError(error): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:64](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduledTask.ts#L64)

Lifecycle hook called when task execution fails.
Override to add error handling logic.

###### Parameters

###### error

`Error`

The error that occurred during execution

###### Returns

`void`

###### Implementation of

[`IScheduledTask`](#ischeduledtask).[`onError`](#onerror-1)

##### onStart()

```ts
onStart(): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:46](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduledTask.ts#L46)

Lifecycle hook called before task execution starts.
Override to add pre-execution logic.

###### Returns

`void`

###### Implementation of

[`IScheduledTask`](#ischeduledtask).[`onStart`](#onstart-1)

##### run()

```ts
abstract run(): void | Promise<void>;
```

Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:40](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduledTask.ts#L40)

Main execution method - called on each scheduled run.
Must be implemented by subclasses.

###### Returns

`void` \| `Promise`\<`void`\>

###### Implementation of

[`IScheduledTask`](#ischeduledtask).[`run`](#run-1)

***

### ScheduleRegistry

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:25](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L25)

Registry for managing scheduled tasks.
Handles registration, lifecycle management, and status tracking of all scheduled tasks.

#### Implements

- [`IScheduleRegistry`](#ischeduleregistry)

#### Constructors

##### Constructor

```ts
new ScheduleRegistry(): ScheduleRegistry;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:31](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L31)

###### Returns

[`ScheduleRegistry`](#scheduleregistry)

#### Methods

##### close()

```ts
close(): Promise<void>;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:56](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L56)

Release the lock's resources (e.g. its Redis client).

###### Returns

`Promise`\<`void`\>

##### getStatus()

```ts
getStatus(): SchedulerStatus;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:187](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L187)

Get overall scheduler status

###### Returns

[`SchedulerStatus`](#schedulerstatus)

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`getStatus`](#getstatus-1)

##### getTask()

```ts
getTask(name): TaskInfo | undefined;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:179](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L179)

Get information about a specific task

###### Parameters

###### name

`string`

###### Returns

[`TaskInfo`](#taskinfo) \| `undefined`

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`getTask`](#gettask-1)

##### getTasks()

```ts
getTasks(): TaskInfo[];
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:172](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L172)

Get information about all registered tasks

###### Returns

[`TaskInfo`](#taskinfo)[]

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`getTasks`](#gettasks-1)

##### register()

```ts
register(taskClass): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:67](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L67)

Register a task class with the scheduler.
Reads metadata from the

###### Parameters

###### taskClass

[`ScheduledTaskConstructor`](#scheduledtaskconstructor-1)

The task class decorated with

###### Returns

`void`

###### Schedule

decorator and sets up the cron job.

###### Schedule

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`register`](#register-1)

##### setContainer()

```ts
setContainer(container): this;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:41](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L41)

Resolve task instances from this container, so `@inject()` constructor
parameters work (tasks are bound to themselves as singletons if not
bound). `ServerBuilder` passes the default container, `WorkerBuilder`
its container.

###### Parameters

###### container

`Container` | `undefined`

###### Returns

`this`

##### setLock()

```ts
setLock(lock): this;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:50](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L50)

Lock each scheduled run across instances: only the instance that
acquires `<task>:<fire time>` runs it. `runOnStart` runs are not locked.

###### Parameters

###### lock

[`ITaskLock`](#itasklock) | `undefined`

###### Returns

`this`

##### start()

```ts
start(name): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:94](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L94)

Initialize and start a registered task

###### Parameters

###### name

`string`

###### Returns

`void`

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`start`](#start-1)

##### startAll()

```ts
startAll(): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:154](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L154)

Start all registered tasks

###### Returns

`void`

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`startAll`](#startall-1)

##### stop()

```ts
stop(name): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:137](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L137)

Stop a running task

###### Parameters

###### name

`string`

###### Returns

`void`

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`stop`](#stop-1)

##### stopAll()

```ts
stopAll(): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:163](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/ScheduleRegistry.ts#L163)

Stop all running tasks

###### Returns

`void`

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`stopAll`](#stopall-1)

## Interfaces

### IScheduledTask

Defined in: [packages/core/src/core/scheduler/types.ts:98](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L98)

Interface for scheduled task implementations

#### Methods

##### onComplete()?

```ts
optional onComplete(): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:104](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L104)

Called after task execution completes successfully

###### Returns

`void`

##### onError()?

```ts
optional onError(error): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:106](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L106)

Called when task execution fails

###### Parameters

###### error

`Error`

###### Returns

`void`

##### onStart()?

```ts
optional onStart(): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:102](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L102)

Called before task execution starts

###### Returns

`void`

##### run()

```ts
run(): void | Promise<void>;
```

Defined in: [packages/core/src/core/scheduler/types.ts:100](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L100)

Main execution method - called on each scheduled run

###### Returns

`void` \| `Promise`\<`void`\>

***

### IScheduleRegistry

Defined in: [packages/core/src/core/scheduler/types.ts:76](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L76)

Interface for the Schedule Registry

#### Methods

##### getStatus()

```ts
getStatus(): SchedulerStatus;
```

Defined in: [packages/core/src/core/scheduler/types.ts:92](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L92)

Get overall scheduler status

###### Returns

[`SchedulerStatus`](#schedulerstatus)

##### getTask()

```ts
getTask(name): TaskInfo | undefined;
```

Defined in: [packages/core/src/core/scheduler/types.ts:82](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L82)

Get a specific task by name

###### Parameters

###### name

`string`

###### Returns

[`TaskInfo`](#taskinfo) \| `undefined`

##### getTasks()

```ts
getTasks(): TaskInfo[];
```

Defined in: [packages/core/src/core/scheduler/types.ts:80](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L80)

Get all registered tasks

###### Returns

[`TaskInfo`](#taskinfo)[]

##### register()

```ts
register(taskClass): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:78](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L78)

Register a task class

###### Parameters

###### taskClass

[`ScheduledTaskConstructor`](#scheduledtaskconstructor-1)

###### Returns

`void`

##### start()

```ts
start(name): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:84](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L84)

Start a specific task

###### Parameters

###### name

`string`

###### Returns

`void`

##### startAll()

```ts
startAll(): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:88](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L88)

Start all tasks

###### Returns

`void`

##### stop()

```ts
stop(name): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:86](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L86)

Stop a specific task

###### Parameters

###### name

`string`

###### Returns

`void`

##### stopAll()

```ts
stopAll(): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:90](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L90)

Stop all tasks

###### Returns

`void`

***

### ITaskLock

Defined in: [packages/core/src/core/scheduler/taskLock.ts:11](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/taskLock.ts#L11)

Cross-instance lock for scheduled tasks. `acquire` must return `true` for
exactly one caller per key until the key expires.

#### Methods

##### acquire()

```ts
acquire(key, ttlMs): Promise<boolean>;
```

Defined in: [packages/core/src/core/scheduler/taskLock.ts:12](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/taskLock.ts#L12)

###### Parameters

###### key

`string`

###### ttlMs

`number`

###### Returns

`Promise`\<`boolean`\>

##### close()?

```ts
optional close(): Promise<void>;
```

Defined in: [packages/core/src/core/scheduler/taskLock.ts:14](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/taskLock.ts#L14)

Release resources owned by the lock (called on shutdown).

###### Returns

`Promise`\<`void`\>

***

### RedisTaskLockOptions

Defined in: [packages/core/src/core/scheduler/taskLock.ts:18](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/taskLock.ts#L18)

Options for [createRedisTaskLock](#createredistasklock).

#### Properties

##### prefix?

```ts
optional prefix: string;
```

Defined in: [packages/core/src/core/scheduler/taskLock.ts:20](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/taskLock.ts#L20)

Key prefix. Default `mangojs:task-lock`.

***

### ScheduledJobHandle

Defined in: [packages/core/src/core/scheduler/types.ts:134](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L134)

Minimal structural view of a `node-schedule` Job, so these declarations do not
depend on the optional `node-schedule` types being installed.

#### Methods

##### cancel()

```ts
cancel(reschedule?): boolean;
```

Defined in: [packages/core/src/core/scheduler/types.ts:135](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L135)

###### Parameters

###### reschedule?

`boolean`

###### Returns

`boolean`

##### nextInvocation()

```ts
nextInvocation(): Date | null | undefined;
```

Defined in: [packages/core/src/core/scheduler/types.ts:136](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L136)

###### Returns

`Date` \| `null` \| `undefined`

***

### ScheduledTaskConstructor

Defined in: [packages/core/src/core/scheduler/types.ts:112](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L112)

Constructor type for ScheduledTask classes

#### Constructors

##### Constructor

```ts
new ScheduledTaskConstructor(...args): IScheduledTask;
```

Defined in: [packages/core/src/core/scheduler/types.ts:113](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L113)

###### Parameters

###### args

...`any`[]

###### Returns

[`IScheduledTask`](#ischeduledtask)

***

### ScheduleMetadata

Defined in: [packages/core/src/core/scheduler/types.ts:25](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L25)

Internal metadata stored by

#### Schedule

decorator

#### Properties

##### cron

```ts
cron: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:26](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L26)

##### options

```ts
options: ScheduleOptions;
```

Defined in: [packages/core/src/core/scheduler/types.ts:27](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L27)

***

### ScheduleOptions

Defined in: [packages/core/src/core/scheduler/types.ts:5](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L5)

Options for the

#### Schedule

decorator

#### Properties

##### execution?

```ts
optional execution: "main" | "worker";
```

Defined in: [packages/core/src/core/scheduler/types.ts:13](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L13)

Execution mode: 'main' runs in main thread, 'worker' runs in Worker Thread (no DI support)

##### lock?

```ts
optional lock: 
  | false
  | {
  ttlMs?: number;
};
```

Defined in: [packages/core/src/core/scheduler/types.ts:19](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L19)

With a task lock configured (`setTaskLock`): how long a run's lock is
kept, in ms. Must exceed the clock skew between instances. Default 10 min.
`false` runs this task on every instance.

##### name?

```ts
optional name: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:7](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L7)

Custom name for the task (defaults to class name)

##### runOnStart?

```ts
optional runOnStart: boolean;
```

Defined in: [packages/core/src/core/scheduler/types.ts:11](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L11)

Execute the task immediately on startup

##### timezone?

```ts
optional timezone: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:9](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L9)

Timezone for the cron expression (e.g., 'UTC', 'America/New_York')

***

### SchedulerStatus

Defined in: [packages/core/src/core/scheduler/types.ts:60](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L60)

Overall scheduler status

#### Properties

##### active

```ts
active: boolean;
```

Defined in: [packages/core/src/core/scheduler/types.ts:62](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L62)

Whether the scheduler is active

##### runningTasks

```ts
runningTasks: number;
```

Defined in: [packages/core/src/core/scheduler/types.ts:66](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L66)

Number of running tasks

##### stoppedTasks

```ts
stoppedTasks: number;
```

Defined in: [packages/core/src/core/scheduler/types.ts:68](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L68)

Number of stopped tasks

##### tasks

```ts
tasks: TaskInfo[];
```

Defined in: [packages/core/src/core/scheduler/types.ts:70](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L70)

List of all tasks

##### totalTasks

```ts
totalTasks: number;
```

Defined in: [packages/core/src/core/scheduler/types.ts:64](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L64)

Total number of registered tasks

***

### TaskEntry

Defined in: [packages/core/src/core/scheduler/types.ts:119](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L119)

Internal task entry in the registry

#### Properties

##### cronJob?

```ts
optional cronJob: ScheduledJobHandle;
```

Defined in: [packages/core/src/core/scheduler/types.ts:123](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L123)

##### instance?

```ts
optional instance: IScheduledTask;
```

Defined in: [packages/core/src/core/scheduler/types.ts:122](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L122)

##### lastError?

```ts
optional lastError: Error;
```

Defined in: [packages/core/src/core/scheduler/types.ts:127](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L127)

##### lastRun?

```ts
optional lastRun: Date;
```

Defined in: [packages/core/src/core/scheduler/types.ts:126](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L126)

##### metadata

```ts
metadata: ScheduleMetadata;
```

Defined in: [packages/core/src/core/scheduler/types.ts:124](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L124)

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:120](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L120)

##### status

```ts
status: TaskStatus;
```

Defined in: [packages/core/src/core/scheduler/types.ts:125](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L125)

##### taskClass

```ts
taskClass: ScheduledTaskConstructor;
```

Defined in: [packages/core/src/core/scheduler/types.ts:121](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L121)

***

### TaskInfo

Defined in: [packages/core/src/core/scheduler/types.ts:38](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L38)

Information about a registered task

#### Properties

##### cron

```ts
cron: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:42](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L42)

Cron expression

##### execution

```ts
execution: "main" | "worker";
```

Defined in: [packages/core/src/core/scheduler/types.ts:46](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L46)

Execution mode

##### lastError?

```ts
optional lastError: Error;
```

Defined in: [packages/core/src/core/scheduler/types.ts:54](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L54)

Last error if any

##### lastRun?

```ts
optional lastRun: Date;
```

Defined in: [packages/core/src/core/scheduler/types.ts:50](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L50)

Last execution time

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:40](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L40)

Task name

##### nextRun?

```ts
optional nextRun: Date;
```

Defined in: [packages/core/src/core/scheduler/types.ts:52](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L52)

Next scheduled execution time

##### status

```ts
status: TaskStatus;
```

Defined in: [packages/core/src/core/scheduler/types.ts:44](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L44)

Current status

##### timezone?

```ts
optional timezone: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:48](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L48)

Timezone

## Type Aliases

### TaskStatus

```ts
type TaskStatus = "running" | "stopped" | "error";
```

Defined in: [packages/core/src/core/scheduler/types.ts:33](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/types.ts#L33)

Task status enumeration

## Functions

### createRedisTaskLock()

```ts
function createRedisTaskLock(redis, options?): ITaskLock;
```

Defined in: [packages/core/src/core/scheduler/taskLock.ts:38](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/scheduler/taskLock.ts#L38)

A Redis-backed [ITaskLock](#itasklock) (`SET key NX PX ttl`). The scheduler locks
each run on the task name plus its scheduled fire time, so when several
instances run the same schedule, one runs each tick and the others skip it.

Pass a [RedisConfig](../Queue/index.md#redisconfig) (MangoJS creates and closes the client) or your
own ioredis client (yours to close).

#### Parameters

##### redis

[`RedisClientLike`](../Queue/index.md#redisclientlike) | [`RedisConfig`](../Queue/index.md#redisconfig)

##### options?

[`RedisTaskLockOptions`](#redistasklockoptions) = `{}`

#### Returns

[`ITaskLock`](#itasklock)

#### Example

```typescript
new ServerBuilder()
  .setTasks([NightlyReport])
  .setTaskLock(Scheduler.createRedisTaskLock({ url: process.env.REDIS_URL! }))
```

## References

### Schedule

Re-exports [Schedule](../../../index.md#schedule)
