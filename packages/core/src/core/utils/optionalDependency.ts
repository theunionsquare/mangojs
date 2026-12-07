import { createRequire } from "node:module";

const nodeRequire = createRequire(import.meta.url);
const cache = new Map<string, unknown>();

/**
 * Load an optional peer dependency lazily (synchronously, CommonJS packages
 * only). Throws an actionable error when it is not installed.
 */
export function requireOptional<T>(packageName: string, feature: string): T {
  if (cache.has(packageName)) return cache.get(packageName) as T;
  try {
    const mod = nodeRequire(packageName) as T;
    cache.set(packageName, mod);
    return mod;
  } catch (e) {
    throw Object.assign(
      new Error(
        `${feature} requires the optional peer dependency '${packageName}'. Install it with: npm install ${packageName}`,
      ),
      { cause: e },
    );
  }
}
