---
sidebar_label: Queue
---

# Queue

BullMQ-based job queue system

## Classes

<<<<<<< HEAD
### Job

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:15

Job

This class represents a Job in the queue. Normally job are implicitly created when
you add a job to the queue with methods such as Queue.addJob( ... )

A Job instance is also passed to the Worker's process function.

#### Type Parameters

##### DataType

`DataType` = `any`

##### ReturnType

`ReturnType` = `any`

##### NameType

`NameType` *extends* `string` = `string`

#### Implements

- `MinimalJob`\<`DataType`, `ReturnType`, `NameType`\>

#### Constructors

##### Constructor

```ts
new Job<DataType, ReturnType, NameType>(
   queue, 
   name, 
   data, 
   opts?, 
id?): Job<DataType, ReturnType, NameType>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:138

###### Parameters

###### queue

`MinimalQueue`

###### name

`NameType`

The name of the Job

###### data

`DataType`

The payload for this job.

###### opts?

`JobsOptions`

The options object for this job.

###### id?

`string`

###### Returns

[`Job`](#job)\<`DataType`, `ReturnType`, `NameType`\>

#### Properties

##### attemptsMade

```ts
attemptsMade: number;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:75

Number of attempts after the job has failed.

###### Default Value

```ts
0
```

###### Implementation of

```ts
MinimalJob.attemptsMade
```

##### attemptsStarted

```ts
attemptsStarted: number;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:70

Number of attempts when job is moved to active.

###### Default Value

```ts
0
```

##### data

```ts
data: DataType;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:24

The payload for this job.

###### Implementation of

```ts
MinimalJob.data
```

##### ~~debounceId?~~

```ts
optional debounceId: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:110

Debounce identifier.

###### Deprecated

use deduplicationId

##### deduplicationId?

```ts
optional deduplicationId: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:114

Deduplication identifier.

##### deferredFailure

```ts
deferredFailure: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:89

Deferred failure. Stores a failed message and marks this job to be failed directly
as soon as the job is picked up by a worker, and using this string as the failed reason.

##### delay

```ts
delay: number;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:54

An amount of milliseconds to wait until this job can be processed.

###### Default Value

```ts
0
```

###### Implementation of

```ts
MinimalJob.delay
```

##### ~~discarded~~

```ts
protected discarded: boolean;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:136

###### Deprecated

use UnrecoverableError

##### failedReason

```ts
failedReason: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:84

Reason for failing.

###### Implementation of

```ts
MinimalJob.failedReason
```

##### finishedOn?

```ts
optional finishedOn: number;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:93

Timestamp for when the job finished (completed or failed).

###### Implementation of

```ts
MinimalJob.finishedOn
```

##### id?

```ts
optional id: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:29

###### Implementation of

```ts
MinimalJob.id
```

##### name

```ts
name: NameType;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:20

The name of the Job

###### Implementation of

```ts
MinimalJob.name
```

##### nextRepeatableJobId?

```ts
optional nextRepeatableJobId: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:123

Produced next repetable job Id.

##### opts

```ts
opts: JobsOptions;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:28

The options object for this job.

###### Implementation of

```ts
MinimalJob.opts
```

##### parent?

```ts
optional parent: ParentKeys;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:105

Object that contains parentId (id) and parent queueKey.

###### Implementation of

```ts
MinimalJob.parent
```

##### parentKey?

```ts
optional parentKey: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:101

Fully qualified key (including the queue prefix) pointing to the parent of this job.

###### Implementation of

```ts
MinimalJob.parentKey
```

##### priority

```ts
priority: number;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:61

Ranges from 0 (highest priority) to 2 097 152 (lowest priority). Note that
using priorities has a slight impact on performance,
so do not use it if not required.

###### Default Value

```ts
0
```

##### processedBy?

```ts
optional processedBy: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:131

The worker name that is processing or processed this job.

##### processedOn?

```ts
optional processedOn: number;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:97

Timestamp for when the job was processed.

###### Implementation of

```ts
MinimalJob.processedOn
```

##### progress

```ts
progress: JobProgress;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:39

The progress a job has performed so far.

###### Default Value

```ts
0
```

###### Implementation of

```ts
MinimalJob.progress
```

##### queue

```ts
protected queue: MinimalQueue;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:16

##### queueQualifiedName

```ts
readonly queueQualifiedName: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:34

It includes the prefix, the namespace separator :, and queue name.

###### See

[https://www.gnu.org/software/gawk/manual/html\_node/Qualified-Names.html](https://www.gnu.org/software/gawk/manual/html_node/Qualified-Names.html)

###### Implementation of

```ts
MinimalJob.queueQualifiedName
```

##### repeatJobKey?

```ts
optional repeatJobKey: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:118

Base repeat job key.

###### Implementation of

```ts
MinimalJob.repeatJobKey
```

##### returnvalue

```ts
returnvalue: ReturnType;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:44

The value returned by the processor when processing this job.

###### Default Value

```ts
null
```

###### Implementation of

```ts
MinimalJob.returnvalue
```

##### scripts

```ts
protected scripts: Scripts;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:137

