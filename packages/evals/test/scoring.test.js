import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { matches, layeringViolations } from "../run.mjs";

test("matches reports status, json and array-length mismatches", () => {
  const check = { status: 200, json: { ok: true, page: 2 }, arrayLength: { data: 2 } };
  assert.equal(matches(check, 200, { ok: true, page: 2, data: [1, 2] }), null);
  assert.match(matches(check, 500, {}), /status 500/);
  assert.match(matches(check, 200, { ok: true, page: 1, data: [1, 2] }), /json\.page/);
  assert.match(matches(check, 200, { ok: true, page: 2, data: [1] }), /length/);
});

test("layeringViolations flags a controller that imports an entity", () => {
  const root = mkdtempSync(join(tmpdir(), "ev-"));
  mkdirSync(join(root, "src/routes"), { recursive: true });
  mkdirSync(join(root, "src/db"), { recursive: true });
  writeFileSync(join(root, "src/db/item.entity.ts"), "export class Item {}");
  writeFileSync(join(root, "src/routes/item.controller.ts"), 'import { Item } from "../db/item.entity.js";');
  assert.equal(layeringViolations(root).length, 1);
});

test("every task has a prompt, a check and a reference solution", async () => {
  const { readdirSync, existsSync, readFileSync } = await import("node:fs");
  const dir = new URL("../tasks/", import.meta.url).pathname;
  for (const t of readdirSync(dir)) {
    const task = JSON.parse(readFileSync(join(dir, t, "task.json"), "utf8"));
    assert.equal(task.id, t);
    assert.ok(task.prompt && task.check?.path && task.check?.status);
    assert.ok(existsSync(join(dir, t, "solution/src")));
  }
});
