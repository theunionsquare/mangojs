<h1 align="center">🥭 MangoJS</h1>

<p align="center">
  <strong>The AI-First Backend Framework</strong><br/>
  Build backends with natural language. From idea to API in minutes.
</p>

<p align="center">
  <a href="https://www.npmjs.com/package/@theunionsquare/mangojs-core"><img src="https://img.shields.io/npm/v/@theunionsquare/mangojs-core.svg" alt="npm version" /></a>
  <a href="https://github.com/theunionsquare/mangojs/blob/main/LICENSE"><img src="https://img.shields.io/badge/license-MIT-blue.svg" alt="License" /></a>
  <a href="https://mangojs.tech"><img src="https://img.shields.io/badge/docs-mangojs.tech-orange.svg" alt="Documentation" /></a>
</p>

<p align="center">
  Written in TypeScript (strict mode) &nbsp;•&nbsp; ships <code>.d.ts</code> &nbsp;•&nbsp; ESM-only &nbsp;•&nbsp; Status: 0.x, API may change
</p>

---

## Why MangoJS?

MangoJS is designed for the AI era. Describe your services in plain English, and let an AI assistant generate code that follows the framework's documented patterns.

```
"Create a user authentication service with JWT tokens and role-based permissions"
```

MangoJS + AI = Complete service architecture with controllers, services, and database models.

---

## Features

| Feature                   | Description                                                     |
| ------------------------- | --------------------------------------------------------------- |
| **AI-First Development**  | Built-in handbook and patterns optimized for AI code generation |
| **Onion Architecture**    | Clean separation: Controllers → Services → Database             |
| **Dependency Injection**  | Powered by Inversify for testable, maintainable code            |
| **Type Safety**           | Written in TypeScript, ships type declarations                  |
| **Databases**             | Factories for PostgreSQL, CockroachDB and MongoDB (Mongoose) |
| **Production Ready**      | Auto-generated Swagger docs, error handling, logging            |
| **Microservice Patterns** | Distributed systems support out of the box                      |
| **Built-in Auth**         | Decorators for authentication and permissions                   |
| **Background Jobs**       | BullMQ queues and cron scheduling included                      |
| **Worker Threads**        | CPU-intensive task support                                      |

---

## Architecture

<h3 align="center">MangoJS Onion Architecture</h3>

<table align="center">
  <tr>
    <td>
      <strong>Controller Layer (Outer)</strong> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <em>← HTTP/API</em><br/>
      • <code>@Controller()</code>, <code>@Get()</code>, <code>@Post()</code><br/>
      • Request/Response handling<br/>
      • Call services
    </td>
  </tr>
  <tr>
    <td align="center"><em>depends on</em><br/>⬇️</td>
  </tr>
  <tr>
    <td>
      <strong>Service Layer (Middle)</strong> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <em>← Business Logic</em><br/>
      • <code>@injectable()</code> classes<br/>
      • Validation & business rules<br/>
      • Transaction orchestration
    </td>
  </tr>
  <tr>
    <td align="center"><em>depends on</em><br/>⬇️</td>
  </tr>
  <tr>
    <td>
      <strong>Database Layer (Core)</strong> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; <em>← Data Models</em><br/>
      • <code>@Entity()</code> declarations<br/>
      • TypeORM relationships<br/>
      • Pure domain objects
    </td>
  </tr>
</table>

---

## AI-Powered Development

MangoJS includes a comprehensive handbook optimized for AI assistants, shipped in the package. The entry point is `node_modules/@theunionsquare/mangojs-core/handbook/index.context.md`:

```prompt
Start a mangojs application using the handbook
```

The handbook provides:

- Code templates for common patterns
- Best practices and conventions
- Step-by-step tutorials
- Architecture guidelines

---

## Project Structure

```
your-app/
├── src/
│   ├── db/
│   │   └── models/          # TypeORM entities
│   ├── routes/
│   │   └── v1/              # Versioned controllers
│   ├── services/            # Business logic
│   ├── types/               # TypeScript definitions
│   └── inversify.config.ts  # DI container setup
├── package.json
└── tsconfig.json
```

---

## Requirements

Node.js 22 or newer. Import `reflect-metadata` once, before any file that uses MangoJS decorators (`import "reflect-metadata";`). See the root README for the support policy.

## Supported databases

Connection factories exist for **PostgreSQL**, **CockroachDB** (both via TypeORM) and **MongoDB** (Mongoose, plus an embedded in-memory MongoDB for development). MySQL, SQLite and other databases have no factory and are not documented. The factories are currently covered by type checking only, not integration tests.

## Status

MangoJS is pre-1.0 (0.x): the public API may change between minor versions. The package is ESM-only (`"type": "module"`).

## When not to use MangoJS

- You need a CommonJS build or a non-ESM toolchain.
- You need an HTTP layer other than Express, or a database without a factory here (see supported databases above).
- You need a stable, frozen API today: the 0.x line still introduces breaking changes.
- You need published benchmark numbers: none are claimed, routing is Express's.

## Documentation

- [Quick Start Tutorial](https://mangojs.tech/docs/quick-start)
- [API Reference](https://mangojs.tech/docs/api)
- [Architecture Guide](https://mangojs.tech/docs/architecture)
- [Best Practices](https://mangojs.tech/docs/best-practices)

---

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

## License

MIT

---

<p align="center">
  <a href="https://mangojs.tech">mangojs.tech</a> &nbsp;•&nbsp;
  <a href="https://github.com/theunionsquare/mangojs">GitHub</a>
</p>
