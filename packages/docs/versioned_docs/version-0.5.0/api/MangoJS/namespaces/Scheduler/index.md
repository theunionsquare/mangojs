---
sidebar_label: Scheduler
---

# Scheduler

Cron-based task scheduling

## Classes

### `abstract` ScheduledTask

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:35](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduledTask.ts#L35)
=======
Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:35](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduledTask.ts#L35)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:54](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduledTask.ts#L54)
=======
Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:54](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduledTask.ts#L54)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:64](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduledTask.ts#L64)
=======
Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:64](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduledTask.ts#L64)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:46](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduledTask.ts#L46)
=======
Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:46](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduledTask.ts#L46)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:40](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduledTask.ts#L40)
=======
Defined in: [packages/core/src/core/scheduler/ScheduledTask.ts:40](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduledTask.ts#L40)
>>>>>>> origin/main

Main execution method - called on each scheduled run.
Must be implemented by subclasses.

###### Returns

`void` \| `Promise`\<`void`\>

###### Implementation of

[`IScheduledTask`](#ischeduledtask).[`run`](#run-1)

***

### ScheduleRegistry

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:19](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L19)
=======
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:20](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L20)
>>>>>>> origin/main

Registry for managing scheduled tasks.
Handles registration, lifecycle management, and status tracking of all scheduled tasks.

#### Implements

- [`IScheduleRegistry`](#ischeduleregistry)

#### Constructors

##### Constructor

```ts
new ScheduleRegistry(): ScheduleRegistry;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L23)
=======
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:24](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L24)
>>>>>>> origin/main

###### Returns

[`ScheduleRegistry`](#scheduleregistry)

#### Methods

##### getStatus()

```ts
getStatus(): SchedulerStatus;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:150](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L150)
=======
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:152](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L152)
>>>>>>> origin/main

Get overall scheduler status

###### Returns

[`SchedulerStatus`](#schedulerstatus)

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`getStatus`](#getstatus-1)

##### getTask()

```ts
<<<<<<< HEAD
getTask(name): TaskInfo;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:142](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L142)
=======
getTask(name): TaskInfo | undefined;
```

Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:144](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L144)
>>>>>>> origin/main

Get information about a specific task

###### Parameters

###### name

`string`

###### Returns

<<<<<<< HEAD
[`TaskInfo`](#taskinfo)
=======
[`TaskInfo`](#taskinfo) \| `undefined`
>>>>>>> origin/main

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`getTask`](#gettask-1)

##### getTasks()

```ts
getTasks(): TaskInfo[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:135](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L135)
=======
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:137](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L137)
>>>>>>> origin/main

Get information about all registered tasks

###### Returns

[`TaskInfo`](#taskinfo)[]

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`getTasks`](#gettasks-1)

##### register()

```ts
register(taskClass): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:33](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L33)
=======
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:34](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L34)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L60)
=======
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:61](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L61)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:117](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L117)
=======
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:119](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L119)
>>>>>>> origin/main

Start all registered tasks

###### Returns

`void`

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`startAll`](#startall-1)

##### stop()

```ts
stop(name): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:100](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L100)
=======
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:102](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L102)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:126](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L126)
=======
Defined in: [packages/core/src/core/scheduler/ScheduleRegistry.ts:128](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/ScheduleRegistry.ts#L128)
>>>>>>> origin/main

Stop all running tasks

###### Returns

`void`

###### Implementation of

[`IScheduleRegistry`](#ischeduleregistry).[`stopAll`](#stopall-1)

## Interfaces

### IScheduledTask

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:93](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L93)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:92](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L92)
>>>>>>> origin/main

Interface for scheduled task implementations

#### Methods

##### onComplete()?

```ts
optional onComplete(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:99](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L99)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:98](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L98)
>>>>>>> origin/main

Called after task execution completes successfully

###### Returns

`void`

##### onError()?

```ts
optional onError(error): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:101](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L101)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:100](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L100)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:97](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L97)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:96](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L96)
>>>>>>> origin/main

Called before task execution starts

###### Returns

`void`

##### run()

```ts
run(): void | Promise<void>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:95](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L95)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:94](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L94)
>>>>>>> origin/main

Main execution method - called on each scheduled run

###### Returns

`void` \| `Promise`\<`void`\>

***

### IScheduleRegistry

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:71](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L71)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:70](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L70)
>>>>>>> origin/main

Interface for the Schedule Registry

#### Methods

##### getStatus()

```ts
getStatus(): SchedulerStatus;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:87](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L87)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:86](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L86)
>>>>>>> origin/main

Get overall scheduler status

###### Returns

[`SchedulerStatus`](#schedulerstatus)

##### getTask()

```ts
<<<<<<< HEAD
getTask(name): TaskInfo;
```

Defined in: [packages/core/src/core/scheduler/types.ts:77](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L77)
=======
getTask(name): TaskInfo | undefined;
```

Defined in: [packages/core/src/core/scheduler/types.ts:76](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L76)
>>>>>>> origin/main

Get a specific task by name

###### Parameters

###### name

`string`

###### Returns

<<<<<<< HEAD
[`TaskInfo`](#taskinfo)
=======
[`TaskInfo`](#taskinfo) \| `undefined`
>>>>>>> origin/main

##### getTasks()

```ts
getTasks(): TaskInfo[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:75](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L75)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:74](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L74)
>>>>>>> origin/main

Get all registered tasks

###### Returns

[`TaskInfo`](#taskinfo)[]

##### register()

```ts
register(taskClass): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:73](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L73)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:72](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L72)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:79](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L79)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:78](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L78)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:83](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L83)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:82](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L82)
>>>>>>> origin/main

Start all tasks

