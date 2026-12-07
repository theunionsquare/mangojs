---
sidebar_label: Authentication
---

# Authentication

Authentication strategies and middleware

## Other

### AuthContext

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L26)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L26)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:26](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L26)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

#### Implements

- [`IAuthContext`](#iauthcontext)

#### Constructors

##### Constructor

```ts
new AuthContext(
   user, 
   strategy, 
   authenticatedAt?): AuthContext;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L32)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L32)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:32](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L32)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

###### Parameters

###### user

<<<<<<< HEAD
[`IAuthUser`](#iauthuser)

###### strategy

`string`
=======
[`IAuthUser`](#iauthuser) | `null`

###### strategy

`string` | `null`
>>>>>>> origin/main

###### authenticatedAt?

`Date`

###### Returns

[`AuthContext`](#authcontext)

#### Properties

##### authenticatedAt?

```ts
readonly optional authenticatedAt: Date;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L30)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L30)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L30)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

When authentication occurred

###### Implementation of

[`IAuthContext`](#iauthcontext).[`authenticatedAt`](#authenticatedat-1)

##### isAuthenticated

```ts
readonly isAuthenticated: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:29](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L29)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:29](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L29)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:29](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L29)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Whether the user is authenticated

###### Implementation of

[`IAuthContext`](#iauthcontext).[`isAuthenticated`](#isauthenticated-1)

##### strategy

```ts
<<<<<<< HEAD
readonly strategy: string;
```

Defined in: [packages/core/src/core/auth/AuthContext.ts:28](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L28)
=======
readonly strategy: string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:28](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L28)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:28](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L28)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Name of the strategy that authenticated the user

###### Implementation of

[`IAuthContext`](#iauthcontext).[`strategy`](#strategy-1)

##### user

```ts
<<<<<<< HEAD
readonly user: IAuthUser;
```

Defined in: [packages/core/src/core/auth/AuthContext.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L27)
=======
readonly user: IAuthUser | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L27)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L27)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Authenticated user or null

###### Implementation of

[`IAuthContext`](#iauthcontext).[`user`](#user-1)

#### Methods

##### belongsToAllGroups()

```ts
belongsToAllGroups(groups): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:172](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L172)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:172](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L172)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:172](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L172)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user belongs to all of the specified groups

###### Parameters

###### groups

`string`[]

###### Returns

`boolean`

###### Example

```typescript
if (authContext.belongsToAllGroups(['verified', 'premium'])) { ... }
```

###### Implementation of

[`IAuthContext`](#iauthcontext).[`belongsToAllGroups`](#belongstoallgroups-1)

##### belongsToAnyGroup()

```ts
belongsToAnyGroup(groups): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:159](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L159)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:159](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L159)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:159](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L159)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user belongs to any of the specified groups

###### Parameters

###### groups

`string`[]

###### Returns

`boolean`

###### Example

```typescript
if (authContext.belongsToAnyGroup(['admins', 'moderators'])) { ... }
```

###### Implementation of

[`IAuthContext`](#iauthcontext).[`belongsToAnyGroup`](#belongstoanygroup-1)

##### belongsToGroup()

```ts
belongsToGroup(group): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:146](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L146)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:146](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L146)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:146](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L146)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user belongs to a specific group

###### Parameters

###### group

`string`

###### Returns

`boolean`

###### Example

```typescript
if (authContext.belongsToGroup('premium_users')) { ... }
```

###### Implementation of

[`IAuthContext`](#iauthcontext).[`belongsToGroup`](#belongstogroup-1)

##### getMetadata()

```ts
<<<<<<< HEAD
getMetadata<T>(key): T;
```

Defined in: [packages/core/src/core/auth/AuthContext.ts:186](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L186)
=======
getMetadata<T>(key): T | undefined;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:186](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L186)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:186](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L186)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get a user metadata field

###### Type Parameters

###### T

`T` = `any`

###### Parameters

###### key

`string`

###### Returns

<<<<<<< HEAD
`T`
=======
`T` \| `undefined`
>>>>>>> origin/main

###### Example

```typescript
const tenantId = authContext.getMetadata<string>('tenantId');
```

##### getUserField()

```ts
<<<<<<< HEAD
getUserField<T>(key): T;
```

Defined in: [packages/core/src/core/auth/AuthContext.ts:198](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L198)
=======
getUserField<T>(key): T | undefined;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:198](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L198)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:198](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L198)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get a custom user field

###### Type Parameters

###### T

`T` = `any`

###### Parameters

###### key

`string`

###### Returns

<<<<<<< HEAD
`T`
=======
`T` \| `undefined`
>>>>>>> origin/main

###### Example

```typescript
const organizationId = authContext.getUserField<string>('organizationId');
```

##### hasAllPermissions()

```ts
hasAllPermissions(permissions): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:107](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L107)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:107](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L107)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:107](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L107)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user has all of the specified permissions

###### Parameters

###### permissions

`string`[]

###### Returns

`boolean`

###### Example

```typescript
if (authContext.hasAllPermissions(['users:read', 'users:write'])) { ... }
```

###### Implementation of

[`IAuthContext`](#iauthcontext).[`hasAllPermissions`](#hasallpermissions-1)

##### hasAnyPermission()

```ts
hasAnyPermission(permissions): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:94](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L94)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:94](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L94)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:94](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L94)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user has any of the specified permissions

###### Parameters

###### permissions

`string`[]

###### Returns

`boolean`

###### Example

```typescript
if (authContext.hasAnyPermission(['users:read', 'users:write'])) { ... }
```

###### Implementation of

[`IAuthContext`](#iauthcontext).[`hasAnyPermission`](#hasanypermission-1)

##### hasAnyUserType()

```ts
hasAnyUserType(types): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:133](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L133)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:133](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L133)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:133](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L133)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user has any of the specified user types

###### Parameters

###### types

`string`[]

###### Returns

`boolean`

###### Example

```typescript
if (authContext.hasAnyUserType(['ADMIN', 'MODERATOR'])) { ... }
```

###### Implementation of

[`IAuthContext`](#iauthcontext).[`hasAnyUserType`](#hasanyusertype-1)

##### hasPermission()

```ts
hasPermission(permission): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:81](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L81)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:81](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L81)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:81](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L81)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user has a specific permission

###### Parameters

###### permission

`string`

###### Returns

`boolean`

###### Example

```typescript
if (authContext.hasPermission('users:delete')) { ... }
```

###### Implementation of

[`IAuthContext`](#iauthcontext).[`hasPermission`](#haspermission-1)

##### hasUserType()

```ts
hasUserType(type): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:121](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L121)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:121](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L121)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:121](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L121)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user has a specific user type

###### Parameters

###### type

`string`

###### Returns

`boolean`

###### Example

```typescript
if (authContext.hasUserType('ADMIN')) { ... }
```

###### Implementation of

[`IAuthContext`](#iauthcontext).[`hasUserType`](#hasusertype-1)

##### toJSON()

```ts
toJSON(): Record<string, any>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:206](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L206)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:206](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L206)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:206](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L206)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create a JSON-serializable representation

###### Returns

