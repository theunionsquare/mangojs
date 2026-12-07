---
sidebar_label: Authorization
---

# Authorization

Authorization configuration and utilities

## Classes

### AuthConfig

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:182](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L182)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:182](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L182)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:182](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L182)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Global authentication configuration

#### Constructors

##### Constructor

```ts
new AuthConfig(): AuthConfig;
```

###### Returns

[`AuthConfig`](#authconfig)

#### Methods

##### configure()

```ts
static configure(options): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:198](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L198)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:198](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L198)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:198](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L198)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Configure global auth settings

###### Parameters

###### options

[`AuthConfigOptions`](#authconfigoptions)

###### Returns

`void`

###### Example

```typescript
AuthConfig.configure({
  userObjectPath: "session.user",
  enableAuditLog: true,
  cacheValidationResults: true,
  cacheTTL: 300000
});
```

##### extractUserContext()

```ts
<<<<<<< HEAD
static extractUserContext(req): object;
```

Defined in: [packages/core/src/core/authz/authConfig.ts:232](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L232)
=======
static extractUserContext(req): 
  | {
  groups?: string[];
  permissions?: string[];
  raw?: any;
  userType?: string;
}
  | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:232](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L232)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:232](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L232)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Extract user context from request using configured extractor

Checks in order:
1. req.authContext (new strategy-based system)
2. Custom userContextExtractor (if configured)
3. Path-based extraction from req[userObjectPath] (legacy)

###### Parameters

###### req

`Request`

Express request object

###### Returns

<<<<<<< HEAD
`object`

User context with userType, groups, permissions, and raw user object

###### groups?

```ts
optional groups: string[];
```

###### permissions?

```ts
optional permissions: string[];
```

###### raw?

```ts
optional raw: any;
```

###### userType?

```ts
optional userType: string;
```

=======
  \| \{
  `groups?`: `string`[];
  `permissions?`: `string`[];
  `raw?`: `any`;
  `userType?`: `string`;
\}
  \| `null`

User context with userType, groups, permissions, and raw user object

>>>>>>> origin/main
##### getCacheMaxSize()

```ts
static getCacheMaxSize(): number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:376](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L376)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:376](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L376)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:376](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L376)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Get cache max size

###### Returns

`number`

Maximum number of cache entries

##### getCacheTTL()

```ts
static getCacheTTL(decoratorOptions?): number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:349](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L349)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:349](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L349)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:349](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L349)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Get cache TTL

###### Parameters

###### decoratorOptions?

[`DecoratorOptions`](#decoratoroptions)

Optional per-decorator options

###### Returns

`number`

Cache TTL in milliseconds

##### getConfig()

```ts
static getConfig(): Readonly<Required<AuthConfigOptions>>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:210](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L210)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:210](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L210)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:210](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L210)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Get current configuration

###### Returns

`Readonly`\<`Required`\<[`AuthConfigOptions`](#authconfigoptions)\>\>

##### getErrorHandler()

```ts
<<<<<<< HEAD
static getErrorHandler(decoratorOptions?): AuthErrorHandler;
```

Defined in: [packages/core/src/core/authz/authConfig.ts:362](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L362)
=======
static getErrorHandler(decoratorOptions?): AuthErrorHandler | undefined;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:362](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L362)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:362](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L362)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Get error handler

###### Parameters

###### decoratorOptions?

[`DecoratorOptions`](#decoratoroptions)

Optional per-decorator options

###### Returns

<<<<<<< HEAD
[`AuthErrorHandler`](#autherrorhandler)
=======
[`AuthErrorHandler`](#autherrorhandler) \| `undefined`
>>>>>>> origin/main

Custom error handler if configured

##### getUnauthorizedTracker()

```ts
<<<<<<< HEAD
static getUnauthorizedTracker(): UnauthorizedTracker;
```

Defined in: [packages/core/src/core/authz/authConfig.ts:383](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L383)
=======
static getUnauthorizedTracker(): UnauthorizedTracker | undefined;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:383](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L383)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:383](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L383)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Get the globally configured unauthorized tracker.

###### Returns

<<<<<<< HEAD
[`UnauthorizedTracker`](#unauthorizedtracker)
=======
[`UnauthorizedTracker`](#unauthorizedtracker) \| `undefined`
>>>>>>> origin/main

##### isAuditLogEnabled()

```ts
static isAuditLogEnabled(decoratorOptions?): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:323](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L323)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:323](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L323)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:323](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L323)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Check if audit logging is enabled

###### Parameters

###### decoratorOptions?

[`DecoratorOptions`](#decoratoroptions)

Optional per-decorator options

###### Returns

`boolean`

true if audit logging should be enabled

##### isCachingEnabled()

```ts
static isCachingEnabled(decoratorOptions?): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:336](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L336)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:336](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L336)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:336](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L336)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Check if caching is enabled

