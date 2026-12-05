#!/usr/bin/env node
// Type-checks handbook ```ts blocks that import from "@theunionsquare/mangojs-core" against the BUILT
// package (dist/index.d.ts) and reports API-misuse errors only: unknown exports/members (TS2305, TS2724,
// TS2339, TS2551), wrong argument counts (TS2554, TS2555) and missing/extra properties on framework types
// are the signal; "Cannot find name" for the reader's own classes is expected in fragments and ignored.
// Ratchet: per-file counts live in scripts/handbook-types-baseline.json; lower it with --update-baseline.
// Requires `pnpm build` first.
import { readdirSync, readFileSync, statSync, writeFileSync, existsSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import ts from "typescript";

const root = fileURLToPath(new URL("..", import.meta.url));
const dts = join(root, "dist/index.d.ts");
if (!existsSync(dts)) {
  console.error("dist/index.d.ts missing: run `pnpm build` first");
  process.exit(2);
}
const SIGNAL = new Set([2305, 2724, 2339, 2551, 2554, 2555, 2345, 2353]);

function* walk(d) {
  for (const n of readdirSync(d)) {
    const p = join(d, n);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (n.endsWith(".md")) yield p;
  }
}

const blocks = [];
for (const file of walk(join(root, "handbook"))) {
  const lines = readFileSync(file, "utf8").split("\n");
  for (let i = 0; i < lines.length; i++) {
    if (!/^```(ts|typescript)\s*$/.test(lines[i])) continue;
    const start = i + 1;
    let end = start;
    while (end < lines.length && !lines[end].startsWith("```")) end++;
    const code = lines.slice(start, end).join("\n");
    const skip = (lines[i - 1] ?? "").includes("skip-types");
    i = end;
    if (!skip && /from\s+["']@theunionsquare\/mangojs-core["']/.test(code)) blocks.push({ file: relative(root, file), line: start + 1, code });
  }
}

const options = {
  target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleResolution: ts.ModuleResolutionKind.Bundler,
  strict: true, noEmit: true, skipLibCheck: true, experimentalDecorators: true, esModuleInterop: true, types: [],
  baseUrl: root, paths: { "@theunionsquare/mangojs-core": ["dist/index.d.ts"] },
};
const failures = [];
for (const [i, b] of blocks.entries()) {
  const name = join(root, `.handbook-block-${i}.ts`);
  const host = ts.createCompilerHost(options);
  const orig = host.getSourceFile.bind(host);
  host.getSourceFile = (f, ...r) => (f === name ? ts.createSourceFile(f, b.code, options.target, true) : orig(f, ...r));
  const origExists = host.fileExists.bind(host);
  host.fileExists = (f) => f === name || origExists(f);
  const program = ts.createProgram([name], options, host);
  for (const d of ts.getPreEmitDiagnostics(program, program.getSourceFile(name))) {
    if (!SIGNAL.has(d.code)) continue;
    const { line } = d.file.getLineAndCharacterOfPosition(d.start ?? 0);
    failures.push(`${b.file}:${b.line + line}: TS${d.code} ${ts.flattenDiagnosticMessageText(d.messageText, " ").slice(0, 160)}`);
  }
}

const counts = {};
for (const f of failures) counts[f.split(":")[0]] = (counts[f.split(":")[0]] ?? 0) + 1;
const baselinePath = join(root, "scripts/handbook-types-baseline.json");
if (process.argv.includes("--list")) console.log(failures.join("\n"));
if (process.argv.includes("--update-baseline")) {
  writeFileSync(baselinePath, JSON.stringify(Object.fromEntries(Object.entries(counts).sort()), null, 2) + "\n");
  console.log(`baseline written: ${failures.length} API errors in ${Object.keys(counts).length} files`);
  process.exit(0);
}
const baseline = existsSync(baselinePath) ? JSON.parse(readFileSync(baselinePath, "utf8")) : {};
const worse = Object.entries(counts).filter(([f, n]) => n > (baseline[f] ?? 0));
console.log(`handbook typed blocks: ${blocks.length} checked, ${failures.length} API errors (baseline ${Object.values(baseline).reduce((a, b) => a + b, 0)})`);
if (worse.length) {
  for (const f of failures) if (worse.some(([w]) => f.startsWith(w + ":"))) console.error(f);
  process.exit(1);
}
