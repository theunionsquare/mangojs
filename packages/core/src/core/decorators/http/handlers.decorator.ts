import { MetadataKeys } from '../../utils/metadata.keys.js'

/**
 * HTTP VERB ENUM
 */
export enum Methods {
    GET = 'get',
    POST = 'post',
    PUT = 'put',
    DELETE = 'delete',
    PATCH = 'patch',
    HEAD = 'head',
    OPTIONS = 'options',
}

/**
 * Router interface
 */
export interface IRouter {
    method: Methods
    path: string
    handlerName: string | symbol
}

/**
 * http base method decorator
 * @param method
 * @returns
 */
const methodDecoratorFactory = (method: Methods) => {
    return (path: string): MethodDecorator => {
        return (target, propertyKey) => {
            const controllerClass = target.constructor
            const routers: IRouter[] = Reflect.hasMetadata(
                MetadataKeys.ROUTERS,
                controllerClass
            )
                ? Reflect.getMetadata(MetadataKeys.ROUTERS, controllerClass)
                : []
            routers.push({
                method,
                path,
                handlerName: propertyKey,
            })
            Reflect.defineMetadata(
                MetadataKeys.ROUTERS,
                routers,
                controllerClass
            )
        }
    }
}

// GET
export const Get = methodDecoratorFactory(Methods.GET)
// POST
export const Post = methodDecoratorFactory(Methods.POST)
// PUT
export const Put = methodDecoratorFactory(Methods.PUT)
// DELETE
export const Delete = methodDecoratorFactory(Methods.DELETE)
// PATCH (partial updates)
export const Patch = methodDecoratorFactory(Methods.PATCH)
// HEAD (Express answers HEAD from a matching GET route automatically; use this only for a custom HEAD handler,
// and declare it before the GET handler of the same path so it matches first)
export const Head = methodDecoratorFactory(Methods.HEAD)
// OPTIONS (custom preflight/probe handling; MangoJS ships no CORS module)
export const Options = methodDecoratorFactory(Methods.OPTIONS)

/**
 * Http decorator factory
 * @param metadataKeys
 * @returns
 */
const UseDecoratorFactory = (metadataKeys: MetadataKeys) => {
    return (handler: Function): MethodDecorator => {
        return (target, propertyKey) => {
            // Metadata lives on (target, propertyKey): check there, or stacked @Use decorators overwrite each other
            const routers: Function[] = Reflect.hasMetadata(
                metadataKeys,
                target,
                propertyKey
            )
                ? Reflect.getMetadata(metadataKeys, target, propertyKey)
                : []
            routers.push(handler)
            Reflect.defineMetadata(metadataKeys, routers, target, propertyKey)
        }
    }
}

// export factory
export const Use = UseDecoratorFactory(MetadataKeys.EXPRESS_USE_HANDLERS)
