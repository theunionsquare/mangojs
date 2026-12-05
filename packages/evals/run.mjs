#!/usr/bin/env node
// Usage: node run.mjs --assistant reference|cmd [--task <id>] [--out results.json]
//   reference : apply each task's reference solution (self-test of the harness; expect 100%)
//   cmd       : run $EVAL_ASSISTANT_CMD in the generated project with the task prompt in $EVAL_PROMPT
//               (e.g. a headless assistant CLI); optionally EVAL_WITHOUT_HANDBOOK=1 hides the handbook
// Score per task: compiles (tsc strict) + layering (0 violations) + behaviour (HTTP check). Pass = all three.
import { execFileSync, spawn } from "node:child_process";
import { cpSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync, existsSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { create } from "create-mangojs";
import { checkSource } from "@theunionsquare/eslint-plugin-mangojs";

const here = fileURLToPath(new URL(".", import.meta.url));
const args = process.argv.slice(2);
const opt = (n, d) => (args.includes(n) ? args[args.indexOf(n) + 1] : d);
const assistant = opt("--assistant", "reference");
const only = opt("--task");
const outFile = opt("--out");
const sh = (cmd, a, cwd, env) => execFileSync(cmd, a, { cwd, env: { ...process.env, ...env }, stdio: ["ignore", "pipe", "pipe"], encoding: "utf8" });

function* walk(d) {
  for (const n of readdirSync(d)) {
    if (n === "node_modules" || n === "dist") continue;
    const p = join(d, n);
    if (statSync(p).isDirectory()) yield* walk(p);
    else yield p;
  }
}

export function layeringViolations(root) {
  const out = [];
  for (const p of walk(join(root, "src"))) {
    if (!p.endsWith(".ts")) continue;
    for (const v of checkSource("/" + relative(root, p).replaceAll("\\", "/"), readFileSync(p, "utf8"))) out.push(v);
  }
  return out;
}

export function matches(check, status, body) {
  if (status !== check.status) return `status ${status} !== ${check.status}`;
  for (const [k, v] of Object.entries(check.json ?? {})) if (body?.[k] !== v) return `json.${k} = ${JSON.stringify(body?.[k])}, expected ${JSON.stringify(v)}`;
  for (const [k, n] of Object.entries(check.arrayLength ?? {})) if (!Array.isArray(body?.[k]) || body[k].length !== n) return `json.${k} length !== ${n}`;
  return null;
}

async function runTask(task, tarball, workRoot) {
  const dir = join(workRoot, task.id);
  create(dir, "eval-app");
  const pkgPath = join(dir, "package.json");
  writeFileSync(pkgPath, readFileSync(pkgPath, "utf8").replace('"^0.5.0"', JSON.stringify("file:" + tarball)));
  sh("npm", ["install", "--no-audit", "--no-fund"], dir);
  if (assistant === "reference") cpSync(join(here, "tasks", task.id, "solution"), dir, { recursive: true });
  else sh("sh", ["-c", process.env.EVAL_ASSISTANT_CMD], dir, { EVAL_PROMPT: task.prompt });

  const res = { id: task.id, compiles: false, layering: false, behaviour: false, detail: "" };
  try {
    sh("npx", ["tsc"], dir);
    res.compiles = true;
  } catch (e) {
    res.detail = "tsc: " + String(e.stdout || e.message).split("\n").slice(0, 3).join(" | ");
    return res;
  }
  const v = layeringViolations(dir);
  res.layering = v.length === 0;
  if (v.length) res.detail = "layering: " + v.map((x) => `${x.from}->${x.to} ${x.spec}`).join(", ");

  const port = 3100 + Math.floor(Math.random() * 800);
  const child = spawn("node", ["dist/index.js"], { cwd: dir, env: { ...process.env, PORT: String(port) }, stdio: "ignore" });
  try {
    for (let i = 0; i < 50; i++) {
      try { await fetch(`http://127.0.0.1:${port}/`); break; } catch { await new Promise((r) => setTimeout(r, 100)); }
    }
    const init = { method: task.check.method };
    if (task.check.body !== undefined) Object.assign(init, { headers: { "content-type": "application/json" }, body: JSON.stringify(task.check.body) });
    const r = await fetch(`http://127.0.0.1:${port}${task.check.path}`, init);
    const body = await r.json().catch(() => null);
    const miss = matches(task.check, r.status, body);
    res.behaviour = miss === null;
    if (miss) res.detail += (res.detail ? "; " : "") + "behaviour: " + miss;
  } finally {
    child.kill();
  }
  return res;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const tasks = readdirSync(join(here, "tasks")).filter((t) => !only || t === only).map((t) => JSON.parse(readFileSync(join(here, "tasks", t, "task.json"), "utf8")));
  const work = mkdtempSync(join(tmpdir(), "mango-evals-"));
  try {
    const coreDir = join(here, "../core");
    sh("pnpm", ["pack", "--pack-destination", work], coreDir);
    const tarball = join(work, readdirSync(work).find((f) => f.endsWith(".tgz")));
    const results = [];
    for (const t of tasks) results.push(await runTask(t, tarball, work));
    const passed = results.filter((r) => r.compiles && r.layering && r.behaviour).length;
    const table = ["| Task | Compiles | Layering | Behaviour |", "|---|---|---|---|", ...results.map((r) => `| ${r.id} | ${r.compiles ? "yes" : "no"} | ${r.layering ? "yes" : "no"} | ${r.behaviour ? "yes" : "no"} |`)].join("\n");
    console.log(`${table}\n\nassistant=${assistant} passed ${passed}/${results.length}`);
    for (const r of results) if (r.detail) console.log(`${r.id}: ${r.detail}`);
    if (outFile) writeFileSync(outFile, JSON.stringify({ assistant, passed, total: results.length, results }, null, 2));
    process.exitCode = passed === results.length ? 0 : 1;
  } finally {
    rmSync(work, { recursive: true, force: true });
  }
}