`Record`\<`string`, `any`\>

##### toString()

```ts
toString(): string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:218](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L218)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:218](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L218)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:218](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L218)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create a log-friendly string representation

###### Returns

`string`

##### anonymous()

```ts
static anonymous(): AuthContext;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:54](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L54)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:54](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L54)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:54](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L54)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create an unauthenticated context

###### Returns

[`AuthContext`](#authcontext)

###### Example

```typescript
req.authContext = AuthContext.anonymous();
```

##### authenticated()

```ts
static authenticated(user, strategy): AuthContext;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthContext.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L69)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthContext.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthContext.ts#L69)
========
Defined in: [packages/core/src/core/auth/AuthContext.ts:69](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthContext.ts#L69)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create an authenticated context

###### Parameters

###### user

[`IAuthUser`](#iauthuser)

Authenticated user info

###### strategy

`string`

Name of the strategy that authenticated

###### Returns

[`AuthContext`](#authcontext)

###### Example

```typescript
req.authContext = AuthContext.authenticated(user, 'jwt');
```

***

### AuthenticationError

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L13)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L13)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L13)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Authentication error (distinct from AuthorizationError)

Authentication = "Who are you?" (401 Unauthorized)
Authorization = "What can you do?" (403 Forbidden)

Use this error when:
- Token is missing, expired, or invalid
- Credentials are incorrect
- API key is invalid
- Session has expired

#### Extends

- `Error`

#### Constructors

##### Constructor

```ts
new AuthenticationError(message, code?): AuthenticationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L18)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L18)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:18](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L18)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

###### Parameters

###### message

`string`

###### code?

`string` = `"AUTHENTICATION_FAILED"`

###### Returns

[`AuthenticationError`](#authenticationerror)

###### Overrides

```ts
Error.constructor
```

#### Properties

##### code

```ts
readonly code: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L14)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L14)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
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
readonly name: "AuthenticationError" = "AuthenticationError";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L16)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L16)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:16](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L16)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

###### Overrides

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
readonly statusCode: number = 401;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L15)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L15)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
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
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:96](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L96)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:96](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L96)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:96](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L96)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get safe response for client (no internal details)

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

##### toLogString()

```ts
toLogString(): string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:107](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L107)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:107](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L107)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:107](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L107)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get detailed log string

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

##### custom()

```ts
static custom(message, code): AuthenticationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:89](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L89)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:89](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L89)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:89](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L89)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create a custom authentication error

###### Parameters

###### message

`string`

###### code

`string`

###### Returns

[`AuthenticationError`](#authenticationerror)

##### invalidApiKey()

```ts
static invalidApiKey(): AuthenticationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:62](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L62)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:62](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L62)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:62](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L62)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create error for invalid API key

###### Returns

[`AuthenticationError`](#authenticationerror)

##### invalidCredentials()

```ts
static invalidCredentials(): AuthenticationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:55](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L55)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:55](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L55)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:55](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L55)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create error for invalid credentials

###### Returns

[`AuthenticationError`](#authenticationerror)

##### invalidSignature()

```ts
static invalidSignature(): AuthenticationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L69)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L69)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:69](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L69)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create error for invalid signature

###### Returns

[`AuthenticationError`](#authenticationerror)

##### invalidToken()

```ts
static invalidToken(details?): AuthenticationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L37)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L37)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:37](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L37)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create error for invalid token

###### Parameters

###### details?

`string`

###### Returns

[`AuthenticationError`](#authenticationerror)

##### malformedToken()

```ts
static malformedToken(): AuthenticationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:79](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L79)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:79](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L79)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:79](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L79)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create error for malformed token

###### Returns

[`AuthenticationError`](#authenticationerror)

##### missingCredentials()

```ts
static missingCredentials(): AuthenticationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:45](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L45)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:45](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L45)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:45](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L45)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create error for missing credentials

###### Returns

[`AuthenticationError`](#authenticationerror)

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

##### tokenExpired()

```ts
static tokenExpired(): AuthenticationError;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L30)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/errors/AuthenticationError.ts#L30)
========
Defined in: [packages/core/src/core/auth/errors/AuthenticationError.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/errors/AuthenticationError.ts#L30)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Create error for expired token

###### Returns

[`AuthenticationError`](#authenticationerror)

***

### AuthStrategyRegistry

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L32)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L32)
========
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:32](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L32)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

#### Constructors

##### Constructor

```ts
new AuthStrategyRegistry(strategies?): AuthStrategyRegistry;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:35](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L35)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:35](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L35)
========
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:35](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L35)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

###### Parameters

###### strategies?

[`IAuthStrategy`](#iauthstrategy)[] = `[]`

###### Returns

[`AuthStrategyRegistry`](#authstrategyregistry)

#### Methods

##### authenticate()

```ts
authenticate(req): Promise<AuthContext>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:91](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L91)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:91](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L91)
========
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:91](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L91)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Authenticate a request by trying strategies in priority order

###### Parameters

###### req

`Request`

Express request object

###### Returns

`Promise`\<[`AuthContext`](#authcontext)\>

AuthContext with user info if authenticated, anonymous otherwise

###### Throws

AuthenticationError if a strategy explicitly rejects (invalid token, etc.)

###### Example

```typescript
const authContext = await registry.authenticate(req);
if (authContext.isAuthenticated) {
  console.log(`User ${authContext.user.id} authenticated via ${authContext.strategy}`);
}
```

##### generateCredentials()

```ts
generateCredentials(
   strategyName, 
   payload, 
options?): Promise<AuthCredentials>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:142](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L142)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:142](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L142)
========
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:142](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L142)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Generate credentials using a specific strategy

###### Parameters

###### strategyName

`string`

Name of the strategy to use

###### payload

[`GenerateTokenPayload`](#generatetokenpayload)

User data to encode

###### options?

`Record`\<`string`, `any`\>

Additional options for token generation

###### Returns

`Promise`\<[`AuthCredentials`](#authcredentials)\>

AuthCredentials with token(s)

###### Throws

Error if strategy not found or doesn't support generation

###### Example

```typescript
const credentials = await registry.generateCredentials('jwt', {
  id: user.id,
  userType: 'ADMIN',
  email: user.email
});

res.cookie(credentials.cookie.name, credentials.cookie.value, credentials.cookie.options);
```

##### getStrategies()

```ts
getStrategies(): readonly IAuthStrategy[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:53](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L53)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:53](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L53)
========
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:53](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L53)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get all registered strategies (sorted by priority)

###### Returns

readonly [`IAuthStrategy`](#iauthstrategy)[]

##### getStrategy()

```ts
<<<<<<< HEAD
getStrategy(name): IAuthStrategy;
```

Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:63](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L63)
=======
getStrategy(name): IAuthStrategy | undefined;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:63](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L63)
========
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:63](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L63)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get a strategy by name

###### Parameters

###### name

`string`

Strategy name

###### Returns

