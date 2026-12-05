<h1 align="center">🥭 MangoJS</h1>

<p align="center"><strong>The AI-First Backend Framework for Node.js.<br>Describe your service in plain English; get a scaffolded API that follows the framework's conventions.</strong></p>

<p align="center"><strong><a href="https://mangojs.tech">mangojs.tech</a></strong> · <a href="https://mangojs.tech/docs">Docs</a> · <a href="#packages">Packages</a> · <a href="https://github.com/theunionsquare/mangojs/issues">Issues</a></p>

<p align="center">
  <a href="https://www.npmjs.com/package/@theunionsquare/mangojs-core"><img src="https://img.shields.io/npm/v/@theunionsquare/mangojs-core.svg" alt="npm version" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License" /></a>
  <a href="https://mangojs.tech"><img src="https://img.shields.io/badge/docs-mangojs.tech-orange.svg" alt="Documentation" /></a>
</p>

MangoJS is a lightweight Node.js backend framework built around onion architecture (controllers → services → database), dependency injection, and a built-in "handbook" of AI-readable patterns so coding agents can scaffold and extend services correctly. This repository is the MangoJS monorepo: the framework itself, its documentation site, and its landing page.

> This README covers the monorepo as a whole. For the framework's features, architecture and usage, see the [**`@theunionsquare/mangojs-core` README**](packages/core/README.md).

<a id="packages"></a>

## Packages

| Package | Description |
|---|---|
| [`@theunionsquare/mangojs-core`](packages/core) | The framework itself, built on Express, TypeORM, Inversify and BullMQ |
| [`@mangojs/docs`](packages/docs) | Docusaurus documentation site, built from the core package's handbook |
| [`@mangojs/website`](packages/website) | Landing page (mangojs.tech) |

## Quick Start

```bash
# Install dependencies
pnpm install

# Build the framework
pnpm build

# Start docs dev server
pnpm dev:docs
```

### Installing the framework in your own project

`@theunionsquare/mangojs-core` is published to the public npm registry — install it like any other package:

```bash
pnpm add @theunionsquare/mangojs-core
```

