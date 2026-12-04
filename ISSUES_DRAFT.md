# MangoJS review: draft issues

Each issue has: **Title**, **Labels**, **Context**, **Scope questions** (decide before picking up), **Tasks**, **Done when**.
Order is by severity. `core` = `packages/core` (`@theunionsquare/mangojs-core`).
Verified against the repo on 2026-12-04; corrections to the original review are noted inline.

Suggested milestones: `0.4.4` (hotfix), `0.5.0` (cleanup/breaking), `0.6.0` (modularity), `0.7-0.9` (AI differentiation), `1.0.0`.

---

## Critical

### 1. JWTStrategy throws under ESM because it uses `require`
**Labels:** `bug`, `critical`, `auth`, `milestone:0.4.4`

**Context**
`packages/core/src/core/auth/strategies/JWTStrategy.ts:17-22` loads `jsonwebtoken` with `require()` inside try/catch. The package is `"type": "module"`, so `require` is undefined, the error is swallowed, and `new JWTStrategy(...)` throws "requires 'jsonwebtoken' package" even though it is installed. Reproduced on Node 22. The comment says "optional peer dependency" but it is declared in `dependencies`.

**Scope questions**
- Keep `jsonwebtoken` a hard dependency (static import) or make it an optional peer (lazy `await import`)? Peer approach interacts with issue #5.
- Any other bare `require(` in `src`? (`grep -rn "require(" packages/core/src`)
- Should 0.4.3 be `npm deprecate`d with a pointer to 0.4.4?

