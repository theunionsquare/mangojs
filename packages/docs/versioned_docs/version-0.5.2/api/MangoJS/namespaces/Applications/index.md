---
sidebar_label: Applications
---

# Applications

Application bootstrapping and lifecycle management

## Classes

### ApplicationExpress

Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:30](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/applications/ApplicationExpress.ts#L30)

**`Internal`**

Internal Express application wrapper that handles route registration
from decorated controller classes.

 This class is used internally by ServerBuilder and should not
be instantiated directly.

#### Constructors

##### Constructor

```ts
new ApplicationExpress(routes, options?): ApplicationExpress;
```

Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:47](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/applications/ApplicationExpress.ts#L47)

Creates a new ApplicationExpress instance.

###### Parameters

###### routes

`unknown`[]

Array of controller classes decorated with

###### options?

`ApplicationExpressOptions` = `{}`

Route registration options

###### Returns

[`ApplicationExpress`](#applicationexpress)

###### Controller

#### Accessors

##### instance

###### Get Signature

```ts
get instance(): Application;
```

Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:38](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/applications/ApplicationExpress.ts#L38)

Returns the underlying Express application instance.

###### Returns

`Application`

#### Methods

##### registerRouters()

```ts
registerRouters(): void;
```

Defined in: [packages/core/src/core/applications/ApplicationExpress.ts:58](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/applications/ApplicationExpress.ts#L58)

Registers all routes from the controller classes.
Reads metadata from decorators and creates Express routes accordingly.
Logs each route at debug level and a summary at info level.

###### Returns

`void`

***

### ApplicationPreCheck

Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:18](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/applications/ApplicationPreCheck.ts#L18)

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

Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:22](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/applications/ApplicationPreCheck.ts#L22)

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

Defined in: [packages/core/src/core/applications/ApplicationPreCheck.ts:36](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/applications/ApplicationPreCheck.ts#L36)

Runs all pre-flight checks including database connectivity.
Logs the status of each check.

###### Returns

`Promise`\<`void`\>

###### Implementation of

[`IApplicationPreCheck`](#iapplicationprecheck).[`startCheck`](#startcheck-1)

## Interfaces

### IApplicationPreCheck

Defined in: [packages/core/src/core/applications/types.ts:6](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/applications/types.ts#L6)

Interface for application pre-flight checks.
Implementations should verify that all required services (database, etc.) are available
before the application starts accepting requests.

#### Methods

##### startCheck()

```ts
startCheck(): Promise<void>;
```

Defined in: [packages/core/src/core/applications/types.ts:11](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/applications/types.ts#L11)

Runs all pre-flight checks.
Should throw an error if any check fails.

###### Returns

`Promise`\<`void`\>
