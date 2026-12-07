/**
 * Progress value reported by a job (mirrors BullMQ's `JobProgress`).
 */
export type JobProgress = string | boolean | number | object;

/**
 * The part of an ioredis client MangoJS uses. Accepting this instead of the
 * ioredis type keeps `ioredis` an optional dependency for type checking too;
 * an ioredis `Redis` instance satisfies it.
 */
export interface RedisClientLike {
  set(key: string, value: string, ...args: any[]): Promise<unknown>;
  incr(key: string): Promise<number>;
  decr(key: string): Promise<number>;
  del(...keys: string[]): Promise<number>;
  pexpire(key: string, ms: number): Promise<number>;
  pttl(key: string): Promise<number>;
  on(event: "error", listener: (error: Error) => void): unknown;
  quit(): Promise<unknown>;
}

/**
 * Redis connection configuration
 */
export interface RedisConfig {
  /**
   * Connection URL: `redis://[user:pass@]host[:port][/db]`, or `rediss://`
   * for TLS (managed Redis: Upstash, ElastiCache, Azure, Redis Cloud).
   * Explicit fields below override the URL's parts.
   */
  url?: string;
  /** Redis host. Default `localhost` (ignored when `url` is set, unless given). */
  host?: string;
  /** Redis port. Default `6379`. */
  port?: number;
  /** ACL username (Redis 6+). */
  username?: string;
  /** Password. */
  password?: string;
  /** Database number. */
  db?: number;
  /**
   * TLS: `true`, or Node `tls.connect` options such as `{ ca, servername }`.
   * `false` turns it off even for `rediss://`.
   */
  tls?: boolean | Record<string, unknown>;
  /** Any other ioredis option (`connectTimeout`, `family`, ...), applied last. */
  options?: Record<string, unknown>;
}

/**
 * A job in the queue. Normally jobs are created implicitly when you add one with `Queue.addJob(...)`.
 *
 * This is a structural subset of BullMQ's `Job`, so these declarations do not require the optional
 * `bullmq` types; BullMQ's own `Job` is assignable to it. Cast to BullMQ's `Job` if you need other members.
 */
export interface Job<T = any, R = any, N extends string = string> {
  id?: string;
  name: N;
  data: T;
  queueName: string;
  attemptsMade: number;
  timestamp: number;
  progress: JobProgress;
  returnvalue: R;
  failedReason: string;
  opts: Record<string, any>;
  updateProgress(progress: JobProgress): Promise<void>;
  log(row: string): Promise<number>;
}

/**
 * Options for adding a job to a queue
 */
/** Removal policy: `true`, a number of jobs to keep, or `{ age, count }` (age in seconds). */
export type KeepJobs = boolean | number | { age?: number; count?: number };

/**
 * Options for a job. The common BullMQ `JobsOptions` are typed here; any other
 * BullMQ option (`deduplication`, `parent`, `lifo`, `keepLogs`, ...) is passed
 * through unchanged.
 */
export interface JobOptions {
  /** Delay before the job can run, in ms. */
  delay?: number;
  /** Total attempts including the first. */
  attempts?: number;
  /** Retry backoff. */
  backoff?: number | { type: "fixed" | "exponential" | (string & {}); delay?: number };
  /** Lower runs first (1 = highest). */
  priority?: number;
  /** Remove when completed: see {@link KeepJobs}. */
  removeOnComplete?: KeepJobs;
  /** Remove when failed: see {@link KeepJobs}. */
  removeOnFail?: KeepJobs;
  /** Custom job ID (deduplicates while the job exists). */
  jobId?: string;
  /** Legacy repeat options; prefer `QueueClient.upsertJobScheduler()`. */
  repeat?: Record<string, unknown>;
  /** Other BullMQ JobsOptions, passed through. */
  [option: string]: unknown;
}

/**
 * When a job scheduler fires: a cron `pattern` (with optional `tz`) or an
 * interval `every` in ms. Other BullMQ RepeatOptions are passed through.
 */
export interface JobSchedulerRepeat {
  pattern?: string;
  every?: number;
  tz?: string;
  limit?: number;
  startDate?: Date | string | number;
  endDate?: Date | string | number;
  immediately?: boolean;
  [option: string]: unknown;
}

/** The job a scheduler creates on each run. */
export interface JobSchedulerTemplate<T = any> {
  name?: string;
  data?: T;
  opts?: JobOptions;
}