###### Returns

`void`

##### stop()

```ts
stop(name): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:81](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L81)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:80](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L80)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:85](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L85)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:84](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L84)
>>>>>>> origin/main

Stop all tasks

###### Returns

`void`

***

<<<<<<< HEAD
### ScheduledTaskConstructor

Defined in: [packages/core/src/core/scheduler/types.ts:107](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L107)
=======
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
>>>>>>> origin/main

Constructor type for ScheduledTask classes

#### Constructors

##### Constructor

```ts
new ScheduledTaskConstructor(...args): IScheduledTask;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:108](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L108)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:107](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L107)
>>>>>>> origin/main

###### Parameters

###### args

...`any`[]

###### Returns

[`IScheduledTask`](#ischeduledtask)

***

### ScheduleMetadata

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L20)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:19](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L19)
>>>>>>> origin/main

Internal metadata stored by

#### Schedule

decorator

#### Properties

##### cron

```ts
cron: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L21)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:20](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L20)
>>>>>>> origin/main

##### options

```ts
options: ScheduleOptions;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L22)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L21)
>>>>>>> origin/main

***

### ScheduleOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L6)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:5](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L5)
>>>>>>> origin/main

Options for the

#### Schedule

decorator

#### Properties

##### execution?

```ts
optional execution: "main" | "worker";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L14)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L13)
>>>>>>> origin/main

Execution mode: 'main' runs in main thread, 'worker' runs in Worker Thread (no DI support)

##### name?

```ts
optional name: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L8)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L7)
>>>>>>> origin/main

Custom name for the task (defaults to class name)

##### runOnStart?

```ts
optional runOnStart: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L12)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L11)
>>>>>>> origin/main

Execute the task immediately on startup

##### timezone?

```ts
optional timezone: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L10)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L9)
>>>>>>> origin/main

Timezone for the cron expression (e.g., 'UTC', 'America/New_York')

***

### SchedulerStatus

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:55](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L55)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:54](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L54)
>>>>>>> origin/main

Overall scheduler status

#### Properties

##### active

```ts
active: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:57](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L57)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:56](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L56)
>>>>>>> origin/main

Whether the scheduler is active

##### runningTasks

```ts
runningTasks: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:61](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L61)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:60](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L60)
>>>>>>> origin/main

Number of running tasks

##### stoppedTasks

```ts
stoppedTasks: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:63](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L63)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:62](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L62)
>>>>>>> origin/main

Number of stopped tasks

##### tasks

```ts
tasks: TaskInfo[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:65](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L65)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:64](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L64)
>>>>>>> origin/main

List of all tasks

##### totalTasks

```ts
totalTasks: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:59](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L59)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:58](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L58)
>>>>>>> origin/main

Total number of registered tasks

***

### TaskEntry

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:114](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L114)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:113](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L113)
>>>>>>> origin/main

Internal task entry in the registry

#### Properties

##### cronJob?

```ts
<<<<<<< HEAD
optional cronJob: Job;
```

Defined in: [packages/core/src/core/scheduler/types.ts:118](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L118)
=======
optional cronJob: ScheduledJobHandle;
```

Defined in: [packages/core/src/core/scheduler/types.ts:117](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L117)
>>>>>>> origin/main

##### instance?

```ts
optional instance: IScheduledTask;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:117](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L117)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:116](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L116)
>>>>>>> origin/main

##### lastError?

```ts
optional lastError: Error;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:122](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L122)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:121](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L121)
>>>>>>> origin/main

##### lastRun?

```ts
optional lastRun: Date;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:121](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L121)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:120](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L120)
>>>>>>> origin/main

##### metadata

```ts
metadata: ScheduleMetadata;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:119](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L119)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:118](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L118)
>>>>>>> origin/main

##### name

```ts
name: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:115](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L115)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:114](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L114)
>>>>>>> origin/main

##### status

```ts
status: TaskStatus;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:120](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L120)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:119](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L119)
>>>>>>> origin/main

##### taskClass

```ts
taskClass: ScheduledTaskConstructor;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:116](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L116)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:115](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L115)
>>>>>>> origin/main

***

### TaskInfo

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:33](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L33)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:32](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L32)
>>>>>>> origin/main

Information about a registered task

#### Properties

##### cron

```ts
cron: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L37)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:36](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L36)
>>>>>>> origin/main

Cron expression

##### execution

```ts
execution: "main" | "worker";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:41](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L41)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:40](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L40)
>>>>>>> origin/main

Execution mode

##### lastError?

```ts
optional lastError: Error;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:49](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L49)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:48](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L48)
>>>>>>> origin/main

Last error if any

##### lastRun?

```ts
optional lastRun: Date;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:45](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L45)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:44](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L44)
>>>>>>> origin/main

Last execution time

##### name

```ts
name: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:35](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L35)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:34](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L34)
>>>>>>> origin/main

Task name

##### nextRun?

```ts
optional nextRun: Date;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:47](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L47)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:46](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L46)
>>>>>>> origin/main

Next scheduled execution time

##### status

```ts
status: TaskStatus;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L39)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:38](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L38)
>>>>>>> origin/main

Current status

##### timezone?

```ts
optional timezone: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:43](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L43)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:42](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L42)
>>>>>>> origin/main

Timezone

## Type Aliases

### TaskStatus

```ts
type TaskStatus = "running" | "stopped" | "error";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/scheduler/types.ts:28](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/scheduler/types.ts#L28)
=======
Defined in: [packages/core/src/core/scheduler/types.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/scheduler/types.ts#L27)
>>>>>>> origin/main

Task status enumeration

## References

### Schedule

Re-exports [Schedule](../../../index.md#schedule)