##### stacktrace

```ts
stacktrace: string[];
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:49

Stacktrace for the error (for failed jobs).

###### Default Value

```ts
null
```

###### Implementation of

```ts
MinimalJob.stacktrace
```

##### stalledCounter

```ts
stalledCounter: number;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:80

Number of times where job has stalled.

###### Default Value

```ts
0
```

##### timestamp

```ts
timestamp: number;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:65

Timestamp when the job was created (unless overridden with job options).

###### Implementation of

```ts
MinimalJob.timestamp
```

##### token?

```ts
optional token: string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:127

The token used for locking this job.

##### toKey()

```ts
protected toKey: (type) => string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:132

###### Parameters

###### type

`string`

###### Returns

`string`

#### Accessors

##### prefix

###### Get Signature

```ts
get prefix(): string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:331

###### Returns

`string`

the prefix that is used.

###### Implementation of

```ts
MinimalJob.prefix
```

##### queueName

###### Get Signature

```ts
get queueName(): string;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:327

###### Returns

`string`

the queue name this job belongs to.

###### Implementation of

```ts
MinimalJob.queueName
```

#### Methods

##### addJob()

```ts
addJob(client, parentOpts?): Promise<string>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:481

Adds the job to Redis.

###### Parameters

###### client

`RedisClient`

###### parentOpts?

`ParentKeyOpts`

###### Returns

`Promise`\<`string`\>

##### asJSON()

```ts
asJSON(): JobJson;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:208

Prepares a job to be serialized for storage in Redis.

###### Returns

`JobJson`

###### Implementation of

```ts
MinimalJob.asJSON
```

##### asJSONSandbox()

```ts
asJSONSandbox(): JobJsonSandbox;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:214

Prepares a job to be passed to Sandbox.

###### Returns

`JobJsonSandbox`

###### Implementation of

```ts
MinimalJob.asJSONSandbox
```

##### changeDelay()

```ts
changeDelay(delay): Promise<void>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:353

Change delay of a delayed job.

Reschedules a delayed job by setting a new delay from the current time.
For example, calling changeDelay(5000) will reschedule the job to execute
5000 milliseconds (5 seconds) from now, regardless of the original delay.

###### Parameters

###### delay

`number`

milliseconds from now when the job should be processed.

###### Returns

`Promise`\<`void`\>

void

###### Throws

JobNotExist
This exception is thrown if jobId is missing.

###### Throws

JobNotInState
This exception is thrown if job is not in delayed state.

##### changePriority()

```ts
changePriority(opts): Promise<void>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:360

Change job priority.

###### Parameters

###### opts

options containing priority and lifo values.

###### lifo?

`boolean`

###### priority?

`number`

###### Returns

`Promise`\<`void`\>

void

##### clearLogs()

```ts
clearLogs(keepLogs?): Promise<void>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:245

Clears job's logs

###### Parameters

###### keepLogs?

`number`

the amount of log entries to preserve

###### Returns

`Promise`\<`void`\>

##### createScripts()

```ts
protected createScripts(): void;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:182

###### Returns

`void`

##### ~~discard()~~

```ts
discard(): void;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:471

Marks a job to not be retried if it fails (even if attempts has been configured)

###### Returns

`void`

###### Deprecated

use UnrecoverableError

##### extendLock()

```ts
extendLock(token, duration): Promise<number>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:271

Extend the lock for this job.

###### Parameters

###### token

`string`

unique token for the lock

###### duration

`number`

lock duration in milliseconds

###### Returns

`Promise`\<`number`\>

##### getChildrenValues()

```ts
getChildrenValues<CT>(): Promise<{
[jobKey: string]: CT;
}>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:369

Get this jobs children result values if any.

###### Type Parameters

###### CT

`CT` = `any`

###### Returns

`Promise`\<\{
\[`jobKey`: `string`\]: `CT`;
\}\>

Object mapping children job keys with their values.

##### getDependencies()

```ts
getDependencies(opts?): Promise<{
  failed?: string[];
  ignored?: Record<string, any>;
  nextFailedCursor?: number;
  nextIgnoredCursor?: number;
  nextProcessedCursor?: number;
  nextUnprocessedCursor?: number;
  processed?: Record<string, any>;
  unprocessed?: string[];
}>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:403

Get children job keys if this job is a parent and has children.

###### Parameters

###### opts?

`DependenciesOpts`

###### Returns

`Promise`\<\{
  `failed?`: `string`[];
  `ignored?`: `Record`\<`string`, `any`\>;
  `nextFailedCursor?`: `number`;
  `nextIgnoredCursor?`: `number`;
  `nextProcessedCursor?`: `number`;
  `nextUnprocessedCursor?`: `number`;
  `processed?`: `Record`\<`string`, `any`\>;
  `unprocessed?`: `string`[];
\}\>

dependencies separated by processed, unprocessed, ignored and failed.

###### Remarks

Count options before Redis v7.2 works as expected with any quantity of entries
on processed/unprocessed dependencies, since v7.2 you must consider that count
won't have any effect until processed/unprocessed dependencies have a length
greater than 127

