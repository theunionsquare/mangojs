---
sidebar_label: "Container Builder"
---

# ContainerBuilder

Fluent API for configuring dependency injection containers with framework presets and custom bindings.

---

## Creating Containers

### Default Container

When no name is provided, the container automatically becomes the default:

```typescript
import { Container } from "@theunionsquare/mangojs-core";

Container.ContainerBuilder.create()
  .withCore()
  .withPostgres({ connection: { url: DATABASE_URL }, entities: [User] })
  .build();

// Access from anywhere via ContainerRegistry
Container.ContainerRegistry.getDefault().get<UserService>(TYPES.UserService);
```

### Named Containers

Create named containers for different contexts (testing, microservices, etc.):

```typescript
// Named container (NOT default)
Container.ContainerBuilder.create("test")
  .withCore()
  .withDummyDB()
  .build();

// Access by name
const testContainer = Container.ContainerRegistry.getByName("test");
testContainer.get<UserService>(TYPES.UserService);
```

### Named Container as Default

Make a named container the default with `setAsDefault()`:

```typescript
Container.ContainerBuilder.create("production")
  .withCore()
  .withPostgres({ connection: { url: PROD_DB_URL }, entities: [User] })
  .setAsDefault()
  .build();
```

---

## ContainerRegistry API

Global registry for managing multiple named containers:

```typescript
import { Container } from "@theunionsquare/mangojs-core";
const { ContainerRegistry } = Container;

// Get default container
const container = ContainerRegistry.getDefault();

// Get named container
const testContainer = ContainerRegistry.getByName("test");

// Check existence
ContainerRegistry.has("test");
ContainerRegistry.hasDefault();

// List all containers
ContainerRegistry.listContainers();

// Reset all containers (for testing)
ContainerRegistry.reset();
```

---

## ContainerManager API

Instance methods for working with a single container:

```typescript
const container = ContainerRegistry.getDefault();

// Get service
container.get<UserService>(TYPES.UserService);

// Get with options
container.get<UserService>(TYPES.UserService, { optional: true });

// Check if bound
container.isBound(TYPES.UserService);

// Get all (multi-inject)
container.getAll<IAuthStrategy>(AUTH_STRATEGY_TAG);

// Get raw Inversify container
container.getRawContainer();

// Get container name
container.getName();

// Create child container
const child = container.createChild("request-scoped");
```

---

## Framework Presets

### `withCore(options?)`

Binds logger factory.

<!-- skip-check -->
```typescript
.withCore()  // defaults: loggerName="server", logLevel="debug"

.withCore({ loggerName: "my-app", logLevel: "info" })
```

**Options:**
- `loggerName?: string` - Logger name (default: "server")
- `logLevel?: "debug" | "info" | "warn" | "error"` - Log level (default: "debug")

---

### `withPostgres(options)`

Binds PostgreSQL database manager and persistence context.

<!-- skip-check -->
```typescript
.withPostgres({
  connection: { url: "postgresql://user:pass@host:5432/db" },
  entities: [User, Order],
  synchronize: false,  // optional, default: false. true = TypeORM alters the schema on connect (dev only)
  logging: false       // optional, default: false
})

// Or with connection object
.withPostgres({
  connection: {
    host: "localhost",
    port: 5432,
    username: "postgres",
    password: "secret",
    database: "mydb"
  },
  entities: [User, Order]
})
```

**All options** (same for `withCockroachDB`; all optional except `connection` and `entities`):

| Option | Default | Effect |
|---|---|---|
| `synchronize` | `false` | TypeORM alters the schema on connect. Dev only. |
| `logging` | `false` | TypeORM query logging. |
| `ssl` | `true` for `url`, off for a connection object | `boolean` or `{ ca, cert, key, rejectUnauthorized, servername }`. An `sslmode` in the URL wins. |
| `pool` | pg defaults (max 10) | `{ max, min, idleTimeoutMs, connectionTimeoutMs }` |
| `statementTimeoutMs` | none | Server aborts statements running longer. |
| `applicationName` | none | Shown in `pg_stat_activity`. |
| `migrations` | none | Migration classes or globs, e.g. `["dist/migrations/*.js"]`. |
| `migrationsRun` | `false` | Run pending migrations on connect. |
| `migrationsTableName` | `migrations` | Table recording applied migrations. |
| `namingStrategy` | TypeORM default | e.g. `new SnakeNamingStrategy()`. |
| `uuidExtension` | `uuid-ossp` | `"pgcrypto"` uses `gen_random_uuid()`. |
| `typeormOptions` | none | Any other TypeORM DataSource option, applied last (`extra` is merged). Cannot change `type`, `entities` or the connection target. |