###### Parameters

###### decoratorOptions?

[`DecoratorOptions`](#decoratoroptions)

Optional per-decorator options

###### Returns

`boolean`

true if caching should be enabled

##### reset()

```ts
static reset(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:217](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L217)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:217](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L217)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:217](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L217)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Reset to default configuration (useful for testing)

###### Returns

`void`

##### trackUnauthorized()

```ts
static trackUnauthorized(req, error): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:391](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L391)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:391](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L391)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:391](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L391)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Fire the unauthorized tracker (if configured), swallowing any errors
so that tracking issues never affect the HTTP response.

###### Parameters

###### req

`Request`

###### error

[`AuthorizationError`](#authorizationerror)

###### Returns

`void`

***

### AuthErrorFactory

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:88](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L88)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:88](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L88)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:88](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L88)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Factory functions for creating common authorization errors

#### Constructors

##### Constructor

```ts
new AuthErrorFactory(): AuthErrorFactory;
```

###### Returns

[`AuthErrorFactory`](#autherrorfactory)

#### Methods

##### accessDenied()

```ts
static accessDenied(
   requiredAccess, 
   userType, 
   userGroups, 
   validatorName): AuthorizationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:129](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L129)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:129](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L129)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:129](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L129)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Create error for access requirements mismatch

###### Parameters

###### requiredAccess

`string`

###### userType

<<<<<<< HEAD
`string`
=======
`string` | `undefined`
>>>>>>> origin/main

###### userGroups

`string`[]

###### validatorName

`string`

###### Returns

[`AuthorizationError`](#authorizationerror)

##### andModeFailure()

```ts
static andModeFailure(
   failedValidator, 
   userType?, 
   userGroups?): AuthorizationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:185](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L185)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:185](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L185)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:185](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L185)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Create error for AND mode validation failure

###### Parameters

###### failedValidator

###### name

`string`

###### reason

`string`

###### userType?

`string`

###### userGroups?

`string`[]

###### Returns

[`AuthorizationError`](#authorizationerror)

##### groupMismatch()

```ts
static groupMismatch(
   requiredGroups, 
   actualGroups, 
   validatorName, 
   userType?): AuthorizationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:108](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L108)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:108](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L108)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:108](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L108)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Create error for group mismatch

###### Parameters

###### requiredGroups

`string`[]

###### actualGroups

`string`[]

###### validatorName

`string`

###### userType?

`string`

###### Returns

[`AuthorizationError`](#authorizationerror)

##### missingUserContext()

```ts
static missingUserContext(validatorName): AuthorizationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:149](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L149)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:149](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L149)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:149](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L149)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Create error for missing user context

###### Parameters

###### validatorName

`string`

###### Returns

[`AuthorizationError`](#authorizationerror)

##### orModeFailure()

```ts
static orModeFailure(
   validators, 
   userType?, 
   userGroups?): AuthorizationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:160](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L160)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:160](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L160)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:160](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L160)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Create error for OR mode validation failure

###### Parameters

###### validators

`object`[]

###### userType?

`string`

###### userGroups?

`string`[]

###### Returns

[`AuthorizationError`](#authorizationerror)

##### userTypeMismatch()

```ts
static userTypeMismatch(
   required, 
   actual, 
   validatorName): AuthorizationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:92](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L92)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:92](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L92)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:92](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L92)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Create error for user type mismatch

###### Parameters

###### required

`string`[]

###### actual

<<<<<<< HEAD
`string`
=======
`string` | `undefined`
>>>>>>> origin/main

###### validatorName

`string`

###### Returns

[`AuthorizationError`](#authorizationerror)

***

### AuthorizationError

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L22)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L22)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L22)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Authorization error class with detailed information

#### Extends

- `Error`

#### Constructors

##### Constructor

```ts
new AuthorizationError(message, details): AuthorizationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L27)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L27)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L27)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

###### Parameters

###### message

`string`

###### details

[`AuthErrorDetails`](#autherrordetails)

###### Returns

[`AuthorizationError`](#authorizationerror)

###### Overrides

```ts
Error.constructor
```

#### Properties

##### code

```ts
readonly code: "NOT_AUTHORIZED" = "NOT_AUTHORIZED";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L23)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L23)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:23](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L23)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