<<<<<<< HEAD
[`IAuthStrategy`](#iauthstrategy)
=======
[`IAuthStrategy`](#iauthstrategy) \| `undefined`
>>>>>>> origin/main

Strategy or undefined if not found

##### hasStrategy()

```ts
hasStrategy(name): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:72](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L72)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:72](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L72)
========
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:72](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L72)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if a strategy is registered

###### Parameters

###### name

`string`

Strategy name

###### Returns

`boolean`

##### revokeToken()

```ts
revokeToken(strategyName, token): Promise<boolean>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:197](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L197)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:197](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L197)
========
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:197](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L197)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Revoke a token using a specific strategy

###### Parameters

###### strategyName

`string`

Name of the strategy to use

###### token

`string`

Token to revoke

###### Returns

`Promise`\<`boolean`\>

true if revoked, false otherwise

##### verifyToken()

```ts
verifyToken(strategyName, token): Promise<AuthContext>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:169](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L169)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:169](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L169)
========
Defined in: [packages/core/src/core/auth/AuthStrategyRegistry.ts:169](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/AuthStrategyRegistry.ts#L169)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Verify a token using a specific strategy

###### Parameters

###### strategyName

`string`

Name of the strategy to use

###### token

`string`

Token to verify

###### Returns

`Promise`\<[`AuthContext`](#authcontext)\>

User info if valid, null if invalid

***

### ApiKeyStrategyOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:204](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L204)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:204](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L204)
========
Defined in: [packages/core/src/core/auth/types.ts:204](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L204)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

API Key Strategy configuration options

#### Properties

##### headerName?

```ts
optional headerName: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:206](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L206)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:206](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L206)
========
Defined in: [packages/core/src/core/auth/types.ts:206](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L206)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Header name to extract API key from (default: 'X-API-Key')

##### queryParam?

```ts
optional queryParam: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:209](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L209)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:209](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L209)
========
Defined in: [packages/core/src/core/auth/types.ts:209](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L209)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Query parameter name (optional, for fallback)

##### validator()

```ts
<<<<<<< HEAD
validator: (apiKey, req) => Promise<IAuthUser>;
```

Defined in: [packages/core/src/core/auth/types.ts:217](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L217)
=======
validator: (apiKey, req) => Promise<IAuthUser | null>;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:217](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L217)
========
Defined in: [packages/core/src/core/auth/types.ts:217](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L217)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Validation function to verify the API key and return user info

###### Parameters

###### apiKey

`string`

The API key from the request

###### req

`Request`

The Express request object

###### Returns

<<<<<<< HEAD
`Promise`\<[`IAuthUser`](#iauthuser)\>
=======
`Promise`\<[`IAuthUser`](#iauthuser) \| `null`\>
>>>>>>> origin/main

User info if valid, null if invalid

***

### AuthCookieOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L11)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L11)
========
Defined in: [packages/core/src/core/auth/types.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Cookie options for token storage

#### Properties

##### domain?

```ts
optional domain: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L17)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L17)
========
Defined in: [packages/core/src/core/auth/types.ts:17](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L17)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

##### httpOnly?

```ts
optional httpOnly: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L12)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L12)
========
Defined in: [packages/core/src/core/auth/types.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L12)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

##### maxAge?

```ts
optional maxAge: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L15)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L15)
========
Defined in: [packages/core/src/core/auth/types.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

##### path?

```ts
optional path: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L16)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L16)
========
Defined in: [packages/core/src/core/auth/types.ts:16](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L16)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

##### sameSite?

```ts
optional sameSite: "strict" | "lax" | "none";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L14)
========
Defined in: [packages/core/src/core/auth/types.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L14)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

##### secure?

```ts
optional secure: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L13)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L13)
========
Defined in: [packages/core/src/core/auth/types.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L13)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

***

### AuthCredentials

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:94](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L94)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:94](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L94)
========
Defined in: [packages/core/src/core/auth/types.ts:94](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L94)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Standardized token generation response
All strategies return this format for consistency

#### Properties

##### accessToken

```ts
accessToken: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:96](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L96)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:96](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L96)
========
Defined in: [packages/core/src/core/auth/types.ts:96](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L96)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

The access token

##### cookie?

```ts
optional cookie: object;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:111](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L111)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:111](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L111)
========
Defined in: [packages/core/src/core/auth/types.ts:111](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L111)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Cookie configuration (for cookie-based tokens)

###### name

```ts
name: string;
```

###### options

```ts
options: AuthCookieOptions;
```

###### value

```ts
value: string;
```

##### expiresAt?

```ts
optional expiresAt: Date;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:108](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L108)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:108](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L108)
========
Defined in: [packages/core/src/core/auth/types.ts:108](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L108)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Absolute expiration time

##### expiresIn?

```ts
optional expiresIn: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:105](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L105)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:105](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L105)
========
Defined in: [packages/core/src/core/auth/types.ts:105](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L105)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Time until expiration in seconds

##### metadata?

```ts
optional metadata: Record<string, any>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:118](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L118)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:118](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L118)
========
Defined in: [packages/core/src/core/auth/types.ts:118](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L118)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Additional metadata

##### refreshToken?

```ts
optional refreshToken: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:102](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L102)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:102](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L102)
========
Defined in: [packages/core/src/core/auth/types.ts:102](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L102)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Optional refresh token

##### tokenType

```ts
tokenType: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:99](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L99)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:99](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L99)
========
Defined in: [packages/core/src/core/auth/types.ts:99](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L99)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Type of token (Bearer, Cookie, ApiKey, or custom)

***

### GenerateTokenPayload

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:223](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L223)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:223](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L223)
========
Defined in: [packages/core/src/core/auth/types.ts:223](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L223)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Payload for generating tokens

#### Indexable

```ts
[key: string]: any
```

Additional claims

#### Properties

##### email?

```ts
optional email: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:234](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L234)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:234](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L234)
========
Defined in: [packages/core/src/core/auth/types.ts:234](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L234)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

User email

##### groups?

```ts
optional groups: string[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:237](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L237)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:237](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L237)
========
Defined in: [packages/core/src/core/auth/types.ts:237](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L237)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

User groups

##### id?

```ts
optional id: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:225](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L225)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:225](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L225)
========
Defined in: [packages/core/src/core/auth/types.ts:225](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L225)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

User ID (will become 'sub' claim in JWT)

##### permissions?

```ts
optional permissions: string[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:240](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L240)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:240](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L240)
========
Defined in: [packages/core/src/core/auth/types.ts:240](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L240)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

User permissions

##### sub?

```ts
optional sub: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:228](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L228)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:228](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L228)
========
Defined in: [packages/core/src/core/auth/types.ts:228](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L228)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Alternative: subject claim directly

##### userType?

```ts
optional userType: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:231](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L231)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:231](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L231)
========
Defined in: [packages/core/src/core/auth/types.ts:231](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L231)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

User type

***

### IAuthContext

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:52](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L52)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:52](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L52)
========
Defined in: [packages/core/src/core/auth/types.ts:52](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L52)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Authentication context attached to requests
Provides helper methods for authorization checks

#### Properties

##### authenticatedAt?

```ts
readonly optional authenticatedAt: Date;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:63](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L63)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:63](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L63)
========
Defined in: [packages/core/src/core/auth/types.ts:63](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L63)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

When authentication occurred

##### isAuthenticated

```ts
readonly isAuthenticated: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L60)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L60)
========
Defined in: [packages/core/src/core/auth/types.ts:60](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L60)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Whether the user is authenticated

