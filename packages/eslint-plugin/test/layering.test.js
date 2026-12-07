import { test } from "node:test";
import assert from "node:assert/strict";
import { Linter } from "eslint";
import plugin from "../index.js";

const lint = (filename, code) =>
  new Linter().verify(code, [{ files: ["**/*.js"], plugins: { mangojs: plugin }, rules: { "mangojs/layering": "error" }, languageOptions: { sourceType: "module" } }], { filename });

test("controller importing an entity is reported", () => {
  const m = lint("src/routes/v1/user.controller.js", 'import { User } from "../../db/models/user.js";');
  assert.equal(m.length, 1);
  assert.match(m[0].message, /controller must not import from the entity layer/);
});

test("controller -> service and service -> entity are allowed", () => {
  assert.equal(lint("src/routes/v1/user.controller.js", 'import { S } from "../../services/user.service.js";').length, 0);
  assert.equal(lint("src/services/user.service.js", 'import { User } from "../db/models/user.js";').length, 0);
});

test("service importing a controller and entity importing a service are reported", () => {
  assert.equal(lint("src/services/user.service.js", 'import { C } from "../routes/v1/user.controller.js";').length, 1);
  assert.equal(lint("src/db/models/user.js", 'import { S } from "../../services/user.service.js";').length, 1);
});

test("package imports and unlayered files are ignored; re-exports are checked", () => {
  assert.equal(lint("src/routes/a.controller.js", 'import x from "typeorm";').length, 0);
  assert.equal(lint("src/util/helper.js", 'import { User } from "../db/models/user.js";').length, 0);
  assert.equal(lint("src/routes/a.controller.js", 'export * from "../db/models/user.js";').length, 1);
});
