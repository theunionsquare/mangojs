---
sidebar_label: routeAuth
---

# routeAuth

## Functions

### requireAuthentication()

```ts
function requireAuthentication(
   req, 
   res, 
   next): void;
```

Defined in: [packages/core/src/core/middlewares/requireAuthentication.ts:16](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/requireAuthentication.ts#L16)

Rejects anonymous requests with 401 `AUTHENTICATION_REQUIRED`.

`ServerBuilder` adds it to every route that has no auth decorator and no
`@NoAuth()` when `setUserAuthentication(true)` is on (unless
`defaultRouteAccess: 'public'`). It can also be used directly, e.g. with
`@Use(requireAuthentication)`. Runs after `middlewareAuthContext`.

#### Parameters

##### req

[`AuthenticatedRequest`](../../index.md#authenticatedrequest)

##### res

`Response`

##### next

`NextFunction`

#### Returns

`void`
