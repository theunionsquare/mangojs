/**
 * Progress value reported by a job (mirrors BullMQ's `JobProgress`).
 */
export type JobProgress = string | boolean | number | object;

/**
 * Redis connection configuration
 */
export interface RedisConfig {
  host: string;
  port: number;
  password?: string;
  db?: number;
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
export interface JobOptions {
  /** Delay before the job is processed (ms) */
  delay?: number;
  /** Number of retry attempts on failure */
  attempts?: number;
  /** Backoff strategy for retries */
  backoff?: {
    type: "fixed" | "exponential";
    delay: number;
  };
  /** Job priority (lower = higher priority) */
  priority?: number;
  /** Remove job from queue after completion */
  removeOnComplete?: boolean | number;
  /** Remove job from queue after failure */
  removeOnFail?: boolean | number;
  /** Unique job ID (prevents duplicates) */
  jobId?: string;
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
  /** Number of concurrent jobs to process */
  concurrency?: number;
  /** Lock duration for a job (ms) */
  lockDuration?: number;
  /** Maximum stalled count before failing */
  maxStalledCount?: number;
}

/**
 * Metadata for @QueueWorker decorator
 */
export interface QueueWorkerMetadata {
  queueName: string;
  options: WorkerOptions;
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
   * Get queue statistics
   * @param queueName - Name of the queue
   */
  getQueueStatus(queueName: string): Promise<QueueStatus>;

  /**
   * Close all connections
   */
  close(): Promise<void>;
}