/** A tree of jobs: the parent runs after all its children complete. */
export interface FlowJob<T = any> {
  name: string;
  queueName: string;
  data?: T;
  opts?: JobOptions;
  children?: FlowJob[];
}

/**
 * Job data structure
 */
export interface JobData<T = any> {
  name: string;
  data: T;
  options?: JobOptions;
}

/**
 * Job status information
 */
export interface JobStatus {
  id: string;
  name: string;
  status: "waiting" | "active" | "completed" | "failed" | "delayed";
  progress: number;
  data: any;
  returnValue?: any;
  failedReason?: string;
  attemptsMade: number;
  timestamp: number;
}

/**
 * Queue status information
 */
export interface QueueStatus {
  name: string;
  waiting: number;
  active: number;
  completed: number;
  failed: number;
  delayed: number;
  paused: boolean;
}

/**
 * Worker configuration options
 */
export interface WorkerOptions {
  /** Jobs processed in parallel by this worker. Default 1. */
  concurrency?: number;
  /** Job lock duration in ms. */
  lockDuration?: number;
  /** Times a stalled job is retried before failing. */
  maxStalledCount?: number;
  /** Rate limit for the whole queue: at most `max` jobs per `duration` ms. */
  limiter?: { max: number; duration: number };
  /** Other BullMQ WorkerOptions, passed through (`connection` is ignored). */
  [option: string]: unknown;
}

/** Options for `@QueueWorker`: an object, or a function read when the worker is registered (e.g. from env). */
export type WorkerOptionsInput = WorkerOptions | (() => WorkerOptions);

/**
 * Metadata for @QueueWorker decorator
 */
export interface QueueWorkerMetadata {
  queueName: string;
  options: WorkerOptionsInput;
}

/**
 * Interface for queue worker handlers
 */
export interface IQueueWorkerHandler<T = any> {
  /**
   * Process a job from the queue
   */
  process(job: Job<T>): Promise<any>;

  /**
   * Called when a job completes successfully
   */
  onCompleted?(job: Job<T>, result: any): void;

  /**
   * Called when a job fails
   */
  onFailed?(job: Job<T>, error: Error): void;

  /**
   * Called when job progress is updated
   */
  onProgress?(job: Job<T>, progress: JobProgress): void;
}

/**
 * Constructor type for queue worker classes
 */
export type QueueWorkerConstructor = new (
  ...args: any[]
) => IQueueWorkerHandler;

/**
 * Interface for Queue Client (used by API Service).
 * Only responsible for adding jobs to queues - never consumes.
 */
export interface IQueueClient {
  /**
   * Add a single job to a queue
   * @param queueName - Name of the queue
   * @param jobName - Name/type of the job
   * @param data - Job payload data
   * @param options - Optional job configuration
   * @returns Job ID
   */
  addJob<T>(
    queueName: string,
    jobName: string,
    data: T,
    options?: JobOptions,
  ): Promise<string>;

  /**
   * Add multiple jobs to a queue in bulk
   * @param queueName - Name of the queue
   * @param jobs - Array of job data
   * @returns Array of Job IDs
   */
  addBulk<T>(queueName: string, jobs: JobData<T>[]): Promise<string[]>;

  /**
   * Get the status of a specific job
   * @param queueName - Name of the queue
   * @param jobId - Job ID
   */
  getJobStatus(queueName: string, jobId: string): Promise<JobStatus | null>;

  /**
   * Create or update a job scheduler (repeatable job): runs `template` on
   * `repeat` (cron `pattern` or `every` ms). Idempotent per `schedulerId`, so
   * every instance can call it at startup.
   */
  upsertJobScheduler?<T>(
    queueName: string,
    schedulerId: string,
    repeat: JobSchedulerRepeat,
    template?: JobSchedulerTemplate<T>,
  ): Promise<string | undefined>;

  /** Remove a job scheduler. Resolves `true` if it existed. */
  removeJobScheduler?(queueName: string, schedulerId: string): Promise<boolean>;

  /** Add a flow (parent job that waits for its children). Returns the parent job ID. */
  addFlow?<T>(flow: FlowJob<T>): Promise<string>;

  /**
   * Get queue statistics
   * @param queueName - Name of the queue
   */
  getQueueStatus(queueName: string): Promise<QueueStatus>;

  /**
   * Close all connections
   */
  close(): Promise<void>;
}