<!-- skip-check -->
```typescript
.withPostgres({
  connection: { url: process.env.DATABASE_URL },
  entities: [User, Order],
  ssl: { ca: process.env.DB_CA_CERT },
  pool: { max: 20, connectionTimeoutMs: 5000 },
  statementTimeoutMs: 15000,
  applicationName: "orders-api",
  migrations: ["dist/migrations/*.js"],
  migrationsRun: true,
  typeormOptions: { extra: { keepAlive: true } },
})
```

One DataSource (connection pool) is created on first use and reused for the lifetime of the process.

---

### `withCockroachDB(options)`

Binds CockroachDB database manager and persistence context.

<!-- skip-check -->
```typescript
.withCockroachDB({
  connection: { url: "postgresql://user:pass@host:26257/db" },
  entities: [User, Order],
  synchronize: false,  // optional, default: false (same as withPostgres)
  logging: false,      // optional, default: false
  timeTravelQueries: false // optional, default: false. true = read-only transactions use follower reads (may be seconds stale)
})
```

Accepts every `withPostgres` option above, plus `timeTravelQueries`.

With `synchronize: true`, the factory logs a warning once at connection time. It can drop columns or tables when entities change: use it in development only, and [migrations](../database/migrations.context.md) in production.

---

### `withMongoDB(options)`

**Deprecated.** Binds MongoDB with Mongoose.

<!-- skip-check -->
```typescript
.withMongoDB({
  uri: "mongodb://localhost:27017",
  databaseName: "mydb"
})
```

---

### `withDummyDB()`

Binds dummy database for testing.

<!-- skip-check -->
```typescript
.withDummyDB()
```

---

### `withAuth(strategies)`

Binds authentication strategies and registry.

<!-- skip-check -->
```typescript
import { JWTStrategy } from "./auth/JWTStrategy";
import { ApiKeyStrategy } from "./auth/ApiKeyStrategy";

.withAuth([JWTStrategy, ApiKeyStrategy])
```

This:
1. Binds each strategy to `AUTH_STRATEGY_TAG` (for multi-inject)
2. Binds `AuthStrategyRegistry` that collects all strategies

---

### `withQueueClient(options)`

Binds QueueClient for BullMQ/Redis job queues.

<!-- skip-check -->
```typescript
.withQueueClient({
  host: 'localhost',
  port: 6379,
  password: 'secret',
  db: 0
})
```

**Options:**
- `host?: string` - Redis host (default: "localhost")
- `port?: number` - Redis port (default: 6379)
- `password?: string` - Redis password
- `db?: number` - Redis database number

---

## Generic Bindings

### `bind(identifier)`

Start a binding chain.

<!-- skip-check -->
```typescript
const APP_TYPES = {
  UserService: Symbol("UserService"),
  Config: Symbol("Config"),
};

.bind(APP_TYPES.UserService).to(UserService)           // class
.bind(APP_TYPES.Config).toValue(configObject)          // constant
.bind(APP_TYPES.Factory).toFactory(() => new MyClass()) // factory
.bind(MyClass).toSelf()                                 // self-binding
```

**Scope Modifiers:**

<!-- skip-check -->
```typescript
.bind(TYPES.Service).asSingleton().to(MyService)  // default
.bind(TYPES.Service).asTransient().to(MyService)  // new instance per request
```

---

### `bindAll(bindings)`

Bind multiple classes at once.