##### details

```ts
readonly details: AuthErrorDetails;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L25)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L25)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:25](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L25)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

##### message

```ts
message: string;
```

Defined in: node\_modules/.pnpm/typescript@5.6.3/node\_modules/typescript/lib/lib.es5.d.ts:1077

###### Inherited from

```ts
Error.message
```

##### name

```ts
name: string;
```

Defined in: node\_modules/.pnpm/typescript@5.6.3/node\_modules/typescript/lib/lib.es5.d.ts:1076

###### Inherited from

```ts
Error.name
```

##### stack?

```ts
optional stack: string;
```

Defined in: node\_modules/.pnpm/typescript@5.6.3/node\_modules/typescript/lib/lib.es5.d.ts:1078

###### Inherited from

```ts
Error.stack
```

##### statusCode

```ts
readonly statusCode: 403 = 403;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:24](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L24)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:24](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L24)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:24](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L24)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

##### stackTraceLimit

```ts
static stackTraceLimit: number;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/globals.d.ts:68
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/globals.d.ts:68
>>>>>>> origin/main

The `Error.stackTraceLimit` property specifies the number of stack frames
collected by a stack trace (whether generated by `new Error().stack` or
`Error.captureStackTrace(obj)`).

The default value is `10` but may be set to any valid JavaScript number. Changes
will affect any stack trace captured _after_ the value has been changed.

If set to a non-number value, or set to a negative number, stack traces will
not capture any frames.

###### Inherited from

```ts
Error.stackTraceLimit
```

#### Methods

##### toClientResponse()

```ts
toClientResponse(): object;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:57](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L57)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:57](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L57)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:57](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L57)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Get a safe error response for client (without sensitive details)

###### Returns

`object`

###### code

```ts
code: string;
```

###### error

```ts
error: string;
```

###### message

```ts
message: string;
```

##### toFullResponse()

```ts
toFullResponse(): object;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:68](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L68)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:68](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L68)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:68](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L68)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Get full error details (for internal logging/debugging)

###### Returns

`object`

###### code

```ts
code: string;
```

###### details

```ts
details: AuthErrorDetails;
```

###### error

```ts
error: string;
```

###### message

```ts
message: string;
```

###### statusCode

```ts
statusCode: number;
```

##### toLogString()

```ts
toLogString(): string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:41](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L41)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:41](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L41)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:41](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L41)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Get a formatted error message for logging

###### Returns

`string`

##### captureStackTrace()

```ts
static captureStackTrace(targetObject, constructorOpt?): void;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/globals.d.ts:52
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/globals.d.ts:52
>>>>>>> origin/main

Creates a `.stack` property on `targetObject`, which when accessed returns
a string representing the location in the code at which
`Error.captureStackTrace()` was called.

```js
const myObject = {};
Error.captureStackTrace(myObject);
myObject.stack;  // Similar to `new Error().stack`
```

The first line of the trace will be prefixed with
`${myObject.name}: ${myObject.message}`.

The optional `constructorOpt` argument accepts a function. If given, all frames
above `constructorOpt`, including `constructorOpt`, will be omitted from the
generated stack trace.

The `constructorOpt` argument is useful for hiding implementation
details of error generation from the user. For instance:

```js
function a() {
  b();
}

function b() {
  c();
}

function c() {
  // Create an error without stack trace to avoid calculating the stack trace twice.
  const { stackTraceLimit } = Error;
  Error.stackTraceLimit = 0;
  const error = new Error();
  Error.stackTraceLimit = stackTraceLimit;

  // Capture the stack trace above function b
  Error.captureStackTrace(error, b); // Neither function c, nor b is included in the stack trace
  throw error;
}

a();
```

###### Parameters

###### targetObject

`object`

###### constructorOpt?

`Function`

###### Returns

`void`

###### Inherited from

```ts
Error.captureStackTrace
```

##### prepareStackTrace()

```ts
static prepareStackTrace(err, stackTraces): any;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/globals.d.ts:56
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/globals.d.ts:56
>>>>>>> origin/main

###### Parameters

###### err

`Error`

###### stackTraces

`CallSite`[]

###### Returns

`any`

###### See

https://v8.dev/docs/stack-trace-api#customizing-stack-traces

###### Inherited from

```ts
Error.prepareStackTrace
```

## Interfaces

### AuthConfigOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L36)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L36)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:36](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L36)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Global configuration options

