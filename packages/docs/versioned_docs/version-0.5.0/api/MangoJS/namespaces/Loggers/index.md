---
sidebar_label: Loggers
---

# Loggers

Logging utilities

## Classes

### LoggerPino

<<<<<<< HEAD
Defined in: [packages/core/src/core/loggers/LoggerPino.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/LoggerPino.ts#L14)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Loggers/index.md
Defined in: [packages/core/src/core/loggers/LoggerPino.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/LoggerPino.ts#L14)
========
Defined in: [packages/core/src/core/loggers/LoggerPino.ts:14](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/loggers/LoggerPino.ts#L14)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Loggers/index.md
>>>>>>> origin/main

Pino-based logger implementation.

#### Example

```ts
const logger = new LoggerPino('my-app', 'info');
const pino = logger.getLogger();
pino.info('Hello world');
```

#### Implements

- [`ILoggerFactory`](#iloggerfactory)

#### Constructors

##### Constructor

```ts
new LoggerPino(name, logLevel): LoggerPino;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/loggers/LoggerPino.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/LoggerPino.ts#L18)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Loggers/index.md
Defined in: [packages/core/src/core/loggers/LoggerPino.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/LoggerPino.ts#L18)
========
Defined in: [packages/core/src/core/loggers/LoggerPino.ts:18](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/loggers/LoggerPino.ts#L18)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Loggers/index.md
>>>>>>> origin/main

###### Parameters

###### name

`string`

###### logLevel

`string`

###### Returns

[`LoggerPino`](#loggerpino)

#### Methods

##### getLogger()

```ts
getLogger(): Logger;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/loggers/LoggerPino.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/LoggerPino.ts#L26)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Loggers/index.md
Defined in: [packages/core/src/core/loggers/LoggerPino.ts:26](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/LoggerPino.ts#L26)
========
Defined in: [packages/core/src/core/loggers/LoggerPino.ts:26](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/loggers/LoggerPino.ts#L26)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Loggers/index.md
>>>>>>> origin/main

###### Returns

`Logger`

###### Implementation of

[`ILoggerFactory`](#iloggerfactory).[`getLogger`](#getlogger-1)

## Interfaces

### ILogger

<<<<<<< HEAD
Defined in: [packages/core/src/core/loggers/types.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L8)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Loggers/index.md
Defined in: [packages/core/src/core/loggers/types.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L8)
========
Defined in: [packages/core/src/core/loggers/types.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/loggers/types.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Loggers/index.md
>>>>>>> origin/main

Base logger interface with common logging methods.

#### Methods

##### debug()

```ts
debug(msg, ...args): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/loggers/types.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L10)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Loggers/index.md
Defined in: [packages/core/src/core/loggers/types.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L10)
========
Defined in: [packages/core/src/core/loggers/types.ts:10](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/loggers/types.ts#L10)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Loggers/index.md
>>>>>>> origin/main

###### Parameters

###### msg

`string`

###### args

...`unknown`[]

###### Returns

`void`

##### error()

```ts
error(msg, ...args): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/loggers/types.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L11)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Loggers/index.md
Defined in: [packages/core/src/core/loggers/types.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L11)
========
Defined in: [packages/core/src/core/loggers/types.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/loggers/types.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Loggers/index.md
>>>>>>> origin/main

###### Parameters

###### msg

`string`

###### args

...`unknown`[]

###### Returns

`void`

##### info()

```ts
info(msg, ...args): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/loggers/types.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Loggers/index.md
Defined in: [packages/core/src/core/loggers/types.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L9)
========
Defined in: [packages/core/src/core/loggers/types.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/loggers/types.ts#L9)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Loggers/index.md
>>>>>>> origin/main

###### Parameters

###### msg

`string`

###### args

...`unknown`[]

###### Returns

`void`

##### warn()

```ts
warn(msg, ...args): void;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/loggers/types.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L12)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Loggers/index.md
Defined in: [packages/core/src/core/loggers/types.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L12)
========
Defined in: [packages/core/src/core/loggers/types.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/loggers/types.ts#L12)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Loggers/index.md
>>>>>>> origin/main

###### Parameters

###### msg

`string`

###### args

...`unknown`[]

###### Returns

`void`

***

### ILoggerFactory

<<<<<<< HEAD
Defined in: [packages/core/src/core/loggers/types.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L25)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Loggers/index.md
Defined in: [packages/core/src/core/loggers/types.ts:25](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L25)
========
Defined in: [packages/core/src/core/loggers/types.ts:25](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/loggers/types.ts#L25)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Loggers/index.md
>>>>>>> origin/main

Factory interface for creating logger instances.

#### Example

```ts
class MyLogger implements ILoggerFactory {
  getLogger() {
    return console;
  }
}
```

#### Methods

##### getLogger()

```ts
getLogger(): any;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/loggers/types.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L27)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Loggers/index.md
Defined in: [packages/core/src/core/loggers/types.ts:27](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/loggers/types.ts#L27)
========
Defined in: [packages/core/src/core/loggers/types.ts:27](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/loggers/types.ts#L27)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Loggers/index.md
>>>>>>> origin/main

###### Returns

`any`
