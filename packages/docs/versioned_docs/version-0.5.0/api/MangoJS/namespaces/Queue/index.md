---
sidebar_label: Queue
---

# Queue

BullMQ-based job queue system

## Classes

### QueueClient

Defined in: [packages/core/src/core/queue/QueueClient.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L21)

QueueClient - Wrapper for BullMQ Queue (Producer side)
Used by API Service to add jobs to queues

This class abstracts BullMQ implementation details.
No direct BullMQ calls should be made outside this wrapper.

#### Implements

- [`IQueueClient`](#iqueueclient)

#### Constructors

##### Constructor

```ts
new QueueClient(redisConfig): QueueClient;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:25](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L25)

###### Parameters

###### redisConfig

[`RedisConfig`](#redisconfig)

###### Returns

[`QueueClient`](#queueclient)

#### Methods

##### addBulk()

```ts
addBulk<T>(queueName, jobs): Promise<string[]>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:72](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L72)

Add multiple jobs to a queue in bulk

###### Type Parameters

###### T

`T`

###### Parameters

###### queueName

`string`

###### jobs

[`JobData`](#jobdata-1)\<`T`\>[]

###### Returns

`Promise`\<`string`[]\>

###### Implementation of

[`IQueueClient`](#iqueueclient).[`addBulk`](#addbulk-1)

##### addJob()

```ts
addJob<T>(
   queueName, 
   jobName, 
   data, 
options?): Promise<string>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:50](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L50)

Add a single job to a queue

###### Type Parameters

###### T

`T`

###### Parameters

###### queueName

`string`

###### jobName

`string`

###### data

`T`

###### options?

[`JobOptions`](#joboptions)

###### Returns

`Promise`\<`string`\>

###### Implementation of

[`IQueueClient`](#iqueueclient).[`addJob`](#addjob-1)

##### close()

```ts
close(): Promise<void>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:147](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L147)

Close all queue connections

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`IQueueClient`](#iqueueclient).[`close`](#close-2)

##### getJobStatus()

```ts
getJobStatus(queueName, jobId): Promise<JobStatus | null>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:96](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L96)

Get the status of a specific job

###### Parameters

###### queueName

`string`

###### jobId

`string`

###### Returns

`Promise`\<[`JobStatus`](#jobstatus) \| `null`\>

###### Implementation of

[`IQueueClient`](#iqueueclient).[`getJobStatus`](#getjobstatus-1)

##### getQueueStatus()

```ts
getQueueStatus(queueName): Promise<QueueStatus>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:122](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L122)

Get queue statistics

###### Parameters

###### queueName

`string`

###### Returns

`Promise`\<[`QueueStatus`](#queuestatus)\>

###### Implementation of

[`IQueueClient`](#iqueueclient).[`getQueueStatus`](#getqueuestatus-2)

***

### QueueManager

Defined in: [packages/core/src/core/queue/QueueManager.ts:35](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L35)

QueueManager - Wrapper for BullMQ Worker (Consumer side)
Used by Worker Service to process jobs from queues

This class abstracts BullMQ implementation details.
No direct BullMQ calls should be made outside this wrapper.

#### Constructors

##### Constructor

```ts
new QueueManager(redisConfig): QueueManager;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:41](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L41)

###### Parameters

###### redisConfig

[`RedisConfig`](#redisconfig)

###### Returns

[`QueueManager`](#queuemanager)

#### Methods

##### cleanQueue()

```ts
cleanQueue(
   queueName, 
   grace?, 
status?): Promise<void>;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:307](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L307)

Clean completed/failed jobs from a queue

###### Parameters

###### queueName

`string`

###### grace?

`number` = `0`

###### status?

`"completed"` | `"failed"`

###### Returns

`Promise`\<`void`\>

##### close()

```ts
close(): Promise<void>;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:319](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L319)

Close all workers and connections

###### Returns

`Promise`\<`void`\>

##### getQueueStatus()

```ts
getQueueStatus(queueName): Promise<QueueStatus>;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:249](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L249)

Get queue status/statistics

###### Parameters

###### queueName

`string`

###### Returns

`Promise`\<[`QueueStatus`](#queuestatus)\>

##### getWorkersStatus()

```ts
getWorkersStatus(): object[];
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:274](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L274)

Get status of all registered workers

###### Returns

`object`[]

##### pauseQueue()

```ts
pauseQueue(queueName): Promise<void>;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:291](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L291)

Pause a queue (stops new jobs from being processed)

###### Parameters

###### queueName

`string`

###### Returns

`Promise`\<`void`\>

##### register()