#### Properties

##### cacheMaxSize?

```ts
optional cacheMaxSize: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L78)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L78)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:78](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L78)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Maximum number of cache entries
Default: 1000

##### cacheTTL?

```ts
optional cacheTTL: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:72](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L72)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:72](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L72)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:72](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L72)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Cache TTL in milliseconds
Default: 60000 (1 minute)

##### cacheValidationResults?

```ts
optional cacheValidationResults: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:66](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L66)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:66](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L66)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:66](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L66)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Enable caching of validation results
Default: false

##### enableAuditLog?

```ts
optional enableAuditLog: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L60)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L60)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:60](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L60)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Enable audit logging for all auth decisions
Default: false
Note: Logging implementation will be added in future

##### environment?

```ts
optional environment: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:84](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L84)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:84](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L84)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:84](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L84)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Environment (used for conditional behavior)
Default: process.env.NODE_ENV

##### errorHandler?

```ts
optional errorHandler: AuthErrorHandler;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:53](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L53)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:53](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L53)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:53](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L53)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Custom error handler
Default: uses core error handler

##### onUnauthorized?

```ts
optional onUnauthorized: UnauthorizedTracker;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:104](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L104)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:104](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L104)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:104](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L104)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Callback invoked on every unauthorized request.
Receives the original request and the AuthorizationError.
Errors thrown inside this callback are silently swallowed.

###### Example

```typescript
AuthConfig.configure({
  onUnauthorized: async (req, error) => {
    await auditService.log({
      userId: req.user?.id,
      path: req.path,
      reason: error.details.failedValidator,
    });
  },
});
```

##### userContextExtractor?

```ts
optional userContextExtractor: UserContextExtractor;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:47](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L47)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:47](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L47)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:47](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L47)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Custom function to extract user context from request
If provided, overrides userObjectPath

##### userObjectPath?

```ts
optional userObjectPath: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:41](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L41)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:41](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L41)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:41](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L41)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Path to user object in request (e.g., "user", "session.user")
Default: "user"

***

### AuthErrorDetails

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:4](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L4)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:4](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L4)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:4](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L4)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Detailed authorization error information

#### Properties

##### actual

```ts
actual: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L8)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L8)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

What the user actually has

##### context?

```ts
optional context: Record<string, any>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L16)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L16)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:16](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L16)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Additional context

##### failedValidator

```ts
failedValidator: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L10)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L10)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:10](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L10)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Which decorator/validator failed

##### required

```ts
required: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L6)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L6)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L6)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

What authorization was required

##### userGroups?

```ts
optional userGroups: string[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L14)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L14)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

User groups if available

##### userType?

```ts
optional userType: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authErrors.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L12)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authErrors.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authErrors.ts#L12)
========
Defined in: [packages/core/src/core/authz/authErrors.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authErrors.ts#L12)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

User type if available

***

### DecoratorOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:110](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L110)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:110](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L110)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:110](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L110)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Per-decorator configuration options

#### Extended by

- [`HasPermissionsOptions`](#haspermissionsoptions)
- [`OwnershipOptions`](../Decorators/namespaces/Auth/index.md#ownershipoptions)

#### Properties

##### auditLog?

```ts
optional auditLog: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:120](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L120)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:120](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L120)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:120](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L120)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Enable audit logging for this endpoint
Overrides global setting

##### cache?

```ts
optional cache: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:126](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L126)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:126](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L126)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:126](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L126)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Enable caching for this endpoint
Overrides global setting

##### cacheTTL?

```ts
optional cacheTTL: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:132](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L132)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:132](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L132)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:132](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L132)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Cache TTL for this endpoint in milliseconds
Overrides global setting

##### disabled?

```ts
optional disabled: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:142](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L142)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:142](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L142)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:142](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L142)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Disable this auth check (useful for testing)

##### errorHandler?

```ts
optional errorHandler: AuthErrorHandler;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:137](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L137)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:137](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L137)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:137](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L137)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Custom error handler for this endpoint

##### errorMessage?

```ts
optional errorMessage: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:114](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L114)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:114](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L114)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:114](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L114)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Custom error message for this endpoint

***

### HasPermissionsOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:149](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L149)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:149](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L149)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:149](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L149)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Options specific to the HasPermissions decorator.
Extends DecoratorOptions with permission-pattern-related settings.

#### Extends

- [`DecoratorOptions`](#decoratoroptions)

#### Properties

##### auditLog?

```ts
optional auditLog: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:120](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L120)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:120](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L120)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:120](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L120)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Enable audit logging for this endpoint
Overrides global setting