A mirror is also published to [GitHub Packages](https://github.com/theunionsquare/mangojs/packages) (private, requires a GitHub token with `read:packages` scope) for internal/private consumers.

## Supported Node.js Versions

| Node.js | Status |
|---------|--------|
| 24 (Active LTS) | Supported |
| 22 (Maintenance LTS) | Supported (minimum, `engines.node >= 22`) |
| 23 and older, odd-numbered releases | Not supported |

Policy: MangoJS supports the Node.js LTS lines that have not reached end of life. The minimum version is raised only in a minor release, after the old line goes EOL. Odd-numbered (non-LTS) releases may work but are not tested.

## Optional Integrations

| Feature | Install |
|---------|---------|
| Queues and workers (`Queue`, `WorkerBuilder`, `@QueueWorker`) | `npm install bullmq` |
| Scheduled tasks (`@Schedule`) | `npm install node-schedule` |
| Swagger UI (`ServerBuilder` swagger option) | `npm install swagger-ui-express` |
| PostgreSQL / CockroachDB (`withPostgres`, `withCockroachDB`) | `npm install typeorm` (plus your database driver, e.g. `pg`) |
| MongoDB (`withMongoDB`, Mongoose) | `npm install mongoose` |
| Redis-backed rate limiting | `npm install ioredis` |

A minimal app (Controller + Service) installs without any of these: 110 packages / 22 MB (was ~250 / 126 MB). Missing peers fail with an "install X" message when the feature is first used.

## Project Policies

See [ROADMAP.md](ROADMAP.md) (semver, deprecation and Node policies, path to 1.0), [CONTRIBUTING.md](CONTRIBUTING.md), [SECURITY.md](SECURITY.md) and [CHANGELOG.md](CHANGELOG.md). Only the latest 0.x minor receives fixes.

## Performance

No performance claims are made beyond a reproducible overhead benchmark against plain Express: see [`packages/core/benchmark`](packages/core/benchmark/README.md) (`pnpm --filter @theunionsquare/mangojs-core benchmark`).

## Module Format

`@theunionsquare/mangojs-core` is **ESM-only** (no CommonJS build). Decision: a dual build would load two copies of the decorator and DI metadata, which breaks Inversify container identity. CommonJS projects on Node 22+ can load it with `require()` of ESM or `await import()`; `reflect-metadata` must be imported before your decorated files. Only the entry points in `exports` (`.` and `./types/enums`) are public API; `publint` and `attw` run in CI.

## Why MangoJS

| Feature | Description |
|---|---|
| **AI-First Development** | Built-in handbook and patterns optimized for AI code generation |
| **Onion Architecture** | Clean separation: Controllers → Services → Database |
| **Dependency Injection** | Powered by Inversify for testable, maintainable code |
| **Type Safety** | Written in TypeScript, ships type declarations |
| **Databases** | Built-in connection factories for PostgreSQL, CockroachDB and MongoDB (via Mongoose); other databases are not wired up |
| **Production Ready** | Auto-generated Swagger docs, error handling, logging |
| **Built-in Auth** | Decorators for authentication and permissions |
| **Background Jobs** | BullMQ queues and cron scheduling included |

See the [core package README](packages/core/README.md) for the full architecture breakdown and AI-driven workflow.

## Documentation

| Start here | What you'll find |
|---|---|
| [mangojs.tech/docs](https://mangojs.tech/docs) | Published docs site — quick start, API reference, architecture, best practices |
| [`packages/core/README.md`](packages/core/README.md) | Framework features, onion architecture, AI-powered development workflow |
| [`packages/core/handbook`](packages/core/handbook) | AI-optimized pattern library consumed by coding agents and the docs site |
| [`instructions/index.md`](instructions/index.md) | Keyword-indexed map of handbook topics (controllers, DI, database, scheduler, queues, error handling, etc.) |

## Commands

| Command | Description |
|---|---|
| `pnpm build` | Build `@theunionsquare/mangojs-core` |
| `pnpm build:docs` | Build Docusaurus docs |
| `pnpm build:all` | Build core + docs |
| `pnpm dev` | Watch mode for core |
| `pnpm dev:docs` | Start Docusaurus dev server |
| `pnpm release <version>` | Release new version |
| `pnpm clean` | Remove build artifacts across all packages |

Equivalent `make` targets are available — run `make help` for the full list.

## Local Development

### Docs only

```bash
pnpm dev:docs
```

Open `http://localhost:3000/docs/`

### Website + Docs

```bash
# Terminal 1: Serve the static website
npx serve packages/website -p 8010

# Terminal 2: Build docs and copy to website
pnpm build:docs && cp -r packages/docs/build packages/website/docs
```

Open `http://localhost:8010/`

- `http://localhost:8010/` - Landing page
- `http://localhost:8010/docs/` - Documentation

## Docker

```bash
# Build image (website + docs)
docker build -t mangojs-web .

# Run locally
docker-compose up -d
```

Equivalent: `make docker-up` / `make docker-down`.

## Repository Layout

| Directory | What's in it |
|---|---|
| `packages/core/` | Framework source, handbook, and tests |
| `packages/docs/` | Docusaurus documentation site |
| `packages/website/` | Static landing page (mangojs.tech) |
| `instructions/` | AI instruction dictionary indexing handbook topics by keyword |
| `scripts/` | Release and tooling scripts |

## Contributing

Contributions and bug reports are welcome — open an [issue](https://github.com/theunionsquare/mangojs/issues) or a pull request.

## License

MIT — see [LICENSE](LICENSE).

<p align="center">
  <a href="https://mangojs.tech">mangojs.tech</a> &nbsp;•&nbsp;
  <a href="https://github.com/theunionsquare/mangojs">GitHub</a>
</p>
