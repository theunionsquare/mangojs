import http from 'http'
import express, { Handler } from 'express'
import { ApplicationExpress, DefaultRouteAccess } from '../applications/ApplicationExpress.js'
import { IApplicationPreCheck } from '../applications/types.js'
import type swaggerUiType from 'swagger-ui-express'
import { requireOptional } from '../utils/optionalDependency.js'
import { middlewareRequestTime } from '../middlewares/requestTime.js'
import { middlewareAuthContext } from '../middlewares/userInfo.js'
import { createRequestContext, RequestContextOptions } from '../middlewares/requestContext.js'
import { createCookieParser, CookieParserOptions } from '../middlewares/cookies.js'
import {
    createSecurityHeaders,
    SecurityHeadersOptions,
} from '../middlewares/securityHeaders.js'
import { ScheduleRegistry } from '../scheduler/ScheduleRegistry.js'
import { ScheduledTaskConstructor } from '../scheduler/types.js'
import type { ITaskLock } from '../scheduler/taskLock.js'
import { ContainerRegistry } from '../container/ContainerRegistry.js'
import { closeRateLimitRedisClients } from '../middlewares/rateLimit.js'
import { frameworkLogger, describeError } from '../loggers/frameworkLogger.js'

const DEFAULT_DOCS_PATH = '/docs'
const DEFAULT_SHUTDOWN_TIMEOUT_MS = 10_000

/** Options for {@link ServerBuilder.setGracefulShutdown}. */
export interface GracefulShutdownOptions {
    /** How long to wait for in-flight requests before closing their sockets. Default 10000 ms. */
    timeoutMs?: number
    /** Signals that trigger shutdown. Default `['SIGTERM', 'SIGINT']`. */
    signals?: NodeJS.Signals[]
}

/** Options for {@link ServerBuilder.setJsonBodyParser}. */
export interface JsonBodyParserOptions {
    /** Maximum body size, as accepted by `express.json` (e.g. `'1mb'`). Default `'100kb'`. */
    limit?: string | number
    /**
     * Keep the unparsed body as `req.rawBody` (a Buffer) for webhook signature
     * checks (Stripe, Meta, GitHub). Default `true`. Only set for bodies the JSON
     * parser handled (`Content-Type: application/json`).
     */
    rawBody?: boolean
}

/** A function run by {@link ServerBuilder.shutdown}. */
export type ShutdownHook = () => void | Promise<void>

/** Options for {@link ServerBuilder.setUserAuthentication}. */
export interface UserAuthenticationOptions {
    /**
     * Access for routes with no auth decorator and no `@NoAuth()`.
     * `authenticated` (default): anonymous requests get 401. `public`: no check,
     * the behaviour before 0.5.2; use it only while migrating.
     */
    defaultRouteAccess?: DefaultRouteAccess
}

/** Options for {@link ServerBuilder.shutdown}. */
export interface ShutdownOptions {
    /** How long to wait for in-flight requests before closing their sockets. Default 10000 ms (or the `setGracefulShutdown` value). */
    timeoutMs?: number
}

/**
 * ServerBuilder - Builder pattern for Express HTTP server configuration.
 *
 * Provides a fluent API for configuring and starting an Express server
 * with support for routes, middleware, scheduled tasks, and Swagger documentation.
 *
 * @example
 * ```typescript
 * const server = await new ServerBuilder()
 *   .setName('api-server')
 *   .setPort(3000)
 *   .setRoutes([UserController, ProductController])
 *   .setUserAuthentication(true)
 *   .enableSwagger(true)
 *   .setSwaggerSpec(swaggerSpec)
 *   .build()
 *
 * server.run()
 * ```
 *
 * @example
 * ```typescript
 * // Graceful shutdown on SIGTERM / SIGINT (opt-in)
 * const server = await new ServerBuilder()
 *   .setRoutes([UserController])
 *   .setGracefulShutdown({ timeoutMs: 10_000 })
 *   .build()
 * server.run()
 * ```
 */
