import { Container } from 'inversify'
import { QueueManager } from '../queue/QueueManager.js'
import { RedisConfig, QueueWorkerConstructor } from '../queue/types.js'
import { IApplicationPreCheck } from '../applications/types.js'
import { closeContainerResources } from '../container/closeResources.js'
import { frameworkLogger, describeError } from '../loggers/frameworkLogger.js'
import { ScheduleRegistry } from '../scheduler/ScheduleRegistry.js'
import type { ScheduledTaskConstructor } from '../scheduler/types.js'
import type { ITaskLock } from '../scheduler/taskLock.js'
import type { ShutdownHook } from './ServerBuilder.js'

/** Options for {@link WorkerBuilder.setGracefulShutdown}. */
export interface WorkerShutdownOptions {
    /** Signals that trigger shutdown. Default `['SIGTERM', 'SIGINT']`. */
    signals?: NodeJS.Signals[]
}

/**
 * WorkerBuilder - Builder for Worker Service
 * Similar to ServerBuilder but for queue workers
 *
 * @example
 * ```typescript
 * const workerBuilder = new WorkerBuilder()
 *   .setName('email-worker')
 *   .setRedisConfig({ host: 'localhost', port: 6379 })
 *   .setWorkers([EmailWorker, NotificationWorker])
 *   .setTasks([NightlyCleanup])          // scheduled tasks, resolved from the container
 *   .setContainer(container)
 *   .onShutdown(() => metrics.flush())
 *   .build()
 *
 * workerBuilder.run()
 * ```
 *
 * By default `run()` handles SIGTERM/SIGINT: it awaits {@link shutdown} and
 * exits (0, or 1 on error). `setGracefulShutdown(false)` leaves signals to you.
 */
export class WorkerBuilder {
    private __name: string = 'worker'
    private __redisConfig: RedisConfig | undefined
    private __workers: QueueWorkerConstructor[] = []
    private __container: Container | undefined
    private __check: IApplicationPreCheck | undefined
    private __queueManager: QueueManager | undefined
    private __tasks: ScheduledTaskConstructor[] = []
    private __taskLock: ITaskLock | undefined
    private __scheduleRegistry: ScheduleRegistry | undefined
    private __shutdownHooks: ShutdownHook[] = []
    private __signals: WorkerShutdownOptions | false = {}

    constructor() {}

    /**
     * Start the worker service
     */
    public run(): void {
        if (!this.__queueManager) {
            throw new Error('WorkerBuilder must be built before running')
        }

        frameworkLogger().info(`Worker service "${this.__name}" is running`)
        frameworkLogger().info(`Registered ${this.__workers.length} worker(s)`)

        if (this.__scheduleRegistry) {
            this.__scheduleRegistry.startAll()
            frameworkLogger().info(`Scheduler started with ${this.__tasks.length} task(s)`)
        }

        if (this.__signals === false) {
            return
        }

        // Handle graceful shutdown (once per signal: a second signal exits immediately)
        for (const signal of this.__signals.signals ?? (['SIGTERM', 'SIGINT'] as const)) {
            process.once(signal, () => {
                frameworkLogger().info(`${signal} received, shutting down workers...`)
                this.shutdown().then(
                    () => process.exit(0),
                    (e) => {
                        frameworkLogger().error(`Worker shutdown failed: ${describeError(e)}`)
                        process.exit(1)
                    }
                )
            })
        }
    }

