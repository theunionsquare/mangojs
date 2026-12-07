---
sidebar_label: Applications
---

# Applications

Application bootstrapping and lifecycle management

## Classes

### ApplicationExpress

<<<<<<< HEAD
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationExpress.ts#L15)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Applications/index.md
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationExpress.ts#L15)
========
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/applications/ApplicationExpress.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Applications/index.md
>>>>>>> origin/main

**`Internal`**

Internal Express application wrapper that handles route registration
from decorated controller classes.

 This class is used internally by ServerBuilder and should not
be instantiated directly.

#### Constructors

##### Constructor

```ts
new ApplicationExpress(routes): ApplicationExpress;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationExpress.ts#L32)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Applications/index.md
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationExpress.ts#L32)
========
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:32](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/applications/ApplicationExpress.ts#L32)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Applications/index.md
>>>>>>> origin/main

Creates a new ApplicationExpress instance.

###### Parameters

###### routes

`unknown`[]

Array of controller classes decorated with

###### Returns

[`ApplicationExpress`](#applicationexpress)

###### Controller

#### Accessors

##### instance

###### Get Signature

```ts
get instance(): Application;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:24](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationExpress.ts#L24)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Applications/index.md
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:24](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationExpress.ts#L24)
========
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:24](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/applications/ApplicationExpress.ts#L24)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Applications/index.md
>>>>>>> origin/main

Returns the underlying Express application instance.

###### Returns

`Application`

#### Methods

##### registerRouters()

```ts
registerRouters(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:52](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationExpress.ts#L52)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Applications/index.md
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:52](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationExpress.ts#L52)
========
Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:52](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/applications/ApplicationExpress.ts#L52)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Applications/index.md
>>>>>>> origin/main

Registers all routes from the controller classes.
Reads metadata from decorators and creates Express routes accordingly.
Prints a table of registered routes to the console.

###### Returns

`void`

***

### ApplicationPreCheck

<<<<<<< HEAD
Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationPreCheck.ts#L18)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Applications/index.md
Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationPreCheck.ts#L18)
========
Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:18](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/applications/ApplicationPreCheck.ts#L18)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Applications/index.md
>>>>>>> origin/main

Default implementation of application pre-flight checks.
Verifies database connectivity before the application starts.

#### Example

```typescript
const preCheck = container.get<IApplicationPreCheck>(INVERSITY_TYPES.ApplicationPreCheck);
await preCheck.startCheck();
```

#### Implements

- [`IApplicationPreCheck`](#iapplicationprecheck)

#### Constructors

##### Constructor

```ts
new ApplicationPreCheck(entityManager, loggerFactory): ApplicationPreCheck;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationPreCheck.ts#L22)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Applications/index.md
Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationPreCheck.ts#L22)
========
Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/applications/ApplicationPreCheck.ts#L22)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Applications/index.md
>>>>>>> origin/main

###### Parameters

###### entityManager

[`IDatabaseManagerFactory`](../DatabaseManager/index.md#idatabasemanagerfactory)

###### loggerFactory

[`ILoggerFactory`](../Loggers/index.md#iloggerfactory)

###### Returns

[`ApplicationPreCheck`](#applicationprecheck)

#### Methods

##### startCheck()

```ts
startCheck(): Promise<void>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationPreCheck.ts#L36)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Applications/index.md
Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/ApplicationPreCheck.ts#L36)
========
Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:36](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/applications/ApplicationPreCheck.ts#L36)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Applications/index.md
>>>>>>> origin/main

Runs all pre-flight checks including database connectivity.
Logs the status of each check.

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`IApplicationPreCheck`](#iapplicationprecheck).[`startCheck`](#startcheck-1)

## Interfaces

### IApplicationPreCheck

<<<<<<< HEAD
Defined in: [packages/core/src/core/applications/types.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/types.ts#L6)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Applications/index.md
Defined in: [packages/core/src/core/applications/types.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/types.ts#L6)
========
Defined in: [packages/core/src/core/applications/types.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/applications/types.ts#L6)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Applications/index.md
>>>>>>> origin/main

Interface for application pre-flight checks.
Implementations should verify that all required services (database, etc.) are available
before the application starts accepting requests.

#### Methods

##### startCheck()

```ts
startCheck(): Promise<void>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/applications/types.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/types.ts#L11)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Applications/index.md
Defined in: [packages/core/src/core/applications/types.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/applications/types.ts#L11)
========
Defined in: [packages/core/src/core/applications/types.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/applications/types.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Applications/index.md
>>>>>>> origin/main

Runs all pre-flight checks.
Should throw an error if any check fails.

###### Returns

`Promise`\<`void`\>
