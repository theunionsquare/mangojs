import type { Redis } from "ioredis";
import { requireOptional } from "../utils/optionalDependency.js";
import type { RedisConfig, RedisClientLike } from "../queue/types.js";
import { toIORedisOptions } from "../queue/redisConnection.js";
import { frameworkLogger, describeError } from "../loggers/frameworkLogger.js";

/**
 * Cross-instance lock for scheduled tasks. `acquire` must return `true` for
 * exactly one caller per key until the key expires.
 */
export interface ITaskLock {
  acquire(key: string, ttlMs: number): Promise<boolean>;
  /** Release resources owned by the lock (called on shutdown). */
  close?(): Promise<void>;
}

/** Options for {@link createRedisTaskLock}. */
export interface RedisTaskLockOptions {
  /** Key prefix. Default `mangojs:task-lock`. */
  prefix?: string;
}

/**
 * A Redis-backed {@link ITaskLock} (`SET key NX PX ttl`). The scheduler locks
 * each run on the task name plus its scheduled fire time, so when several
 * instances run the same schedule, one runs each tick and the others skip it.
 *
 * Pass a {@link RedisConfig} (MangoJS creates and closes the client) or your
 * own ioredis client (yours to close).
 *
 * @example
 * ```typescript
 * new ServerBuilder()
 *   .setTasks([NightlyReport])
 *   .setTaskLock(Scheduler.createRedisTaskLock({ url: process.env.REDIS_URL! }))
 * ```
 */
export function createRedisTaskLock(
  redis: RedisConfig | RedisClientLike,
  options: RedisTaskLockOptions = {},
): ITaskLock {
  const prefix = options.prefix ?? "mangojs:task-lock";
  const owned = typeof (redis as RedisClientLike).set !== "function";
  let client: Redis | undefined = owned ? undefined : (redis as unknown as Redis);

  const getClient = (): Redis => {
    if (!client) {
      const { Redis: RedisClient } = requireOptional<typeof import("ioredis")>("ioredis", "Scheduled task locking");
      client = new RedisClient({ maxRetriesPerRequest: 3, ...toIORedisOptions(redis as RedisConfig) } as any);
      client.on("error", (error: Error) => {
        frameworkLogger().warn(`[TaskLock] Redis error: ${describeError(error)}`);
      });
    }
    return client;
  };

  return {
    async acquire(key: string, ttlMs: number): Promise<boolean> {
      const result = await getClient().set(`${prefix}:${key}`, String(process.pid), "PX", ttlMs, "NX");
      return result === "OK";
    },
    async close(): Promise<void> {
      if (owned && client) {
        const c = client;
        client = undefined;
        await c.quit().catch(() => {});
      }
    },
  };
}