###### See

 - [https://redis.io/docs/management/optimization/memory-optimization/#redis--72](https://redis.io/docs/management/optimization/memory-optimization/#redis--72)
 - [https://docs.bullmq.io/guide/flows#getters](https://docs.bullmq.io/guide/flows#getters)

##### getDependenciesCount()

```ts
getDependenciesCount(opts?): Promise<{
  failed?: number;
  ignored?: number;
  processed?: number;
  unprocessed?: number;
}>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:418

Get children job counts if this job is a parent and has children.

###### Parameters

###### opts?

###### failed?

`boolean`

###### ignored?

`boolean`

###### processed?

`boolean`

###### unprocessed?

`boolean`

###### Returns

`Promise`\<\{
  `failed?`: `number`;
  `ignored?`: `number`;
  `processed?`: `number`;
  `unprocessed?`: `number`;
\}\>

dependencies count separated by processed, unprocessed, ignored and failed.

##### ~~getFailedChildrenValues()~~

```ts
getFailedChildrenValues(): Promise<{
[jobKey: string]: string;
}>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:389

Get job's children failure values that were ignored if any.

###### Returns

`Promise`\<\{
\[`jobKey`: `string`\]: `string`;
\}\>

Object mapping children job keys with their failure values.

###### Deprecated

This method is deprecated and will be removed in v6. Use getIgnoredChildrenFailures instead.

##### getIgnoredChildrenFailures()

```ts
getIgnoredChildrenFailures(): Promise<{
[jobKey: string]: string;
}>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:379

Retrieves the failures of child jobs that were explicitly ignored while using ignoreDependencyOnFailure option.
This method is useful for inspecting which child jobs were intentionally ignored when an error occured.

###### Returns

`Promise`\<\{
\[`jobKey`: `string`\]: `string`;
\}\>

Object mapping children job keys with their failure values.

###### See

[https://docs.bullmq.io/guide/flows/ignore-dependency](https://docs.bullmq.io/guide/flows/ignore-dependency)

##### getState()

```ts
getState(): Promise<JobState | "unknown">;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:338

Get current state.

###### Returns

`Promise`\<`JobState` \| `"unknown"`\>

Returns one of these values:
'completed', 'failed', 'delayed', 'active', 'waiting', 'waiting-children', 'unknown'.

##### isActive()

```ts
isActive(): Promise<boolean>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:319

###### Returns

`Promise`\<`boolean`\>

true of the job is active.

##### isCompleted()

```ts
isCompleted(): Promise<boolean>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:303

###### Returns

`Promise`\<`boolean`\>

true if the job has completed.

##### isDelayed()

```ts
isDelayed(): Promise<boolean>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:311

###### Returns

`Promise`\<`boolean`\>

true if the job is delayed.

##### isFailed()

```ts
isFailed(): Promise<boolean>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:307

###### Returns

`Promise`\<`boolean`\>

true if the job has failed.

##### isWaiting()

```ts
isWaiting(): Promise<boolean>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:323

###### Returns

`Promise`\<`boolean`\>

true if the job is waiting.

##### isWaitingChildren()

```ts
isWaitingChildren(): Promise<boolean>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:315

###### Returns

`Promise`\<`boolean`\>

true if the job is waiting for children.

##### log()

```ts
log(logRow): Promise<number>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:233

Logs one row of log data.

###### Parameters

###### logRow

`string`

string with log data to be logged.

###### Returns

`Promise`\<`number`\>

The total number of log entries for this job so far.

###### Implementation of

```ts
MinimalJob.log
```

##### moveToCompleted()

```ts
moveToCompleted(
   returnValue, 
   token, 
fetchNext?): Promise<void | any[]>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:281

Moves a job to the completed queue.
Returned job to be used with Queue.prototype.nextJobFromJobData.

###### Parameters

###### returnValue

`ReturnType`

The jobs success message.

###### token

`string`

Worker token used to acquire completed job.

###### fetchNext?

`boolean`

True when wanting to fetch the next job.

###### Returns

`Promise`\<`void` \| `any`[]\>

Returns the jobData of the next job in the waiting queue or void.

##### moveToDelayed()

```ts
moveToDelayed(timestamp, token?): Promise<void>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:444

Moves the job to the delay set.

###### Parameters

###### timestamp

`number`

timestamp when the job should be moved back to "wait"

###### token?

`string`

token to check job is locked by current worker

###### Returns

`Promise`\<`void`\>

##### moveToFailed()

```ts
moveToFailed<E>(
   err, 
   token, 
fetchNext?): Promise<void | any[]>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:298

Moves a job to the failed queue.

###### Type Parameters

###### E

`E` *extends* `Error`

###### Parameters

###### err

`E`

the jobs error message.

###### token

`string`

token to check job is locked by current worker

###### fetchNext?

`boolean`

true when wanting to fetch the next job

###### Returns

`Promise`\<`void` \| `any`[]\>

Returns the jobData of the next job in the waiting queue or void.

##### moveToWait()

```ts
moveToWait(token?): Promise<number>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:288

Moves a job to the wait or prioritized state.

###### Parameters

###### token?

`string`

Worker token used to acquire completed job.

###### Returns

`Promise`\<`number`\>

Returns pttl.

##### moveToWaitingChildren()

```ts
moveToWaitingChildren(token, opts?): Promise<boolean>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:452

Moves the job to the waiting-children set.

###### Parameters

###### token

`string`

Token to check job is locked by current worker

###### opts?

`MoveToWaitingChildrenOpts`

The options bag for moving a job to waiting-children.

###### Returns

`Promise`\<`boolean`\>

true if the job was moved

##### promote()

```ts
promote(): Promise<void>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:456

Promotes a delayed job so that it starts to be processed as soon as possible.

###### Returns

`Promise`\<`void`\>

##### remove()

```ts
remove(opts?): Promise<void>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:253

Completely remove the job from the queue.
Note, this call will throw an exception if the job
is being processed when the call is performed.

###### Parameters

###### opts?

Options to remove a job

###### removeChildren?

`boolean`

###### Returns

`Promise`\<`void`\>

##### removeChildDependency()

```ts
removeChildDependency(): Promise<boolean>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:239

Removes child dependency from parent when child is not yet finished

###### Returns

`Promise`\<`boolean`\>

True if the relationship existed and if it was removed.

##### removeDeduplicationKey()

```ts
removeDeduplicationKey(): Promise<boolean>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:486

Removes a deduplication key if job is still the cause of deduplication.

###### Returns

`Promise`\<`boolean`\>

true if the deduplication key was removed.

##### removeUnprocessedChildren()

```ts
removeUnprocessedChildren(): Promise<void>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:264

Remove all children from this job that are not yet processed,
in other words that are in any other state than completed, failed or active.

###### Returns

`Promise`\<`void`\>

###### Remarks

- Jobs with locks (most likely active) are ignored.
 - This method can be slow if the number of children is large (\\> 1000).

##### retry()

```ts
retry(state?, opts?): Promise<void>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:466

Attempts to retry the job. Only a job that has failed or completed can be retried.

###### Parameters

###### state?

`FinishedStatus`

completed / failed

###### opts?

`RetryOptions`

options to retry a job

###### Returns

`Promise`\<`void`\>

A promise that resolves when the job has been successfully moved to the wait queue.
The queue emits a waiting event when the job is successfully moved.

###### Throws

Will throw an error if the job does not exist, is locked, or is not in the expected state.

##### toJSON()

```ts
toJSON(): Omit<this, 
  | "queue"
  | "scripts"
  | "toJSON"
  | "asJSON"
  | "asJSONSandbox"
  | "updateData"
  | "updateProgress"
  | "log"
  | "removeChildDependency"
  | "clearLogs"
  | "remove"
  | "removeUnprocessedChildren"
  | "extendLock"
  | "moveToCompleted"
  | "moveToWait"
  | "moveToFailed"
  | "isCompleted"
  | "isFailed"
  | "isDelayed"
  | "isWaitingChildren"
  | "isActive"
  | "isWaiting"
  | "queueName"
  | "prefix"
  | "getState"
  | "changeDelay"
  | "changePriority"
  | "getChildrenValues"
  | "getIgnoredChildrenFailures"
  | "getFailedChildrenValues"
  | "getDependencies"
  | "getDependenciesCount"
  | "waitUntilFinished"
  | "moveToDelayed"
  | "moveToWaitingChildren"
  | "promote"
  | "retry"
  | "discard"
  | "addJob"
| "removeDeduplicationKey">;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:203

###### Returns

`Omit`\<`this`, 
  \| `"queue"`
  \| `"scripts"`
  \| `"toJSON"`
  \| `"asJSON"`
  \| `"asJSONSandbox"`
  \| `"updateData"`
  \| `"updateProgress"`
  \| `"log"`
  \| `"removeChildDependency"`
  \| `"clearLogs"`
  \| `"remove"`
  \| `"removeUnprocessedChildren"`
  \| `"extendLock"`
  \| `"moveToCompleted"`
  \| `"moveToWait"`
  \| `"moveToFailed"`
  \| `"isCompleted"`
  \| `"isFailed"`
  \| `"isDelayed"`
  \| `"isWaitingChildren"`
  \| `"isActive"`
  \| `"isWaiting"`
  \| `"queueName"`
  \| `"prefix"`
  \| `"getState"`
  \| `"changeDelay"`
  \| `"changePriority"`
  \| `"getChildrenValues"`
  \| `"getIgnoredChildrenFailures"`
  \| `"getFailedChildrenValues"`
  \| `"getDependencies"`
  \| `"getDependenciesCount"`
  \| `"waitUntilFinished"`
  \| `"moveToDelayed"`
  \| `"moveToWaitingChildren"`
  \| `"promote"`
  \| `"retry"`
  \| `"discard"`
  \| `"addJob"`
  \| `"removeDeduplicationKey"`\>

##### updateData()

```ts
updateData(data): Promise<void>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:220

Updates a job's data

###### Parameters

###### data

`DataType`

the data that will replace the current jobs data.

###### Returns

`Promise`\<`void`\>

###### Implementation of

```ts
MinimalJob.updateData
```

##### updateProgress()

```ts
updateProgress(progress): Promise<void>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:226

Updates a job's progress

###### Parameters

###### progress

`JobProgress`

number or object to be saved as progress.

###### Returns

`Promise`\<`void`\>

###### Implementation of

```ts
MinimalJob.updateProgress
```

##### updateStacktrace()

```ts
protected updateStacktrace(err): void;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:488

###### Parameters

###### err

`Error`

###### Returns

`void`

##### validateOptions()

```ts
protected validateOptions(jobData): void;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:487

###### Parameters

###### jobData

`JobJson`

###### Returns

`void`

##### waitUntilFinished()

```ts
waitUntilFinished(queueEvents, ttl?): Promise<ReturnType>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:436

Returns a promise the resolves when the job has completed (containing the return value of the job),
or rejects when the job has failed (containing the failedReason).

###### Parameters

###### queueEvents

`QueueEvents`

Instance of QueueEvents.

###### ttl?

`number`

Time in milliseconds to wait for job to finish before timing out.

###### Returns

`Promise`\<`ReturnType`\>

##### addJobLog()

```ts
static addJobLog(
   queue, 
   jobId, 
   logRow, 
keepLogs?): Promise<number>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:202

addJobLog

###### Parameters

###### queue

`MinimalQueue`

A minimal queue instance

###### jobId

`string`

Job id

###### logRow

`string`

String with a row of log data to be logged

###### keepLogs?

`number`

The optional amount of log entries to preserve

###### Returns

`Promise`\<`number`\>

The total number of log entries for this job so far.

##### create()

```ts
static create<T, R, N>(
   queue, 
   name, 
   data, 
opts?): Promise<Job<T, R, N>>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:160

Creates a new job and adds it to the queue.

###### Type Parameters

###### T

`T` = `any`

###### R

`R` = `any`

###### N

`N` *extends* `string` = `string`

###### Parameters

###### queue

`MinimalQueue`

the queue where to add the job.

###### name

`N`

the name of the job.

###### data

`T`

the payload of the job.

###### opts?

`JobsOptions`

the options bag for this job.

###### Returns

`Promise`\<[`Job`](#job)\<`T`, `R`, `N`\>\>

##### createBulk()

```ts
static createBulk<T, R, N>(queue, jobs): Promise<Job<T, R, N>[]>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:168

Creates a bulk of jobs and adds them atomically to the given queue.

###### Type Parameters

###### T

`T` = `any`

###### R

`R` = `any`

###### N

`N` *extends* `string` = `string`

###### Parameters

###### queue

`MinimalQueue`

the queue were to add the jobs.

###### jobs

`object`[]

an array of jobs to be added to the queue.

###### Returns

`Promise`\<[`Job`](#job)\<`T`, `R`, `N`\>[]\>

##### fromId()

```ts
static fromId<T, R, N>(queue, jobId): Promise<Job<T, R, N>>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:191

Fetches a Job from the queue given the passed job id.

###### Type Parameters

###### T

`T` = `any`

###### R

`R` = `any`

###### N

`N` *extends* `string` = `string`

###### Parameters

###### queue

`MinimalQueue`

the queue where the job belongs to.

###### jobId

`string`

the job id.

###### Returns

`Promise`\<[`Job`](#job)\<`T`, `R`, `N`\>\>

##### fromJSON()

```ts
static fromJSON<T, R, N>(
   queue, 
   json, 
jobId?): Job<T, R, N>;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:181

Instantiates a Job from a JobJsonRaw object (coming from a deserialized JSON object)

###### Type Parameters

###### T

`T` = `any`

###### R

`R` = `any`

###### N

`N` *extends* `string` = `string`

###### Parameters

###### queue

`MinimalQueue`

the queue where the job belongs to.

###### json

`JobJsonRaw`

the plain object containing the job.

###### jobId?

`string`

an optional job id (overrides the id coming from the JSON object)

###### Returns

[`Job`](#job)\<`T`, `R`, `N`\>

##### optsAsJSON()

```ts
static optsAsJSON(opts?, optsEncode?): RedisJobOptions;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:209

###### Parameters

###### opts?

`JobsOptions`

###### optsEncode?

`Record`\<`string`, `string`\>

###### Returns

`RedisJobOptions`

##### optsFromJSON()

```ts
static optsFromJSON(rawOpts?, optsDecode?): JobsOptions;
```

Defined in: node\_modules/.pnpm/bullmq@5.66.5/node\_modules/bullmq/dist/esm/classes/job.d.ts:183

###### Parameters

###### rawOpts?

`string`

###### optsDecode?

`Record`\<`string`, `string`\>

###### Returns

`JobsOptions`

***

### QueueClient

Defined in: [packages/core/src/core/queue/QueueClient.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueClient.ts#L20)
=======
### QueueClient

Defined in: [packages/core/src/core/queue/QueueClient.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L21)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueClient.ts:24](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueClient.ts#L24)
=======
Defined in: [packages/core/src/core/queue/QueueClient.ts:25](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L25)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueClient.ts:71](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueClient.ts#L71)
=======
Defined in: [packages/core/src/core/queue/QueueClient.ts:72](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L72)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueClient.ts:49](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueClient.ts#L49)
=======
Defined in: [packages/core/src/core/queue/QueueClient.ts:50](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L50)
>>>>>>> origin/main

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

<<<<<<< HEAD
[`IQueueClient`](#iqueueclient).[`addJob`](#addjob-2)
=======
[`IQueueClient`](#iqueueclient).[`addJob`](#addjob-1)
>>>>>>> origin/main

##### close()

```ts
close(): Promise<void>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueClient.ts:146](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueClient.ts#L146)
=======
Defined in: [packages/core/src/core/queue/QueueClient.ts:147](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L147)
>>>>>>> origin/main

Close all queue connections

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`IQueueClient`](#iqueueclient).[`close`](#close-2)

##### getJobStatus()

```ts
<<<<<<< HEAD
getJobStatus(queueName, jobId): Promise<JobStatus>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:95](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueClient.ts#L95)
=======
getJobStatus(queueName, jobId): Promise<JobStatus | null>;
```

Defined in: [packages/core/src/core/queue/QueueClient.ts:96](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L96)
>>>>>>> origin/main

Get the status of a specific job

###### Parameters

###### queueName

`string`

###### jobId

`string`

###### Returns

<<<<<<< HEAD
`Promise`\<[`JobStatus`](#jobstatus)\>
=======
`Promise`\<[`JobStatus`](#jobstatus) \| `null`\>
>>>>>>> origin/main

###### Implementation of

[`IQueueClient`](#iqueueclient).[`getJobStatus`](#getjobstatus-1)

##### getQueueStatus()

```ts
getQueueStatus(queueName): Promise<QueueStatus>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueClient.ts:121](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueClient.ts#L121)
=======
Defined in: [packages/core/src/core/queue/QueueClient.ts:122](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueClient.ts#L122)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:34](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L34)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:35](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L35)
>>>>>>> origin/main

QueueManager - Wrapper for BullMQ Worker (Consumer side)
Used by Worker Service to process jobs from queues

This class abstracts BullMQ implementation details.
No direct BullMQ calls should be made outside this wrapper.

#### Constructors

##### Constructor

```ts
new QueueManager(redisConfig): QueueManager;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:40](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L40)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:41](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L41)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:306](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L306)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:307](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L307)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:318](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L318)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:319](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L319)
>>>>>>> origin/main

Close all workers and connections

###### Returns

`Promise`\<`void`\>

##### getQueueStatus()

```ts
getQueueStatus(queueName): Promise<QueueStatus>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:248](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L248)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:249](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L249)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:273](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L273)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:274](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L274)
>>>>>>> origin/main

Get status of all registered workers

###### Returns

`object`[]

##### pauseQueue()

```ts
pauseQueue(queueName): Promise<void>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:290](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L290)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:291](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L291)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:72](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L72)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:73](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L73)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:298](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L298)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:299](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L299)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:47](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L47)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:48](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L48)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:218](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L218)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:219](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L219)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:192](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L192)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:193](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L193)
>>>>>>> origin/main

Start all registered workers

###### Returns

`void`

##### stop()

```ts
stop(queueName): Promise<void>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:233](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L233)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:234](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L234)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/QueueManager.ts:205](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/QueueManager.ts#L205)
=======
Defined in: [packages/core/src/core/queue/QueueManager.ts:206](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/QueueManager.ts#L206)
>>>>>>> origin/main

Stop all registered workers

###### Returns

`Promise`\<`void`\>

## Interfaces

### IQueueClient

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:134](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L134)
=======
Defined in: [packages/core/src/core/queue/types.ts:153](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L153)
>>>>>>> origin/main

Interface for Queue Client (used by API Service).
Only responsible for adding jobs to queues - never consumes.

#### Methods

##### addBulk()

```ts
addBulk<T>(queueName, jobs): Promise<string[]>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:156](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L156)
=======
Defined in: [packages/core/src/core/queue/types.ts:175](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L175)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:143](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L143)
=======
Defined in: [packages/core/src/core/queue/types.ts:162](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L162)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:174](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L174)
=======
Defined in: [packages/core/src/core/queue/types.ts:193](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L193)
>>>>>>> origin/main

Close all connections

###### Returns

`Promise`\<`void`\>

##### getJobStatus()

```ts
<<<<<<< HEAD
getJobStatus(queueName, jobId): Promise<JobStatus>;
```

Defined in: [packages/core/src/core/queue/types.ts:163](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L163)
=======
getJobStatus(queueName, jobId): Promise<JobStatus | null>;
```

Defined in: [packages/core/src/core/queue/types.ts:182](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L182)
>>>>>>> origin/main

Get the status of a specific job

###### Parameters

###### queueName

`string`

Name of the queue

###### jobId

`string`

Job ID

###### Returns

<<<<<<< HEAD
`Promise`\<[`JobStatus`](#jobstatus)\>
=======
`Promise`\<[`JobStatus`](#jobstatus) \| `null`\>
>>>>>>> origin/main

##### getQueueStatus()

```ts
getQueueStatus(queueName): Promise<QueueStatus>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:169](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L169)
=======
Defined in: [packages/core/src/core/queue/types.ts:188](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L188)
>>>>>>> origin/main

Get queue statistics

###### Parameters

###### queueName

`string`

Name of the queue

###### Returns

`Promise`\<[`QueueStatus`](#queuestatus)\>

***

### IQueueWorkerHandler

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:101](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L101)
=======
Defined in: [packages/core/src/core/queue/types.ts:120](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L120)
>>>>>>> origin/main

Interface for queue worker handlers

#### Type Parameters

##### T

`T` = `any`

#### Methods

##### onCompleted()?

```ts
optional onCompleted(job, result): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:110](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L110)
=======
Defined in: [packages/core/src/core/queue/types.ts:129](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L129)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:115](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L115)
=======
Defined in: [packages/core/src/core/queue/types.ts:134](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L134)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:120](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L120)
=======
Defined in: [packages/core/src/core/queue/types.ts:139](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L139)
>>>>>>> origin/main

Called when job progress is updated

###### Parameters

###### job

[`Job`](#job)\<`T`\>

###### progress

<<<<<<< HEAD
`number` | `object`
=======
[`JobProgress`](#jobprogress-1)
>>>>>>> origin/main

###### Returns

`void`

##### process()

```ts
process(job): Promise<any>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:105](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L105)
=======
Defined in: [packages/core/src/core/queue/types.ts:124](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L124)
>>>>>>> origin/main

Process a job from the queue

###### Parameters

###### job

[`Job`](#job)\<`T`\>

###### Returns

`Promise`\<`any`\>

***

<<<<<<< HEAD
### JobData

Defined in: [packages/core/src/core/queue/types.ts:44](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L44)
=======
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
>>>>>>> origin/main

Job data structure

#### Type Parameters

##### T

`T` = `any`

#### Properties

##### data

```ts
data: T;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:46](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L46)
=======
Defined in: [packages/core/src/core/queue/types.ts:65](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L65)
>>>>>>> origin/main

##### name

```ts
name: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:45](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L45)
=======
Defined in: [packages/core/src/core/queue/types.ts:64](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L64)
>>>>>>> origin/main

##### options?

```ts
optional options: JobOptions;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:47](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L47)
=======
Defined in: [packages/core/src/core/queue/types.ts:66](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L66)
>>>>>>> origin/main

***

### JobOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L21)
=======
Defined in: [packages/core/src/core/queue/types.ts:40](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L40)
>>>>>>> origin/main

Options for adding a job to a queue

#### Properties

##### attempts?

```ts
optional attempts: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L25)
=======
Defined in: [packages/core/src/core/queue/types.ts:44](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L44)
>>>>>>> origin/main

Number of retry attempts on failure

##### backoff?

```ts
optional backoff: object;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L27)
=======
Defined in: [packages/core/src/core/queue/types.ts:46](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L46)
>>>>>>> origin/main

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

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L23)
=======
Defined in: [packages/core/src/core/queue/types.ts:42](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L42)
>>>>>>> origin/main

