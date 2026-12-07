---
sidebar_label: "Decorators"
---

# Queue Decorators

## @QueueWorker Decorator

The `@QueueWorker` decorator marks a class as a queue worker handler. It registers the class with the `QueueManager` and configures how jobs from a specific queue should be processed.

### Signature

<!-- skip-check -->
```typescript
@QueueWorker(queueName: string, options?: WorkerOptions)
```

### Parameters

| Parameter   | Type            | Required | Description                                                                     |
| ----------- | --------------- | -------- | ------------------------------------------------------------------------------- |
| `queueName` | `string`        | Yes      | Name of the queue to consume from. Must match the queue name used by producers. |
| `options`   | `WorkerOptions \| () => WorkerOptions` | No | Worker behavior; a function is called at registration (env-driven values) |

### Worker Options

| Option            | Type     | Default | Description                                                                                       |
| ----------------- | -------- | ------- | ------------------------------------------------------------------------------------------------- |
| `concurrency`     | `number` | `1`     | Number of jobs to process concurrently. Higher values increase throughput but use more resources. |
| `lockDuration`    | `number` | `30000` | Lock timeout in milliseconds. If a job takes longer, another worker may pick it up.               |
| `maxStalledCount` | `number` | `1`     | Maximum times a job can stall before being marked as failed.                                      |
| `limiter`         | `{ max, duration }` | - | Queue-wide rate limit: at most `max` jobs per `duration` ms.                                  |

---

## Basic Usage

```typescript
import { QueueWorker, Queue } from "@theunionsquare/mangojs-core";
type IQueueWorkerHandler<T> = Queue.IQueueWorkerHandler<T>;
import { injectable } from "inversify";
import { Job } from "bullmq";

@QueueWorker("email-queue")
export class EmailWorker implements IQueueWorkerHandler<EmailData> {
  async process(job: Job<EmailData>): Promise<void> {
    await sendEmail(job.data);
  }
}
```

---

## With Options

```typescript
@QueueWorker("heavy-processing", {
  concurrency: 3, // Process 3 jobs at once
  lockDuration: 60000, // 60 second lock (for long jobs)
  maxStalledCount: 2, // Allow 2 stalls before failing
})
export class HeavyWorker implements IQueueWorkerHandler<HeavyData> {
  async process(job: Job<HeavyData>): Promise<void> {
    // Long-running processing
  }
}
```

---

## Do Not Add `@injectable()`

`@QueueWorker` makes the class injectable itself. Adding `@injectable()` **above** it throws `Cannot apply @injectable decorator multiple times`; below it is tolerated but unnecessary. Constructor injection works as usual:

```typescript
@QueueWorker("email-queue", { concurrency: 5 })
export class EmailWorker implements IQueueWorkerHandler<EmailData> {
  constructor(@inject(TYPES.Mailer) private readonly mailer: Mailer) {}

  async process(job: Job<EmailData>): Promise<void> {
    await this.mailer.send(job.data);
  }
}
```

---

## Options From Env or Config

Pass a function to read options when the worker is registered (`WorkerBuilder.run()`), not at import time:

```typescript
@QueueWorker("email-queue", () => ({
  concurrency: Number(process.env.EMAIL_CONCURRENCY ?? 5),
  limiter: { max: 100, duration: 60_000 }, // at most 100 jobs per minute, queue-wide
}))
export class EmailWorker implements IQueueWorkerHandler<EmailData> {
  async process(job: Job<EmailData>): Promise<void> {}
}
```

Any other BullMQ `WorkerOptions` (`autorun`, `drainDelay`, `removeOnComplete`, ...) are passed through; `connection` comes from the Redis config.

---

## Concurrency Guidelines

| Job Type              | Recommended Concurrency | Reason                         |
| --------------------- | ----------------------- | ------------------------------ |
| CPU-intensive         | 1-2                     | Avoid overloading CPU          |
| I/O-bound (API calls) | 5-10                    | Can wait for I/O in parallel   |
| Database writes       | 2-5                     | Balance throughput vs. DB load |
| Email sending         | 3-5                     | Respect rate limits            |
| File processing       | 1-2                     | Memory and disk I/O limits     |

Adjust based on:

- Available resources (CPU cores, memory)
- External service rate limits
- Database connection pool size
- Job execution time

---

## Lock Duration Guidelines

| Job Duration           | Recommended lockDuration            |
| ---------------------- | ----------------------------------- |
| < 5 seconds            | 30000 (default)                     |
| 5-30 seconds           | 60000                               |
| 30 seconds - 2 minutes | 180000                              |
| 2-5 minutes            | 300000                              |
| > 5 minutes            | Consider breaking into smaller jobs |

If `lockDuration` is exceeded while processing, BullMQ considers the job "stalled" and may assign it to another worker.

## Related

- [Worker Handler](./worker-handler.context.md) - `IQueueWorkerHandler` interface and lifecycle hooks
- [WorkerBuilder](./worker-builder.context.md) - Registering workers with WorkerBuilder
- [Types Reference](./types.context.md) - Full type definitions
- [Examples](./examples.context.md) - More usage patterns
