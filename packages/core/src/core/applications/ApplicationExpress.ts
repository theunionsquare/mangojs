import "reflect-metadata";
import express, { Application as ExApplication, Handler } from "express";

import { MetadataKeys } from "../utils/metadata.keys.js";
import { IRouter } from "../decorators/http/handlers.decorator.js";
import { routeAuth } from "../utils/routes.js";
import { requireAuthentication } from "../middlewares/requireAuthentication.js";
import { frameworkLogger } from "../loggers/frameworkLogger.js";

/**
 * Access for routes with no auth decorator and no `@NoAuth()`:
 * - `authenticated`: require an authenticated user (401 otherwise);
 * - `public`: no check (the 0.5.1 behaviour).
 */
export type DefaultRouteAccess = "authenticated" | "public";

/** @internal */
export interface ApplicationExpressOptions {
  /** Applied to undecorated routes. Default `public` (no user authentication configured). */
  defaultRouteAccess?: DefaultRouteAccess;
}

/**
 * Internal Express application wrapper that handles route registration
 * from decorated controller classes.
 *
 * @internal This class is used internally by ServerBuilder and should not
 * be instantiated directly.
 */
export class ApplicationExpress {
  private readonly _instance: ExApplication;
  private readonly _routes: unknown[];
  private readonly _defaultRouteAccess: DefaultRouteAccess;

  /**
   * Returns the underlying Express application instance.
   */
  get instance(): ExApplication {
    return this._instance;
  }

  /**
   * Creates a new ApplicationExpress instance.
   * @param routes - Array of controller classes decorated with @Controller
   * @param options - Route registration options
   */
  constructor(routes: unknown[], options: ApplicationExpressOptions = {}) {
    this._instance = express();
    this._routes = routes;
    this._defaultRouteAccess = options.defaultRouteAccess ?? "public";
  }

  /**
   * Registers all routes from the controller classes.
   * Reads metadata from decorators and creates Express routes accordingly.
   * Logs each route at debug level and a summary at info level.
   */
  public registerRouters(): void {
    const logger = frameworkLogger();
    let count = 0;
    this._routes.forEach((routeClass) => {
      const RouteClass = routeClass as new () => { [handleName: string]: Handler };
      const controllerInstance = new RouteClass();

      const basePath: string = Reflect.getMetadata(
        MetadataKeys.BASE_PATH,
        routeClass as object
      );

      const routers: IRouter[] = Reflect.getMetadata(
        MetadataKeys.ROUTERS,
        routeClass as object
      );

      if (routers) {
        routers.forEach(({ method, path, handlerName }) => {
          const handles: Handler[] = [];

          // USE HANDLER TAG
          const useHandlers: Handler[] | undefined = Reflect.getMetadata(
            MetadataKeys.EXPRESS_USE_HANDLERS,
            RouteClass.prototype,
            handlerName
          );
          if (useHandlers !== undefined) {
            useHandlers.forEach((useHandler) => handles.push(useHandler));
          }

          // MIDDLEWARE DECORATOR
          const expressMiddlewares: Handler[] | undefined = Reflect.getMetadata(
            MetadataKeys.MIDDLEWARE,
            RouteClass.prototype,
            handlerName
          );
          if (expressMiddlewares !== undefined) {
            expressMiddlewares.forEach((middleware) =>
              handles.push(middleware)
            );
          }

          // AUTHORIZATION DECORATOR
          const authorizationMiddlewares: Handler[] | undefined = Reflect.getMetadata(
            MetadataKeys.AUTHORIZATION,
            RouteClass.prototype,
            handlerName
          );
          if (authorizationMiddlewares !== undefined) {
            authorizationMiddlewares.forEach((middleware) =>
              handles.push(middleware)
            );
          }

          // DEFAULT ACCESS: undecorated routes are denied to anonymous users
          // when user authentication is on; @NoAuth() opts out.
          const auth = routeAuth(RouteClass.prototype, handlerName);
          if (auth === "default" && this._defaultRouteAccess === "authenticated") {
            handles.push(requireAuthentication as Handler);
          }
          if (
            auth === "protected" &&
            Reflect.getMetadata(MetadataKeys.NO_AUTH, RouteClass.prototype, handlerName)
          ) {
            logger.warn(
              `${RouteClass.name}.${String(handlerName)} has @NoAuth() and an auth decorator; the auth decorator applies`,
            );
          }

          // AUTHENTICATION DECORATOR
          const authenticationHandlers: Handler[] | undefined = Reflect.getMetadata(
            MetadataKeys.AUTHENTICATION_HANDLERS,
            RouteClass.prototype,
            handlerName
          );
          if (authenticationHandlers !== undefined) {
            authenticationHandlers.forEach((authenticationHandler) =>
              handles.push(authenticationHandler)
            );
          }

          // create route
          const exRouter = express.Router();

          exRouter[method](basePath + path, [
            ...handles.map((handler) => handler.bind(handler)),
            controllerInstance[String(handlerName)].bind(controllerInstance),
          ]);

          const access =
            auth === "default"
              ? this._defaultRouteAccess === "authenticated" ? "authenticated" : "public (default)"
              : auth;
          logger.debug(
            `Route ${method.toUpperCase()} ${basePath + path} -> ${RouteClass.name}.${String(handlerName)} [${access}]`,
          );
          count += 1;

          this._instance.use("/", exRouter);
        });
      }
    });

    logger.info(`Registered ${count} route(s)`);
  }
}