export class ServerBuilder {
    private __port: number = 3000
    private __name: string = 'default'
    private __routes: unknown[] = []
    private __tasks: ScheduledTaskConstructor[] = []
    private __userAuthentication: boolean = false
    private __defaultRouteAccess: DefaultRouteAccess = 'authenticated'
    private __expressUseHandlers: Handler[] = []
    private __check: IApplicationPreCheck | undefined
    private __enableSwagger: boolean = false
    private __swaggerSpec: Record<string, unknown> = {}
    private __securityHeaders: SecurityHeadersOptions | false | undefined
    private __scheduleRegistry: ScheduleRegistry | undefined
    private __taskLock: ITaskLock | undefined
    private __gracefulShutdown: GracefulShutdownOptions | undefined
    private __server: http.Server | undefined
    private __shutdownPromise: Promise<void> | undefined
    private __requestContext: RequestContextOptions | false = {}
    private __cookieParser: CookieParserOptions | false = {}
    private __jsonBodyParser: JsonBodyParserOptions | false = {}
    private __shutdownHooks: ShutdownHook[] = []
    express: ApplicationExpress | undefined

    constructor() {
        this.express = undefined
    }

    /**
     * Start the HTTP server and begin listening for requests.
     * Installs the signal handlers when `setGracefulShutdown()` was called.
     * @returns The Node HTTP server
     */
    public run(): http.Server {
        const server = http.createServer(this.express?.instance)
        this.__server = server
        server.listen(this.__port, () => {
            frameworkLogger().info(`Server is listening on :${this.__port}`)
        })
        if (this.__gracefulShutdown) {
            this.installSignalHandlers(this.__gracefulShutdown.signals ?? ['SIGTERM', 'SIGINT'])
        }
        return server
    }

    /**
     * Stop the server gracefully:
     * 1. stop accepting connections and close idle keep-alive sockets;
     * 2. stop scheduled tasks (future runs; a run in progress is not awaited);
     * 3. wait for in-flight requests, force-closing their sockets after `timeoutMs`;
     * 4. run the hooks registered with `onShutdown()`, in order;
     * 5. close the default container's connections (database, queue client) and
     *    the rate-limit Redis clients.
     *
     * Every step is attempted even if an earlier one fails; failures are rethrown
     * together as an AggregateError. Calling it again returns the same promise.
     * Does not exit the process.
     */
    public shutdown(options: ShutdownOptions = {}): Promise<void> {
        if (!this.__shutdownPromise) {
            const timeoutMs =
                options.timeoutMs ?? this.__gracefulShutdown?.timeoutMs ?? DEFAULT_SHUTDOWN_TIMEOUT_MS
            this.__shutdownPromise = this.runShutdown(timeoutMs)
        }
        return this.__shutdownPromise
    }

    /**
     * Shut down gracefully (see {@link shutdown}) and exit when the process
     * receives SIGTERM or SIGINT. Opt-in: without it the process keeps Node's
     * default signal behaviour. Do not combine with your own handlers that call
     * `process.exit`. A second signal of the same kind exits immediately.
     */
    public setGracefulShutdown(options: GracefulShutdownOptions = {}): this {
        this.__gracefulShutdown = options
        return this
    }

    private async runShutdown(timeoutMs: number): Promise<void> {
        const errors: unknown[] = []

        const server = this.__server
        const serverClosed = server?.listening
            ? new Promise<void>((resolve) => server.close(() => resolve()))
            : Promise.resolve()
        server?.closeIdleConnections()

        try {
            this.__scheduleRegistry?.stopAll()
        } catch (e) {
            errors.push(e)
        }

        if (server) {
            // Keep-alive sockets turn idle after their last response: close them as they do.
            const sweep = setInterval(() => server.closeIdleConnections(), 100)
            const force = setTimeout(() => server.closeAllConnections(), timeoutMs)
            sweep.unref()
            force.unref()
            await serverClosed
            clearInterval(sweep)
            clearTimeout(force)
        }

        for (const hook of this.__shutdownHooks) {
            try {
                await hook()
            } catch (e) {
                errors.push(e)
            }
        }

        try {
            await this.__scheduleRegistry?.close()
        } catch (e) {
            errors.push(e)
        }

        if (ContainerRegistry.hasDefault()) {
            try {
                await ContainerRegistry.getDefault().close()
            } catch (e) {
                errors.push(e)
            }
        }
        try {
            await closeRateLimitRedisClients()
        } catch (e) {
            errors.push(e)
        }

        if (errors.length > 0) {
            throw new AggregateError(errors, 'Graceful shutdown completed with errors')
        }
    }