Delay before the job is processed (ms)

##### jobId?

```ts
optional jobId: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L38)
=======
Defined in: [packages/core/src/core/queue/types.ts:57](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L57)
>>>>>>> origin/main

Unique job ID (prevents duplicates)

##### priority?

```ts
optional priority: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L32)
=======
Defined in: [packages/core/src/core/queue/types.ts:51](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L51)
>>>>>>> origin/main

Job priority (lower = higher priority)

##### removeOnComplete?

```ts
optional removeOnComplete: number | boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:34](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L34)
=======
Defined in: [packages/core/src/core/queue/types.ts:53](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L53)
>>>>>>> origin/main

Remove job from queue after completion

##### removeOnFail?

```ts
optional removeOnFail: number | boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L36)
=======
Defined in: [packages/core/src/core/queue/types.ts:55](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L55)
>>>>>>> origin/main

Remove job from queue after failure

***

### JobStatus

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:53](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L53)
=======
Defined in: [packages/core/src/core/queue/types.ts:72](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L72)
>>>>>>> origin/main

Job status information

#### Properties

##### attemptsMade

```ts
attemptsMade: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:61](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L61)
=======
Defined in: [packages/core/src/core/queue/types.ts:80](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L80)
>>>>>>> origin/main

##### data

```ts
data: any;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:58](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L58)
=======
Defined in: [packages/core/src/core/queue/types.ts:77](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L77)
>>>>>>> origin/main

