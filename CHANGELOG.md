# Changelog

All notable changes to `@theunionsquare/mangojs-core`. Format based on
[Keep a Changelog](https://keepachangelog.com/); versions follow SemVer (0.x: API may change).

## [0.5.0] - Planned (breaking): removal of deprecated exports (#17)

Nothing is removed yet. Planned removals and their replacements:

| Deprecated | Replacement |
|---|---|
| `Types.apiResponses`, `Types.v1`, root `Request`/`Response` types | `Types.api.*` |
| `Types.enums.AuthUserType` | plain string user types |
| `Databases` namespace, root `BaseRepository` | `DatabaseManager` / `Persistence` namespaces |
| `PersistenceContext2`, `PersistenceContext` | `MongoosePersistenceContext` |
| `MongoDBEntityManagerFactory` (native driver) | Postgres/CockroachDB managers or Mongoose manager |
| `INVERSITY_TYPES` (typo) | `Container.INVERSIFY_TYPES` / `Types` |
| `EmailServiceBrevo`, `EmailServiceDummy`, `IEmailService` | `BrevoProvider`/`DummyProvider` with `EmailServiceFactory`, `IEmailProvider` |
| `ControllerInterface`, `ExpressDecoratorFunction` | decorators; Express types from `express` |
| `AuthorizationContext` symbol | `AuthStrategyRegistry` |
| Re-export shims (`Context.generics`, `IPersistenceContext`, `IQueueClient`, `queue/decorators`, `scheduler/schedule.decorator`, `IEmailProvider`) | import from the module `types.js` / `decorators/*` |

Removed so far (#9): `MongoDBEntityManagerFactory` and the direct `mongodb` dependency. MongoDB is now accessed only through Mongoose, so a single driver is installed. Migration: use `MongooseDBManagerFactory`.

Changed (#10, first slice): `bullmq` is now an optional peer dependency, loaded lazily. Apps that use `QueueClient`, `QueueManager` or `WorkerBuilder` must `npm install bullmq`; others no longer install it. Packed install: 186 packages / 98 MB (was 204 / 112 MB). Type declarations still reference `bullmq` types; use `skipLibCheck` if you do not install it.

Open before removal: several handbook pages (database, queue, quick-start) still show `Databases.*`/`Mappers.*`; update them first.

## [0.4.4] - Unreleased

### Fixed
- `JWTStrategy` threw under ESM because it used `require()` (#6).
- `ScheduleRegistry`/`TaskRunner` threw `__dirname is not defined`; `task.worker.js` is now shipped (#6).
- Removed leftover debug logging of the JWT payload.

### Changed
- `engines.node` is now `>=22` (#13).
- `typeorm` bumped to 1.x; removed unused dependencies (`passport`, `swagger-jsdoc`, `cookie-parser`, `cookie-session`, `dotenv`, `openapi-types`) (#7, #8).
- `exports` lists `types` first.

### Added
- CI (Node 22/24), packed-tarball smoke test, `knip`, `publint`, `attw`.
