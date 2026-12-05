# Changelog

All notable changes to `@theunionsquare/mangojs-core`. Format based on
[Keep a Changelog](https://keepachangelog.com/); versions follow SemVer (0.x: API may change).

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
