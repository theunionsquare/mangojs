---
sidebar_label: Queue
---

# Queue

BullMQ-based job queue system

## Classes

### QueueClient

Defined in: [packages/core/src/core/queue/QueueClient.ts:25](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueClient.ts#L25)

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

Defined in: [packages/core/src/core/queue/QueueClient.ts:30](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueClient.ts#L30)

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

Defined in: [packages/core/src/core/queue/QueueClient.ts:65](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueClient.ts#L65)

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

##### addFlow()

```ts
addFlow<T>(flow): Promise<string>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:140](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueClient.ts#L140)

Add a flow: the parent job runs after all its children complete
(children can be on other queues). Returns the parent job ID.

###### Type Parameters

###### T

`T`

###### Parameters

###### flow

[`FlowJob`](#flowjob)\<`T`\>

###### Returns

`Promise`\<`string`\>

###### Implementation of

[`IQueueClient`](#iqueueclient).[`addFlow`](#addflow-1)

##### addJob()

```ts
addJob<T>(
   queueName, 
   jobName, 
   data, 
options?): Promise<string>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:50](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueClient.ts#L50)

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

Defined in: [packages/core/src/core/queue/QueueClient.ts:178](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueClient.ts#L178)

Close all queue connections

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`IQueueClient`](#iqueueclient).[`close`](#close-2)

##### getJobStatus()

```ts
getJobStatus(queueName, jobId): Promise<JobStatus | null>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:79](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueClient.ts#L79)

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

Defined in: [packages/core/src/core/queue/QueueClient.ts:153](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueClient.ts#L153)

Get queue statistics

###### Parameters

###### queueName

`string`

###### Returns

`Promise`\<[`QueueStatus`](#queuestatus)\>

###### Implementation of

[`IQueueClient`](#iqueueclient).[`getQueueStatus`](#getqueuestatus-2)

##### removeJobScheduler()

```ts
removeJobScheduler(queueName, schedulerId): Promise<boolean>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:132](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueClient.ts#L132)

Remove a job scheduler. Resolves `true` if it existed.

###### Parameters

###### queueName

`string`

###### schedulerId

`string`

###### Returns

`Promise`\<`boolean`\>

###### Implementation of

[`IQueueClient`](#iqueueclient).[`removeJobScheduler`](#removejobscheduler-1)

##### upsertJobScheduler()

```ts
upsertJobScheduler<T>(
   queueName, 
   schedulerId, 
   repeat, 
template?): Promise<string | undefined>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:117](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueClient.ts#L117)

Create or update a job scheduler (repeatable job). Idempotent per
`schedulerId`: every instance can call it at startup and Redis keeps one
schedule, so jobs are not duplicated across instances.

###### Type Parameters

###### T

`T`

###### Parameters

###### queueName

`string`

###### schedulerId

`string`

###### repeat

[`JobSchedulerRepeat`](#jobschedulerrepeat)

###### template?

[`JobSchedulerTemplate`](#jobschedulertemplate)\<`T`\>

###### Returns

`Promise`\<`string` \| `undefined`\>

###### Example

```typescript
await client.upsertJobScheduler('reports', 'nightly', { pattern: '0 3 * * *', tz: 'Europe/London' },
  { name: 'build-report', data: { kind: 'daily' } })
```

###### Implementation of

[`IQueueClient`](#iqueueclient).[`upsertJobScheduler`](#upsertjobscheduler-1)

***

### QueueManager

Defined in: [packages/core/src/core/queue/QueueManager.ts:37](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L37)

QueueManager - Wrapper for BullMQ Worker (Consumer side)
Used by Worker Service to process jobs from queues

This class abstracts BullMQ implementation details.
No direct BullMQ calls should be made outside this wrapper.

#### Constructors

##### Constructor

```ts
new QueueManager(redisConfig): QueueManager;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:43](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L43)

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

Defined in: [packages/core/src/core/queue/QueueManager.ts:284](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L284)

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

Defined in: [packages/core/src/core/queue/QueueManager.ts:296](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L296)

Close all workers and connections

###### Returns

`Promise`\<`void`\>

##### getQueueStatus()

```ts
getQueueStatus(queueName): Promise<QueueStatus>;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:226](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L226)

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

Defined in: [packages/core/src/core/queue/QueueManager.ts:251](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L251)

Get status of all registered workers

###### Returns

`object`[]

##### pauseQueue()

```ts
pauseQueue(queueName): Promise<void>;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:268](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L268)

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

Defined in: [packages/core/src/core/queue/QueueManager.ts:70](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L70)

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

Defined in: [packages/core/src/core/queue/QueueManager.ts:276](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L276)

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

Defined in: [packages/core/src/core/queue/QueueManager.ts:50](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L50)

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

Defined in: [packages/core/src/core/queue/QueueManager.ts:196](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L196)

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

Defined in: [packages/core/src/core/queue/QueueManager.ts:170](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L170)

Start all registered workers

###### Returns

`void`

##### stop()

```ts
stop(queueName): Promise<void>;
```

Defined in: [packages/core/src/core/queue/QueueManager.ts:211](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L211)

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

Defined in: [packages/core/src/core/queue/QueueManager.ts:183](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/QueueManager.ts#L183)

Stop all registered workers

###### Returns

`Promise`\<`void`\>

## Interfaces

### FlowJob

Defined in: [packages/core/src/core/queue/types.ts:127](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L127)

A tree of jobs: the parent runs after all its children complete.

#### Type Parameters

##### T

`T` = `any`

#### Properties

##### children?

```ts
optional children: FlowJob<any>[];
```

Defined in: [packages/core/src/core/queue/types.ts:132](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L132)

##### data?

```ts
optional data: T;
```

Defined in: [packages/core/src/core/queue/types.ts:130](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L130)

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/queue/types.ts:128](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L128)

##### opts?

```ts
optional opts: JobOptions;
```

Defined in: [packages/core/src/core/queue/types.ts:131](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L131)

##### queueName

```ts
queueName: string;
```

Defined in: [packages/core/src/core/queue/types.ts:129](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L129)

***

### IQueueClient

Defined in: [packages/core/src/core/queue/types.ts:235](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L235)

Interface for Queue Client (used by API Service).
Only responsible for adding jobs to queues - never consumes.

#### Methods

##### addBulk()

```ts
addBulk<T>(queueName, jobs): Promise<string[]>;
```

Defined in: [packages/core/src/core/queue/types.ts:257](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L257)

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

##### addFlow()?

```ts
optional addFlow<T>(flow): Promise<string>;
```

Defined in: [packages/core/src/core/queue/types.ts:282](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L282)

Add a flow (parent job that waits for its children). Returns the parent job ID.

###### Type Parameters

###### T

`T`

###### Parameters

###### flow

[`FlowJob`](#flowjob)\<`T`\>

###### Returns

`Promise`\<`string`\>

##### addJob()

```ts
addJob<T>(
   queueName, 
   jobName, 
   data, 
options?): Promise<string>;
```

Defined in: [packages/core/src/core/queue/types.ts:244](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L244)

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

Defined in: [packages/core/src/core/queue/types.ts:293](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L293)

Close all connections

###### Returns

`Promise`\<`void`\>

##### getJobStatus()

```ts
getJobStatus(queueName, jobId): Promise<JobStatus | null>;
```

Defined in: [packages/core/src/core/queue/types.ts:264](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L264)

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

Defined in: [packages/core/src/core/queue/types.ts:288](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L288)

Get queue statistics

###### Parameters

###### queueName

`string`

Name of the queue

###### Returns

`Promise`\<[`QueueStatus`](#queuestatus)\>

##### removeJobScheduler()?

```ts
optional removeJobScheduler(queueName, schedulerId): Promise<boolean>;
```

Defined in: [packages/core/src/core/queue/types.ts:279](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L279)

Remove a job scheduler. Resolves `true` if it existed.

###### Parameters

###### queueName

`string`

###### schedulerId

`string`

###### Returns

`Promise`\<`boolean`\>

##### upsertJobScheduler()?

```ts
optional upsertJobScheduler<T>(
   queueName, 
   schedulerId, 
   repeat, 
template?): Promise<string | undefined>;
```

Defined in: [packages/core/src/core/queue/types.ts:271](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L271)

Create or update a job scheduler (repeatable job): runs `template` on
`repeat` (cron `pattern` or `every` ms). Idempotent per `schedulerId`, so
every instance can call it at startup.

###### Type Parameters

###### T

`T`

###### Parameters

###### queueName

`string`

###### schedulerId

`string`

###### repeat

[`JobSchedulerRepeat`](#jobschedulerrepeat)

###### template?

[`JobSchedulerTemplate`](#jobschedulertemplate)\<`T`\>

###### Returns

`Promise`\<`string` \| `undefined`\>

***

### IQueueWorkerHandler

Defined in: [packages/core/src/core/queue/types.ts:202](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L202)

Interface for queue worker handlers

#### Type Parameters

##### T

`T` = `any`

#### Methods

##### onCompleted()?

```ts
optional onCompleted(job, result): void;
```

Defined in: [packages/core/src/core/queue/types.ts:211](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L211)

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

Defined in: [packages/core/src/core/queue/types.ts:216](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L216)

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

Defined in: [packages/core/src/core/queue/types.ts:221](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L221)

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

Defined in: [packages/core/src/core/queue/types.ts:206](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L206)

Process a job from the queue

###### Parameters

###### job

[`Job`](#job)\<`T`\>

###### Returns

`Promise`\<`any`\>

***

### Job

Defined in: [packages/core/src/core/queue/types.ts:57](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L57)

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

Defined in: [packages/core/src/core/queue/types.ts:62](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L62)

##### data

```ts
data: T;
```

Defined in: [packages/core/src/core/queue/types.ts:60](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L60)

##### failedReason

```ts
failedReason: string;
```

Defined in: [packages/core/src/core/queue/types.ts:66](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L66)

##### id?

```ts
optional id: string;
```

Defined in: [packages/core/src/core/queue/types.ts:58](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L58)

##### name

```ts
name: N;
```

Defined in: [packages/core/src/core/queue/types.ts:59](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L59)

##### opts

```ts
opts: Record<string, any>;
```

Defined in: [packages/core/src/core/queue/types.ts:67](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L67)

##### progress

```ts
progress: JobProgress;
```

Defined in: [packages/core/src/core/queue/types.ts:64](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L64)

##### queueName

```ts
queueName: string;
```

Defined in: [packages/core/src/core/queue/types.ts:61](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L61)

##### returnvalue

```ts
returnvalue: R;
```

Defined in: [packages/core/src/core/queue/types.ts:65](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L65)

##### timestamp

```ts
timestamp: number;
```

Defined in: [packages/core/src/core/queue/types.ts:63](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L63)

#### Methods

##### log()

```ts
log(row): Promise<number>;
```

Defined in: [packages/core/src/core/queue/types.ts:69](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L69)

###### Parameters

###### row

`string`

###### Returns

`Promise`\<`number`\>

##### updateProgress()

```ts
updateProgress(progress): Promise<void>;
```

Defined in: [packages/core/src/core/queue/types.ts:68](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L68)

###### Parameters

###### progress

[`JobProgress`](#jobprogress-1)

###### Returns

`Promise`\<`void`\>

***

### JobData

Defined in: [packages/core/src/core/queue/types.ts:138](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L138)

Job data structure

#### Type Parameters

##### T

`T` = `any`

#### Properties

##### data

```ts
data: T;
```

Defined in: [packages/core/src/core/queue/types.ts:140](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L140)

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/queue/types.ts:139](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L139)

##### options?

```ts
optional options: JobOptions;
```

Defined in: [packages/core/src/core/queue/types.ts:141](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L141)

***

### JobOptions

Defined in: [packages/core/src/core/queue/types.ts:83](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L83)

Options for a job. The common BullMQ `JobsOptions` are typed here; any other
BullMQ option (`deduplication`, `parent`, `lifo`, `keepLogs`, ...) is passed
through unchanged.

#### Indexable

```ts
[option: string]: unknown
```

Other BullMQ JobsOptions, passed through.

#### Properties

##### attempts?

```ts
optional attempts: number;
```

Defined in: [packages/core/src/core/queue/types.ts:87](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L87)

Total attempts including the first.

##### backoff?

```ts
optional backoff: 
  | number
  | {
  delay?: number;
  type: "fixed" | "exponential" | string & object;
};
```

Defined in: [packages/core/src/core/queue/types.ts:89](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L89)

Retry backoff.

##### delay?

```ts
optional delay: number;
```

Defined in: [packages/core/src/core/queue/types.ts:85](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L85)

Delay before the job can run, in ms.

##### jobId?

```ts
optional jobId: string;
```

Defined in: [packages/core/src/core/queue/types.ts:97](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L97)

Custom job ID (deduplicates while the job exists).

##### priority?

```ts
optional priority: number;
```

Defined in: [packages/core/src/core/queue/types.ts:91](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L91)

Lower runs first (1 = highest).

##### removeOnComplete?

```ts
optional removeOnComplete: KeepJobs;
```

Defined in: [packages/core/src/core/queue/types.ts:93](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L93)

Remove when completed: see [KeepJobs](#keepjobs).

##### removeOnFail?

```ts
optional removeOnFail: KeepJobs;
```

Defined in: [packages/core/src/core/queue/types.ts:95](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L95)

Remove when failed: see [KeepJobs](#keepjobs).

##### repeat?

```ts
optional repeat: Record<string, unknown>;
```

Defined in: [packages/core/src/core/queue/types.ts:99](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L99)

Legacy repeat options; prefer `QueueClient.upsertJobScheduler()`.

***

### JobSchedulerRepeat

Defined in: [packages/core/src/core/queue/types.ts:108](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L108)

When a job scheduler fires: a cron `pattern` (with optional `tz`) or an
interval `every` in ms. Other BullMQ RepeatOptions are passed through.

#### Indexable

```ts
[option: string]: unknown
```

#### Properties

##### endDate?

```ts
optional endDate: string | number | Date;
```

Defined in: [packages/core/src/core/queue/types.ts:114](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L114)

##### every?

```ts
optional every: number;
```

Defined in: [packages/core/src/core/queue/types.ts:110](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L110)

##### immediately?

```ts
optional immediately: boolean;
```

Defined in: [packages/core/src/core/queue/types.ts:115](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L115)

##### limit?

```ts
optional limit: number;
```

Defined in: [packages/core/src/core/queue/types.ts:112](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L112)

##### pattern?

```ts
optional pattern: string;
```

Defined in: [packages/core/src/core/queue/types.ts:109](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L109)

##### startDate?

```ts
optional startDate: string | number | Date;
```

Defined in: [packages/core/src/core/queue/types.ts:113](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L113)

##### tz?

```ts
optional tz: string;
```

Defined in: [packages/core/src/core/queue/types.ts:111](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L111)

***

### JobSchedulerTemplate

Defined in: [packages/core/src/core/queue/types.ts:120](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L120)

The job a scheduler creates on each run.

#### Type Parameters

##### T

`T` = `any`

#### Properties

##### data?

```ts
optional data: T;
```

Defined in: [packages/core/src/core/queue/types.ts:122](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L122)

##### name?

```ts
optional name: string;
```

Defined in: [packages/core/src/core/queue/types.ts:121](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L121)

##### opts?

```ts
optional opts: JobOptions;
```

Defined in: [packages/core/src/core/queue/types.ts:123](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L123)

***

### JobStatus

Defined in: [packages/core/src/core/queue/types.ts:147](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L147)

Job status information

#### Properties

##### attemptsMade

```ts
attemptsMade: number;
```

Defined in: [packages/core/src/core/queue/types.ts:155](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L155)

##### data

```ts
data: any;
```

Defined in: [packages/core/src/core/queue/types.ts:152](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L152)

##### failedReason?

```ts
optional failedReason: string;
```

Defined in: [packages/core/src/core/queue/types.ts:154](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L154)

##### id

```ts
id: string;
```

Defined in: [packages/core/src/core/queue/types.ts:148](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L148)

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/queue/types.ts:149](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L149)

##### progress

```ts
progress: number;
```

Defined in: [packages/core/src/core/queue/types.ts:151](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L151)

##### returnValue?

```ts
optional returnValue: any;
```

Defined in: [packages/core/src/core/queue/types.ts:153](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L153)

##### status

```ts
status: "waiting" | "active" | "completed" | "failed" | "delayed";
```

Defined in: [packages/core/src/core/queue/types.ts:150](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L150)

##### timestamp

```ts
timestamp: number;
```

Defined in: [packages/core/src/core/queue/types.ts:156](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L156)

***

### QueueStatus

Defined in: [packages/core/src/core/queue/types.ts:162](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L162)

Queue status information

#### Properties

##### active

```ts
active: number;
```

Defined in: [packages/core/src/core/queue/types.ts:165](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L165)

##### completed

```ts
completed: number;
```

Defined in: [packages/core/src/core/queue/types.ts:166](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L166)

##### delayed

```ts
delayed: number;
```

Defined in: [packages/core/src/core/queue/types.ts:168](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L168)

##### failed

```ts
failed: number;
```

Defined in: [packages/core/src/core/queue/types.ts:167](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L167)

##### name

```ts
name: string;
```

Defined in: [packages/core/src/core/queue/types.ts:163](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L163)

##### paused

```ts
paused: boolean;
```

Defined in: [packages/core/src/core/queue/types.ts:169](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L169)

##### waiting

```ts
waiting: number;
```

Defined in: [packages/core/src/core/queue/types.ts:164](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L164)

***

### QueueWorkerMetadata

Defined in: [packages/core/src/core/queue/types.ts:194](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L194)

Metadata for

#### Queue Worker

decorator

#### Properties

##### options

```ts
options: WorkerOptionsInput;
```

Defined in: [packages/core/src/core/queue/types.ts:196](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L196)

##### queueName

```ts
queueName: string;
```

Defined in: [packages/core/src/core/queue/types.ts:195](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L195)

***

### RedisClientLike

Defined in: [packages/core/src/core/queue/types.ts:11](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L11)

The part of an ioredis client MangoJS uses. Accepting this instead of the
ioredis type keeps `ioredis` an optional dependency for type checking too;
an ioredis `Redis` instance satisfies it.

#### Methods

##### decr()

```ts
decr(key): Promise<number>;
```

Defined in: [packages/core/src/core/queue/types.ts:14](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L14)

###### Parameters

###### key

`string`

###### Returns

`Promise`\<`number`\>

##### del()

```ts
del(...keys): Promise<number>;
```

Defined in: [packages/core/src/core/queue/types.ts:15](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L15)

###### Parameters

###### keys

...`string`[]

###### Returns

`Promise`\<`number`\>

##### incr()

```ts
incr(key): Promise<number>;
```

Defined in: [packages/core/src/core/queue/types.ts:13](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L13)

###### Parameters

###### key

`string`

###### Returns

`Promise`\<`number`\>

##### on()

```ts
on(event, listener): unknown;
```

Defined in: [packages/core/src/core/queue/types.ts:18](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L18)

###### Parameters

###### event

`"error"`

###### listener

(`error`) => `void`

###### Returns

`unknown`

##### pexpire()

```ts
pexpire(key, ms): Promise<number>;
```

Defined in: [packages/core/src/core/queue/types.ts:16](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L16)

###### Parameters

###### key

`string`

###### ms

`number`

###### Returns

`Promise`\<`number`\>

##### pttl()

```ts
pttl(key): Promise<number>;
```

Defined in: [packages/core/src/core/queue/types.ts:17](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L17)

###### Parameters

###### key

`string`

###### Returns

`Promise`\<`number`\>

##### quit()

```ts
quit(): Promise<unknown>;
```

Defined in: [packages/core/src/core/queue/types.ts:19](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L19)

###### Returns

`Promise`\<`unknown`\>

##### set()

```ts
set(
   key, 
   value, ...
args): Promise<unknown>;
```

Defined in: [packages/core/src/core/queue/types.ts:12](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L12)

###### Parameters

###### key

`string`

###### value

`string`

###### args

...`any`[]

###### Returns

`Promise`\<`unknown`\>

***

### RedisConfig

Defined in: [packages/core/src/core/queue/types.ts:25](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L25)

Redis connection configuration

#### Properties

##### db?

```ts
optional db: number;
```

Defined in: [packages/core/src/core/queue/types.ts:41](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L41)

Database number.

##### host?

```ts
optional host: string;
```

Defined in: [packages/core/src/core/queue/types.ts:33](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L33)

Redis host. Default `localhost` (ignored when `url` is set, unless given).

##### options?

```ts
optional options: Record<string, unknown>;
```

Defined in: [packages/core/src/core/queue/types.ts:48](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L48)

Any other ioredis option (`connectTimeout`, `family`, ...), applied last.

##### password?

```ts
optional password: string;
```

Defined in: [packages/core/src/core/queue/types.ts:39](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L39)

Password.

##### port?

```ts
optional port: number;
```

Defined in: [packages/core/src/core/queue/types.ts:35](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L35)

Redis port. Default `6379`.

##### tls?

```ts
optional tls: boolean | Record<string, unknown>;
```

Defined in: [packages/core/src/core/queue/types.ts:46](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L46)

TLS: `true`, or Node `tls.connect` options such as `{ ca, servername }`.
`false` turns it off even for `rediss://`.

##### url?

```ts
optional url: string;
```

Defined in: [packages/core/src/core/queue/types.ts:31](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L31)

Connection URL: `redis://[user:pass@]host[:port][/db]`, or `rediss://`
for TLS (managed Redis: Upstash, ElastiCache, Azure, Redis Cloud).
Explicit fields below override the URL's parts.

##### username?

```ts
optional username: string;
```

Defined in: [packages/core/src/core/queue/types.ts:37](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L37)

ACL username (Redis 6+).

***

### WorkerOptions

Defined in: [packages/core/src/core/queue/types.ts:175](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L175)

Worker configuration options

#### Indexable

```ts
[option: string]: unknown
```

Other BullMQ WorkerOptions, passed through (`connection` is ignored).

#### Properties

##### concurrency?

```ts
optional concurrency: number;
```

Defined in: [packages/core/src/core/queue/types.ts:177](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L177)

Jobs processed in parallel by this worker. Default 1.

##### limiter?

```ts
optional limiter: object;
```

Defined in: [packages/core/src/core/queue/types.ts:183](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L183)

Rate limit for the whole queue: at most `max` jobs per `duration` ms.

###### duration

```ts
duration: number;
```

###### max

```ts
max: number;
```

##### lockDuration?

```ts
optional lockDuration: number;
```

Defined in: [packages/core/src/core/queue/types.ts:179](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L179)

Job lock duration in ms.

##### maxStalledCount?

```ts
optional maxStalledCount: number;
```

Defined in: [packages/core/src/core/queue/types.ts:181](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L181)

Times a stalled job is retried before failing.

## Type Aliases

### JobProgress

```ts
type JobProgress = string | boolean | number | object;
```

Defined in: [packages/core/src/core/queue/types.ts:4](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L4)

Progress value reported by a job (mirrors BullMQ's `JobProgress`).

***

### KeepJobs

```ts
type KeepJobs = 
  | boolean
  | number
  | {
  age?: number;
  count?: number;
};
```

Defined in: [packages/core/src/core/queue/types.ts:76](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L76)

Removal policy: `true`, a number of jobs to keep, or `{ age, count }` (age in seconds).

***

### QueueWorkerConstructor()

```ts
type QueueWorkerConstructor = (...args) => IQueueWorkerHandler;
```

Defined in: [packages/core/src/core/queue/types.ts:227](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L227)

Constructor type for queue worker classes

#### Parameters

##### args

...`any`[]

#### Returns

[`IQueueWorkerHandler`](#iqueueworkerhandler)

***

### WorkerOptionsInput

```ts
type WorkerOptionsInput = 
  | WorkerOptions
  | () => WorkerOptions;
```

Defined in: [packages/core/src/core/queue/types.ts:189](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/types.ts#L189)

Options for `@QueueWorker`: an object, or a function read when the worker is registered (e.g. from env).

## Functions

### toIORedisOptions()

```ts
function toIORedisOptions(config): Record<string, unknown>;
```

Defined in: [packages/core/src/core/queue/redisConnection.ts:13](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/queue/redisConnection.ts#L13)

**`Internal`**

Turn a [RedisConfig](#redisconfig) into ioredis options (also accepted by BullMQ's
`connection`). Precedence: `url` \< explicit fields \< `options`.

- `url`: `redis://[user:pass@]host[:port][/db]`; `rediss://` enables TLS.
- `tls`: `true` (or `{ ca, servername, ... }`) enables TLS; `false` disables
  it even for `rediss://`.

#### Parameters

##### config

[`RedisConfig`](#redisconfig)

#### Returns

`Record`\<`string`, `unknown`\>

## References

### QUEUE\_WORKER\_METADATA\_KEY

Re-exports [QUEUE_WORKER_METADATA_KEY](../Decorators/index.md#queue_worker_metadata_key)

***

### QueueWorker

Re-exports [QueueWorker](../../../index.md#queueworker)
