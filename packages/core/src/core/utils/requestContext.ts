import { AsyncLocalStorage } from "node:async_hooks";

/** Per-request values available anywhere in the request's async flow. */
export interface RequestContext {
  /** Request ID: the validated incoming `X-Request-Id`, or a generated UUID. */
  readonly requestId: string;
  /** When the request arrived, ISO 8601. */
  readonly timestamp: string;
}

const storage = new AsyncLocalStorage<RequestContext>();

/**
 * The current request's context, or `undefined` outside a request (or when
 * the request-context middleware is disabled).
 *
 * @example
 * ```typescript
 * logger.info({ requestId: Utils.getRequestId() }, "charging card");
 * ```
 */
export function getRequestContext(): RequestContext | undefined {
  return storage.getStore();
}

/** The current request ID, or `undefined` outside a request. */
export function getRequestId(): string | undefined {
  return storage.getStore()?.requestId;
}

/**
 * Run `fn` with `context` as the current request context. Used by the
 * request-context middleware; also useful to give a job or task its own ID.
 */
export function runWithRequestContext<T>(context: RequestContext, fn: () => T): T {
  return storage.run(context, fn);
}
