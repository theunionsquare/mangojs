import { Container } from 'inversify'
import { QueueManager } from '../queue/QueueManager.js'
import { RedisConfig, QueueWorkerConstructor } from '../queue/types.js'
import { IApplicationPreCheck } from '../applications/types.js'
import { closeContainerResources } from '../container/closeResources.js'
import { frameworkLogger, describeError } from '../loggers/frameworkLogger.js'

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
 *   .setContainer(container)
 *   .build()
 *
 * workerBuilder.run()
 * ```
 */
export class WorkerBuilder {
    private __name: string = 'worker'
    private __redisConfig: RedisConfig | undefined
    private __workers: QueueWorkerConstructor[] = []
    private __container: Container | undefined
    private __check: IApplicationPreCheck | undefined
    private __queueManager: QueueManager | undefined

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

        // Handle graceful shutdown (once per signal: a second signal exits immediately)
        for (const signal of ['SIGTERM', 'SIGINT'] as const) {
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

        return this
    }

    private __shutdownPromise: Promise<void> | undefined

    /**
     * Gracefully shut down: close all workers (waits for jobs in progress), then
     * the container's connections (database, queue client) when a container was
     * set. Calling it again returns the same promise.
     */
    public shutdown(): Promise<void> {
        if (!this.__shutdownPromise) {
            this.__shutdownPromise = this.runShutdown()
        }
        return this.__shutdownPromise
    }

    private async runShutdown(): Promise<void> {
        const errors: unknown[] = []
        if (this.__queueManager) {
            try {
                await this.__queueManager.close()
                frameworkLogger().info('All workers shut down')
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