##### failedReason?

```ts
optional failedReason: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L60)
=======
Defined in: [packages/core/src/core/queue/types.ts:79](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L79)
>>>>>>> origin/main

##### id

```ts
id: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:54](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L54)
=======
Defined in: [packages/core/src/core/queue/types.ts:73](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L73)
>>>>>>> origin/main

##### name

```ts
name: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:55](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L55)
=======
Defined in: [packages/core/src/core/queue/types.ts:74](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L74)
>>>>>>> origin/main

##### progress

```ts
progress: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:57](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L57)
=======
Defined in: [packages/core/src/core/queue/types.ts:76](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L76)
>>>>>>> origin/main

##### returnValue?

```ts
optional returnValue: any;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:59](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L59)
=======
Defined in: [packages/core/src/core/queue/types.ts:78](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L78)
>>>>>>> origin/main

##### status

```ts
status: "waiting" | "active" | "completed" | "failed" | "delayed";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:56](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L56)
=======
Defined in: [packages/core/src/core/queue/types.ts:75](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L75)
>>>>>>> origin/main

##### timestamp

```ts
timestamp: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:62](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L62)
=======
Defined in: [packages/core/src/core/queue/types.ts:81](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L81)
>>>>>>> origin/main

***

### QueueStatus

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:68](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L68)
=======
Defined in: [packages/core/src/core/queue/types.ts:87](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L87)
>>>>>>> origin/main

Queue status information

#### Properties

##### active

```ts
active: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:71](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L71)
=======
Defined in: [packages/core/src/core/queue/types.ts:90](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L90)
>>>>>>> origin/main

