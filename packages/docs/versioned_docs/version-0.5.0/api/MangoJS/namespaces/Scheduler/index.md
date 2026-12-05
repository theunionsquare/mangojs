---
sidebar_label: Scheduler
---

# Scheduler

Cron-based task scheduling

## Classes

### `abstract` ScheduledTask

Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:35](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduledTask.ts#L35)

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

Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:54](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduledTask.ts#L54)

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

Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:64](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduledTask.ts#L64)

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

Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:46](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduledTask.ts#L46)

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

Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:40](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduledTask.ts#L40)

Main execution method - called on each scheduled run.
Must be implemented by subclasses.

###### Returns

`void` \| `Promise`\<`void`\>

###### Implementation of

[`IScheduledTask`](#ischeduledtask).[`run`](#run-1)

***

### ScheduleRegistry

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:20](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L20)

Registry for managing scheduled tasks.
Handles registration, lifecycle management, and status tracking of all scheduled tasks.

#### Implements

- [`IScheduleRegistry`](#ischeduleregistry)

#### Constructors

##### Constructor

```ts
new ScheduleRegistry(): ScheduleRegistry;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:24](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L24)

###### Returns

[`ScheduleRegistry`](#scheduleregistry)

#### Methods

##### getStatus()

```ts
getStatus(): SchedulerStatus;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:152](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L152)

Get overall scheduler status

###### Returns

[`SchedulerStatus`](#schedulerstatus)

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`getStatus`](#getstatus-1)

##### getTask()

```ts
getTask(name): TaskInfo | undefined;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:144](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L144)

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

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:137](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L137)

Get information about all registered tasks

###### Returns

[`TaskInfo`](#taskinfo)[]

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`getTasks`](#gettasks-1)

##### register()

```ts
register(taskClass): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:34](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L34)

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

##### start()

```ts
start(name): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:61](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L61)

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

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:119](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L119)

Start all registered tasks

###### Returns

`void`

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`startAll`](#startall-1)

##### stop()

```ts
stop(name): void;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:102](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L102)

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

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:128](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L128)

Stop all running tasks

###### Returns

`void`

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`stopAll`](#stopall-1)

## Interfaces

### IScheduledTask

Defined in: [packages/core/src/core/scheduler/types.ts:92](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L92)

Interface for scheduled task implementations

#### Methods

##### onComplete()?

```ts
optional onComplete(): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:98](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L98)

Called after task execution completes successfully

###### Returns

`void`

##### onError()?

```ts
optional onError(error): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:100](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L100)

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

Defined in: [packages/core/src/core/scheduler/types.ts:96](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L96)

Called before task execution starts

###### Returns

`void`

##### run()

```ts
run(): void | Promise<void>;
```

Defined in: [packages/core/src/core/scheduler/types.ts:94](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L94)

Main execution method - called on each scheduled run

###### Returns

`void` \| `Promise`\<`void`\>

***

### IScheduleRegistry

Defined in: [packages/core/src/core/scheduler/types.ts:70](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L70)

Interface for the Schedule Registry

#### Methods

##### getStatus()

```ts
getStatus(): SchedulerStatus;
```

Defined in: [packages/core/src/core/scheduler/types.ts:86](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L86)

Get overall scheduler status

###### Returns

[`SchedulerStatus`](#schedulerstatus)

##### getTask()

```ts
getTask(name): TaskInfo | undefined;
```

Defined in: [packages/core/src/core/scheduler/types.ts:76](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L76)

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

Defined in: [packages/core/src/core/scheduler/types.ts:74](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L74)

Get all registered tasks

###### Returns

[`TaskInfo`](#taskinfo)[]

##### register()

```ts
register(taskClass): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:72](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L72)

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

Defined in: [packages/core/src/core/scheduler/types.ts:78](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L78)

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

Defined in: [packages/core/src/core/scheduler/types.ts:82](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L82)

Start all tasks

###### Returns

`void`

##### stop()

```ts
stop(name): void;
```

Defined in: [packages/core/src/core/scheduler/types.ts:80](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L80)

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

Defined in: [packages/core/src/core/scheduler/types.ts:84](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L84)

Stop all tasks

###### Returns

`void`

***

### ScheduledJobHandle

Defined in: [packages/core/src/core/scheduler/types.ts:128](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L128)

Minimal structural view of a `node-schedule` Job, so these declarations do not
depend on the optional `node-schedule` types being installed.

#### Methods

##### cancel()

```ts
cancel(reschedule?): boolean;
```

Defined in: [packages/core/src/core/scheduler/types.ts:129](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L129)

###### Parameters

###### reschedule?

`boolean`

###### Returns

`boolean`

##### nextInvocation()

```ts
nextInvocation(): Date | null | undefined;
```

Defined in: [packages/core/src/core/scheduler/types.ts:130](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L130)

###### Returns

`Date` \| `null` \| `undefined`

***

### ScheduledTaskConstructor

Defined in: [packages/core/src/core/scheduler/types.ts:106](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L106)

Constructor type for ScheduledTask classes

#### Constructors

##### Constructor

```ts
new ScheduledTaskConstructor(...args): IScheduledTask;
```

Defined in: [packages/core/src/core/scheduler/types.ts:107](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L107)

###### Parameters

###### args

...`any`[]

###### Returns

[`IScheduledTask`](#ischeduledtask)

***

### ScheduleMetadata

Defined in: [packages/core/src/core/scheduler/types.ts:19](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L19)

Internal metadata stored by

#### Schedule

decorator

#### Properties

##### cron

```ts
cron: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:20](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L20)

##### options

```ts
options: ScheduleOptions;
```

Defined in: [packages/core/src/core/scheduler/types.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L21)

***

### ScheduleOptions

Defined in: [packages/core/src/core/scheduler/types.ts:5](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L5)

Options for the

#### Schedule

decorator

#### Properties

##### execution?

```ts
optional execution: "main" | "worker";
```

Defined in: [packages/core/src/core/scheduler/types.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L13)

Execution mode: 'main' runs in main thread, 'worker' runs in Worker Thread (no DI support)

##### name?

```ts
optional name: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L7)

Custom name for the task (defaults to class name)

##### runOnStart?

```ts
optional runOnStart: boolean;
```

Defined in: [packages/core/src/core/scheduler/types.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L11)

Execute the task immediately on startup

##### timezone?

```ts
optional timezone: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L9)