<!-- skip-check -->
```typescript
.bindAll({
  [APP_TYPES.UserService]: UserService,
  [APP_TYPES.OrderService]: OrderService,
  [APP_TYPES.PaymentService]: PaymentService,
})
```

---

### `bindTagged(tag, implementation)`

Bind to a tag for multi-inject patterns.

<!-- skip-check -->
```typescript
const NOTIFICATION_TAG = Symbol("NotificationChannel");

.bindTagged(NOTIFICATION_TAG, EmailChannel)
.bindTagged(NOTIFICATION_TAG, SlackChannel)
.bindTagged(NOTIFICATION_TAG, SMSChannel)
```

---

### `bindAllTagged(tag, implementations)`

Bind multiple implementations to a tag.

<!-- skip-check -->
```typescript
.bindAllTagged(NOTIFICATION_TAG, [
  EmailChannel,
  SlackChannel,
  SMSChannel
])
```

---

### `useModule(module)`

Apply a reusable module function.

<!-- skip-check -->
```typescript
// Define module
const PaymentModule: ContainerModule = (builder) => {
  builder
    .bind(TYPES.PaymentGateway).to(StripeGateway)
    .bind(TYPES.PaymentService).to(PaymentService)
    .bind(TYPES.RefundService).to(RefundService);
};

// Use it
.useModule(PaymentModule)
```

---

## Complete Example

```typescript
import { Container, INVERSITY_TYPES } from "@theunionsquare/mangojs-core";
import { JWTStrategy } from "./auth/JWTStrategy";
import { User, Order, Payment } from "./entities";

// App-specific types
const APP_TYPES = {
  UserService: Symbol("UserService"),
  OrderService: Symbol("OrderService"),
  NotificationService: Symbol("NotificationService"),
};

const NOTIFICATION_TAG = Symbol("NotificationChannel");

// Reusable module
const NotificationModule: ContainerModule = (builder) => {
  builder
    .bindAllTagged(NOTIFICATION_TAG, [EmailChannel, SlackChannel])
    .bind(APP_TYPES.NotificationService).to(NotificationService);
};

// Build default container
Container.ContainerBuilder.create()
  // Framework presets
  .withCore({ loggerName: "order-service", logLevel: "info" })
  .withPostgres({
    connection: { url: process.env.DATABASE_URL },
    entities: [User, Order, Payment],
  })
  .withAuth([JWTStrategy])
  .withQueueClient({
    host: process.env.REDIS_HOST,
    port: parseInt(process.env.REDIS_PORT || '6379'),
    password: process.env.REDIS_PASSWORD,
  })

  // App bindings
  .bind(APP_TYPES.UserService).to(UserService)
  .bind(APP_TYPES.OrderService).to(OrderService)

  // Modules
  .useModule(NotificationModule)

  .build();

// Access services via ContainerRegistry
const userService = Container.ContainerRegistry.getDefault()
  .get<UserService>(APP_TYPES.UserService);
```

---

## Multiple Containers Example

```typescript
// Production container (default)
Container.ContainerBuilder.create()
  .withCore({ logLevel: "info" })
  .withPostgres({ connection: { url: PROD_DB_URL }, entities })
  .build();

// Test container
Container.ContainerBuilder.create("test")
  .withCore({ logLevel: "debug" })
  .withDummyDB()
  .build();

// In tests
beforeEach(() => {
  const testContainer = Container.ContainerRegistry.getByName("test");
  // use testContainer...
});

// In production code
const service = Container.ContainerRegistry.getDefault()
  .get<MyService>(TYPES.MyService);
```

---

## Child Containers

Create child containers that inherit parent bindings:

```typescript
const parent = Container.ContainerBuilder.create()
  .withCore()
  .build();

const child = Container.ContainerBuilder.create("child", parent)
  .withPostgres({ connection: { url: DB_URL }, entities: [User] })
  .build();

// Or create child from ContainerManager instance
const parentContainer = Container.ContainerRegistry.getDefault();
const childContainer = parentContainer.createChild("request-scoped");
```

---

## See Also

- [Dependency Injection Overview](./index.context.md)
- [Injectable Types Reference](./types.context.md)