##### completed

```ts
completed: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:72](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L72)
=======
Defined in: [packages/core/src/core/queue/types.ts:91](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L91)
>>>>>>> origin/main

##### delayed

```ts
delayed: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:74](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L74)
=======
Defined in: [packages/core/src/core/queue/types.ts:93](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L93)
>>>>>>> origin/main

##### failed

```ts
failed: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:73](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L73)
=======
Defined in: [packages/core/src/core/queue/types.ts:92](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L92)
>>>>>>> origin/main

##### name

```ts
name: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L69)
=======
Defined in: [packages/core/src/core/queue/types.ts:88](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L88)
>>>>>>> origin/main

##### paused

```ts
paused: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:75](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L75)
=======
Defined in: [packages/core/src/core/queue/types.ts:94](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L94)
>>>>>>> origin/main

##### waiting

```ts
waiting: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:70](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L70)
=======
Defined in: [packages/core/src/core/queue/types.ts:89](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L89)
>>>>>>> origin/main

***

### QueueWorkerMetadata

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:93](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L93)
=======
Defined in: [packages/core/src/core/queue/types.ts:112](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L112)
>>>>>>> origin/main

Metadata for

#### Queue Worker

decorator

#### Properties

##### options

```ts
options: WorkerOptions;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:95](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L95)
=======
Defined in: [packages/core/src/core/queue/types.ts:114](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L114)
>>>>>>> origin/main

##### queueName

```ts
queueName: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:94](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L94)
=======
Defined in: [packages/core/src/core/queue/types.ts:113](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L113)
>>>>>>> origin/main

