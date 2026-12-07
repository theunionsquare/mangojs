import type { Response, NextFunction } from "express";
import { ContainerRegistry } from "../container/index.js";
import { INVERSITY_TYPES } from "../types/inversifyTypes.js";
import { AuthStrategyRegistry } from "../auth/AuthStrategyRegistry.js";
import { AuthContext } from "../auth/AuthContext.js";
import { AuthenticatedRequest } from "./types.js";
import { AuthConfig } from "../authz/authConfig.js";
import { AuthorizationError } from "../authz/authErrors.js";
import { AuthenticationError } from "../auth/errors/AuthenticationError.js";
import { frameworkLogger, describeError } from "../loggers/frameworkLogger.js";

/**
 * Middleware using AuthStrategyRegistry
 *
 * Authenticates requests using registered strategies and attaches
 * the result to `req.authContext`.
 *
 * @example
 * ```typescript
 * // In ServerBuilder or Express app
 * app.use(middlewareAuthContext);
 *
 * // In controller
 * if (req.authContext.isAuthenticated) {
 *   console.log(`User ${req.authContext.user.id} via ${req.authContext.strategy}`);
 * }
 * ```
 *
 * @param req - Express request object
 * @param res - Express response object
 * @param next - Express next function
 */
export async function middlewareAuthContext(
  req: AuthenticatedRequest,
  _res: Response,
  next: NextFunction,
): Promise<void> {
  try {
    const container = ContainerRegistry.getDefault();
    if (!container.isBound(INVERSITY_TYPES.AuthStrategyRegistry)) {
      throw new Error(
        "[middlewareAuthContext] AuthStrategyRegistry is not bound. " +
          "Please bind an AuthStrategyRegistry before using this middleware.",
      );
    }

    const registry = container.get<AuthStrategyRegistry>(
      INVERSITY_TYPES.AuthStrategyRegistry,
    );

    const authContext = await registry.authenticate(req);

    req.authContext = authContext;

    next();
  } catch (error) {
    // Log error but don't block request - set anonymous context

    frameworkLogger().warn(
      `[middlewareAuthContext] Authentication failed: ${describeError(error)}`,
    );
    req.authContext = AuthContext.anonymous();
    if (error instanceof AuthenticationError) {
      req.authFailure = error;
    }

    const authError = new AuthorizationError(
      error instanceof Error ? error.message : "Authentication failed",
      {
        required: "Valid authentication credentials",
        actual: "Authentication failed",
        failedValidator: "middlewareAuthContext",
        context: {
          originalError: error instanceof Error ? error.message : String(error),
        },
      },
    );
    AuthConfig.trackUnauthorized(req, authError);
    next();
  }
}
