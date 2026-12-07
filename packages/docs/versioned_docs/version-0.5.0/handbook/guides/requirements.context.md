---
sidebar_position: 1
sidebar_label: Requirements
---

# Requirements and Optional Integrations

## Node.js

| Node.js | Status |
|---------|--------|
| 24 (Active LTS) | Supported |
| 22 (Maintenance LTS) | Supported (minimum, `engines.node >= 22`) |
| 23 and older, odd-numbered releases | Not supported |

## Module format

`@theunionsquare/mangojs-core` is **ESM-only** (`"type": "module"`, no CommonJS build). CommonJS projects on Node 22.12+ can `require()` it or use `await import()`. Import `reflect-metadata` once, before any file that uses MangoJS decorators.

## Optional peer dependencies

A minimal app (Controller + Service) needs none of these. A missing peer fails with an "install X" message the first time the feature is used.

| Feature | Install |
|---------|---------|
| Queues and workers (`Queue`, `WorkerBuilder`, `@QueueWorker`) | `npm install bullmq` |
| Scheduled tasks (`@Schedule`) | `npm install node-schedule` |
| Swagger UI (`ServerBuilder` swagger option) | `npm install swagger-ui-express` |
| PostgreSQL / CockroachDB (`withPostgres`, `withCockroachDB`) | `npm install typeorm` plus a driver such as `pg` |
| MongoDB (`withMongoDB`) | `npm install mongoose` |
| Redis-backed rate limiting | `npm install ioredis` |
