---
sidebar_label: enums
---

# enums

## Enumerations

### AdminUserStatus

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:43](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L43)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:20](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L20)
>>>>>>> origin/main

#### Enumeration Members

##### ACTIVE

```ts
ACTIVE: "ACTIVE";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:45](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L45)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L22)
>>>>>>> origin/main

##### DISABLED

```ts
DISABLED: "DISABLED";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:46](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L46)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:23](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L23)
>>>>>>> origin/main

##### PENDING

```ts
PENDING: "PENDING";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:44](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L44)

***

### ~~AuthUserType~~

Defined in: [packages/core/src/core/types/enums/index.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L18)

#### Deprecated

Use string user types instead for flexibility.
The new auth system accepts any string as userType, allowing
custom roles like 'MODERATOR', 'SUPPORT', 'API_CLIENT', etc.

This enum is maintained for backwards compatibility with existing code.

#### Example

```typescript
// Old way (deprecated)
if (user.userType === AuthUserType.ADMIN) { ... }

// New way - use string literals or your own constants
if (authContext.hasUserType('ADMIN')) { ... }
if (authContext.hasAnyUserType(['ADMIN', 'MODERATOR'])) { ... }
```

#### Enumeration Members

##### ~~ADMIN~~

```ts
ADMIN: "ADMIN";
```

Defined in: [packages/core/src/core/types/enums/index.ts:19](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L19)

##### ~~PARTNER~~

```ts
PARTNER: "PARTNER";
```

Defined in: [packages/core/src/core/types/enums/index.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L20)

##### ~~USER~~

```ts
USER: "USER";
```

Defined in: [packages/core/src/core/types/enums/index.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L21)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L21)
>>>>>>> origin/main

***

### PartnerStatus

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L30)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:7](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L7)
>>>>>>> origin/main

#### Enumeration Members

##### ACTIVE

```ts
ACTIVE: "ACTIVE";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:33](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L33)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:10](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L10)
>>>>>>> origin/main

##### DISABLED

```ts
DISABLED: "DISABLED";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:34](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L34)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L11)
>>>>>>> origin/main

##### PENDING

```ts
PENDING: "PENDING";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:31](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L31)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L8)
>>>>>>> origin/main

##### UNDER\_REVIEW

```ts
UNDER_REVIEW: "UNDER_REVIEW";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:32](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L32)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L9)
>>>>>>> origin/main

***

### PartnerUserStatus

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:24](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L24)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:1](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L1)
>>>>>>> origin/main

#### Enumeration Members

##### ACTIVE

```ts
ACTIVE: "ACTIVE";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L26)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:3](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L3)
>>>>>>> origin/main

##### DISABLED

```ts
DISABLED: "DISABLED";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L27)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:4](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L4)
>>>>>>> origin/main

##### PENDING

```ts
PENDING: "PENDING";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L25)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:2](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L2)
>>>>>>> origin/main

***

### UserStatus

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L37)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L14)
>>>>>>> origin/main

#### Enumeration Members

##### ACTIVE

```ts
ACTIVE: "ACTIVE";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L39)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:16](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L16)
>>>>>>> origin/main

##### DISABLED

```ts
DISABLED: "DISABLED";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:40](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L40)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:17](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L17)
>>>>>>> origin/main

##### PENDING

```ts
PENDING: "PENDING";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/enums/index.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/enums/index.ts#L38)
=======
Defined in: [packages/core/src/core/types/enums/index.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/enums/index.ts#L15)
>>>>>>> origin/main
