import type { RedisConfig } from "./types.js";

/**
 * Turn a {@link RedisConfig} into ioredis options (also accepted by BullMQ's
 * `connection`). Precedence: `url` < explicit fields < `options`.
 *
 * - `url`: `redis://[user:pass@]host[:port][/db]`; `rediss://` enables TLS.
 * - `tls`: `true` (or `{ ca, servername, ... }`) enables TLS; `false` disables
 *   it even for `rediss://`.
 *
 * @internal
 */
export function toIORedisOptions(config: RedisConfig): Record<string, unknown> {
  const out: Record<string, unknown> = {};

  if (config.url) {
    let u: URL;
    try {
      u = new URL(config.url);
    } catch {
      // Never echo the URL: it can contain the password.
      throw new Error("Invalid Redis url (expected redis:// or rediss://)");
    }
    if (u.protocol !== "redis:" && u.protocol !== "rediss:") {
      throw new Error("Invalid Redis url (expected redis:// or rediss://)");
    }
    out.host = u.hostname;
    out.port = u.port ? Number(u.port) : 6379;
    if (u.username) out.username = decodeURIComponent(u.username);
    if (u.password) out.password = decodeURIComponent(u.password);
    const db = u.pathname.replace(/^\//, "");
    if (db) out.db = Number(db);
    if (u.protocol === "rediss:") out.tls = {};
  } else {
    out.host = config.host ?? "localhost";
    out.port = config.port ?? 6379;
  }

  if (config.url && config.host !== undefined) out.host = config.host;
  if (config.url && config.port !== undefined) out.port = config.port;
  if (config.username !== undefined) out.username = config.username;
  if (config.password !== undefined) out.password = config.password;
  if (config.db !== undefined) out.db = config.db;
  if (config.tls === false) delete out.tls;
  else if (config.tls === true) out.tls = out.tls ?? {};
  else if (config.tls) out.tls = config.tls;

  return { ...out, ...config.options };
}

/** Where a config points, for log lines: never includes credentials. @internal */
export function describeRedisTarget(config: RedisConfig): string {
  const o = toIORedisOptions({ ...config, options: undefined });
  return `${String(o.host)}:${String(o.port)}${o.tls ? " (TLS)" : ""}`;
}
