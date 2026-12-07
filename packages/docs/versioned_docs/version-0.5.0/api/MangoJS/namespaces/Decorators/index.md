---
sidebar_label: Decorators
---

# Decorators

Decorator utilities for HTTP, auth, queue, and scheduler

## Namespaces

- [Auth](namespaces/Auth/index.md)

## Classes

### AuditConfig

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L78)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:78](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L78)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:78](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L78)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Global audit-tracking configuration.

Mirrors `AuthConfig`'s `onUnauthorized` extension point: the framework
only knows how to capture generic request/response context, while the
app owns the actual persistence and domain mapping.

#### Constructors

##### Constructor

```ts
new AuditConfig(): AuditConfig;
```

###### Returns

[`AuditConfig`](#auditconfig)

#### Methods

##### configure()

```ts
static configure(options): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:84](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L84)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:84](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L84)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:84](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L84)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Configure global audit-tracking settings.

###### Parameters

###### options

[`AuditConfigOptions`](#auditconfigoptions)

###### Returns

`void`

##### getTracker()

```ts
<<<<<<< HEAD
static getTracker(): AuditTracker;
```

Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:98](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L98)
=======
static getTracker(): AuditTracker | undefined;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:98](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L98)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:98](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L98)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Get the currently configured audit tracker, if any.

###### Returns

<<<<<<< HEAD
[`AuditTracker`](#audittracker)
=======
[`AuditTracker`](#audittracker) \| `undefined`
>>>>>>> origin/main

##### reset()

```ts
static reset(): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:91](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L91)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:91](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L91)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:91](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L91)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Reset to default (no-op) configuration. Useful for testing.

###### Returns

`void`

##### track()

```ts
static track(
   event, 
   req, 
   res): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:106](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L106)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:106](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L106)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:106](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L106)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Fire the configured audit tracker (if any), swallowing any error so
that audit-tracking issues never affect the HTTP response.

###### Parameters

###### event

[`AuditEvent`](#auditevent)

###### req

`Request`

###### res

`Response`

###### Returns

`void`

## Interfaces

### AuditConfigOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:44](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L44)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:44](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L44)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:44](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L44)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

#### Properties

##### onAudit?

```ts
optional onAudit: AuditTracker;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:68](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L68)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:68](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L68)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:68](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L68)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Callback invoked after every `@Audit`-decorated method completes.
Errors thrown inside this callback are caught and logged to stderr -
they never affect the HTTP response, which has already been sent.

###### Example

```typescript
AuditConfig.configure({
  onAudit: async (event) => {
    await auditService.log({
      actorUid: event.actorId,
      action: event.action,
      resource: event.resource,
      resourceUid: event.resourceUid,
      status: event.status,
      ipAddress: event.ipAddress,
      userAgent: event.userAgent,
      ...mapAppSpecificFields(event.metadata),
    });
  },
});
```

***

### AuditEvent

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:7](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L7)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:7](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L7)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L7)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

A single audit event captured by the `@Audit` decorator once a controller
method has finished handling a request (successfully or not).

#### Properties

##### action

```ts
action: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L9)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L9)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Caller-supplied action identifier, e.g. "user.platform_admin.granted"

##### actorId

```ts
<<<<<<< HEAD
actorId: string;
```

Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L15)
=======
actorId: string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L15)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Authenticated actor id (`IAuthUser.id`), or null if unauthenticated

##### actorUserType

```ts
<<<<<<< HEAD
actorUserType: string;
```

Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L17)
=======
actorUserType: string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L17)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:17](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L17)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Authenticated actor's `userType` (`IAuthUser.userType`), or null

##### ipAddress

```ts
<<<<<<< HEAD
ipAddress: string;
```

Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L22)
=======
ipAddress: string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L22)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L22)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

##### metadata?

```ts
optional metadata: Record<string, unknown>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L30)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L30)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L30)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Opaque, caller-supplied data passed through untouched. Use this for
app-specific concepts the framework has no notion of (audit scope,
actor-type enums, tenant id, etc.) - the registered `onAudit` tracker
reads it back out.

