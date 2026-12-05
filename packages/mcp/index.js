import { readFileSync, readdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, relative } from "node:path";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { checkSource } from "@theunionsquare/eslint-plugin-mangojs";
import { scaffold } from "create-mangojs";

const require = createRequire(import.meta.url);
// package.json is not in core's exports map: resolve the entry (dist/index.js) and go up one level
const corePkgDir = dirname(dirname(require.resolve("@theunionsquare/mangojs-core")));
const manifest = JSON.parse(readFileSync(join(corePkgDir, "mangojs.manifest.json"), "utf8"));
const handbookDir = join(corePkgDir, "handbook");

export function listTopics(dir = handbookDir) {
  const out = [];
  for (const n of readdirSync(dir)) {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) out.push(...listTopics(p));
    else if (n.endsWith(".context.md")) out.push(relative(handbookDir, p).replace(/\.context\.md$/, ""));
  }
  return out.sort();
}

export function readTopic(topic) {
  const topics = listTopics();
  if (!topics.includes(topic)) return null;
  return readFileSync(join(handbookDir, topic + ".context.md"), "utf8");
}

export function apiSurface(namespace) {
  if (!namespace) return { version: manifest.version, topLevel: manifest.exports.topLevel, namespaces: Object.keys(manifest.exports.namespaces), optionalPeers: manifest.optionalPeers };
  return manifest.exports.namespaces[namespace] ?? null;
}

export function validateProject(root) {
  const violations = [];
  const walk = (d) => {
    for (const n of readdirSync(d)) {
      if (n === "node_modules" || n === "dist" || n.startsWith(".")) continue;
      const p = join(d, n);
      if (statSync(p).isDirectory()) walk(p);
      else if (/\.(ts|js|mts|mjs)$/.test(n)) {
        const file = relative(root, p).replaceAll("\\", "/");
        for (const v of checkSource("/" + file, readFileSync(p, "utf8"))) violations.push({ file, ...v });
      }
    }
  };
  walk(root);
  return violations;
}

export { scaffold };

export function createServer() {
  const server = new McpServer({ name: "mangojs", version: "0.1.0" });
  const text = (t) => ({ content: [{ type: "text", text: t }] });
  server.tool("list_handbook_topics", "List handbook topic ids", {}, async () => text(listTopics().join("\n")));
  server.tool("get_handbook_topic", "Read a handbook topic (id from list_handbook_topics)", { topic: z.string() }, async ({ topic }) => {
    const body = readTopic(topic);
    return body ? text(body) : { isError: true, ...text(`Unknown topic '${topic}'. Use list_handbook_topics.`) };
  });
  server.tool("get_api_surface", "Public exports of @theunionsquare/mangojs-core; pass a namespace for its members", { namespace: z.string().optional() }, async ({ namespace }) => {
    const r = apiSurface(namespace);
    return r ? text(JSON.stringify(r, null, 2)) : { isError: true, ...text(`Unknown namespace '${namespace}'.`) };
  });
  server.tool("scaffold", "Generate a controller, service or entity that follows MangoJS conventions", { kind: z.enum(["controller", "service", "entity", "worker"]), name: z.string().min(1) }, async ({ kind, name }) => {
    const r = scaffold(kind, name);
    return text(`// ${r.path}\n${r.code}`);
  });
  server.tool("validate_project", "Check a project directory for Controllers -> Services -> Entities import violations", { path: z.string() }, async ({ path }) => {
    const v = validateProject(path);
    return text(v.length ? v.map((x) => `${x.file}: a ${x.from} must not import from the ${x.to} layer (${x.spec})`).join("\n") : "OK: no layering violations");
  });
  return server;
}
