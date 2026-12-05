#!/usr/bin/env node
// Fails if unsupported marketing phrases return to the README, website, handbook or instructions (#55).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const targets = ["README.md", "ROADMAP.md", "packages/core/README.md", "packages/website/index.html", "packages/core/handbook", "packages/docs/docs/handbook", "instructions"];
const PATTERN = /production-ready|battle-tested|blazing|lightning[- ]fast|zero-config|~3\s?kb|<1ms|&lt;1ms|100%\s+typescript/i;

function* walk(p) {
  const st = statSync(p);
  if (!st.isDirectory()) return yield p;
  for (const n of readdirSync(p)) yield* walk(join(p, n));
}
const hits = [];
for (const t of targets) {
  for (const f of walk(join(root, t))) {
    if (!/\.(md|html)$/.test(f)) continue;
    readFileSync(f, "utf8").split("\n").forEach((l, i) => PATTERN.test(l) && hits.push(`${relative(root, f)}:${i + 1}: ${l.trim().slice(0, 120)}`));
  }
}
if (hits.length) { console.error("Unsupported claims found:\n" + hits.join("\n")); process.exit(1); }
console.log("check-claims: OK");
