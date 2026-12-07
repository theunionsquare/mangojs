import type { Response, NextFunction } from "express";
import type { AuthenticatedRequest } from "./types.js";
import { APIError } from "../errors/baseErrors.js";
import { errorHandler } from "../errors/errorHandler.js";
import { AuthConfig } from "../authz/authConfig.js";
import { AuthorizationError } from "../authz/authErrors.js";

/**
 * Rejects anonymous requests with 401 `AUTHENTICATION_REQUIRED`.
 *
 * `ServerBuilder` adds it to every route that has no auth decorator and no
 * `@NoAuth()` when `setUserAuthentication(true)` is on (unless
 * `defaultRouteAccess: 'public'`). It can also be used directly, e.g. with
 * `@Use(requireAuthentication)`. Runs after `middlewareAuthContext`.
 */
export function requireAuthentication(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction,
): void {
  if (req.authContext?.isAuthenticated) {
    next();
    return;
  }
  AuthConfig.trackUnauthorized(
    req,
    new AuthorizationError("Authentication required", {
      required: "Authenticated user",
      actual: "Anonymous",
      failedValidator: "requireAuthentication",
    }),
  );
  errorHandler(res, new APIError(401, "AUTHENTICATION_REQUIRED", "Authentication required"));
}