    private installSignalHandlers(signals: NodeJS.Signals[]): void {
        for (const signal of signals) {
            process.once(signal, () => {
                frameworkLogger().info(`${signal} received, shutting down gracefully...`)
                this.shutdown().then(
                    () => process.exit(0),
                    (e) => {
                        frameworkLogger().error(`Graceful shutdown failed: ${describeError(e)}`)
                        process.exit(1)
                    }
                )
            })
        }
    }

    /**
     * Register a function to run during {@link shutdown}, after the HTTP server
     * has closed and before the container's connections are closed (so it can
     * still use the database). Hooks run in registration order; a failing hook
     * does not stop the others. Use it for WebSocket servers, consumers, flushes.
     */
    public onShutdown(hook: ShutdownHook): this {
        this.__shutdownHooks.push(hook)
        return this
    }

    /**
     * The Node HTTP server, once {@link run} has been called (e.g. to attach a
     * WebSocket server). `undefined` before.
     */
    public getServer(): http.Server | undefined {
        return this.__server
    }

    /**
     * Configure the request-context middleware, installed first by default:
     * request ID and timestamp headers (used by the error envelope),
     * `req.requestId`, and `Utils.getRequestId()` for log correlation.
     * Pass `false` to disable it.
     */
    public setRequestContext(options: RequestContextOptions | false): this {
        this.__requestContext = options
        return this
    }

    /**
     * Configure cookie parsing (`req.cookies`, `req.signedCookies`), on by
     * default. Values are always strings. Pass `{ secret }` for signed
     * cookies, or `false` to disable (e.g. to install your own parser).
     */
    public setCookieParser(options: CookieParserOptions | false): this {
        this.__cookieParser = options
        return this
    }

    /**
     * Configure the global JSON body parser, on by default with `req.rawBody`
     * kept for webhook signature checks. Pass `false` to install your own body
     * parsers (e.g. per path) with `expressUse()`.
     */
    public setJsonBodyParser(options: JsonBodyParserOptions | false): this {
        this.__jsonBodyParser = options
        return this
    }

    /**
     * Add an Express middleware handler.
     * @param handler - Express middleware function
     */
    public expressUse(handler: Handler): this {
        this.__expressUseHandlers.push(handler)
        return this
    }

    /**
     * Build the server with all configured options.
     * Must be called before run().
     */
    public async build(): Promise<this> {
        if (this.__check !== undefined) {
            await this.__check.startCheck()
        }
        this.express = new ApplicationExpress(this.__routes, {
            defaultRouteAccess: this.__userAuthentication ? this.__defaultRouteAccess : 'public',
        })

        // Request ID and timestamp first, so every response (including errors
        // from later middleware) carries them.
        if (this.__requestContext !== false) {
            this.express.instance.use(createRequestContext(this.__requestContext))
        }

        // Security headers (CSP, HSTS, X-Frame-Options, etc.) are applied by
        // default — ahead of everything else — so forgetting to wire them up
        // isn't a way to end up with none. Pass `false` to setSecurityHeaders
        // to opt out entirely.
        if (this.__securityHeaders !== false) {
            this.express.instance.use(
                createSecurityHeaders({
                    docsPath: DEFAULT_DOCS_PATH,
                    ...this.__securityHeaders,
                })
            )
        }

        // default config
        if (this.__cookieParser !== false) {
            this.express.instance.use(createCookieParser(this.__cookieParser))
        }
        if (this.__jsonBodyParser !== false) {
            const { limit, rawBody = true } = this.__jsonBodyParser
            this.express.instance.use(
                express.json({
                    ...(limit !== undefined ? { limit } : {}),
                    ...(rawBody
                        ? {
                              verify: (req: http.IncomingMessage, _res: http.ServerResponse, buf: Buffer) => {
                                  ;(req as http.IncomingMessage & { rawBody?: Buffer }).rawBody = buf
                              },
                          }
                        : {}),
                })
            )
        }

        // Load Uses
        for (const handler of this.__expressUseHandlers) {
            this.express.instance.use(handler)
        }
        // Add Default uses
        if (this.__userAuthentication) {
            this.express.instance.use(middlewareAuthContext)
        }
        this.express.instance.use(middlewareRequestTime)
        // Load routes
        this.express.registerRouters()

        // enable Swagger
        if (this.__enableSwagger && 'info' in this.__swaggerSpec) {
            const swaggerUi = requireOptional<typeof swaggerUiType>('swagger-ui-express', 'Swagger UI')
            this.express.instance.use(
                '/docs',
                swaggerUi.serve,
                swaggerUi.setup(this.__swaggerSpec)
            )
        }

        // Initialize and start scheduled tasks
        if (this.__tasks.length > 0) {
            this.__scheduleRegistry = new ScheduleRegistry()
                .setContainer(
                    ContainerRegistry.hasDefault()
                        ? ContainerRegistry.getDefault().getRawContainer()
                        : undefined
                )
                .setLock(this.__taskLock)
            for (const taskClass of this.__tasks) {
                this.__scheduleRegistry.register(taskClass)
            }
            this.__scheduleRegistry.startAll()
            frameworkLogger().info(`Scheduler started with ${this.__tasks.length} task(s)`)
        }

        return this
    }