##### strategy

```ts
<<<<<<< HEAD
readonly strategy: string;
```

Defined in: [packages/core/src/core/auth/types.ts:57](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L57)
=======
readonly strategy: string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:57](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L57)
========
Defined in: [packages/core/src/core/auth/types.ts:57](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L57)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Name of the strategy that authenticated the user

##### user

```ts
<<<<<<< HEAD
readonly user: IAuthUser;
```

Defined in: [packages/core/src/core/auth/types.ts:54](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L54)
=======
readonly user: IAuthUser | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:54](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L54)
========
Defined in: [packages/core/src/core/auth/types.ts:54](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L54)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Authenticated user or null

#### Methods

##### belongsToAllGroups()

```ts
belongsToAllGroups(groups): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:87](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L87)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:87](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L87)
========
Defined in: [packages/core/src/core/auth/types.ts:87](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L87)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user belongs to all of the specified groups

###### Parameters

###### groups

`string`[]

###### Returns

`boolean`

##### belongsToAnyGroup()

```ts
belongsToAnyGroup(groups): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:84](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L84)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:84](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L84)
========
Defined in: [packages/core/src/core/auth/types.ts:84](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L84)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user belongs to any of the specified groups

###### Parameters

###### groups

`string`[]

###### Returns

`boolean`

##### belongsToGroup()

```ts
belongsToGroup(group): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:81](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L81)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:81](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L81)
========
Defined in: [packages/core/src/core/auth/types.ts:81](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L81)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user belongs to a specific group

###### Parameters

###### group

`string`

###### Returns

`boolean`

##### hasAllPermissions()

```ts
hasAllPermissions(permissions): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:72](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L72)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:72](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L72)
========
Defined in: [packages/core/src/core/auth/types.ts:72](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L72)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user has all of the specified permissions

###### Parameters

###### permissions

`string`[]

###### Returns

`boolean`

##### hasAnyPermission()

```ts
hasAnyPermission(permissions): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L69)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:69](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L69)
========
Defined in: [packages/core/src/core/auth/types.ts:69](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L69)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user has any of the specified permissions

###### Parameters

###### permissions

`string`[]

###### Returns

`boolean`

##### hasAnyUserType()

```ts
hasAnyUserType(types): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L78)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L78)
========
Defined in: [packages/core/src/core/auth/types.ts:78](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L78)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user has any of the specified user types

###### Parameters

###### types

`string`[]

###### Returns

`boolean`

##### hasPermission()

```ts
hasPermission(permission): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:66](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L66)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:66](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L66)
========
Defined in: [packages/core/src/core/auth/types.ts:66](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L66)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user has a specific permission

###### Parameters

###### permission

`string`

###### Returns

`boolean`

##### hasUserType()

```ts
hasUserType(type): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:75](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L75)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:75](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L75)
========
Defined in: [packages/core/src/core/auth/types.ts:75](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L75)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if user has a specific user type

###### Parameters

###### type

`string`

###### Returns

`boolean`

***

### IAuthUser

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L25)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L25)
========
Defined in: [packages/core/src/core/auth/types.ts:25](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L25)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extensible user interface - no hardcoded enum
Developers can use any string for userType

#### Indexable

```ts
[key: string]: any
```

Allow extension with custom fields

#### Properties

##### email?

```ts
optional email: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:33](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L33)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:33](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L33)
========
Defined in: [packages/core/src/core/auth/types.ts:33](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L33)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

User email address

##### groups?

```ts
optional groups: string[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L36)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L36)
========
Defined in: [packages/core/src/core/auth/types.ts:36](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L36)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Groups the user belongs to

##### id

```ts
id: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L27)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L27)
========
Defined in: [packages/core/src/core/auth/types.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L27)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Unique identifier for the user

##### metadata?

```ts
optional metadata: Record<string, any>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:42](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L42)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:42](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L42)
========
Defined in: [packages/core/src/core/auth/types.ts:42](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L42)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Additional metadata

##### permissions?

```ts
optional permissions: string[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L39)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L39)
========
Defined in: [packages/core/src/core/auth/types.ts:39](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L39)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Fine-grained permissions

##### userType

```ts
userType: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L30)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L30)
========
Defined in: [packages/core/src/core/auth/types.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L30)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

User type/role - any string value (e.g., 'ADMIN', 'CUSTOMER', 'API_CLIENT')

***

### JWTStrategyOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:124](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L124)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:124](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L124)
========
Defined in: [packages/core/src/core/auth/types.ts:124](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L124)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

JWT Strategy configuration options

#### Properties

##### algorithm?

```ts
optional algorithm: 
  | "HS256"
  | "HS384"
  | "HS512"
  | "RS256"
  | "RS384"
  | "RS512"
  | "ES256"
  | "ES384"
  | "ES512";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:139](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L139)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:139](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L139)
========
Defined in: [packages/core/src/core/auth/types.ts:139](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L139)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

JWT algorithm to use

##### audience?

```ts
optional audience: string | string[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:159](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L159)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:159](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L159)
========
Defined in: [packages/core/src/core/auth/types.ts:159](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L159)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Token audience (aud claim)

##### clockTolerance?

```ts
optional clockTolerance: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:195](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L195)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:195](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L195)
========
Defined in: [packages/core/src/core/auth/types.ts:195](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L195)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Clock tolerance for expiration checks in seconds

##### cookie?

```ts
optional cookie: AuthCookieOptions;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:178](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L178)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:178](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L178)
========
Defined in: [packages/core/src/core/auth/types.ts:178](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L178)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Cookie options when generating tokens

##### cookieName?

```ts
optional cookieName: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:173](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L173)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:173](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L173)
========
Defined in: [packages/core/src/core/auth/types.ts:173](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L173)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Cookie name (default: 'auth_token')

##### expiresIn?

```ts
optional expiresIn: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:153](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L153)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:153](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L153)
========
Defined in: [packages/core/src/core/auth/types.ts:153](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L153)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Token expiration time in seconds (default: 3600)

##### extractFrom?

```ts
optional extractFrom: "header" | "cookie" | "both";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:164](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L164)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:164](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L164)
========
Defined in: [packages/core/src/core/auth/types.ts:164](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L164)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Where to extract the token from

##### headerName?

```ts
optional headerName: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:167](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L167)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:167](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L167)
========
Defined in: [packages/core/src/core/auth/types.ts:167](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L167)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Header name (default: 'Authorization')

##### headerScheme?

```ts
optional headerScheme: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:170](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L170)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:170](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L170)
========
Defined in: [packages/core/src/core/auth/types.ts:170](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L170)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Header scheme (default: 'Bearer')

##### ignoreExpiration?

```ts
optional ignoreExpiration: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:198](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L198)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:198](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L198)
========
Defined in: [packages/core/src/core/auth/types.ts:198](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L198)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Ignore token expiration (not recommended for production)

##### issuer?