##### resource

```ts
resource: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L11)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L11)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Caller-supplied resource identifier, e.g. "user"

##### resourceUid

```ts
<<<<<<< HEAD
resourceUid: string;
```

Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L13)
=======
resourceUid: string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L13)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L13)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Resource UID, resolved from a route param or the JSON response body

##### status

```ts
status: "success" | "failure";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L21)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L21)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L21)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

"success" for a 2xx/3xx response, "failure" otherwise

##### statusCode

```ts
statusCode: number;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:19](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L19)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:19](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L19)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:19](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L19)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

HTTP status code the response was sent with

##### userAgent

```ts
<<<<<<< HEAD
userAgent: string;
```

Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L23)
=======
userAgent: string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:23](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L23)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:23](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L23)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

***

### AuditOptions

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:4](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L4)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:4](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L4)
========
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:4](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/audit.decorator.ts#L4)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

#### Properties

##### action

```ts
action: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L6)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L6)
========
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:6](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/audit.decorator.ts#L6)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Action identifier recorded on the audit event, e.g. "user.deleted"

##### metadata?

```ts
optional metadata: Record<string, unknown>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L26)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L26)
========
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:26](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/audit.decorator.ts#L26)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Opaque data passed through untouched to the configured `onAudit`
tracker. Use this for app-specific concepts the framework doesn't
know about (audit scope, actor-type enums, etc.).

##### resource

```ts
resource: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L8)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L8)
========
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/audit.decorator.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Resource identifier recorded on the audit event, e.g. "user"

##### resourceUidFromResponse()?