    /**
     * Set pre-flight check handler.
     * @param check - Application pre-check instance
     */
    public setCheck(check: IApplicationPreCheck): this {
        this.__check = check
        return this
    }

    /**
     * Set the server port.
     * @param port - Port number to listen on
     */
    public setPort(port: number): this {
        this.__port = port
        return this
    }

    /**
     * Set the server name for logging.
     * @param name - Server name
     */
    public setName(name: string): this {
        this.__name = name
        return this
    }

    /**
     * Set controller classes for route registration.
     * @param routes - Array of controller classes decorated with @Controller
     */
    public setRoutes(routes: unknown[]): this {
        this.__routes = routes
        return this
    }

    /**
     * Set scheduled task classes.
     * @param tasks - Array of task classes decorated with @Schedule
     */
    public setTasks(tasks: ScheduledTaskConstructor[]): this {
        this.__tasks = tasks
        return this
    }

    /**
     * Lock scheduled runs across instances, so a task runs once per tick when
     * several instances share a schedule. See `Scheduler.createRedisTaskLock`.
     */
    public setTaskLock(lock: ITaskLock): this {
        this.__taskLock = lock
        return this
    }

    /**
     * Get the schedule registry instance.
     */
    public getScheduleRegistry(): ScheduleRegistry | undefined {
        return this.__scheduleRegistry
    }

    /**
     * Enable or disable user authentication.
     *
     * When enabled, every request runs the registered auth strategies
     * (`req.authContext`), and routes are **deny by default**: a route with no
     * auth decorator requires an authenticated user (401 otherwise). Mark
     * public routes with `@NoAuth()`. Pass `{ defaultRouteAccess: 'public' }`
     * to keep the pre-0.5.2 behaviour (undecorated routes are public) while
     * migrating; `Utils.getRoutes(controller)` lists the routes affected.
     *
     * @param enable - Whether to enable authentication
     * @param options - Default access for undecorated routes
     */
    public setUserAuthentication(enable: boolean, options: UserAuthenticationOptions = {}): this {
        this.__userAuthentication = enable
        this.__defaultRouteAccess = options.defaultRouteAccess ?? 'authenticated'
        return this
    }

    /**
     * Enable or disable Swagger documentation.
     * @param enable - Whether to enable Swagger UI at /docs
     */
    public enableSwagger(enable: boolean): this {
        this.__enableSwagger = enable
        return this
    }

    /**
     * Set the Swagger/OpenAPI specification.
     * @param swaggerSpec - OpenAPI specification object
     */
    public setSwaggerSpec(swaggerSpec: Record<string, unknown>): this {
        this.__swaggerSpec = swaggerSpec
        return this
    }

    /**
     * Configure HTTP security headers (CSP, HSTS, X-Frame-Options, etc.).
     * Applied by default with a strict policy even if this is never called —
     * pass `false` to disable them entirely, or an options object to override
     * the defaults. See `Middlewares.securityHeaders.createSecurityHeaders`
     * for the full set of options, including the `/docs` carve-out for
     * Swagger UI.
     * @param options - Security header overrides, or `false` to disable
     */
    public setSecurityHeaders(options: SecurityHeadersOptions | false): this {
        this.__securityHeaders = options
        return this
    }
}
