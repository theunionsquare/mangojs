/**
 * Middleware types for MangoJS.
 */
import type { Request } from "../types/api/index.js";
import { IAuthContext } from "../auth/types.js";
import type { AuthenticationError } from "../auth/errors/AuthenticationError.js";

/**
 * Extended request type with auth context.
 * Available after middlewareAuthContext runs.
 */
export interface AuthenticatedRequest extends Request {
  authContext?: IAuthContext;
  /**
   * Set when a strategy rejected the credentials sent (expired or invalid
   * token, identity provider unavailable). `authContext` is anonymous then;
   * `Errors.errorHandler` uses this error's status and code for protected routes.
   */
  authFailure?: AuthenticationError;
}
