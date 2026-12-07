import { MetadataKeys } from "../../utils/metadata.keys.js";

/**
 * Method decorator that marks a route as intentionally public.
 *
 * With `ServerBuilder.setUserAuthentication(true)`, routes without an auth
 * decorator require an authenticated user (401 otherwise). `@NoAuth()` is how a
 * route opts out. It also exempts the method from a class-level
 * `@ClassHasUserType`, whatever order the decorators are written in.
 *
 * A method-level auth decorator on the same method (`@HasUserType`,
 * `@RequiresAccess`, ...) still applies: combining it with `@NoAuth()` keeps
 * the route protected and logs a warning at startup.
 *
 * @returns A method decorator that marks the route public
 *
 * @example
 * ```typescript
 * @Controller("/api/iam/v1/partners/users")
 * @ClassHasUserType(["PARTNER"])
 * export class PartnerUserController {
 *   @Get("/")
 *   async getPartnerUsers(req: Request, res: Response) {
 *     // Protected: Only PARTNER users
 *   }
 *
 *   @Get("/magiclinks/:magiclink")
 *   @NoAuth()
 *   async getPartnerUserByMagicLink(req: Request, res: Response) {
 *     // Public: No authentication required
 *   }
 * }
 * ```
 */
export function NoAuth(): MethodDecorator {
  return function (target: any, propertyKey: string | symbol) {
    Reflect.defineMetadata(MetadataKeys.NO_AUTH, true, target, propertyKey);
  };
}