**Tasks**
- Replace the try/require block with `import jwt from "jsonwebtoken"` and remove the null checks (or lazy import with a clear error).
- Audit all other modules for `require`, `__dirname`, `__filename`.
- Add a regression test that runs against the packed tarball (see #13).
- Publish 0.4.4 and deprecate 0.4.3.

**Done when**
`new JWTStrategy({ secret })` works from a clean ESM project installed from the packed tarball on Node 22 and 24, and the test fails if the bug is reintroduced.

---

## Security / dependencies

### 2. `npm audit`: 6 moderate vulnerabilities (passport, minimatch via typeorm)
**Labels:** `security`, `dependencies`, `milestone:0.4.4`

**Context**
`passport` is pinned to `"0.5"` (affected by GHSA-v923-w3x8-wh69, fixed in 0.6). `minimatch` is pulled in through `typeorm`.

**Scope questions**
- Passport is unused in `src` (see #3), so removal fixes it. Confirm no downstream consumer relies on it being transitively available.
- For minimatch: bump typeorm, or add `pnpm.overrides`? Does the fix exist in the typeorm range we allow?

**Tasks**
- Remove passport (via #3) or bump to a patched version.
- Update typeorm / add an override for minimatch.
- Add `pnpm audit --prod --audit-level=moderate` to CI (see #13).

**Done when**
`npm audit --omit=dev` on a fresh install of the published package reports 0 moderate-or-higher issues.

### 3. Unused and misplaced dependencies
**Labels:** `dependencies`, `cleanup`, `milestone:0.4.4`

**Context**
No import in `core/src` for: `passport`, `passport-google-oauth20`, `cookie-parser`, `cookie-session`, `dotenv`, `swagger-jsdoc`. `@types/jsonwebtoken` and `openapi-types` are in `dependencies` but are types only.
Correction to the original review: `reflect-metadata` **is** imported (`ApplicationExpress.ts`, `queueWorker.decorator.ts`) and correctly a dependency. No action needed beyond documenting that consumers' own decorator files need it loaded first.

**Scope questions**
- Do the generated `.d.ts` files reference `openapi-types` or `@types/jsonwebtoken`? If yes they stay in `dependencies` (or become peers).
- Are `axios`, `uuid`, `ioredis`, `console-table-printer` used? Verify with `knip`.
- Does any handbook page tell users these packages come bundled (e.g. dotenv, cookie-parser)? Update the docs if so.

**Tasks**
- Remove the six unused packages.
- Move type-only packages to `devDependencies` where the d.ts allows.
- Add `knip` (or `depcheck`) to CI.
- Add one sentence in the README/quick-start: "import `reflect-metadata` before decorators in your own files" if verified necessary.

**Done when**
`knip` reports no unused dependencies and `npm ls --prod --all | wc -l` has dropped; install size is recorded in the PR.

### 4. Two MongoDB stacks (direct `mongodb@^5` + Mongoose 8)
**Labels:** `dependencies`, `breaking`, `milestone:0.5.0`

**Context**
`mongodb@^5.9.2` is used only by `MongoDBEntityManagerFactory`, which is `@deprecated`. Mongoose 8 already ships its own driver.

**Scope questions**
- Delete `MongoDBEntityManagerFactory` (breaking) or keep for one more minor with a runtime warning?
- Is `EmbeddedMongoDBManagerFactory` using the native driver directly?

**Tasks**
- Remove the native factory and the `mongodb` dependency (ties into #12).
- Migration note in CHANGELOG.

**Done when**
Only one Mongo driver appears in `npm ls`.

### 5. Heavy integrations are hard dependencies (install footprint ~250 packages / 126 MB)
**Labels:** `architecture`, `dependencies`, `breaking`, `epic`, `milestone:0.6.0`

**Context**
TypeORM, Mongoose, BullMQ, ioredis, node-schedule, jsonwebtoken, swagger-ui all install for every user. `src/index.ts` re-exports everything, so importing `Controller` loads every integration at startup.

**Scope questions (decide first)**
- Option A: one package with subpath exports plus optional `peerDependencies` (`/typeorm`, `/mongoose`, `/queue`, `/scheduler`).
- Option B: separate packages (`-core`, `-typeorm`, `-mongoose`, `-queue`, `-scheduler`, `-auth-jwt`) in the existing pnpm workspace.
- Which split do we ship first? Suggest: queue and mongoose (least coupled), then typeorm.
- Does the DI container or `ApplicationExpress` import any of these directly? That coupling has to be cut first.

**Tasks**
- Map import graph: which core files import typeorm/mongoose/bullmq.
- Remove heavy re-exports from the root barrel.
- Mark the libraries as optional peers (`peerDependenciesMeta`) or move to adapter packages.
- Lazy `await import()` inside each feature's start path with a clear "install X" error.
- CI check: install core alone (without peers) and import the root entry; it must start.
- Record before/after `npm install` size and package count.

**Done when**
A minimal app (Controller + Service only) installs with a documented, much smaller footprint and starts without TypeORM, Mongoose or BullMQ installed.

---

## Accuracy of claims

### 6. README claims `~3kb core`, `1ms routing`, `100% strict TypeScript` without evidence
**Labels:** `docs`, `credibility`, `milestone:0.4.4`

**Context**
`README.md:57` and `packages/core/README.md:15,39`. The size claim contradicts the actual output (dist 2.2 MB / 405 files); routing is Express's.

**Scope questions**
- Do we want any performance claim? If yes, a reproducible `autocannon` script comparing Express/Fastify/Nest is required.
- Is `strict: true` set in `tsconfig.json`? Verify before keeping any "strict" wording.
- Generate one README from the other to avoid drift?

**Tasks**
- Delete `~3kb`, `1ms`. Reword to "Written in TypeScript (strict mode), ships `.d.ts`" once verified.
- Add `size-limit` in CI if a size number is kept.
- Add "Requirements" (Node version, ESM-only) and "Status: 0.x, API may change".
- Add a "When not to use MangoJS" section.
- Verify or remove the `mangojs.tech` docs links.

**Done when**
Every quantitative claim in both READMEs links to a script or CI output that reproduces it.

### 7. "Database Agnostic" claim vs. actual support
**Labels:** `docs`, `credibility`, `milestone:0.4.4`

**Context**
Managers exist for PostgreSQL, CockroachDB, MongoDB (Mongoose, embedded). Root README line 58 and core README line 40.

**Scope questions**
- Is generic TypeORM wiring documented for other databases (MySQL, SQLite)? If not, don't imply it.

**Tasks**
- Reword to list supported databases explicitly.
- Optional: add a documented "bring your own TypeORM DataSource" path.

**Done when**
The README lists exactly the databases with a factory and tests.

---

## Compatibility / packaging

### 8. `engines.node` is `>=23.0.0` (non-LTS, EOL)
**Labels:** `packaging`, `compat`, `milestone:0.5.0`

**Context**
Both `package.json` files. Only the test script depends on `--experimental-strip-types`.

**Scope questions**
- Minimum: Node 22 (safest) or 20.19+? Node 20 is at or near EOL.
- Does any source use Node 23+-only API?
- Does the test script still work on 22 (type stripping default from 22.18)?

**Tasks**
- Set `engines.node` to `>=22` (or chosen floor), root and core.
- CI matrix on 22 and 24.
- Document the support policy (see #14/#20).

**Done when**
CI is green on the supported matrix and `npm install` on Node 22 shows no engine warning.

### 9. ESM-only output, no CJS build
**Labels:** `packaging`, `decision`, `milestone:0.5.0`

**Context**
tsup is configured `format: ['esm']`. Node >=20.19/22.12 can `require()` ESM.

**Scope questions**
- Is ESM-only acceptable for the target audience? Is there any known CJS consumer?
- If CJS is added: dual-package hazard with decorators/DI metadata (two module instances would break Inversify container identity). Worth the risk?

**Tasks**
- Decide and document in the README.
- Fix `exports` ordering: put `types` first in each condition.
- Add `publint` and `@arethetypeswrong/cli` to CI.
- Remove tsup entries that exist only for legacy tests from the published surface.

**Done when**
`attw` and `publint` pass and the README states the module-format policy.

### 10. `publishConfig.registry` inconsistent (GitHub Packages vs npmjs)
**Labels:** `packaging`, `release`, `milestone:0.4.4`

**Context**
`packages/core/package.json` points to npmjs; root `package.json` points to `npm.pkg.github.com`; latest commit "publish to public npm alongside private GitHub Packages".

**Scope questions**
- Is there a private GitHub Packages consumer that still needs the scoped package? If not, drop it.
- Publish from CI with provenance?

**Tasks**
- Pick a single registry (or document dual publish explicitly).
- Add `"provenance": true`; publish from a tag-triggered workflow.
- Update `scripts/release.js` accordingly.

**Done when**
One documented publish path; npm shows a provenance badge.

### 11. Config read from globals inside factories (`MONGODB_CONNECTION_STRING`)
**Labels:** `design`, `breaking`, `milestone:0.5.0`

**Context**
`MongoDBEntityManagerFactory.ts:15,21` reads `process.env` directly. Correction: the constructor does check for `undefined` and throws, so the `"undefined"` interpolation in the field initializer is harmless; the issue is design, not a crash. That class is also `@deprecated`.
Check the other factories (Mongoose, Postgres, Cockroach, Embedded) for the same pattern.

**Scope questions**
- Options object for every factory, with an optional `fromEnv()` helper? Or a central `ConfigService` bound in DI?
- Keep backward-compatible env defaults for one minor?

**Tasks**
- Grep `process.env` across `core/src`; list each read.
- Introduce typed options; move env reading to one explicit place.
- Remove the Mongo native factory (#4, #12).

**Done when**
No `process.env` reads inside factory constructors; factories are testable without setting env vars.

---

## Maturity / API hygiene

### 12. Remove `@deprecated` exports before 1.0
**Labels:** `breaking`, `cleanup`, `milestone:0.5.0`

**Context**
`@deprecated` appears in ~20 files, including: `Databases`, `Mappers`, `PersistenceContext2`, `INVERSITY_TYPES` (typo), `BaseRepository`, `MongoDBEntityManagerFactory`, Request/Response aliases, `types/v1`, email provider.

**Scope questions**
- Is anything used by the docs, website or examples in this monorepo? (`packages/docs`, `packages/website`)
- Any item with no replacement yet? Provide one first.

**Tasks**
- Build the list from `grep -rn "@deprecated" packages/core/src`.
- Remove each, update the handbook and docs.
- Write migration notes in CHANGELOG.

**Done when**
No `@deprecated` symbol remains in the public barrel; migration table published with 0.5.0.

### 13. No CI for the library, no coverage, no changelog, no smoke test
**Labels:** `ci`, `testing`, `milestone:0.4.4`

**Context**
Correction: 6 test files and a `test` script exist (not published, which is fine). The only workflow is `deploy.yml` (website). Nothing builds or tests the library on push.

**Scope questions**
- Coverage threshold to start with? (Suggest a gate on core paths rather than a global number.)
- Smoke test location: `packages/core/test/smoke/`.

**Tasks**
- Add `ci.yml`: matrix Node 22/24; install, build, typecheck, test.
- Packed-tarball smoke test: `npm pack`, install into a clean temp project, `import` every key in `exports`, construct `JWTStrategy`.
- Add `publint`, `attw`, `knip`, `pnpm audit` steps.
- Add coverage reporting.
- Add `CHANGELOG.md` (generated by release-it with Conventional Commits).

**Done when**
A PR that reintroduces `require` in ESM fails CI.

### 14. Release process: 0.0.0-stage to 0.4.3 in 4 minutes, no release notes
**Labels:** `release`, `process`, `milestone:0.4.4`

**Context**
Rapid-fire publishing without notes. Root has `release-it` and `scripts/release.js`.

**Scope questions**
- Conventional Commits enforcement (commitlint) or manual?
- Pre-release channel (`next` dist-tag) before `latest`?

**Tasks**
- Publish to `next`, promote to `latest` only after CI smoke passes.
- GitHub Release notes generated from the changelog.
- Document the release procedure in `CONTRIBUTING.md`.

**Done when**
Every published version has release notes and a green CI run behind it.

---

## Strategy / roadmap (epics; scope separately)

### 15. [Epic] AI-first differentiation vs NestJS
**Labels:** `epic`, `ai`, `strategy`, `milestone:0.7-0.8`

**Scope questions**
- Which assistants do we target first (Claude Code, Cursor, Codex)?
- Who maintains eval tasks and how often do we re-run them?

**Child issues to create after scoping**
- 15a. **Eval suite:** 20-30 tasks, with/without handbook, scored by `tsc` + tests + lint; NestJS as baseline; publish results.
- 15b. **Machine-readable specs:** generate `llms.txt` and `mangojs.manifest.json` from source at build time.
- 15c. **Handbook compile check:** extract code blocks from `handbook/**/*.context.md` and typecheck in CI.
- 15d. **`create-mangojs` + generators:** `g controller|service|entity|worker`; emit `CLAUDE.md`, `AGENTS.md`, `.cursor/rules`.
- 15e. **MCP server:** `get_decorator_docs`, `scaffold`, `validate_project`.
- 15f. **Architecture linter:** ESLint plugin enforcing onion layering.

**Done when**
Published benchmark shows measurable pass-rate gain with the handbook.

### 16. [Epic] Path to 1.0
**Labels:** `epic`, `roadmap`, `milestone:1.0.0`

**Scope questions**
- Semver and deprecation policy wording (suggest: deprecate for at least one minor with runtime warning).
- Node support policy (each active LTS; drop at EOL in a minor).
- What counts as "production proof" (number of real services)?

**Tasks**
- Roadmap by release: 0.4.4 hotfix, 0.5 cleanup, 0.6 modularity, 0.7 generators/specs, 0.8 MCP/evals/benchmarks, 0.9 docs + `SECURITY.md` + RC freeze, 1.0.
- Reproducible benchmark script and published results.
- Docs site verified and versioned.
- `SECURITY.md`, `CONTRIBUTING.md`, supported-versions table in the README.

**Done when**
1.0 checklist is complete and API freeze held for one RC cycle.

---

## Suggested pick-up order
1 -> 2/3/10/6/7/13/14 (all 0.4.4) -> 8/9/11/12/4 (0.5.0) -> 5 (0.6.0) -> 15 -> 16
