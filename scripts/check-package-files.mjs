#!/usr/bin/env node
// Guards against files that exist locally but were never committed (e.g. swallowed by .gitignore, #84).
// For every workspace package: each file referenced by bin/main/exports must exist (build output under
// dist/ is exempt), and a `node --test <glob>` test script must match at least one test file.
import { readdirSync, readFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const problems = [];

function* refs(v) {
  if (typeof v === "string") yield v;
  else if (v && typeof v === "object") for (const x of Object.values(v)) yield* refs(x);
}

for (const name of readdirSync(join(root, "packages"))) {
  const dir = join(root, "packages", name);
  const pj = join(dir, "package.json");
  if (!existsSync(pj)) continue;
  const pkg = JSON.parse(readFileSync(pj, "utf8"));
  for (const ref of [...refs(pkg.bin), ...refs(pkg.main), ...refs(pkg.exports)]) {
    if (!ref.startsWith("./") || ref.startsWith("./dist/") || ref.includes("*")) continue;
    if (!existsSync(join(dir, ref))) problems.push(`${name}: ${ref} is referenced by package.json but missing`);
  }
  const m = /node (?:--[\w-]+(?:=\S+)? )*--test\s+(.+)$/.exec(pkg.scripts?.test ?? "");
  if (m) {
    for (const raw of m[1].split(/\s+/)) {
      const g = raw.replace(/^['"]|['"]$/g, "");
      const pat = g.replace(/^.*\//, "");
      const re = new RegExp("^" + pat.replace(/\./g, "\\.").replace(/\*/g, ".*") + "$");
      const base = join(dir, g.split("/**")[0].replace(/\/[^/]*\*[^/]*$/, ""));
      const recursive = g.includes("**");
      const found = (d) =>
        existsSync(d) && statSync(d).isDirectory() &&
        readdirSync(d).some((f) => {
          const p = join(d, f);
          return statSync(p).isDirectory() ? recursive && f !== "node_modules" && found(p) : re.test(f);
        });
      if (!found(base)) problems.push(`${name}: test script glob '${g}' matches no files (tests missing or ignored)`);
    }
  }
}
if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log("check-package-files: OK");
