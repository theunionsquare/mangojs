#!/usr/bin/env node
// Extracts ```ts / ```typescript blocks from handbook/**/*.context.md and fails on TypeScript
// syntax errors (blocks are fragments, so only syntax is checked, not types).
// Blocks containing "..." placeholders or marked `<!-- skip-check -->` on the previous line are skipped.
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("..", import.meta.url));
const dir = join(root, "handbook");

function* walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (n.endsWith(".md")) yield p;
  }
}

let blocks = 0, skipped = 0;
const failures = [];
const failingFences = new Map(); // file -> Set of fence line indexes (0-based)
for (const file of walk(dir)) {
  const lines = readFileSync(file, "utf8").split("\n");
  for (let i = 0; i < lines.length; i++) {
    const m = /^```(ts|typescript|tsx)\s*$/.exec(lines[i]);
    if (!m) continue;
    const start = i + 1;
    let end = start;
    while (end < lines.length && !lines[end].startsWith("```")) end++;
    const code = lines.slice(start, end).join("\n");
    const prev = lines[i - 1] ?? "";
    i = end;
    blocks++;
    if (prev.includes("skip-check") || /(^|[^.])\.\.\.(?!\.)/.test(code)) { skipped++; continue; }
    const opts = { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, experimentalDecorators: true, jsx: ts.JsxEmit.Preserve };
    const fileName = m[1] === "tsx" ? "x.tsx" : "x.ts";
    const run = (src) => ts.transpileModule(src, { reportDiagnostics: true, compilerOptions: opts, fileName }).diagnostics ?? [];
    let diags = run(code);
    // Documentation often shows class members without the class: accept those too.
    // ...or a bare object/array literal, e.g. an example response body.
    const fragments = [`class __Fragment {\n${code}\n}`, `const __v = (${code}\n);`, `const __v = [${code}\n];`];
    if (diags.length && fragments.some((f) => run(f).length === 0)) diags = [];
    if (diags.length) { if (!failingFences.has(file)) failingFences.set(file, new Set()); failingFences.get(file).add(start - 1); }
    for (const d of diags) {
      const { line } = d.file.getLineAndCharacterOfPosition(d.start ?? 0);
      failures.push(`${relative(root, file)}:${start + line + 1}: ${ts.flattenDiagnosticMessageText(d.messageText, " ")}`);
    }
  }
}
// Ratchet: existing syntax errors are recorded per file in a baseline; the check fails only when a
// file gets worse (or a new file has errors). Fix docs, then run with --update-baseline to lower it.
const counts = {};
for (const f of failures) {
  const file = f.split(":")[0];
  counts[file] = (counts[file] ?? 0) + 1;
}
const baselinePath = join(root, "scripts/handbook-code-baseline.json");
if (process.argv.includes("--annotate")) {
  // Insert `<!-- skip-check -->` before every failing block (for partial snippets); review the diff afterwards
  for (const [file, set] of failingFences) {
    const lines = readFileSync(file, "utf8").split("\n");
    for (const idx of [...set].sort((a, b) => b - a)) lines.splice(idx, 0, "<!-- skip-check -->");
    writeFileSync(file, lines.join("\n"));
  }
  console.log(`annotated ${[...failingFences.values()].reduce((n, s) => n + s.size, 0)} blocks`);
  process.exit(0);
}
if (process.argv.includes("--list")) console.log(failures.join("\n"));
if (process.argv.includes("--update-baseline")) {
  writeFileSync(baselinePath, JSON.stringify(Object.fromEntries(Object.entries(counts).sort()), null, 2) + "\n");
  console.log(`baseline written: ${failures.length} syntax errors in ${Object.keys(counts).length} files`);
  process.exit(0);
}
const baseline = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, "utf8")) : {};
const worse = Object.entries(counts).filter(([file, n]) => n > (baseline[file] ?? 0));
console.log(`handbook code blocks: ${blocks} checked, ${skipped} skipped, ${failures.length} syntax errors (baseline ${Object.values(baseline).reduce((a, b) => a + b, 0)})`);
if (worse.length) {
  console.error("New handbook syntax errors:\n" + failures.filter((f) => worse.some(([file]) => f.startsWith(file + ":"))).join("\n"));
  process.exit(1);
}
