import { generateRandomString } from "./generics.js";
import type { Response } from "express";

/**
 * Adds request tracking headers to a response.
 *
 * Sets `x-request-id` and `x-request-timestamp` headers
 * for request tracing and debugging. Reuses the values already set by the
 * request-context middleware (installed by `ServerBuilder` by default), so
 * the ID matches `Utils.getRequestId()` and the error envelope.
 *
 * @example
 * app.use((req, res, next) => {
 *   const log = new LogRequest(res);
 *   console.log(`Request ${log.requestId} at ${log.timestamp}`);
 *   next();
 * });
 */
export class LogRequest {
  public timestamp: string;
  public requestId: string;

  constructor(res: Response) {
    const existingId = res.getHeader("x-request-id");
    const existingTs = res.getHeader("x-request-timestamp");
    this.requestId = typeof existingId === "string" ? existingId : generateRandomString(20);
    this.timestamp = typeof existingTs === "string" ? existingTs : new Date().toISOString();
    res.setHeader("x-request-id", this.requestId);
    res.setHeader("x-request-timestamp", this.timestamp);
  }
}
