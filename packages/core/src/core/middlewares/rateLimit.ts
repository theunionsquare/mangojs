import type { Request, RequestHandler } from "express";
import { rateLimit } from "express-rate-limit";
import type { IncrementResponse, Options, Store } from "express-rate-limit";
import type { Redis } from "ioredis";
import { requireOptional } from "../utils/optionalDependency.js";
import { APIError } from "../errors/baseErrors.js";
import { errorHandler } from "../errors/errorHandler.js";
import type { RedisConfig, RedisClientLike } from "../queue/types.js";
import { toIORedisOptions } from "../queue/redisConnection.js";
import { frameworkLogger, describeError } from "../loggers/frameworkLogger.js";

/**
 * Configuration for a MangoJS rate limiter.
 */
export interface RateLimitOptions {
  /** How long to remember requests, in milliseconds. */
  windowMs: number;
  /** Maximum number of requests allowed per window, per key. */
  limit: number;
  /**
   * Derives the bucket key for a request. Defaults to the client IP.
   * Combine the IP with an account identifier (email, user id) so a single
   * shared IP isn't globally locked out while per-account attempts still
   * stay capped.
   */
  keyGenerator?: (req: Request) => string;
  /** Only count failed (>=400) responses toward the limit. */
  skipFailedRequests?: boolean;
  /** Only count successful (<400) responses toward the limit. */
  skipSuccessfulRequests?: boolean;
  /**
   * Redis connection to share the limit across every instance of a
   * service: a {@link RedisConfig} (`url` with `rediss://`, `tls`, `username`
   * supported) or an existing ioredis client you own (MangoJS does not close
   * it). Omit to fall back to an in-memory store (per-process only).
   */
  redis?: RedisConfig | RedisClientLike;
  /**
   * Called on Redis client errors (connection lost, auth failure). Errors are
   * also logged (class and code only). Requests fail with 500 while Redis is
   * unreachable unless `passOnStoreError` is set.
   */
  onRedisError?: (error: Error) => void;
  /** Let requests through (unlimited) when the Redis store fails. Default `false`. */
  passOnStoreError?: boolean;
  /** Namespaces the Redis keys when several limiters share one Redis instance. */
  storeKeyPrefix?: string;
}

const redisClients = new Map<string, Redis>();

const errorListeners = new Map<Redis, Set<(error: Error) => void>>();

function isRedisClient(value: RedisConfig | RedisClientLike): value is RedisClientLike {
  return typeof (value as RedisClientLike).incr === "function";
}

function getSharedRedisClient(config: RedisConfig): Redis {
  // In-memory cache key only; never logged.
  const cacheKey = JSON.stringify(toIORedisOptions(config));
  let client = redisClients.get(cacheKey);
  if (!client) {
    const { Redis: RedisClient } = requireOptional<typeof import("ioredis")>("ioredis", "Redis-backed rate limiting");
    client = new RedisClient({ maxRetriesPerRequest: 3, ...toIORedisOptions(config) } as any);
    redisClients.set(cacheKey, client);
  }
  return client;
}

/** One error listener per client: logs, then calls every limiter's onRedisError. */
function watchErrors(client: Redis, onError?: (error: Error) => void): void {
  let listeners = errorListeners.get(client);
  if (!listeners) {
    const set = new Set<(error: Error) => void>();
    listeners = set;
    errorListeners.set(client, set);
    client.on("error", (error: Error) => {
      frameworkLogger().warn(`[RateLimit] Redis error: ${describeError(error)}`);
      for (const listener of set) {
        try {
          listener(error);
        } catch {
          // a failing callback must not crash the process
        }
      }
    });
  }
  if (onError) listeners.add(onError);
}

/**
 * Close the shared Redis clients created for Redis-backed rate limiting.
 * Called by `ServerBuilder.shutdown()`; safe to call more than once.
 */
export async function closeRateLimitRedisClients(): Promise<void> {
  const clients = Array.from(redisClients.values());
  redisClients.clear();
  for (const client of clients) errorListeners.delete(client);
  await Promise.allSettled(clients.map((client) => client.quit()));
}

/**
 * express-rate-limit Store backed by Redis, so a limit is shared across
 * every instance of a service instead of tracked per-process.
 */
class RedisStore implements Store {
  windowMs = 60_000;
  client: Redis;
  prefix: string;

  constructor(client: Redis, prefix: string) {
    this.client = client;
    this.prefix = prefix;
  }

  init(options: Options): void {
    this.windowMs = options.windowMs;
  }

  private key(key: string): string {
    return `mangojs:rate-limit:${this.prefix}:${key}`;
  }

  async increment(key: string): Promise<IncrementResponse> {
    const redisKey = this.key(key);
    const totalHits = await this.client.incr(redisKey);
    if (totalHits === 1) {
      await this.client.pexpire(redisKey, this.windowMs);
    }
    const ttl = await this.client.pttl(redisKey);
    return {
      totalHits,
      resetTime: new Date(Date.now() + (ttl > 0 ? ttl : this.windowMs)),
    };
  }

  async decrement(key: string): Promise<void> {
    await this.client.decr(this.key(key));
  }

  async resetKey(key: string): Promise<void> {
    await this.client.del(this.key(key));
  }
}

/**
 * Creates a rate-limiting Express middleware with MangoJS's standard error
 * response shape (via `Errors.errorHandler`, so a 429 looks like every
 * other API error). Use it directly with `.expressUse(...)` for an
 * app-wide limit, or via the `@RateLimit` decorator for a single route.
 *
 * @example
 * // App-wide, in-memory
 * new ServerBuilder().expressUse(
 *   Middlewares.rateLimit.createRateLimiter({ windowMs: 15 * 60_000, limit: 100 }),
 * );
 *
 * @example
 * // Per-route, keyed by account, shared across instances via Redis
 * class AuthController {
 *   @Post("/login")
 *   @RateLimit({
 *     windowMs: 15 * 60_000,
 *     limit: 10,
 *     skipSuccessfulRequests: true,
 *     keyGenerator: (req) => `${req.ip}:${req.body.email}`,
 *     redis: { host: "localhost", port: 6379 },
 *     storeKeyPrefix: "auth-login",
 *   })
 *   public async login() { ... }
 * }
 */
export function createRateLimiter(options: RateLimitOptions): RequestHandler {
  let store: RedisStore | undefined;
  if (options.redis) {
    const client = isRedisClient(options.redis)
      ? (options.redis as unknown as Redis)
      : getSharedRedisClient(options.redis);
    watchErrors(client, options.onRedisError);
    store = new RedisStore(client, options.storeKeyPrefix ?? "default");
  }

  return rateLimit({
    windowMs: options.windowMs,
    limit: options.limit,
    standardHeaders: true,
    legacyHeaders: false,
    skipFailedRequests: options.skipFailedRequests,
    skipSuccessfulRequests: options.skipSuccessfulRequests,
    keyGenerator: options.keyGenerator ?? ((req) => req.ip ?? "unknown"),
    store,
    passOnStoreError: options.passOnStoreError ?? false,
    handler: (_req, res) => {
      errorHandler(
        res,
        new APIError(
          429,
          "RATE_LIMIT_EXCEEDED",
          "Too many requests. Please try again later.",
        ),
      );
    },
  });
}
