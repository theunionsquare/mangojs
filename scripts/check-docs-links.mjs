#!/usr/bin/env node
// Usage: node scripts/check-docs-links.mjs <docusaurus-build-log>
// Fails if the docs build log reports broken links on pages of the current (unversioned) docs.
// Frozen versioned snapshots (/docs/docs/0.x...) are ignored.
import { readFileSync } from "node:fs";
const log = readFileSync(process.argv[2], "utf8");
const bad = log.split("\n").filter((l) => /Broken link on source page path = \/docs\/docs\/(handbook|api)/.test(l));
if (bad.length) {
  console.error("Broken links in current docs:\n" + bad.join("\n"));
  process.exit(1);
}
console.log("check-docs-links: OK");
