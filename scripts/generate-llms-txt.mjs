#!/usr/bin/env node
// Generates llms.txt (https://llmstxt.org) from instructions/index.md so assistants get a
// machine-readable index of the handbook. `--check` fails if the committed file is stale.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const RAW = "https://raw.githubusercontent.com/theunionsquare/mangojs/main/";
const src = readFileSync(join(root, "instructions/index.md"), "utf8");

const sections = src.split(/^## /m).slice(1).map((block) => {
  const [title, ...rest] = block.split("\n");
  const body = rest.join("\n");
  const description = /\*\*Description\*\*:\s*(.+)/.exec(body)?.[1]?.trim() ?? "";
  const links = [...body.matchAll(/^- Read: \[([^\]]+)\]\(([^)]+)\)\s*-?\s*(.*)$/gm)].map((m) => {
    const ref = m[2].replace(/^@theunionsquare\/mangojs-core\//, "packages/core/").replace(/^\.\//, "instructions/");
    return { ref, note: m[3].trim() };
  });
  return { title: title.trim(), description, links };
});

const errors = [];
let out = `# MangoJS

> MangoJS is a Node.js backend framework (TypeScript, ESM, Express, Inversify DI, onion architecture) with an AI-readable handbook. Each link below is a handbook page; read the one matching your task.

`;
for (const s of sections) {
  const links = s.links.filter((l) => {
    const ok = existsSync(join(root, l.ref));
    if (!ok) errors.push(`${s.title}: missing ${l.ref}`);
    return ok;
  });
  if (!links.length) continue;
  out += `## ${s.title}\n\n`;
  for (const l of links) out += `- [${l.ref.split("/").slice(-2).join("/")}](${RAW}${l.ref}): ${l.note || s.description}\n`;
  out += "\n";
}
if (errors.length) console.warn("Skipped missing targets:\n" + errors.join("\n"));

const file = join(root, "llms.txt");
if (process.argv.includes("--check")) {
  if (!existsSync(file) || readFileSync(file, "utf8") !== out) {
    console.error("llms.txt is stale: run `node scripts/generate-llms-txt.mjs`");
    process.exit(1);
  }
  console.log("llms.txt up to date");
} else {
  writeFileSync(file, out);
  console.log(`Wrote llms.txt (${sections.length} sections)`);
}