```ts
optional issuer: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:156](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L156)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:156](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L156)
========
Defined in: [packages/core/src/core/auth/types.ts:156](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L156)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Token issuer (iss claim)

##### privateKey?

```ts
optional privateKey: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:134](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L134)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:134](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L134)
========
Defined in: [packages/core/src/core/auth/types.ts:134](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L134)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Private key for asymmetric algorithms (RS256, ES256)

##### publicKey?

```ts
optional publicKey: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:131](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L131)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:131](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L131)
========
Defined in: [packages/core/src/core/auth/types.ts:131](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L131)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Public key for asymmetric algorithms (RS256, ES256)

##### refreshToken?

```ts
optional refreshToken: object;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:183](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L183)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:183](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L183)
========
Defined in: [packages/core/src/core/auth/types.ts:183](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L183)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Refresh token configuration

###### cookieName?

```ts
optional cookieName: string;
```

Refresh token cookie name

###### enabled

```ts
enabled: boolean;
```

Enable refresh token generation

###### expiresIn?

```ts
optional expiresIn: number;
```

Refresh token expiration in seconds (default: 604800 = 7 days)

##### secret?

```ts
optional secret: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:128](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L128)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:128](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L128)
========
Defined in: [packages/core/src/core/auth/types.ts:128](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L128)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Secret for symmetric algorithms (HS256, HS384, HS512)

***

### RequiredAuthClaims

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:296](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L296)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:296](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L296)
========
Defined in: [packages/core/src/core/auth/types.ts:296](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L296)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Marker interface for apps that sign their own JWTs directly (e.g. via
`jsonwebtoken.sign()`), bypassing `JWTStrategy.generateToken()` and
therefore [GenerateTokenPayload](#generatetokenpayload) too.

`JWTStrategy.authenticate()` reads `payload.userType` (falling back to
`payload.type`, then `payload.role`) to populate `IAuthUser.userType`,
which every user-type-aware decorator (`HasUserType`, and
`RequiresOwnership`'s admin-bypass patterns) depends on. If an app signs
its own tokens and forgets this claim, those decorators don't error -
they just always fail, since `userType` silently defaults to `"user"`.

Extend your app's own token payload type from this interface so a
missing `userType` claim is a compile error instead of a
silently-always-failing authorization check.

`userType` is intentionally a plain `string`, not an enum - this library
has no opinion on what user types your app needs (`"ADMIN"`,
`"platform_admin"`, `"PARTNER"`, ...); it only requires that *some* value
is present.

Deliberately NOT `extends Omit<GenerateTokenPayload, "userType">`: that
type carries `GenerateTokenPayload`'s `[key: string]: any` index
signature, and a string index signature on an interface makes TypeScript
drop ALL named properties' requiredness once the interface is wrapped in
another `Omit<...>` downstream (as app payload types commonly are, e.g.
`Promise<Omit<MyTokenPayload, "type">>`) - silently defeating the one
guarantee this type exists to provide. Keep this interface to exactly the
one field it needs, with no index signature.

#### Example

```typescript
import type { RequiredAuthClaims } from "@theunionsquare/mangojs-core";

interface MyTokenPayload extends RequiredAuthClaims {
  sub: string;
  email: string;
  type: "access" | "refresh"; // app-specific claim, unrelated to userType
}

// Missing `userType` below is now a compile error, not a silent
// runtime authorization bypass:
const payload: MyTokenPayload = {
  sub: user.uid,
  email: user.email,
  type: "access",
  userType: user.isPlatformAdmin ? "ADMIN" : "USER",
};
```

#### Properties

##### userType

```ts
userType: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/types.ts:297](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L297)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/types.ts:297](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/types.ts#L297)
========
Defined in: [packages/core/src/core/auth/types.ts:297](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/types.ts#L297)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

***

### matchesPermissions()

```ts
function matchesPermissions(
   userPermissions, 
   requiredPatterns, 
   separator): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/permissions.utils.ts:70](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/permissions.utils.ts#L70)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/permissions.utils.ts:70](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/permissions.utils.ts#L70)
========
Defined in: [packages/core/src/core/auth/permissions.utils.ts:70](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/permissions.utils.ts#L70)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Checks if user has any permission that matches the required patterns.
Handles wildcard patterns in BOTH user permissions AND required patterns.

#### Parameters

##### userPermissions

`string`[]

Array of permissions the user has (may include wildcards)

##### requiredPatterns

`string`[]

Array of required permission patterns (may include wildcards)

##### separator

`string`

The separator character (default: ":")

#### Returns

`boolean`

true if user has at least one matching permission

#### Example

```ts
matchesPermissions(["idm:user:read"], ["idm:user:*"], ":") // true - required pattern has wildcard
matchesPermissions(["idm:*:*"], ["idm:admins:read"], ":") // true - user has wildcard permission
matchesPermissions(["idm:user:read"], ["idm:group:*"], ":") // false
```

***

### patternToRegex()

```ts
function patternToRegex(pattern, separator): RegExp;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/permissions.utils.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/permissions.utils.ts#L13)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/permissions.utils.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/permissions.utils.ts#L13)
========
Defined in: [packages/core/src/core/auth/permissions.utils.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/permissions.utils.ts#L13)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Converts a permission pattern with wildcards to a RegExp.

#### Parameters

##### pattern

`string`

Permission pattern (e.g., "idm:user:*" or "idm:*:read")

##### separator

`string`

The separator character used in permissions (default: ":")

#### Returns

`RegExp`

RegExp that matches the pattern

#### Example

```ts
patternToRegex("idm:user:*", ":") // matches "idm:user:read", "idm:user:write"
patternToRegex("idm:*:read", ":") // matches "idm:user:read", "idm:group:read"
patternToRegex("*", ":") // matches anything
```

## Strategies

### ApiKeyStrategy

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:59](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L59)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:59](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L59)
========
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:59](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L59)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

API Key Authentication Strategy

Authenticates requests using an API key provided in a header or query parameter.
You must provide a validator function that verifies the key and returns user info.

#### Example

```typescript
// Basic usage with header
const apiKeyStrategy = new ApiKeyStrategy({
  validator: async (apiKey, req) => {
    const user = await db.users.findByApiKey(apiKey);
    if (!user) return null;
    return {
      id: user.id,
      userType: 'API_CLIENT',
      permissions: user.scopes,
    };
  }
});

// With custom header and query fallback
const apiKeyStrategy = new ApiKeyStrategy({
  headerName: 'Authorization',  // Different header
  queryParam: 'api_key',        // Fallback to ?api_key=xxx
  validator: async (apiKey, req) => {
    // Handle "Bearer sk_xxx" format
    const key = apiKey.replace(/^Bearer\s+/i, '');
    return validateAndFetchUser(key);
  }
});

// Register with container
container.bind(AUTH_STRATEGY_TAG).toConstantValue(apiKeyStrategy);
```

#### Extends

- [`BaseAuthStrategy`](#abstract-baseauthstrategy)

#### Constructors

##### Constructor

```ts
new ApiKeyStrategy(options): ApiKeyStrategy;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:68](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L68)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:68](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L68)
========
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:68](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L68)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

###### Parameters

###### options

[`ApiKeyStrategyOptions`](#apikeystrategyoptions)

###### Returns

[`ApiKeyStrategy`](#apikeystrategy)

###### Overrides

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`constructor`](#constructor-4)

#### Properties

##### name

```ts
readonly name: "apikey" = "apikey";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L60)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:60](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L60)
========
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:60](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L60)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Unique name for this strategy (must be implemented)