```ts
register(workerClass): void;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:73](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L73)

Register a worker class decorated with

###### Parameters

###### workerClass

[`QueueWorkerConstructor`](#queueworkerconstructor)

###### Returns

`void`

###### Queue Worker

##### resumeQueue()

```ts
resumeQueue(queueName): Promise<void>;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:299](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L299)

Resume a paused queue

###### Parameters

###### queueName

`string`

###### Returns

`Promise`\<`void`\>

##### setContainer()

```ts
setContainer(container): void;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:48](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L48)

Set the Inversify container for dependency injection

###### Parameters

###### container

`Container`

###### Returns

`void`

##### start()

```ts
start(queueName): void;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:219](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L219)

Start a specific worker by queue name

###### Parameters

###### queueName

`string`

###### Returns

`void`

##### startAll()

```ts
startAll(): void;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:193](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L193)

Start all registered workers

###### Returns

`void`

##### stop()

```ts
stop(queueName): Promise<void>;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:234](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L234)

Stop a specific worker by queue name

###### Parameters

###### queueName

`string`

###### Returns

`Promise`\<`void`\>

##### stopAll()

```ts
stopAll(): Promise<void>;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:206](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L206)

Stop all registered workers

###### Returns

`Promise`\<`void`\>

## Interfaces

### IQueueClient

Defined in: [packages/core/src/core/queue/types.ts:153](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L153)

Interface for Queue Client (used by API Service).
Only responsible for adding jobs to queues - never consumes.

#### Methods

##### addBulk()

```ts
addBulk<T>(queueName, jobs): Promise<string[]>;
```

Defined in: [packages/core/src/core/queue/types.ts:175](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L175)

Add multiple jobs to a queue in bulk

###### Type Parameters

###### T

`T`

###### Parameters

###### queueName

`string`

Name of the queue

###### jobs

[`JobData`](#jobdata-1)\<`T`\>[]

Array of job data

###### Returns

`Promise`\<`string`[]\>

Array of Job IDs

##### addJob()

```ts
addJob<T>(
   queueName, 
   jobName, 
   data, 
options?): Promise<string>;
```

Defined in: [packages/core/src/core/queue/types.ts:162](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L162)

Add a single job to a queue

###### Type Parameters

###### T

`T`

###### Parameters

###### queueName

`string`

Name of the queue

###### jobName

`string`

Name/type of the job

###### data

`T`

Job payload data

###### options?

[`JobOptions`](#joboptions)

Optional job configuration

###### Returns

`Promise`\<`string`\>

Job ID

##### close()

```ts
close(): Promise<void>;
```

Defined in: [packages/core/src/core/queue/types.ts:193](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L193)

Close all connections

###### Returns

`Promise`\<`void`\>

##### getJobStatus()

```ts
getJobStatus(queueName, jobId): Promise<JobStatus | null>;
```

Defined in: [packages/core/src/core/queue/types.ts:182](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L182)

Get the status of a specific job

###### Parameters

###### queueName

`string`

Name of the queue

###### jobId

`string`

Job ID

###### Returns

`Promise`\<[`JobStatus`](#jobstatus) \| `null`\>

##### getQueueStatus()

```ts
getQueueStatus(queueName): Promise<QueueStatus>;
```

Defined in: [packages/core/src/core/queue/types.ts:188](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L188)

Get queue statistics

###### Parameters

###### queueName

`string`

Name of the queue

###### Returns

`Promise`\<[`QueueStatus`](#queuestatus)\>

***

### IQueueWorkerHandler

Defined in: [packages/core/src/core/queue/types.ts:120](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L120)

Interface for queue worker handlers

#### Type Parameters

##### T

`T` = `any`

#### Methods

##### onCompleted()?

```ts
optional onCompleted(job, result): void;
```

Defined in: [packages/core/src/core/queue/types.ts:129](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L129)

Called when a job completes successfully

###### Parameters

###### job

[`Job`](#job)\<`T`\>

###### result

`any`

###### Returns

`void`

##### onFailed()?

```ts
optional onFailed(job, error): void;
```

Defined in: [packages/core/src/core/queue/types.ts:134](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L134)

Called when a job fails

###### Parameters

###### job

[`Job`](#job)\<`T`\>

###### error

`Error`

###### Returns

`void`

##### onProgress()?

```ts
optional onProgress(job, progress): void;
```

Defined in: [packages/core/src/core/queue/types.ts:139](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L139)

Called when job progress is updated

###### Parameters

###### job

[`Job`](#job)\<`T`\>

###### progress

[`JobProgress`](#jobprogress-1)

###### Returns

`void`

##### process()

```ts
process(job): Promise<any>;
```

Defined in: [packages/core/src/core/queue/types.ts:124](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L124)

Process a job from the queue

###### Parameters

###### job

[`Job`](#job)\<`T`\>

###### Returns

`Promise`\<`any`\>

***

### Job

Defined in: [packages/core/src/core/queue/types.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L22)

A job in the queue. Normally jobs are created implicitly when you add one with `Queue.addJob(...)`.

This is a structural subset of BullMQ's `Job`, so these declarations do not require the optional
`bullmq` types; BullMQ's own `Job` is assignable to it. Cast to BullMQ's `Job` if you need other members.

#### Type Parameters

##### T

`T` = `any`

##### R

`R` = `any`

##### N

`N` *extends* `string` = `string`

#### Properties

##### attemptsMade

```ts
attemptsMade: number;
```

Defined in: [packages/core/src/core/queue/types.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L27)

##### data

```ts
data: T;
```

Defined in: [packages/core/src/core/queue/types.ts:25](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L25)

##### failedReason

```ts
failedReason: string;
```

Defined in: [packages/core/src/core/queue/types.ts:31](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L31)

##### id?

```ts
optional id: string;
```

Defined in: [packages/core/src/core/queue/types.ts:23](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L23)

##### name

```ts
name: N;
```

Defined in: [packages/core/src/core/queue/types.ts:24](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L24)

##### opts

```ts
opts: Record<string, any>;
```

Defined in: [packages/core/src/core/queue/types.ts:32](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L32)

##### progress

```ts
progress: JobProgress;
```

Defined in: [packages/core/src/core/queue/types.ts:29](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L29)

##### queueName

```ts
queueName: string;
```

Defined in: [packages/core/src/core/queue/types.ts:26](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L26)

##### returnvalue

```ts
returnvalue: R;
```

Defined in: [packages/core/src/core/queue/types.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L30)

##### timestamp

```ts
timestamp: number;
```

Defined in: [packages/core/src/core/queue/types.ts:28](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L28)

#### Methods

##### log()

```ts
log(row): Promise<number>;
```

Defined in: [packages/core/src/core/queue/types.ts:34](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L34)

###### Parameters

###### row

`string`

###### Returns

`Promise`\<`number`\>

##### updateProgress()

```ts
updateProgress(progress): Promise<void>;
```

Defined in: [packages/core/src/core/queue/types.ts:33](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L33)

###### Parameters

###### progress

[`JobProgress`](#jobprogress-1)

###### Returns

`Promise`\<`void`\>

***

### JobData

Defined in: [packages/core/src/core/queue/types.ts:63](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L63)

Job data structure

#### Type Parameters

##### T

`T` = `any`

#### Properties

##### data

```ts
data: T;
```

Defined in: [packages/core/src/core/queue/types.ts:65](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L65)

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/queue/types.ts:64](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L64)

##### options?

```ts
optional options: JobOptions;
```

Defined in: [packages/core/src/core/queue/types.ts:66](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L66)

***

### JobOptions

Defined in: [packages/core/src/core/queue/types.ts:40](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L40)

Options for adding a job to a queue

#### Properties

##### attempts?

```ts
optional attempts: number;
```

Defined in: [packages/core/src/core/queue/types.ts:44](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L44)

Number of retry attempts on failure

##### backoff?

```ts
optional backoff: object;
```

Defined in: [packages/core/src/core/queue/types.ts:46](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L46)

Backoff strategy for retries

###### delay

```ts
delay: number;
```

###### type

```ts
type: "fixed" | "exponential";
```

##### delay?

```ts
optional delay: number;
```

Defined in: [packages/core/src/core/queue/types.ts:42](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L42)

Delay before the job is processed (ms)

##### jobId?

```ts
optional jobId: string;
```

Defined in: [packages/core/src/core/queue/types.ts:57](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L57)

Unique job ID (prevents duplicates)

##### priority?

```ts
optional priority: number;
```

Defined in: [packages/core/src/core/queue/types.ts:51](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L51)

Job priority (lower = higher priority)

##### removeOnComplete?

```ts
optional removeOnComplete: number | boolean;
```

Defined in: [packages/core/src/core/queue/types.ts:53](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L53)

Remove job from queue after completion

##### removeOnFail?

```ts
optional removeOnFail: number | boolean;
```

Defined in: [packages/core/src/core/queue/types.ts:55](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L55)

Remove job from queue after failure

***

### JobStatus

Defined in: [packages/core/src/core/queue/types.ts:72](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L72)

Job status information

#### Properties

##### attemptsMade

```ts
attemptsMade: number;
```

Defined in: [packages/core/src/core/queue/types.ts:80](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L80)

##### data

```ts
data: any;
```

Defined in: [packages/core/src/core/queue/types.ts:77](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L77)

##### failedReason?

```ts
optional failedReason: string;
```

Defined in: [packages/core/src/core/queue/types.ts:79](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L79)

##### id

```ts
id: string;
```

Defined in: [packages/core/src/core/queue/types.ts:73](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L73)

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/queue/types.ts:74](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L74)

##### progress

```ts
progress: number;
```

Defined in: [packages/core/src/core/queue/types.ts:76](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L76)

##### returnValue?

```ts
optional returnValue: any;
```

Defined in: [packages/core/src/core/queue/types.ts:78](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L78)

##### status

```ts
status: "waiting" | "active" | "completed" | "failed" | "delayed";
```

Defined in: [packages/core/src/core/queue/types.ts:75](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L75)

##### timestamp

```ts
timestamp: number;
```

Defined in: [packages/core/src/core/queue/types.ts:81](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L81)

***

### QueueStatus

Defined in: [packages/core/src/core/queue/types.ts:87](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L87)

Queue status information

#### Properties

##### active

```ts
active: number;
```

Defined in: [packages/core/src/core/queue/types.ts:90](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L90)

##### completed

```ts
completed: number;
```

Defined in: [packages/core/src/core/queue/types.ts:91](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L91)

##### delayed

```ts
delayed: number;
```

Defined in: [packages/core/src/core/queue/types.ts:93](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L93)

##### failed

```ts
failed: number;
```

Defined in: [packages/core/src/core/queue/types.ts:92](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L92)

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/queue/types.ts:88](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L88)

##### paused

```ts
paused: boolean;
```

Defined in: [packages/core/src/core/queue/types.ts:94](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L94)

##### waiting

```ts
waiting: number;
```

Defined in: [packages/core/src/core/queue/types.ts:89](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L89)

***

### QueueWorkerMetadata

Defined in: [packages/core/src/core/queue/types.ts:112](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L112)

Metadata for

#### Queue Worker

decorator

#### Properties

##### options

```ts
options: WorkerOptions;
```

Defined in: [packages/core/src/core/queue/types.ts:114](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L114)

##### queueName

```ts
queueName: string;
```

Defined in: [packages/core/src/core/queue/types.ts:113](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L113)

***

### RedisConfig

Defined in: [packages/core/src/core/queue/types.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L9)

Redis connection configuration

#### Properties

##### db?

```ts
optional db: number;
```

Defined in: [packages/core/src/core/queue/types.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L13)

##### host

```ts
host: string;
```

Defined in: [packages/core/src/core/queue/types.ts:10](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L10)

##### password?

```ts
optional password: string;
```

Defined in: [packages/core/src/core/queue/types.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L12)

##### port

```ts
port: number;
```

Defined in: [packages/core/src/core/queue/types.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L11)

***

### WorkerOptions

Defined in: [packages/core/src/core/queue/types.ts:100](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L100)

Worker configuration options

#### Properties

##### concurrency?

```ts
optional concurrency: number;
```

Defined in: [packages/core/src/core/queue/types.ts:102](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L102)

Number of concurrent jobs to process

##### lockDuration?

```ts
optional lockDuration: number;
```

Defined in: [packages/core/src/core/queue/types.ts:104](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L104)

Lock duration for a job (ms)

##### maxStalledCount?

```ts
optional maxStalledCount: number;
```

Defined in: [packages/core/src/core/queue/types.ts:106](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L106)

Maximum stalled count before failing

## Type Aliases

### JobProgress

```ts
type JobProgress = string | boolean | number | object;
```

Defined in: [packages/core/src/core/queue/types.ts:4](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L4)

Progress value reported by a job (mirrors BullMQ's `JobProgress`).

***

### QueueWorkerConstructor()

```ts
type QueueWorkerConstructor = (...args) => IQueueWorkerHandler;
```

Defined in: [packages/core/src/core/queue/types.ts:145](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L145)

Constructor type for queue worker classes

#### Parameters

##### args

...`any`[]

#### Returns

[`IQueueWorkerHandler`](#iqueueworkerhandler)

## References

### QUEUE\_WORKER\_METADATA\_KEY

Re-exports [QUEUE_WORKER_METADATA_KEY](../Decorators/index.md#queue_worker_metadata_key)

***

### QueueWorker

Re-exports [QueueWorker](../../../index.md#queueworker)
