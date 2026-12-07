/**
 * @module Utils
 * @description Utility functions and helpers for MangoJS applications.
 *
 * Includes:
 * - **Crypto**: Password hashing
 * - **Generics**: UUID, random strings, magic links
 * - **Templates**: HTML template rendering
 * - **Secrets**: Docker secret loading
 * - **Redaction**: Mask credentials in connection strings
 * - **Mappers**: Base DTO mapper class
 */

// Generators
export * from "./generics.js";
export * from "./crypto.js";

// Templates
export * from "./renderHtmlTemplate.js";

// Secrets
export * from "./loadSecrets.js";

// Request tracking
export * from "./logRequest.js";

// Database setup
export * from "./processSetUpDataBaseFiles.js";

// Redaction (connection strings in logs / errors)
export { redactConnectionString } from "./redact.js";

// Mappers
export * from "./base.mapper.js";

// Metadata keys (for decorator internals)
export { MetadataKeys } from "./metadata.keys.js";

// Route introspection (method, path, auth requirements per controller)
export { getRoutes } from "./routes.js";
export type { RouteInfo, RouteAuth } from "./routes.js";

// Request context (AsyncLocalStorage): request ID for log correlation
export { getRequestContext, getRequestId, runWithRequestContext } from "./requestContext.js";
export type { RequestContext } from "./requestContext.js";
