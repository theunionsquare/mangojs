import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { create } from "../index.js";

const tmp = () => mkdtempSync(join(tmpdir(), "create-mangojs-"));

test("generates a layered project with assistant instruction files", () => {
  const dir = join(tmp(), "my-service");
  const written = create(dir);
  for (const f of ["package.json", "tsconfig.json", "src/index.ts", "src/routes/v1/hello.controller.ts", "src/services/hello.service.ts", "CLAUDE.md", "AGENTS.md", ".cursor/rules/mangojs.mdc"]) {
    assert.ok(written.includes(f), f);
  }
  const pkg = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  assert.equal(pkg.name, "my-service");
  assert.equal(pkg.type, "module");
  assert.match(readFileSync(join(dir, "CLAUDE.md"), "utf8"), /handbook\/index\.context\.md/);
});

test("generated controller depends on the service, never on an entity", () => {
  const dir = join(tmp(), "svc");
  create(dir);
  const ctl = readFileSync(join(dir, "src/routes/v1/hello.controller.ts"), "utf8");
  assert.match(ctl, /services\/hello\.service/);
  assert.doesNotMatch(ctl, /\/db\/|typeorm/);
});

test("rejects invalid names and non-empty directories", () => {
  assert.throws(() => create(join(tmp(), "Bad Name")), /Invalid project name/);
  const dir = join(tmp(), "full");
  mkdirSync(dir);
  writeFileSync(join(dir, "x"), "1");
  assert.throws(() => create(dir), /not empty/);
});

import { generate, scaffold } from "../index.js";

test("generate writes a file once and refuses to overwrite", () => {
  const dir = tmp();
  assert.equal(generate(dir, "service", "order-item"), "src/services/order-item.service.ts");
  assert.match(readFileSync(join(dir, "src/services/order-item.service.ts"), "utf8"), /class OrderItemService/);
  assert.throws(() => generate(dir, "service", "order-item"), /already exists/);
});

test("worker scaffold uses @QueueWorker and unknown kinds throw", () => {
  assert.match(scaffold("worker", "video").code, /@QueueWorker\("video"/);
  assert.throws(() => scaffold("nope", "x"), /Unknown kind/);
});