###### Inherited from

[`DecoratorOptions`](#decoratoroptions).[`auditLog`](#auditlog)

##### cache?

```ts
optional cache: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:126](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L126)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:126](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L126)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:126](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L126)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Enable caching for this endpoint
Overrides global setting

###### Inherited from

[`DecoratorOptions`](#decoratoroptions).[`cache`](#cache)

##### cacheTTL?

```ts
optional cacheTTL: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:132](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L132)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:132](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L132)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:132](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L132)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Cache TTL for this endpoint in milliseconds
Overrides global setting

###### Inherited from

[`DecoratorOptions`](#decoratoroptions).[`cacheTTL`](#cachettl-1)

##### disabled?

```ts
optional disabled: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:142](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L142)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:142](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L142)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:142](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L142)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Disable this auth check (useful for testing)

###### Inherited from

[`DecoratorOptions`](#decoratoroptions).[`disabled`](#disabled)

##### errorHandler?

```ts
optional errorHandler: AuthErrorHandler;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:137](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L137)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:137](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L137)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:137](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L137)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Custom error handler for this endpoint

###### Inherited from

[`DecoratorOptions`](#decoratoroptions).[`errorHandler`](#errorhandler-1)

##### errorMessage?

```ts
optional errorMessage: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:114](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L114)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:114](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L114)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:114](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L114)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Custom error message for this endpoint

###### Inherited from

[`DecoratorOptions`](#decoratoroptions).[`errorMessage`](#errormessage)

##### separator?

```ts
optional separator: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:161](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L161)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:161](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L161)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:161](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L161)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Separator character for permission patterns with wildcards.
Default: ":"

###### Example

```ts
// With default separator ":"
@HasPermissions(["idm:user:*"]) // matches idm:user:read, idm:user:write

// With custom separator "."
@HasPermissions(["idm.user.*"], { separator: "." }) // matches idm.user.read
```

***

### UserCacheContext

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L8)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L8)
========
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authCacheUtils.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

User context for cache key generation

#### Properties

##### groups?

```ts
optional groups: string[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L11)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L11)
========
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authCacheUtils.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

##### userId?

```ts
optional userId: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L9)
========
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authCacheUtils.ts#L9)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

##### userType?

```ts
optional userType: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L10)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L10)
========
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:10](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authCacheUtils.ts#L10)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

***

### ValidationResult

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L10)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L10)
========
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:10](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authOrchestrator.ts#L10)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Result from an authorization validator

#### Properties

##### passed

```ts
passed: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L11)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L11)
========
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authOrchestrator.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

##### reason?

```ts
optional reason: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L12)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L12)
========
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authOrchestrator.ts#L12)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

***

### ValidatorMetadata

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L27)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L27)
========
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authOrchestrator.ts#L27)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Type definition for validator metadata stored on methods.

#### Properties

##### name

```ts
name: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:28](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L28)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:28](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L28)
========
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:28](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authOrchestrator.ts#L28)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

##### options?

```ts
optional options: DecoratorOptions;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L30)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L30)
========
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authOrchestrator.ts#L30)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

##### validator

```ts
validator: AuthValidator;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:29](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L29)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:29](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L29)
========
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:29](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authOrchestrator.ts#L29)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

## Type Aliases

### AuthErrorHandler()

```ts
type AuthErrorHandler = (res, error) => void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L18)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L18)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:18](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L18)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Error handler function type

#### Parameters

##### res

`Response`

##### error

[`AuthorizationError`](#authorizationerror)

#### Returns

`void`

***

### AuthValidator()

```ts
type AuthValidator = (req) => 
  | ValidationResult
| Promise<ValidationResult>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L20)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L20)
========
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:20](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authOrchestrator.ts#L20)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Type definition for an authorization validator function.
Returns validation result with pass/fail and optional reason.
Can be async for validators that need to perform async operations.

#### Parameters

##### req

`Request`

#### Returns

  \| [`ValidationResult`](#validationresult)
  \| `Promise`\<[`ValidationResult`](#validationresult)\>

***

### UnauthorizedTracker()

```ts
type UnauthorizedTracker = (req, error) => void | Promise<void>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L10)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L10)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:10](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L10)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Callback invoked whenever an authorization check fails.
Receives the original request and the full authorization error.
Use this to write audit logs, database records, metrics, etc.

#### Parameters

##### req

`Request`

##### error

[`AuthorizationError`](#authorizationerror)

#### Returns

`void` \| `Promise`\<`void`\>

***

### UserContextExtractor()

```ts
type UserContextExtractor = (req) => 
  | {
[key: string]: any;
  groups?: (
     | {
     name: string;
   }
    | string)[];
  userType?: string;
}
  | null;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L27)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L27)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L27)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

