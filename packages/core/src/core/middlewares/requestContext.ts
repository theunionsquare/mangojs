import { randomUUID } from "node:crypto";
import type { NextFunction, Request, Response, RequestHandler } from "express";
import { runWithRequestContext } from "../utils/requestContext.js";

/** Options for {@link createRequestContext} and `ServerBuilder.setRequestContext`. */
export interface RequestContextOptions {
  /**
   * Reuse a valid incoming `X-Request-Id` (1-128 chars of `A-Z a-z 0-9 . _ : -`)
   * instead of generating one, so IDs from a gateway or caller carry through.
   * Default `true`. Invalid values are ignored and a new ID is generated.
   */
  trustIncomingRequestId?: boolean;
}

const VALID_REQUEST_ID = /^[A-Za-z0-9._:-]{1,128}$/;

/**
 * Middleware that gives each request an ID and timestamp:
 * sets `X-Request-Id` and `X-Request-Timestamp` response headers (read by
 * `Errors.errorHandler` for the error envelope), `req.requestId`,
 * `req.requestTime`, and runs the rest of the request inside an
 * AsyncLocalStorage context (`Utils.getRequestId()`).
 *
 * `ServerBuilder` installs it first by default.
 */
export function createRequestContext(options: RequestContextOptions = {}): RequestHandler {
  const trustIncoming = options.trustIncomingRequestId ?? true;
  return (req: Request, res: Response, next: NextFunction) => {
    const incoming = req.headers["x-request-id"];
    const requestId =
      trustIncoming && typeof incoming === "string" && VALID_REQUEST_ID.test(incoming)
        ? incoming
        : randomUUID();
    const timestamp = new Date().toISOString();

    res.setHeader("x-request-id", requestId);
    res.setHeader("x-request-timestamp", timestamp);
    const r = req as Request & { requestId?: string; requestTime?: string };
    r.requestId = requestId;
    r.requestTime = timestamp;

    runWithRequestContext({ requestId, timestamp }, next);
  };
}
