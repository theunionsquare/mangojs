---
sidebar_label: Loggers
---

# Loggers

Logging utilities

## Classes

### LoggerPino

Defined in: [packages/core/src/core/loggers/LoggerPino.ts:18](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/loggers/LoggerPino.ts#L18)

Pino-based logger implementation.

Lines logged while a request is handled carry its `requestId`
(see `Utils.getRequestId()`).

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

Defined in: [packages/core/src/core/loggers/LoggerPino.ts:22](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/loggers/LoggerPino.ts#L22)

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

Defined in: [packages/core/src/core/loggers/LoggerPino.ts:34](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/loggers/LoggerPino.ts#L34)

###### Returns

`Logger`

###### Implementation of

[`ILoggerFactory`](#iloggerfactory).[`getLogger`](#getlogger-1)

## Interfaces

### ILogger

Defined in: [packages/core/src/core/loggers/types.ts:8](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/loggers/types.ts#L8)

Base logger interface with common logging methods.

#### Methods

##### debug()

```ts
debug(msg, ...args): void;
```

Defined in: [packages/core/src/core/loggers/types.ts:10](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/loggers/types.ts#L10)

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

Defined in: [packages/core/src/core/loggers/types.ts:11](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/loggers/types.ts#L11)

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

Defined in: [packages/core/src/core/loggers/types.ts:9](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/loggers/types.ts#L9)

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

Defined in: [packages/core/src/core/loggers/types.ts:12](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/loggers/types.ts#L12)

###### Parameters

###### msg

`string`

###### args

...`unknown`[]

###### Returns

`void`

***

### ILoggerFactory

Defined in: [packages/core/src/core/loggers/types.ts:25](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/loggers/types.ts#L25)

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

Defined in: [packages/core/src/core/loggers/types.ts:27](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/loggers/types.ts#L27)

###### Returns

`any`