***

### RedisConfig

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L6)
=======
Defined in: [packages/core/src/core/queue/types.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L9)
>>>>>>> origin/main

Redis connection configuration

#### Properties

##### db?

```ts
optional db: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L10)
=======
Defined in: [packages/core/src/core/queue/types.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L13)
>>>>>>> origin/main

##### host

```ts
host: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:7](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L7)
=======
Defined in: [packages/core/src/core/queue/types.ts:10](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L10)
>>>>>>> origin/main

##### password?

```ts
optional password: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L9)
=======
Defined in: [packages/core/src/core/queue/types.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L12)
>>>>>>> origin/main

##### port

```ts
port: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L8)
=======
Defined in: [packages/core/src/core/queue/types.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L11)
>>>>>>> origin/main

***

### WorkerOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:81](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L81)
=======
Defined in: [packages/core/src/core/queue/types.ts:100](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L100)
>>>>>>> origin/main

Worker configuration options

#### Properties

##### concurrency?

```ts
optional concurrency: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:83](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L83)
=======
Defined in: [packages/core/src/core/queue/types.ts:102](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L102)
>>>>>>> origin/main

Number of concurrent jobs to process

##### lockDuration?

```ts
optional lockDuration: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:85](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L85)
=======
Defined in: [packages/core/src/core/queue/types.ts:104](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L104)
>>>>>>> origin/main

Lock duration for a job (ms)

##### maxStalledCount?

```ts
optional maxStalledCount: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:87](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L87)
=======
Defined in: [packages/core/src/core/queue/types.ts:106](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L106)
>>>>>>> origin/main

Maximum stalled count before failing

## Type Aliases

<<<<<<< HEAD
=======
### JobProgress

```ts
type JobProgress = string | boolean | number | object;
```

Defined in: [packages/core/src/core/queue/types.ts:4](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L4)

Progress value reported by a job (mirrors BullMQ's `JobProgress`).

***

>>>>>>> origin/main
### QueueWorkerConstructor()

```ts
type QueueWorkerConstructor = (...args) => IQueueWorkerHandler;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/queue/types.ts:126](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/queue/types.ts#L126)
=======
Defined in: [packages/core/src/core/queue/types.ts:145](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/queue/types.ts#L145)
>>>>>>> origin/main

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
