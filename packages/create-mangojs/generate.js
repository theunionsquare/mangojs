#!/usr/bin/env node
import { generate } from "./index.js";
const [kind, name] = process.argv.slice(2);
if (!kind || !name) {
  console.error("Usage: mangojs-g <controller|service|entity|worker> <name>");
  process.exit(1);
}
try {
  console.log("Created " + generate(process.cwd(), kind, name));
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
