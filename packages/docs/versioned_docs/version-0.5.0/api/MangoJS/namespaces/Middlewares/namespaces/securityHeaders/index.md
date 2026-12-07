---
sidebar_label: securityHeaders
---

# securityHeaders

## Interfaces

### SecurityHeadersOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/securityHeaders.ts#L8)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/securityHeaders/index.md
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/securityHeaders.ts#L8)
========
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/securityHeaders.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/securityHeaders/index.md
>>>>>>> origin/main

Configuration for MangoJS's HTTP security headers.

#### Properties

##### api?

```ts
optional api: false | HelmetOptions;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/securityHeaders.ts#L15)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/securityHeaders/index.md
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/securityHeaders.ts#L15)
========
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/securityHeaders.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/securityHeaders/index.md
>>>>>>> origin/main

Helmet options applied to every request outside of `docsPath`. Passed
straight through to `helmet()` with no narrowing, so every directive and
sub-middleware it supports is configurable. Pass `false` to disable
headers on API routes entirely.

##### docs?

```ts
optional docs: false | HelmetOptions;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/securityHeaders.ts#L22)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/securityHeaders/index.md
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/securityHeaders.ts#L22)
========
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/securityHeaders.ts#L22)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/securityHeaders/index.md
>>>>>>> origin/main

Helmet options applied only to requests under `docsPath`, relaxed enough
for `swagger-ui-express` to render (it bootstraps via inline scripts and
styles, which a strict `default-src 'none'` policy blocks). Pass `false`
to apply the `api` policy there too.

##### docsPath?

```ts
optional docsPath: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/securityHeaders.ts#L27)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/securityHeaders/index.md
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/securityHeaders.ts#L27)
========
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/securityHeaders.ts#L27)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/securityHeaders/index.md
>>>>>>> origin/main

Path prefix routed to the `docs` policy instead of `api`. Defaults to
the path `ServerBuilder` mounts Swagger UI at.

## Functions

### createSecurityHeaders()

```ts
function createSecurityHeaders(options?): RequestHandler;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:98](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/securityHeaders.ts#L98)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/namespaces/securityHeaders/index.md
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:98](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/securityHeaders.ts#L98)
========
Defined in: [packages/core/src/core/middlewares/securityHeaders.ts:98](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/securityHeaders.ts#L98)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/namespaces/securityHeaders/index.md
>>>>>>> origin/main

Creates a route-aware HTTP security-headers middleware (CSP, HSTS,
X-Content-Type-Options, X-Frame-Options, etc. — see the `helmet` package).
Requests under `docsPath` get a relaxed policy so Swagger UI can render;
everything else gets the strict `api` policy.

`api`/`docs` options are shallow-merged over the defaults (per top-level
helmet option, e.g. `contentSecurityPolicy`, `hsts`), not replaced
wholesale — overriding `hsts` alone doesn't require re-declaring the
default CSP too. Supply a full `contentSecurityPolicy` to replace that
piece entirely; it isn't deep-merged with the default directives.

Use directly with `.expressUse(...)` for manual control, or configure via
`ServerBuilder.setSecurityHeaders(...)` — `ServerBuilder` applies this by
default, since forgetting to wire up security headers is a real recurring
failure mode, not a hypothetical one.

#### Parameters

##### options?

[`SecurityHeadersOptions`](#securityheadersoptions) = `{}`

#### Returns

`RequestHandler`

#### Example

```ts
// Keep the default CSP, just scope HSTS to production
new ServerBuilder().expressUse(
  Middlewares.securityHeaders.createSecurityHeaders({
    api: { hsts: isProduction ? { maxAge: 15552000, includeSubDomains: true } : false },
  }),
);
```