Timezone for the cron expression (e.g., 'UTC', 'America/New_York')

***

### SchedulerStatus

Defined in: [packages/core/src/core/scheduler/types.ts:54](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L54)

Overall scheduler status

#### Properties

##### active

```ts
active: boolean;
```

Defined in: [packages/core/src/core/scheduler/types.ts:56](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L56)

Whether the scheduler is active

##### runningTasks

```ts
runningTasks: number;
```

Defined in: [packages/core/src/core/scheduler/types.ts:60](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L60)

Number of running tasks

##### stoppedTasks

```ts
stoppedTasks: number;
```

Defined in: [packages/core/src/core/scheduler/types.ts:62](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L62)

Number of stopped tasks

##### tasks

```ts
tasks: TaskInfo[];
```

Defined in: [packages/core/src/core/scheduler/types.ts:64](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L64)

List of all tasks

##### totalTasks

```ts
totalTasks: number;
```

Defined in: [packages/core/src/core/scheduler/types.ts:58](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L58)

Total number of registered tasks

***

### TaskEntry

Defined in: [packages/core/src/core/scheduler/types.ts:113](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L113)

Internal task entry in the registry

#### Properties

##### cronJob?

```ts
optional cronJob: ScheduledJobHandle;
```

Defined in: [packages/core/src/core/scheduler/types.ts:117](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L117)

##### instance?

```ts
optional instance: IScheduledTask;
```

Defined in: [packages/core/src/core/scheduler/types.ts:116](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L116)

##### lastError?

```ts
optional lastError: Error;
```

Defined in: [packages/core/src/core/scheduler/types.ts:121](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L121)

##### lastRun?

```ts
optional lastRun: Date;
```

Defined in: [packages/core/src/core/scheduler/types.ts:120](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L120)

##### metadata

```ts
metadata: ScheduleMetadata;
```

Defined in: [packages/core/src/core/scheduler/types.ts:118](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L118)

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:114](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L114)

##### status

```ts
status: TaskStatus;
```

Defined in: [packages/core/src/core/scheduler/types.ts:119](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L119)

##### taskClass

```ts
taskClass: ScheduledTaskConstructor;
```

Defined in: [packages/core/src/core/scheduler/types.ts:115](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L115)

***

### TaskInfo

Defined in: [packages/core/src/core/scheduler/types.ts:32](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L32)

Information about a registered task

#### Properties

##### cron

```ts
cron: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:36](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L36)

Cron expression

##### execution

```ts
execution: "main" | "worker";
```

Defined in: [packages/core/src/core/scheduler/types.ts:40](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L40)

Execution mode

##### lastError?

```ts
optional lastError: Error;
```

Defined in: [packages/core/src/core/scheduler/types.ts:48](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L48)

Last error if any

##### lastRun?

```ts
optional lastRun: Date;
```

Defined in: [packages/core/src/core/scheduler/types.ts:44](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L44)

Last execution time

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:34](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L34)

Task name

##### nextRun?

```ts
optional nextRun: Date;
```

Defined in: [packages/core/src/core/scheduler/types.ts:46](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L46)

Next scheduled execution time

##### status

```ts
status: TaskStatus;
```

Defined in: [packages/core/src/core/scheduler/types.ts:38](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L38)

Current status

##### timezone?

```ts
optional timezone: string;
```

Defined in: [packages/core/src/core/scheduler/types.ts:42](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L42)

Timezone

## Type Aliases

### TaskStatus

```ts
type TaskStatus = "running" | "stopped" | "error";
```

Defined in: [packages/core/src/core/scheduler/types.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L27)

Task status enumeration

## References

### Schedule

Re-exports [Schedule](../../../index.md#schedule)
