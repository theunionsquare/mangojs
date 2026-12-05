#!/usr/bin/env node
// Fails if CommonJS-only constructs appear in src/. The package is
// "type": "module", so `require`, `__dirname` and `__filename` are undefined
// at runtime in consumers (see issue #6).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const srcDir = join(root, "src");

// Known lazy requires that tsup inlines at build time (they work in dist but
// not when src is run directly). Remove entries as they are migrated.
const ALLOW = new Set([
  "src/core/decorators/auth/classHasUserType.decorator.ts",
  "src/core/decorators/auth/orAuth.decorator.ts",
]);

const PATTERN = /(?<![\w.$])require\s*\(|\b__dirname\b|\b__filename\b|\bmodule\.exports\b/;

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (/\.(ts|mts|js|mjs)$/.test(name) && !/\.d\.ts$/.test(name)) yield p;
  }
}

const hits = [];
for (const file of walk(srcDir)) {
  const rel = relative(root, file);
  if (ALLOW.has(rel)) continue;
  readFileSync(file, "utf8")
    .split("\n")
    .forEach((line, i) => {
      const code = line.replace(/\/\/.*$/, "").trim();
      if (code.startsWith("*") || code.startsWith("/*")) return; // doc comments
      if (PATTERN.test(code)) hits.push(`${rel}:${i + 1}: ${line.trim()}`);
    });
}

if (hits.length) {
  console.error("CommonJS-only constructs found in ESM source:\n" + hits.join("\n"));
  process.exit(1);
}
console.log("check-esm: OK");