```ts
<<<<<<< HEAD
optional resourceUidFromResponse: (body) => string;
```

Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L20)
=======
optional resourceUidFromResponse: (body) => string | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L20)
========
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:20](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/audit.decorator.ts#L20)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Extract the resource uid from the JSON response body instead of a
route param - needed for create endpoints where the uid doesn't exist
until the handler runs. Takes precedence over `resourceUidParam` when
it returns a non-null value.

###### Parameters

###### body

`unknown`

###### Returns

<<<<<<< HEAD
`string`
=======
`string` \| `null`
>>>>>>> origin/main

##### resourceUidParam?

```ts
optional resourceUidParam: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L13)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L13)
========
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:13](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/audit.decorator.ts#L13)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Route param holding the affected resource's uid (e.g. "uid" for
`/users/:uid`). Default: "uid".

## Type Aliases

### AuditTracker()

```ts
type AuditTracker = (event, req, res) => void | Promise<void>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L38)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/auditConfig.ts#L38)
========
Defined in: [packages/core/src/core/decorators/audit/auditConfig.ts:38](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/auditConfig.ts#L38)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Callback invoked whenever an `@Audit`-decorated method finishes handling
a request. Register one via `AuditConfig.configure` to persist audit
events however the app sees fit (database, log stream, etc.).

#### Parameters

##### event

[`AuditEvent`](#auditevent)

##### req

`Request`

##### res

`Response`

#### Returns

`void` \| `Promise`\<`void`\>

## Variables

### QUEUE\_WORKER\_METADATA\_KEY

```ts
const QUEUE_WORKER_METADATA_KEY: typeof QUEUE_WORKER_METADATA_KEY;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/queue/queueWorker.decorator.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/queue/queueWorker.decorator.ts#L5)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/queue/queueWorker.decorator.ts:5](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/queue/queueWorker.decorator.ts#L5)
========
Defined in: [packages/core/src/core/decorators/queue/queueWorker.decorator.ts:5](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/queue/queueWorker.decorator.ts#L5)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

## Functions

### Audit()

```ts
function Audit(options): MethodDecorator;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:58](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L58)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:58](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/audit/audit.decorator.ts#L58)
========
Defined in: [packages/core/src/core/decorators/audit/audit.decorator.ts:58](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/audit/audit.decorator.ts#L58)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Method decorator that records an audit event once the handler has
finished producing a response, via the tracker registered with
`AuditConfig.configure({ onAudit })`.

Runs *after* authentication/authorization middleware (registered
separately via `@HasPermissions` etc.), so it never fires for requests
rejected before reaching the controller - those are covered by
`AuthConfig`'s `onUnauthorized` tracker instead. Reads `res.statusCode`
after the handler resolves to determine success/failure, since MangoJS
controllers conventionally catch their own errors and send a response
rather than throwing past the handler.

No-ops (beyond the trivial wrap) if no tracker is configured.

#### Parameters

##### options

[`AuditOptions`](#auditoptions)

#### Returns

`MethodDecorator`

#### Example

```typescript
class UserController {
  @Post("/:uid/grant-admin")
  @HasPermissions(["idm:user:grant_admin"])
  @Audit({
    action: "user.platform_admin.granted",
    resource: "user",
    metadata: { scope: "system", actorType: "admin" },
  })
  async grantPlatformAdmin(req: Request, res: Response) { ... }
}
```

***

<<<<<<< HEAD
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main
### ~~loggedMethod()~~

```ts
function loggedMethod(): any;
```

Defined in: [packages/core/src/core/decorators/logger.decorator.ts:7](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/logger.decorator.ts#L7)

Method decorator that logs method calls with timestamps.

#### Returns

`any`

#### Deprecated

Use the Loggers module for proper logging instead.
This decorator uses console.log which is not suitable for production.

***

<<<<<<< HEAD
=======
========
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main
### RateLimit()

```ts
function RateLimit(options): MethodDecorator;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/decorators/http/rate-limit.decorator.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/http/rate-limit.decorator.ts#L18)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Decorators/index.md
Defined in: [packages/core/src/core/decorators/http/rate-limit.decorator.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/decorators/http/rate-limit.decorator.ts#L18)
========
Defined in: [packages/core/src/core/decorators/http/rate-limit.decorator.ts:18](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/decorators/http/rate-limit.decorator.ts#L18)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Decorators/index.md
>>>>>>> origin/main

Applies a rate limit to a single route, using MangoJS's standard error
response shape for the 429.

#### Parameters

##### options

[`RateLimitOptions`](../Middlewares/namespaces/rateLimit/index.md#ratelimitoptions)

#### Returns

`MethodDecorator`

#### Example

```ts
class AuthController {
  @Post("/login")
  @RateLimit({ windowMs: 15 * 60_000, limit: 10, skipSuccessfulRequests: true })
  public async login() { ... }
}
```

## References

### Controller

Re-exports [Controller](../../../index.md#controller)

***

### Delete

<<<<<<< HEAD
Re-exports [Delete](../../../index.md#delete-2)
=======
Re-exports [Delete](../../../index.md#delete-1)
>>>>>>> origin/main

***

### Get

<<<<<<< HEAD
Re-exports [Get](../../../index.md#get-3)
=======
Re-exports [Get](../../../index.md#get-1)
>>>>>>> origin/main

***

### IRouter

Re-exports [IRouter](../../../index.md#irouter)

***

### Methods

Re-exports [Methods](../../../index.md#methods)

***

### Middleware

Re-exports [Middleware](../../../index.md#middleware)

***

### Post

Re-exports [Post](../../../index.md#post-1)

***

### Put

Re-exports [Put](../../../index.md#put-1)

***

### QueueWorker

Re-exports [QueueWorker](../../../index.md#queueworker)

***

### RateLimitOptions

Re-exports [RateLimitOptions](../Middlewares/namespaces/rateLimit/index.md#ratelimitoptions)

***

### Schedule

Re-exports [Schedule](../../../index.md#schedule)

***

### Use

Re-exports [Use](../../../index.md#use)
