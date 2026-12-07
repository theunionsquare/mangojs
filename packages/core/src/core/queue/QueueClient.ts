import type { FlowProducer, Queue } from "bullmq";
import { loadBullMQ } from "./bullmq.js";
import { injectable } from "inversify";
import { toIORedisOptions } from "./redisConnection.js";
import type {
  IQueueClient,
  RedisConfig,
  JobOptions,
  JobData,
  JobStatus,
  QueueStatus,
  JobSchedulerRepeat,
  JobSchedulerTemplate,
  FlowJob,
} from "./types.js";

/**
 * QueueClient - Wrapper for BullMQ Queue (Producer side)
 * Used by API Service to add jobs to queues
 *
 * This class abstracts BullMQ implementation details.
 * No direct BullMQ calls should be made outside this wrapper.
 */
@injectable()
export class QueueClient implements IQueueClient {
    private queues: Map<string, Queue> = new Map()
    private redisConfig: RedisConfig
    private flowProducer: FlowProducer | null = null

    constructor(redisConfig: RedisConfig) {
        this.redisConfig = redisConfig
    }

    /**
     * Get or create a queue instance
     */
    private getQueue(queueName: string): Queue {
        if (!this.queues.has(queueName)) {
            const queue = new (loadBullMQ().Queue)(queueName, {
                connection: toIORedisOptions(this.redisConfig) as any,
            })
            this.queues.set(queueName, queue)
        }
        return this.queues.get(queueName)!
    }

    /**
     * Add a single job to a queue
     */
    async addJob<T>(
        queueName: string,
        jobName: string,
        data: T,
        options?: JobOptions
    ): Promise<string> {
        const queue = this.getQueue(queueName)
        // All BullMQ JobsOptions are passed through unchanged.
        const job = await queue.add(jobName, data, options as any)
        return job.id!
    }

    /**
     * Add multiple jobs to a queue in bulk
     */
    async addBulk<T>(queueName: string, jobs: JobData<T>[]): Promise<string[]> {
        const queue = this.getQueue(queueName)
        const bulkJobs = jobs.map((job) => ({
            name: job.name,
            data: job.data,
            opts: job.options as any,
        }))
        const addedJobs = await queue.addBulk(bulkJobs)
        return addedJobs.map((job) => job.id!)
    }

    /**
     * Get the status of a specific job
     */
    async getJobStatus(queueName: string, jobId: string): Promise<JobStatus | null> {
        const queue = this.getQueue(queueName)
        // Read the state first, then the job: a job that completes in between
        // is reported with its earlier state, never as "completed" with a
        // missing return value (completion writes both atomically).
        const state = await queue.getJobState(jobId)
        if (state === 'unknown') {
            return null
        }
        const job = await queue.getJob(jobId)
        if (!job) {
            return null
        }

        return {
            id: job.id!,
            name: job.name,
            status: state as JobStatus['status'],
            progress: typeof job.progress === 'number' ? job.progress : 0,
            data: job.data,
            returnValue: job.returnvalue,
            failedReason: job.failedReason,
            attemptsMade: job.attemptsMade,
            timestamp: job.timestamp,
        }
    }

    /**
     * Create or update a job scheduler (repeatable job). Idempotent per
     * `schedulerId`: every instance can call it at startup and Redis keeps one
     * schedule, so jobs are not duplicated across instances.
     *
     * @example
     * ```typescript
     * await client.upsertJobScheduler('reports', 'nightly', { pattern: '0 3 * * *', tz: 'Europe/London' },
     *   { name: 'build-report', data: { kind: 'daily' } })
     * ```
     */
    async upsertJobScheduler<T>(
        queueName: string,
        schedulerId: string,
        repeat: JobSchedulerRepeat,
        template?: JobSchedulerTemplate<T>,
    ): Promise<string | undefined> {
        const job = await this.getQueue(queueName).upsertJobScheduler(
            schedulerId,
            repeat as any,
            template as any,
        )
        return job?.id
    }

    /** Remove a job scheduler. Resolves `true` if it existed. */
    async removeJobScheduler(queueName: string, schedulerId: string): Promise<boolean> {
        return this.getQueue(queueName).removeJobScheduler(schedulerId)
    }

    /**
     * Add a flow: the parent job runs after all its children complete
     * (children can be on other queues). Returns the parent job ID.
     */
    async addFlow<T>(flow: FlowJob<T>): Promise<string> {
        if (!this.flowProducer) {
            this.flowProducer = new (loadBullMQ().FlowProducer)({
                connection: toIORedisOptions(this.redisConfig) as any,
            })
        }
        const node = await this.flowProducer.add(flow as any)
        return node.job.id!
    }

    /**
     * Get queue statistics
     */
    async getQueueStatus(queueName: string): Promise<QueueStatus> {
        const queue = this.getQueue(queueName)
        const [waiting, active, completed, failed, delayed, isPaused] = await Promise.all([
            queue.getWaitingCount(),
            queue.getActiveCount(),
            queue.getCompletedCount(),
            queue.getFailedCount(),
            queue.getDelayedCount(),
            queue.isPaused(),
        ])

        return {
            name: queueName,
            waiting,
            active,
            completed,
            failed,
            delayed,
            paused: isPaused,
        }
    }

    /**
     * Close all queue connections
     */
    async close(): Promise<void> {
        const closePromises: Promise<void>[] = Array.from(this.queues.values()).map((queue) => queue.close())
        if (this.flowProducer) closePromises.push(this.flowProducer.close())
        this.flowProducer = null
        await Promise.all(closePromises)
        this.queues.clear()
    }
}
