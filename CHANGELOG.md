# Changelog

All notable changes to `@theunionsquare/mangojs-core`. Format based on
[Keep a Changelog](https://keepachangelog.com/); versions follow SemVer (0.x: API may change).

## [0.5.0] - Planned (breaking): removal of deprecated exports (#17)

Removed (#17):

| Removed | Replacement |
|---|---|
| root `Databases`, `BaseRepository` | TypeORM repositories with `PostgresDBManagerFactory`/`CockRoachDBManagerFactory` |
| root `Mappers` | `BaseMapper` from `Utils` |
| root `IPersistenceContext`, `PersistenceContext2` (and `persistence/PersistenceContext`) | `Persistence.IPersistenceContext`, `MongoosePersistenceContext` |
| root `Request`/`Response`, `Types.v1` | `Types.api.Request` / `Types.api.Response` |
| `Clients` (`ClientAPI`) | use `axios` directly |
| `EmailServiceBrevo`, `EmailServiceDummy`, `IEmailService` | `BrevoProvider`/`DummyProvider` with `EmailServiceFactory`, `IEmailProvider` |
| `Errors.DecoratorErrors`, `Errors.utils` | `AuthorizationError`; native `instanceof Error` |
| `loggedMethod` decorator | the `Loggers` module |
| `ControllerInterface`, `ExpressDecoratorFunction`, `randomString` | decorators; Express types; `generateRandomString` |
| `INVERSITY_TYPES.AuthorizationContext` token | `INVERSITY_TYPES.AuthStrategyRegistry` |
| re-export shims (`Context.generics`, `IPersistenceContext`, `IQueueClient`, `queue/decorators`, `scheduler/schedule.decorator`, `IEmailProvider`) | the module `types.js` / `decorators/*` |

Kept (not removed, still `@deprecated` or in use): `INVERSITY_TYPES` (the primary DI token export; the deprecation was retracted), `Types.apiResponses` (deprecation retracted: it is the real wire format of error responses and differs from `api.ErrorResponse`), `Types.enums.AuthUserType` (enum stays deprecated until 1.0; `RequiresAccess`, `ClassHasUserType` and `IAuthUser.userType` now accept any string, so enum values and custom roles both work), the Mongoose/Embedded/Dummy DB managers and `databases/setup` (still wired internally).

Removed so far (#9): `MongoDBEntityManagerFactory` and the direct `mongodb` dependency. MongoDB is now accessed only through Mongoose, so a single driver is installed. Migration: use `MongooseDBManagerFactory`.

Changed (#10, slices 1-2): `bullmq`, `node-schedule` and `swagger-ui-express` are now optional peer dependencies, loaded lazily with an actionable error (install them to use queues, `@Schedule` tasks and Swagger UI). Apps that use `QueueClient`, `QueueManager` or `WorkerBuilder` must `npm install bullmq`; others no longer install it. Packed install: 166 packages / 77 MB (was 204 / 112 MB). Type declarations still reference `bullmq` types; use `skipLibCheck` if you do not install it.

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