###### Overrides

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`name`](#name-2)

##### priority

```ts
readonly priority: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:61](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L61)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:61](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L61)
========
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:61](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L61)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Default priority (can be overridden)
Lower numbers = higher priority

###### Overrides

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`priority`](#priority-1)

#### Methods

##### authenticate()

```ts
<<<<<<< HEAD
authenticate(req): Promise<IAuthUser>;
```

Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:96](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L96)
=======
authenticate(req): Promise<IAuthUser | null>;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:96](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L96)
========
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:96](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L96)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Authenticate the request by validating the API key

###### Parameters

###### req

`Request`

###### Returns

<<<<<<< HEAD
`Promise`\<[`IAuthUser`](#iauthuser)\>
=======
`Promise`\<[`IAuthUser`](#iauthuser) \| `null`\>
>>>>>>> origin/main

###### Overrides

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`authenticate`](#authenticate-2)

##### canHandle()

```ts
canHandle(req): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:89](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L89)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:89](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L89)
========
Defined in: [packages/core/src/core/auth/strategies/ApiKeyStrategy.ts:89](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/ApiKeyStrategy.ts#L89)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if this strategy can handle the request
Returns true if an API key is present in header or query

###### Parameters

###### req

`Request`

###### Returns

`boolean`

###### Overrides

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`canHandle`](#canhandle-1)

##### extractApiKey()

```ts
<<<<<<< HEAD
protected extractApiKey(req, headerName?): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:124](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L124)
=======
protected extractApiKey(req, headerName?): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:124](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L124)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:124](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L124)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract API key from header

###### Parameters

###### req

`Request`

Express request

###### headerName?

`string` = `"x-api-key"`

Header name (default: 'x-api-key')

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

API key or null if not found

###### Example

```typescript
// X-API-Key: sk_live_abc123
const apiKey = this.extractApiKey(req);
```

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`extractApiKey`](#extractapikey-1)

##### extractBearerToken()

```ts
protected extractBearerToken(
   req, 
   headerName?, 
<<<<<<< HEAD
   scheme?): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L73)
=======
   scheme?): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L73)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L73)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract Bearer token from Authorization header

###### Parameters

###### req

`Request`

Express request

###### headerName?

`string` = `"authorization"`

Header name (default: 'authorization')

###### scheme?

`string` = `"bearer"`

Expected scheme (default: 'bearer')

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

Token string or null if not found

###### Example

```typescript
// Authorization: Bearer eyJhbGc...
const token = this.extractBearerToken(req);
```

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`extractBearerToken`](#extractbearertoken-1)

##### extractCookieToken()

```ts
<<<<<<< HEAD
protected extractCookieToken(req, cookieName): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:102](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L102)
=======
protected extractCookieToken(req, cookieName): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:102](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L102)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:102](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L102)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract token from cookie

###### Parameters

###### req

`Request`

Express request

###### cookieName

`string`

Name of the cookie

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

Cookie value or null if not found

###### Example

```typescript
const token = this.extractCookieToken(req, 'auth_token');
```

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`extractCookieToken`](#extractcookietoken-1)

##### extractQueryParam()

```ts
<<<<<<< HEAD
protected extractQueryParam(req, paramName): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:140](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L140)
=======
protected extractQueryParam(req, paramName): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:140](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L140)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:140](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L140)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract value from query parameter

###### Parameters

###### req

`Request`

Express request

###### paramName

`string`

Query parameter name

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

Parameter value or null if not found

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`extractQueryParam`](#extractqueryparam-1)

##### getClientIp()

```ts
<<<<<<< HEAD
protected getClientIp(req): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:150](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L150)
=======
protected getClientIp(req): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:150](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L150)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:150](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L150)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get client IP address from request
Handles common proxy headers

###### Parameters

###### req

`Request`

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`getClientIp`](#getclientip-1)

##### getUserAgent()

```ts
<<<<<<< HEAD
protected getUserAgent(req): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:170](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L170)
=======
protected getUserAgent(req): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:170](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L170)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:170](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L170)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get user agent from request

###### Parameters

###### req

`Request`

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`getUserAgent`](#getuseragent-1)

***

### `abstract` BaseAuthStrategy

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:34](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L34)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:34](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L34)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:34](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L34)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Abstract base class for authentication strategies

Provides common functionality and helper methods for extracting
credentials from requests. Extend this class to create custom strategies.

#### Example

```typescript
@injectable()
class MyStrategy extends BaseAuthStrategy {
  readonly name = 'my-strategy';
  readonly priority = 50;

  async authenticate(req: Request): Promise<IAuthUser | null> {
    const token = this.extractBearerToken(req);
    if (!token) return null;
    // validate token...
  }
}
```

#### Extended by

- [`JWTStrategy`](#jwtstrategy)
- [`ApiKeyStrategy`](#apikeystrategy)

#### Implements

- [`IAuthStrategy`](#iauthstrategy)

#### Constructors

##### Constructor

```ts
new BaseAuthStrategy(): BaseAuthStrategy;
```

###### Returns

[`BaseAuthStrategy`](#abstract-baseauthstrategy)

#### Properties

##### name

```ts
abstract readonly name: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L38)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L38)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:38](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L38)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Unique name for this strategy (must be implemented)

###### Implementation of

[`IAuthStrategy`](#iauthstrategy).[`name`](#name-4)

##### priority

```ts
readonly priority: number = 100;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:44](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L44)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:44](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L44)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:44](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L44)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Default priority (can be overridden)
Lower numbers = higher priority

###### Implementation of

[`IAuthStrategy`](#iauthstrategy).[`priority`](#priority-3)

#### Methods

##### authenticate()

```ts
<<<<<<< HEAD
abstract authenticate(req): Promise<IAuthUser>;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:49](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L49)
=======
abstract authenticate(req): Promise<IAuthUser | null>;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:49](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L49)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:49](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L49)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Authenticate the request (must be implemented)

###### Parameters

###### req

`Request`

###### Returns

<<<<<<< HEAD
`Promise`\<[`IAuthUser`](#iauthuser)\>
=======
`Promise`\<[`IAuthUser`](#iauthuser) \| `null`\>
>>>>>>> origin/main

###### Implementation of

[`IAuthStrategy`](#iauthstrategy).[`authenticate`](#authenticate-4)

##### canHandle()

```ts
canHandle(req): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:55](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L55)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:55](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L55)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:55](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L55)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Default implementation - strategy can handle any request
Override to add request filtering for early bailout

###### Parameters

###### req

`Request`

###### Returns

`boolean`

###### Implementation of

