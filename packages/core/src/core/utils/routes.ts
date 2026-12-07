import "reflect-metadata";
import { MetadataKeys } from "./metadata.keys.js";
import type { IRouter } from "../decorators/http/handlers.decorator.js";
import type { ValidatorMetadata } from "../authz/authOrchestrator.js";

/**
 * How a route is protected:
 * - `protected`: it has at least one auth decorator (`@HasUserType`,
 *   `@RequiresAccess`, `@ClassHasUserType`, ...);
 * - `public`: it is marked `@NoAuth()` and has no auth decorator;
 * - `default`: neither. With `setUserAuthentication(true)` it requires an
 *   authenticated user (or is public under `defaultRouteAccess: 'public'`).
 */
export type RouteAuth = "protected" | "public" | "default";

/** A route declared on a controller, as returned by {@link getRoutes}. */
export interface RouteInfo {
  /** HTTP verb, lower case (`get`, `post`, ...). */
  method: string;
  /** Path given to the verb decorator, e.g. `/:id`. */
  path: string;
  /** Controller base path plus `path`, as registered with Express. */
  fullPath: string;
  /** Name of the controller method. */
  handlerName: string;
  /** How the route is protected. */
  auth: RouteAuth;
  /** Names of the auth validators on the route, e.g. `HasUserType([ADMIN])`. */
  validators: string[];
}

/**
 * List the routes a controller class declares, with their auth requirements.
 * Useful in tests to assert that no route is accidentally unprotected.
 *
 * @example
 * ```typescript
 * const open = Utils.getRoutes(UserController).filter((r) => r.auth === "default");
 * assert.deepEqual(open, []);
 * ```
 */
export function getRoutes(controller: abstract new (...args: never[]) => unknown): RouteInfo[] {
  const basePath: string = Reflect.getMetadata(MetadataKeys.BASE_PATH, controller) ?? "";
  const routers: IRouter[] = Reflect.getMetadata(MetadataKeys.ROUTERS, controller) ?? [];
  const prototype = controller.prototype as object;

  return routers.map(({ method, path, handlerName }) => {
    const validators: ValidatorMetadata[] =
      Reflect.getMetadata(MetadataKeys.AUTHORIZATION_VALIDATORS, prototype, handlerName) ?? [];
    return {
      method,
      path,
      fullPath: basePath + path,
      handlerName: String(handlerName),
      auth: routeAuth(prototype, handlerName),
      validators: validators.map((v) => v.name),
    };
  });
}

/** @internal Shared with route registration. */
export function routeAuth(prototype: object, handlerName: string | symbol): RouteAuth {
  if (hasAuthHandlers(prototype, handlerName)) return "protected";
  return Reflect.getMetadata(MetadataKeys.NO_AUTH, prototype, handlerName) ? "public" : "default";
}

function hasAuthHandlers(prototype: object, handlerName: string | symbol): boolean {
  const keys = [MetadataKeys.AUTHORIZATION, MetadataKeys.AUTHENTICATION_HANDLERS];
  return keys.some((key) => {
    const handlers: unknown[] | undefined = Reflect.getMetadata(key, prototype, handlerName);
    return Array.isArray(handlers) && handlers.length > 0;
  });
}
