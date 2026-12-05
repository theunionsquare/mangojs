#!/usr/bin/env node
import { create } from "./index.js";
const dir = process.argv[2];
if (!dir) {
  console.error("Usage: npm create mangojs <project-dir>");
  process.exit(1);
}
try {
  const written = create(dir);
  console.log(`Created ${written.length} files in ${dir}\n\n  cd ${dir}\n  npm install\n  npm run build && npm start`);
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