[`IAuthStrategy`](#iauthstrategy).[`canHandle`](#canhandle-3)

##### extractApiKey()

```ts
<<<<<<< HEAD
protected extractApiKey(req, headerName?): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:124](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L124)
=======
protected extractApiKey(req, headerName?): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:124](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L124)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:124](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L124)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract API key from header

###### Parameters

###### req

`Request`

Express request

###### headerName?

`string` = `"x-api-key"`

Header name (default: 'x-api-key')

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

API key or null if not found

###### Example

```typescript
// X-API-Key: sk_live_abc123
const apiKey = this.extractApiKey(req);
```

##### extractBearerToken()

```ts
protected extractBearerToken(
   req, 
   headerName?, 
<<<<<<< HEAD
   scheme?): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L73)
=======
   scheme?): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L73)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L73)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract Bearer token from Authorization header

###### Parameters

###### req

`Request`

Express request

###### headerName?

`string` = `"authorization"`

Header name (default: 'authorization')

###### scheme?

`string` = `"bearer"`

Expected scheme (default: 'bearer')

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

Token string or null if not found

###### Example

```typescript
// Authorization: Bearer eyJhbGc...
const token = this.extractBearerToken(req);
```

##### extractCookieToken()

```ts
<<<<<<< HEAD
protected extractCookieToken(req, cookieName): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:102](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L102)
=======
protected extractCookieToken(req, cookieName): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:102](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L102)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:102](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L102)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract token from cookie

###### Parameters

###### req

`Request`

Express request

###### cookieName

`string`

Name of the cookie

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

Cookie value or null if not found

###### Example

```typescript
const token = this.extractCookieToken(req, 'auth_token');
```

##### extractQueryParam()

```ts
<<<<<<< HEAD
protected extractQueryParam(req, paramName): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:140](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L140)
=======
protected extractQueryParam(req, paramName): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:140](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L140)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:140](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L140)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract value from query parameter

###### Parameters

###### req

`Request`

Express request

###### paramName

`string`

Query parameter name

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

Parameter value or null if not found

##### getClientIp()

```ts
<<<<<<< HEAD
protected getClientIp(req): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:150](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L150)
=======
protected getClientIp(req): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:150](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L150)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:150](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L150)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get client IP address from request
Handles common proxy headers

###### Parameters

###### req

`Request`

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

##### getUserAgent()

```ts
<<<<<<< HEAD
protected getUserAgent(req): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:170](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L170)
=======
protected getUserAgent(req): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:170](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L170)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:170](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L170)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get user agent from request

###### Parameters

###### req

`Request`

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

***

### JWTStrategy

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:95](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L95)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:95](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L95)
========
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:89](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L89)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

JWT Authentication Strategy

Supports both symmetric (HS256, HS384, HS512) and asymmetric
(RS256, RS384, RS512, ES256, ES384, ES512) algorithms.

Can extract tokens from:
- Authorization header (Bearer scheme)
- Cookies
- Both (tries header first, then cookie)

#### Example

```typescript
// Symmetric JWT via header
const jwtStrategy = new JWTStrategy({
  secret: process.env.JWT_SECRET,
  expiresIn: 3600,
});

// Asymmetric JWT via cookie
const jwtStrategy = new JWTStrategy({
  publicKey: fs.readFileSync('./public.pem', 'utf8'),
  privateKey: fs.readFileSync('./private.pem', 'utf8'),
  algorithm: 'RS256',
  extractFrom: 'cookie',
  cookieName: 'session',
  cookie: {
    httpOnly: true,
    secure: true,
    sameSite: 'strict',
    maxAge: 86400000,
  }
});

// Register with container
container.bind(AUTH_STRATEGY_TAG).toConstantValue(jwtStrategy);
```

#### Extends

- [`BaseAuthStrategy`](#abstract-baseauthstrategy)

#### Constructors

##### Constructor

```ts
new JWTStrategy(options?): JWTStrategy;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:101](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L101)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:101](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L101)
========
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:95](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L95)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

###### Parameters

###### options?

[`JWTStrategyOptions`](#jwtstrategyoptions) = `{}`

###### Returns

[`JWTStrategy`](#jwtstrategy)

###### Overrides

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`constructor`](#constructor-4)

#### Properties

##### name

```ts
readonly name: "jwt" = "jwt";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:96](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L96)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:96](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L96)
========
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:90](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L90)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Unique name for this strategy (must be implemented)

###### Overrides

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`name`](#name-2)

##### priority

```ts
readonly priority: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:97](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L97)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:97](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L97)
========
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:91](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L91)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Default priority (can be overridden)
Lower numbers = higher priority

###### Overrides

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`priority`](#priority-1)

#### Methods

##### authenticate()

```ts
<<<<<<< HEAD
authenticate(req): Promise<IAuthUser>;
```

Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:174](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L174)
=======
authenticate(req): Promise<IAuthUser | null>;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:174](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L174)
========
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:162](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L162)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Authenticate the request by verifying the JWT

###### Parameters

###### req

`Request`

###### Returns

<<<<<<< HEAD
`Promise`\<[`IAuthUser`](#iauthuser)\>
=======
`Promise`\<[`IAuthUser`](#iauthuser) \| `null`\>
>>>>>>> origin/main

###### Overrides

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`authenticate`](#authenticate-2)

##### canHandle()

```ts
canHandle(req): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:153](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L153)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:153](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L153)
========
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:141](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L141)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Check if this strategy can handle the request
Returns true if the expected token source has a value

###### Parameters

###### req

`Request`

###### Returns

`boolean`

###### Overrides

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`canHandle`](#canhandle-1)

##### extractApiKey()

```ts
<<<<<<< HEAD
protected extractApiKey(req, headerName?): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:124](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L124)
=======
protected extractApiKey(req, headerName?): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:124](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L124)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:124](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L124)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract API key from header

###### Parameters

###### req

`Request`

Express request

###### headerName?

`string` = `"x-api-key"`

Header name (default: 'x-api-key')

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

API key or null if not found

###### Example

```typescript
// X-API-Key: sk_live_abc123
const apiKey = this.extractApiKey(req);
```

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`extractApiKey`](#extractapikey-1)

##### extractBearerToken()

```ts
protected extractBearerToken(
   req, 
   headerName?, 
<<<<<<< HEAD
   scheme?): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L73)
=======
   scheme?): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L73)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L73)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract Bearer token from Authorization header

###### Parameters

###### req

`Request`

Express request

###### headerName?

`string` = `"authorization"`

Header name (default: 'authorization')

###### scheme?

`string` = `"bearer"`

Expected scheme (default: 'bearer')

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

Token string or null if not found

###### Example

```typescript
// Authorization: Bearer eyJhbGc...
const token = this.extractBearerToken(req);
```

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`extractBearerToken`](#extractbearertoken-1)

##### extractCookieToken()

```ts
<<<<<<< HEAD
protected extractCookieToken(req, cookieName): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:102](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L102)
=======
protected extractCookieToken(req, cookieName): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:102](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L102)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:102](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L102)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract token from cookie

###### Parameters

###### req

`Request`

Express request

###### cookieName

`string`

Name of the cookie

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

Cookie value or null if not found

###### Example

```typescript
const token = this.extractCookieToken(req, 'auth_token');
```

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`extractCookieToken`](#extractcookietoken-1)

##### extractQueryParam()

```ts
<<<<<<< HEAD
protected extractQueryParam(req, paramName): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:140](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L140)
=======
protected extractQueryParam(req, paramName): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:140](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L140)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:140](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L140)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Extract value from query parameter

