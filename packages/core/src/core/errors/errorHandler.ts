import { Errors } from "../index.js";
import type { Request, Response } from "express";
import { apiResponses } from "../types/index.js";
import { APIError } from "./baseErrors.js";
import { AuthenticationError } from "../auth/errors/AuthenticationError.js";
import { AuthorizationError } from "../authz/authErrors.js";
import { AuthConfig } from "../authz/authConfig.js";
import type { IAuthContext } from "../auth/types.js";

type AuthRequest = Request & { authContext?: IAuthContext; authFailure?: AuthenticationError };

function isAuthenticated(req: AuthRequest | undefined): boolean {
  if (!req) return false;
  if (req.authContext) return req.authContext.isAuthenticated;
  // Legacy setups without middlewareAuthContext (req.user / custom extractor)
  return AuthConfig.extractUserContext(req) !== null;
}

function send(
  res: Response,
  status: number,
  errorCode: string,
  errorMessage: string,
  retryAfter?: number,
) {
  const body: apiResponses.Error = {
    ok: false,
    timestamp: (res.getHeader("x-request-timestamp") as string) || "",
    requestId: (res.getHeader("x-request-id") as string) || "",
    errorMessage,
    errorCode,
  };
  if (retryAfter !== undefined) res.setHeader("Retry-After", String(retryAfter));
  return res.status(status).json(body);
}

/**
 * Express error handler that formats API error responses.
 *
 * - `APIError`: its status, code and message.
 * - `AuthenticationError`: its status (401 by default, e.g. 503 for
 *   `AuthenticationError.unavailable()`), code, and `Retry-After` when set.
 * - `AuthorizationError` (auth decorators): 403 when the request is
 *   authenticated; 401 `AUTHENTICATION_REQUIRED` when it is anonymous, or the
 *   strategy's `req.authFailure` (e.g. `TOKEN_EXPIRED`, 503) when credentials
 *   were sent but rejected.
 * - Anything else: 400 `GENERIC-ERROR`.
 *
 * `timestamp` and `requestId` come from the `X-Request-Timestamp` and
 * `X-Request-Id` response headers set by the request-context middleware.
 *
 * @param res - Express response object
 * @param error - Error to handle
 *
 * @example
 * ```typescript
 * try {
 *   // ... operation
 * } catch (error) {
 *   errorHandler(res, error);
 * }
 * ```
 */
export const errorHandler = (res: Response, error: Error) => {
  if (error instanceof Errors.APIError || error instanceof APIError) {
    const e = error as APIError;
    return send(res, e.statusCode, e.errorCode, e.errorMessage);
  }

  if (error instanceof AuthenticationError) {
    return send(res, error.statusCode, error.code, error.message, error.retryAfter);
  }

  if (error instanceof AuthorizationError) {
    const req = res.req as AuthRequest | undefined;
    if (isAuthenticated(req)) {
      return send(res, 403, error.code, error.message);
    }
    const failure = req?.authFailure;
    if (failure instanceof AuthenticationError) {
      return send(res, failure.statusCode, failure.code, failure.message, failure.retryAfter);
    }
    return send(res, 401, "AUTHENTICATION_REQUIRED", "Authentication required");
  }

  return send(res, 400, "GENERIC-ERROR", error.message || "");
};