    /**
     * Build the worker service
     */
    public async build(): Promise<this> {
        if (!this.__redisConfig) {
            throw new Error('Redis configuration is required. Call setRedisConfig()')
        }

        // Run pre-checks if configured
        if (this.__check !== undefined) {
            await this.__check.startCheck()
        }

        // Create queue manager
        this.__queueManager = new QueueManager(this.__redisConfig)

        // Set container for dependency injection
        if (this.__container) {
            this.__queueManager.setContainer(this.__container)
        }

        // Register all workers
        for (const workerClass of this.__workers) {
            this.__queueManager.register(workerClass)
        }

        // Scheduled tasks (started by run())
        if (this.__tasks.length > 0) {
            this.__scheduleRegistry = new ScheduleRegistry()
                .setContainer(this.__container)
                .setLock(this.__taskLock)
            for (const taskClass of this.__tasks) {
                this.__scheduleRegistry.register(taskClass)
            }
        }

        return this
    }

    private __shutdownPromise: Promise<void> | undefined

    /**
     * Gracefully shut down: stop scheduled tasks, close all workers (waits for
     * jobs in progress), run the `onShutdown` hooks in order, then close the
     * container's connections (database, queue client) when a container was
     * set. Every step is attempted; failures are rethrown as one AggregateError.
     * Calling it again returns the same promise.
     */
    public shutdown(): Promise<void> {
        if (!this.__shutdownPromise) {
            this.__shutdownPromise = this.runShutdown()
        }
        return this.__shutdownPromise
    }

    private async runShutdown(): Promise<void> {
        const errors: unknown[] = []
        try {
            await this.__scheduleRegistry?.close()
        } catch (e) {
            errors.push(e)
        }
        if (this.__queueManager) {
            try {
                await this.__queueManager.close()
                frameworkLogger().info('All workers shut down')
            } catch (e) {
                errors.push(e)
            }
        }
        for (const hook of this.__shutdownHooks) {
            try {
                await hook()
            } catch (e) {
                errors.push(e)
            }
        }
        if (this.__container) {
            try {
                await closeContainerResources(this.__container)
            } catch (e) {
                errors.push(e)
            }
        }
        if (errors.length > 0) {
            throw new AggregateError(errors, 'Worker shutdown completed with errors')
        }
    }

    /**
     * Set pre-check handler
     */
    public setCheck(check: IApplicationPreCheck): this {
        this.__check = check
        return this
    }

    /**
     * Set the worker service name
     */
    public setName(name: string): this {
        this.__name = name
        return this
    }

    /**
     * Set Redis configuration
     */
    public setRedisConfig(config: RedisConfig): this {
        this.__redisConfig = config
        return this
    }

    /**
     * Set worker classes to register
     */
    public setWorkers(workers: QueueWorkerConstructor[]): this {
        this.__workers = workers
        return this
    }

    /**
     * Set scheduled task classes (decorated with `@Schedule`). They are resolved
     * from the container set with `setContainer()`, so `@inject()` works, and
     * start when `run()` is called.
     */
    public setTasks(tasks: ScheduledTaskConstructor[]): this {
        this.__tasks = tasks
        return this
    }

    /**
     * Lock scheduled runs across instances (see `Scheduler.createRedisTaskLock`),
     * so a task runs once per tick when several workers share a schedule.
     */
    public setTaskLock(lock: ITaskLock): this {
        this.__taskLock = lock
        return this
    }

    /** Register a function to run during {@link shutdown}, after workers close and before the container closes. */
    public onShutdown(hook: ShutdownHook): this {
        this.__shutdownHooks.push(hook)
        return this
    }

    /**
     * Configure the signal handling `run()` installs: which signals (default
     * SIGTERM and SIGINT), or `false` to install none and call
     * {@link shutdown} yourself.
     */
    public setGracefulShutdown(options: WorkerShutdownOptions | false): this {
        this.__signals = options
        return this
    }

    /** The schedule registry, after `build()` when tasks were set. */
    public getScheduleRegistry(): ScheduleRegistry | undefined {
        return this.__scheduleRegistry
    }

    /**
     * Set Inversify container for dependency injection
     */
    public setContainer(container: Container): this {
        this.__container = container
        return this
    }

    /**
     * Get the queue manager instance
     */
    public getQueueManager(): QueueManager | undefined {
        return this.__queueManager
    }
}