###### Parameters

###### req

`Request`

Express request

###### paramName

`string`

Query parameter name

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

Parameter value or null if not found

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`extractQueryParam`](#extractqueryparam-1)

##### generateToken()

```ts
generateToken(payload, options?): Promise<AuthCredentials>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:248](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L248)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:248](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L248)
========
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:211](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L211)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Generate a JWT token

###### Parameters

###### payload

[`GenerateTokenPayload`](#generatetokenpayload)

###### options?

###### expiresIn?

`number`

###### Returns

`Promise`\<[`AuthCredentials`](#authcredentials)\>

##### getClientIp()

```ts
<<<<<<< HEAD
protected getClientIp(req): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:150](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L150)
=======
protected getClientIp(req): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:150](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L150)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:150](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L150)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get client IP address from request
Handles common proxy headers

###### Parameters

###### req

`Request`

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`getClientIp`](#getclientip-1)

##### getUserAgent()

```ts
<<<<<<< HEAD
protected getUserAgent(req): string;
```

Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:170](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L170)
=======
protected getUserAgent(req): string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:170](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L170)
========
Defined in: [packages/core/src/core/auth/strategies/BaseAuthStrategy.ts:170](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/BaseAuthStrategy.ts#L170)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Get user agent from request

###### Parameters

###### req

`Request`

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

###### Inherited from

[`BaseAuthStrategy`](#abstract-baseauthstrategy).[`getUserAgent`](#getuseragent-1)

##### verifyToken()

```ts
<<<<<<< HEAD
verifyToken(token): Promise<IAuthUser>;
```

Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:337](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L337)
=======
verifyToken(token): Promise<IAuthUser | null>;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:337](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L337)
========
Defined in: [packages/core/src/core/auth/strategies/JWTStrategy.ts:326](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/JWTStrategy.ts#L326)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Verify a token without request context

###### Parameters

###### token

`string`

###### Returns

<<<<<<< HEAD
`Promise`\<[`IAuthUser`](#iauthuser)\>
=======
`Promise`\<[`IAuthUser`](#iauthuser) \| `null`\>
>>>>>>> origin/main

***

### IAuthStrategy

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L39)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L39)
========
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:39](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L39)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Authentication strategy interface

Implement this interface to create custom authentication mechanisms.
Strategies are tried in priority order (lower number = higher priority).

#### Example

```typescript
@injectable()
class MyCustomStrategy implements IAuthStrategy {
  readonly name = 'custom';
  readonly priority = 50;

  async authenticate(req: Request): Promise<IAuthUser | null> {
    const token = req.headers['x-custom-token'];
    if (!token) return null;

    const user = await this.validateToken(token);
    return user;
  }
}
```

#### Properties

##### name

```ts
readonly name: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:44](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L44)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:44](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L44)
========
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:44](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L44)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Unique name for this strategy
Used for logging and identification

##### priority

```ts
readonly priority: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:55](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L55)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:55](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L55)
========
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:55](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L55)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Priority for strategy execution (lower = higher priority)
Strategies are tried in priority order until one succeeds

Recommended ranges:
- 1-10: High priority (API keys, service tokens)
- 10-50: Normal priority (JWT, session)
- 50-100: Low priority (fallback strategies)

#### Methods

##### authenticate()

```ts
<<<<<<< HEAD
authenticate(req): Promise<IAuthUser>;
```

Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L73)
=======
authenticate(req): Promise<IAuthUser | null>;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L73)
========
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:73](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L73)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Attempt to authenticate the request

###### Parameters

###### req

`Request`

Express request object

###### Returns

<<<<<<< HEAD
`Promise`\<[`IAuthUser`](#iauthuser)\>
=======
`Promise`\<[`IAuthUser`](#iauthuser) \| `null`\>
>>>>>>> origin/main

IAuthUser if successful, null if this strategy doesn't apply

###### Throws

AuthenticationError for explicit failures (invalid token, expired, etc.)

Return null when:
- The required credentials aren't present (no token, no cookie)
- The strategy simply doesn't apply to this request

Throw AuthenticationError when:
- Credentials are present but invalid
- Token is expired
- Signature verification fails

##### canHandle()?

```ts
optional canHandle(req): boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:121](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L121)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:121](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L121)
========
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:121](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L121)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Optional: Check if this strategy can handle this request
Use this for early filtering before attempting authentication

###### Parameters

###### req

`Request`

Express request object

###### Returns

`boolean`

false to skip this strategy entirely

###### Example

```typescript
canHandle(req: Request): boolean {
  // Only handle requests with X-API-Key header
  return !!req.headers['x-api-key'];
}
```

##### generateToken()?

```ts
optional generateToken(payload, options?): Promise<AuthCredentials>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:83](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L83)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:83](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L83)
========
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:83](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L83)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Optional: Generate credentials/tokens for a user
Not all strategies support token generation (e.g., session-based)

###### Parameters

###### payload

[`GenerateTokenPayload`](#generatetokenpayload)

User data to encode in the token

###### options?

`Record`\<`string`, `any`\>

Additional generation options

###### Returns

`Promise`\<[`AuthCredentials`](#authcredentials)\>

AuthCredentials with token(s) and metadata

##### revokeToken()?

```ts
optional revokeToken(token): Promise<boolean>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:104](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L104)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:104](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L104)
========
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:104](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L104)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Optional: Revoke/invalidate a token
Useful for logout, token rotation, or blacklisting

###### Parameters

###### token

`string`

The token to revoke

###### Returns

`Promise`\<`boolean`\>

true if revoked, false if not found or already revoked

##### verifyToken()?

```ts
<<<<<<< HEAD
optional verifyToken(token): Promise<IAuthUser>;
```

Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:95](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L95)
=======
optional verifyToken(token): Promise<IAuthUser | null>;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:95](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L95)
========
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:95](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L95)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Optional: Verify a token without the full request context
Useful for token validation in non-HTTP contexts

###### Parameters

###### token

`string`

The raw token string

###### Returns

<<<<<<< HEAD
`Promise`\<[`IAuthUser`](#iauthuser)\>
=======
`Promise`\<[`IAuthUser`](#iauthuser) \| `null`\>
>>>>>>> origin/main

User info if valid, null if invalid

***

### AUTH\_STRATEGY\_TAG

```ts
const AUTH_STRATEGY_TAG: typeof AUTH_STRATEGY_TAG;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Authentication/index.md
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L14)
========
Defined in: [packages/core/src/core/auth/strategies/IAuthStrategy.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/auth/strategies/IAuthStrategy.ts#L14)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Authentication/index.md
>>>>>>> origin/main

Symbol for multi-inject binding
Use this to bind multiple strategies to the container

#### Example

```typescript
container.bind(AUTH_STRATEGY_TAG).to(JWTStrategy);
container.bind(AUTH_STRATEGY_TAG).to(ApiKeyStrategy);
```
