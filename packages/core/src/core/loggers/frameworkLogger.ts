import pino from "pino";
import { ContainerRegistry } from "../container/ContainerRegistry.js";
import { INVERSITY_TYPES } from "../types/inversifyTypes.js";
import type { ILogger, ILoggerFactory } from "./types.js";

let fallback: ILogger | null = null;

/**
 * Logger used by framework code instead of `console.*`.
 *
 * Returns the logger of the default container's `LoggerFactory` (bound by
 * `ContainerBuilder.withCore()`), resolved on every call so a container built
 * later, or replaced in tests, is picked up. Before any container exists (e.g.
 * while decorators run at import time) it falls back to a pino logger named
 * `mangojs`, level `MANGOJS_LOG_LEVEL` or `info`.
 *
 * Callers pass a single, already-formatted message string: never auth
 * contexts, claims, tokens, connection strings or raw driver errors.
 *
 * @internal
 */
export function frameworkLogger(): ILogger {
  try {
    if (ContainerRegistry.hasDefault()) {
      const container = ContainerRegistry.getDefault();
      if (container.isBound(INVERSITY_TYPES.LoggerFactory)) {
        const logger = container
          .get<ILoggerFactory>(INVERSITY_TYPES.LoggerFactory)
          .getLogger() as ILogger | undefined;
        if (logger) return logger;
      }
    }
  } catch {
    // Fall through to the fallback logger.
  }
  if (!fallback) {
    fallback = pino({
      name: "mangojs",
      level: process.env.MANGOJS_LOG_LEVEL ?? "info",
    }) as unknown as ILogger;
  }
  return fallback;
}

/**
 * Describe an error for a log line without its message or properties, which
 * can carry connection details, tokens or user data: `TypeError`,
 * `Error(ECONNREFUSED)`.
 *
 * @internal
 */
export function describeError(error: unknown): string {
  if (error instanceof AggregateError) {
    return `AggregateError[${error.errors.map(describeError).join(", ")}]`;
  }
  if (error instanceof Error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === "string" || typeof code === "number"
      ? `${error.name}(${code})`
      : error.name;
  }
  return typeof error;
}
