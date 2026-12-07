#!/usr/bin/env node
// Generates mangojs.manifest.json: a machine-readable description of the public API
// (namespaces and their exports), optional peers and entry points, built from dist/.
// `--check` fails when the committed file is stale. Requires a prior build.
import "reflect-metadata";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const mod = await import(pathToFileURL(join(root, "dist/index.js")).href);

const kind = (v) =>
  typeof v === "function" ? (/^class\s/.test(Function.prototype.toString.call(v)) ? "class" : "function")
  : v && typeof v === "object" ? "object" : typeof v;

const namespaces = {};
const topLevel = {};
for (const [name, value] of Object.entries(mod).sort(([a], [b]) => a.localeCompare(b))) {
  const isNamespace = value && typeof value === "object" && Object.keys(value).length > 0;
  if (isNamespace) {
    namespaces[name] = Object.fromEntries(
      Object.entries(value).sort(([a], [b]) => a.localeCompare(b)).map(([k, v]) => [k, kind(v)]),
    );
  } else topLevel[name] = kind(value);
}

const manifest = {
  name: pkg.name,
  version: pkg.version,
  module: "esm",
  engines: pkg.engines,
  entryPoints: Object.keys(pkg.exports),
  optionalPeers: Object.fromEntries(
    Object.entries(pkg.peerDependencies ?? {}).filter(([k]) => pkg.peerDependenciesMeta?.[k]?.optional),
  ),
  exports: { topLevel, namespaces },
};
const out = JSON.stringify(manifest, null, 2) + "\n";
const file = join(root, "mangojs.manifest.json");
if (process.argv.includes("--check")) {
  if (!existsSync(file) || readFileSync(file, "utf8") !== out) {
    console.error("mangojs.manifest.json is stale: run `pnpm manifest`");
    process.exit(1);
  }
  console.log("mangojs.manifest.json up to date");
} else {
  writeFileSync(file, out);
  console.log(`Wrote mangojs.manifest.json (${Object.keys(namespaces).length} namespaces)`);
}