User context extractor function
Allows custom logic for extracting user from request

#### Parameters

##### req

`Request`

#### Returns

  \| \{
\[`key`: `string`\]: `any`;
  `groups?`: (
     \| \{
     `name`: `string`;
   \}
    \| `string`)[];
  `userType?`: `string`;
\}
  \| `null`

## Variables

### authCache

```ts
const authCache: Cache<ValidationResult>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:104](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L104)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:104](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L104)
========
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:104](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authCacheUtils.ts#L104)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Singleton cache instance for authorization results.
Use this instance throughout your application.

#### Example

```typescript
import { authCache } from '@giusmento/mangojs-core';

// Get cache statistics
const stats = authCache.getStats();

// Clear cache for specific user
import { clearUserCache } from '@giusmento/mangojs-core';
clearUserCache(authCache, 'user-123');

// Clear entire cache
authCache.clear();
```

***

### defaultUserContextExtractor

```ts
const defaultUserContextExtractor: UserContextExtractor;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authConfig.ts:417](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L417)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authConfig.ts:417](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authConfig.ts#L417)
========
Defined in: [packages/core/src/core/authz/authConfig.ts:417](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authConfig.ts#L417)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Default user context extractor
Extracts user from req.user (standard Express pattern)

## Functions

### clearUserCache()

```ts
function clearUserCache(cache, userId): number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L78)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L78)
========
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:78](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authCacheUtils.ts#L78)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Clear cache entries for a specific user.
Useful when user permissions change.

#### Parameters

##### cache

[`Cache`](../Cache/index.md#cache)\<[`ValidationResult`](#validationresult)\>

Cache instance to clear from

##### userId

`string`

User identifier

#### Returns

`number`

Number of entries removed

***

### createAuthOrchestrator()

```ts
function createAuthOrchestrator(
   validators, 
   useOrMode, 
methodName): (req, res, next) => Promise<void>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:42](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L42)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:42](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authOrchestrator.ts#L42)
========
Defined in: [packages/core/src/core/authz/authOrchestrator.ts:42](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authOrchestrator.ts#L42)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Creates an orchestrator middleware that runs multiple authorization validators
with either AND or OR logic.

#### Parameters

##### validators

[`ValidatorMetadata`](#validatormetadata)[]

Array of validator functions to run

##### useOrMode

`boolean`

If true, use OR logic (at least one passes); if false, use AND logic (all must pass)

##### methodName

Name of the method being protected (for logging)

`string` | `symbol`

#### Returns

Express middleware function

```ts
(
   req, 
   res, 
next): Promise<void>;
```

##### Parameters

###### req

`Request`

###### res

`Response`

###### next

`NextFunction`

##### Returns

`Promise`\<`void`\>

***

### generateCacheKey()

```ts
function generateCacheKey(
   userContext, 
   methodName, 
   validatorName): string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:48](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L48)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authorization/index.md
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:48](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/authz/authCacheUtils.ts#L48)
========
Defined in: [packages/core/src/core/authz/authCacheUtils.ts:48](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/authz/authCacheUtils.ts#L48)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authorization/index.md
>>>>>>> origin/main

Generate cache key for validation result.

The cache key is composed of:
- User identifier (userId or 'anonymous')
- User type
- Groups hash (MD5 hash of sorted groups for consistent key)
- Method name
- Validator name

This ensures that:
- Different users get different cache entries
- Same user with different permissions gets different cache entries
- Same validation on different methods uses different cache entries

#### Parameters

##### userContext

[`UserCacheContext`](#usercachecontext)

User context information

##### methodName

Method/endpoint name

`string` | `symbol`

##### validatorName

`string`

Name of the validator

#### Returns

`string`

Cache key string

#### Example

```typescript
const key = generateCacheKey(
  {
    userId: '123',
    userType: 'PARTNER',
    groups: ['partner_admin', 'partner_user']
  },
  'getPartnerUsers',
  'HasUserType([PARTNER])'
);
// Result: "auth:user:123:PARTNER:a1b2c3d4:getPartnerUsers:HasUserType([PARTNER])"
```
