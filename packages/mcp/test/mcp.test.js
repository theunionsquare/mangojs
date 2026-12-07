import { test } from "node:test";
import assert from "node:assert/strict";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { InMemoryTransport } from "@modelcontextprotocol/sdk/inMemory.js";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { createServer, listTopics, scaffold, apiSurface, validateProject } from "../index.js";

async function connect() {
  const [a, b] = InMemoryTransport.createLinkedPair();
  await createServer().connect(b);
  const client = new Client({ name: "t", version: "1" });
  await client.connect(a);
  return client;
}

test("lists the tools", async () => {
  const { tools } = await (await connect()).listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ["get_api_surface", "get_handbook_topic", "list_handbook_topics", "scaffold", "validate_project"]);
});

test("handbook topics are served and unknown ones are errors", async () => {
  const c = await connect();
  assert.ok(listTopics().includes("index"));
  const ok = await c.callTool({ name: "get_handbook_topic", arguments: { topic: "index" } });
  assert.match(ok.content[0].text, /MangoJS/);
  const bad = await c.callTool({ name: "get_handbook_topic", arguments: { topic: "nope" } });
  assert.equal(bad.isError, true);
});

test("API surface comes from the manifest", () => {
  assert.equal(typeof apiSurface().topLevel.Controller, "string");
  assert.ok(apiSurface("Authentication").JWTStrategy);
  assert.equal(apiSurface("Nope"), null);
});

test("scaffold output respects the controller -> service -> entity layering", () => {
  const ctl = scaffold("controller", "order-item");
  assert.equal(ctl.path, "src/routes/v1/order-item.controller.ts");
  assert.match(ctl.code, /OrderItemService/);
  assert.doesNotMatch(ctl.code, /db\/models|typeorm/);
  assert.match(scaffold("entity", "order").code, /@Entity\(\)/);
});

test("validate_project flags a controller importing an entity", () => {
  const root = mkdtempSync(join(tmpdir(), "vp-"));
  mkdirSync(join(root, "src/routes"), { recursive: true });
  mkdirSync(join(root, "src/db/models"), { recursive: true });
  writeFileSync(join(root, "src/db/models/user.entity.ts"), "export class User {}");
  writeFileSync(join(root, "src/routes/user.controller.ts"), 'import { User } from "../db/models/user.entity.js";\n');
  const v = validateProject(root);
  assert.equal(v.length, 1);
  assert.equal(v[0].file, "src/routes/user.controller.ts");
  writeFileSync(join(root, "src/routes/user.controller.ts"), "export class C {}");
  assert.equal(validateProject(root).length, 0);
});

test("generated scaffolds pass validate_project", () => {
  const root = mkdtempSync(join(tmpdir(), "vp2-"));
  for (const k of ["controller", "service", "entity"]) {
    const { path, code } = scaffold(k, "order");
    mkdirSync(join(root, path, ".."), { recursive: true });
    writeFileSync(join(root, path), code);
  }
  assert.deepEqual(validateProject(root), []);
});
