#!/usr/bin/env node
// Packs the package, installs the tarball into a clean ESM project and
// exercises code paths that broke under ESM (issue #6). Requires a prior build
// (`pnpm build`) and network access for npm install.
import { execFileSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const pkgDir = fileURLToPath(new URL("..", import.meta.url));
const work = mkdtempSync(join(tmpdir(), "mango-smoke-"));
const run = (cmd, args, cwd) =>
  execFileSync(cmd, args, { cwd, stdio: ["ignore", "pipe", "inherit"], encoding: "utf8" });

try {
  run("pnpm", ["pack", "--pack-destination", work], pkgDir);
  const tgz = readdirSync(work).find((f) => f.endsWith(".tgz"));
  if (!tgz) throw new Error("pnpm pack produced no tarball");

  const proj = join(work, "proj");
  run("mkdir", [proj], work);
  writeFileSync(join(proj, "package.json"), JSON.stringify({ type: "module", private: true }));
  run("npm", ["install", "--no-audit", "--no-fund", join(work, tgz), "reflect-metadata", "typescript", "@types/node", "@types/express"], proj);

  const exportKeys = Object.keys(
    JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8")).exports,
  );
  writeFileSync(
    join(proj, "smoke.mjs"),
    `const EXPORT_KEYS = ${JSON.stringify(exportKeys)};
import "reflect-metadata";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import http from "node:http";
import { Authentication, Builders, Queue, Scheduler } from "@theunionsquare/mangojs-core";

// Every key in package.json "exports" must resolve and import
for (const key of EXPORT_KEYS) {
  const spec = key === "." ? "@theunionsquare/mangojs-core" : "@theunionsquare/mangojs-core/" + key.slice(2);
  await import(spec);
}

// Premise of this test: none of the optional peers are installed, yet the root entry loaded
for (const peer of ["bullmq", "typeorm", "mongoose", "ioredis", "node-schedule", "swagger-ui-express"]) {
  assert.equal(existsSync("node_modules/" + peer), false, peer + " must not be installed");
}

// A minimal app starts and serves a request without any optional peer installed
{
  const built = await new Builders.ServerBuilder().expressUse((_q, r) => r.json({ ok: true })).build();
  const server = http.createServer(built.express.instance);
  await new Promise((res) => server.listen(0, res));
  try {
    const r = await fetch("http://127.0.0.1:" + server.address().port + "/");
    assert.deepEqual(await r.json(), { ok: true });
  } finally {
    server.close();
  }
}
// ...and asking for Swagger without swagger-ui-express fails with an install hint
await assert.rejects(
  () => new Builders.ServerBuilder().enableSwagger(true).setSwaggerSpec({ info: { title: "t", version: "1" } }).build(),
  /optional peer dependency 'swagger-ui-express'/,
);

// CommonJS consumers on Node >=22.12 can require() the ESM package
import { createRequire } from "node:module";
const cjs = createRequire(import.meta.url)("@theunionsquare/mangojs-core");
assert.equal(typeof cjs.Authentication.JWTStrategy, "function");

// bullmq is an optional peer: not installed here, so the root entry must load
// and queue features must fail with an actionable message
await assert.rejects(
  () => new Queue.QueueClient({ host: "localhost", port: 6379 }).addJob("q", "n", {}),
  /optional peer dependency 'bullmq'/,
);

// Every other optional peer also fails with an actionable message (checked through the cause chain)
const mentions = (peer) => (e) => {
  for (let x = e; x; x = x.cause) if (String(x.message).includes("optional peer dependency '" + peer + "'")) return true;
  throw e;
};
{
  const { Middlewares, DatabaseManager } = await import("@theunionsquare/mangojs-core");
  assert.throws(
    () => Middlewares.rateLimit.createRateLimiter({ windowMs: 1000, limit: 1, redis: { host: "127.0.0.1", port: 6379 } }),
    mentions("ioredis"),
  );
  const noop = () => {};
  const loggerFactory = { getLogger: () => ({ info: noop, debug: noop, warn: noop, error: noop }) };
  await assert.rejects(() => new DatabaseManager.MongooseDBManagerFactory("mongodb://127.0.0.1:1", "x", loggerFactory).getConnection(), mentions("mongoose"));
  await assert.rejects(() => new DatabaseManager.PostgresDBManagerFactory({ url: "postgres://u:p@127.0.0.1:1/x" }).getConnection(), mentions("typeorm"));
}

// JWTStrategy must construct and round-trip a token
const jwt = new Authentication.JWTStrategy({ secret: "s".repeat(32) });
const creds = await jwt.generateToken({ id: "1", userType: "user" });
assert.ok(creds.accessToken, "accessToken issued");
const user = await jwt.verifyToken(creds.accessToken);
assert.equal(user?.id, "1");

// ScheduleRegistry builds a TaskRunner (used __dirname before the fix)
new Scheduler.ScheduleRegistry();

// Worker entry referenced by TaskRunner must ship in the package
const worker = new URL(import.meta.resolve("@theunionsquare/mangojs-core")).pathname
  .replace(/[^/]+$/, "core/scheduler/task.worker.js");
assert.ok(existsSync(worker), "task.worker.js missing from package: " + worker);
console.log("smoke-packed: OK");
`,
  );
  // A TypeScript consumer must compile against the package without any optional peer and
  // without skipLibCheck: the published .d.ts files must not leak peer types (#57)
  writeFileSync(
    join(proj, "tsconfig.json"),
    JSON.stringify({
      compilerOptions: { target: "ES2022", module: "NodeNext", moduleResolution: "NodeNext", strict: true, noEmit: true, skipLibCheck: false, types: ["node"], experimentalDecorators: true },
      files: ["consumer.ts"],
    }),
  );
  writeFileSync(
    join(proj, "consumer.ts"),
    `import "reflect-metadata";
import { Builders, Controller, Get, Authentication, Queue, Scheduler, Persistence, DatabaseManager } from "@theunionsquare/mangojs-core";
export const used = [Builders.ServerBuilder, Controller, Get, Authentication.JWTStrategy, Queue.QueueClient, Scheduler.ScheduleRegistry, Persistence, DatabaseManager];
`,
  );
  run("node", [join(proj, "node_modules/typescript/bin/tsc"), "-p", proj], proj);

  // Production dependency vulnerabilities fail the smoke test
  run("npm", ["audit", "--omit=dev", "--audit-level=moderate"], proj);
  const out = run("node", ["smoke.mjs"], proj);
  console.log(out.trim().split("\n").at(-1));

  // Phase 2: install every optional peer at its declared range; each must load and work
  const peers = JSON.parse(readFileSync(join(pkgDir, "package.json"), "utf8")).peerDependencies;
  run("npm", ["install", "--no-audit", "--no-fund", "--no-save", ...Object.entries(peers).map(([n, r]) => `${n}@${r}`)], proj);
  writeFileSync(
    join(proj, "peers.mjs"),
    `import "reflect-metadata";
import assert from "node:assert/strict";
import http from "node:http";
import { createRequire } from "node:module";
import { Builders, Queue, Middlewares, Scheduler, DatabaseManager } from "@theunionsquare/mangojs-core";
const req = createRequire(import.meta.url);
const formats = {};
for (const n of ["bullmq", "ioredis", "mongoose", "node-schedule", "swagger-ui-express"]) {
  assert.ok(req(n), n + " loads via require");
  formats[n] = "require ok, version " + req(n + "/package.json").version;
}
const typeorm = await import("typeorm");
assert.equal(typeof typeorm.DataSource, "function");
formats.typeorm = "import ok, version " + JSON.parse((await import("node:fs")).readFileSync("node_modules/typeorm/package.json", "utf8")).version;

// swagger-ui-express serves /docs/
const built = await new Builders.ServerBuilder().enableSwagger(true).setSwaggerSpec({ openapi: "3.0.0", info: { title: "t", version: "1" }, paths: {} }).build();
const server = http.createServer(built.express.instance);
await new Promise((r) => server.listen(0, r));
const res = await fetch("http://127.0.0.1:" + server.address().port + "/docs/");
server.close();
assert.equal(res.status, 200);

// node-schedule: registry constructs and a cron task can be created and cancelled
const schedule = req("node-schedule");
const job = schedule.scheduleJob("0 0 1 1 *", () => {});
assert.ok(job.nextInvocation());
job.cancel();

// bullmq / ioredis: constructing without connecting must not throw (lazy connect)
const { Queue: BQ } = req("bullmq");
const q = new BQ("smoke", { connection: { host: "127.0.0.1", port: 1, lazyConnect: true } });
q.on("error", () => {});
await q.close().catch(() => {});
console.log(JSON.stringify(formats));
console.log("smoke-peers: OK");
process.exit(0);
`,
  );
  console.log(run("node", ["peers.mjs"], proj).trim().split("\n").slice(-2).join("\n"));
} finally {
  rmSync(work, { recursive: true, force: true });
}
