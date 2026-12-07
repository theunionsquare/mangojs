import "reflect-metadata";
import { injectable } from "inversify";
import type { WorkerOptionsInput, QueueWorkerMetadata } from "../../queue/types.js";

export const QUEUE_WORKER_METADATA_KEY = Symbol.for("queue:worker:metadata");

/**
 * @QueueWorker decorator
 * Marks a class as a queue worker handler.
 *
 * @param queueName - Name of the queue to consume from
 * @param options - Worker options, or a function returning them, called when
 *   the worker is registered (so values can come from env or config).
 *   Do not add `@injectable()` above it: the class is made injectable here,
 *   and inversify throws if it is applied twice.
 *
 * @example
 * ```typescript
 * @QueueWorker('email-queue', { concurrency: 5 })
 * export class EmailWorker implements IQueueWorkerHandler {
 *   constructor(@inject(TYPES.Mailer) private mailer: Mailer) {}
 *   async process(job: Job<EmailPayload>): Promise<void> {
 *     await this.mailer.send(job.data)
 *   }
 * }
 *
 * // Options read at registration time
 * @QueueWorker('email-queue', () => ({ concurrency: Number(process.env.EMAIL_CONCURRENCY ?? 5) }))
 * ```
 */
export function QueueWorker(queueName: string, options: WorkerOptionsInput = {}) {
  return function <T extends abstract new (...args: any[]) => unknown>(target: T) {
    const metadata: QueueWorkerMetadata = {
      queueName,
      // A factory is called at registration; plain options are stored with defaults.
      options:
        typeof options === "function"
          ? options
          : { ...options, concurrency: options.concurrency ?? 1 },
    };

    Reflect.defineMetadata(QUEUE_WORKER_METADATA_KEY, metadata, target);

    // Also make it injectable for DI. Tolerate an @injectable() applied
    // before this decorator (written below it).
    try {
      injectable()(target as any);
    } catch {
      // already injectable
    }

    return target;
  };
}
