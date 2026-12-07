---
sidebar_label: "Migrations"
---

# Database Migrations

TypeORM migrations track schema changes over time. MangoJS does **not** change the schema for you (`synchronize` defaults to `false`), so every entity change needs a migration. Commands below are for **TypeORM 1.x** (the supported peer version).

## Setup (once per service)

The TypeORM CLI needs a file that exports a `DataSource`. Share one config object between the container and that file, so both connect the same way.

**1. Shared config** - `src/db.config.ts`:

```typescript
import type { Container } from "@theunionsquare/mangojs-core";
import { User } from "./entities/User.js";

export const dbConfig: Container.PostgresOptions = {
  connection: { url: process.env.DATABASE_URL! },
  entities: [User],
  migrations: ["dist/migrations/*.js"],
  migrationsRun: true, // apply pending migrations when the service connects
};
```

**2. Container** - pass the same config:

<!-- skip-check -->
```typescript
Container.ContainerBuilder.create()
  .withCore()
  .withPostgres(dbConfig)
  .build();
```

**3. CLI data source** - `src/data-source.ts`:

```typescript
import { DataSource, type DataSourceOptions } from "typeorm";
import { DatabaseManager } from "@theunionsquare/mangojs-core";
import { dbConfig } from "./db.config.js";

export default new DataSource(
  DatabaseManager.postgresDataSourceOptions(dbConfig) as DataSourceOptions,
);
```

Use `DatabaseManager.cockroachDataSourceOptions` with `withCockroachDB` configs.

**4. Scripts** - `package.json` (the CLI reads the **compiled** data source, so build first):

```json
{
  "scripts": {
    "migration:generate": "npm run build && typeorm migration:generate -d dist/data-source.js",
    "migration:create": "typeorm migration:create",
    "migration:run": "npm run build && typeorm migration:run -d dist/data-source.js",
    "migration:revert": "npm run build && typeorm migration:revert -d dist/data-source.js",
    "migration:show": "npm run build && typeorm migration:show -d dist/data-source.js"
  }
}
```

---

## Generate a Migration

After creating or changing entities, generate the SQL diff against the database:

```bash
npm run migration:generate -- src/migrations/CreateUserTable
```

The path is required (the old `-n Name` flag no longer exists). This creates `src/migrations/<timestamp>-CreateUserTable.ts`:

```typescript
import { MigrationInterface, QueryRunner } from "typeorm";

export class CreateUserTable1765100000000 implements MigrationInterface {
  name = "CreateUserTable1765100000000";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE "users" ("uid" uuid NOT NULL DEFAULT uuid_generate_v4(), "email" character varying(255) NOT NULL, "name" character varying(255) NOT NULL, "status" character varying NOT NULL DEFAULT 'ACTIVE', "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), CONSTRAINT "PK_users_uid" PRIMARY KEY ("uid"))`,
    );
    await queryRunner.query(`CREATE INDEX "IDX_users_email" ON "users" ("email")`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP INDEX "public"."IDX_users_email"`);
    await queryRunner.query(`DROP TABLE "users"`);
  }
}
```

Useful flags: `--dryrun` prints the SQL without writing a file; `--check` exits with code 1 if entities and database differ (use it in CI; the path is still required, e.g. `npm run migration:generate -- src/migrations/Check --check`); `-p` pretty-prints the SQL.

For a hand-written migration (data backfill, extension, custom SQL), create an empty one:

```bash
npm run migration:create -- src/migrations/BackfillUserStatus
```

### UUID primary keys

`@PrimaryGeneratedColumn("uuid")` generates `DEFAULT uuid_generate_v4()`, which needs the `uuid-ossp` extension. TypeORM creates it on connect if the database user may; otherwise a superuser must run `CREATE EXTENSION IF NOT EXISTS "uuid-ossp"` once. To use the built-in `gen_random_uuid()` instead (PostgreSQL 13+, CockroachDB), set `uuidExtension: "pgcrypto"` in `dbConfig` **before** generating migrations.

---

## Run Migrations

```bash
npm run migration:run     # apply pending migrations
npm run migration:revert  # undo the last applied migration
npm run migration:show    # list migrations and whether they ran
```

With `migrationsRun: true`, the service applies pending migrations on its first database connection. By default all pending migrations run in a single transaction (TypeORM `migrationsTransactionMode: "all"`; set it through `typeormOptions` to change it).

---

## Migration Best Practices

| Do | Don't |
|----|-------|
| ✅ Generate a migration for every entity change | ❌ Enable `synchronize` outside local development |
| ✅ Review the generated SQL before committing | ❌ Edit a migration after it ran in production |
| ✅ Run `migration:generate` with `--check` in CI | ❌ Skip `down()` |
| ✅ Test `up()` and `down()` on a development database | ❌ Change the production schema by hand |

---

## Development Checklist

- [ ] `db.config.ts` shared by the container and `data-source.ts`
- [ ] Migration generated with `migration:generate <path>` (TypeORM 1.x syntax)
- [ ] Migration SQL reviewed for correctness
- [ ] Migration tested on a development database, including `migration:revert`
- [ ] `migrations` glob points at the compiled files (`dist/migrations/*.js`)
- [ ] `synchronize` not enabled in production

## Related

- [Entities](./entities.context.md) - Entity decorators
- [Relationships](./relationships.context.md) - Entity relationships
- [Container Builder](../injection/container-builder.context.md) - All `withPostgres` options
