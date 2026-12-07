import "reflect-metadata";
import { afterEach, beforeEach, describe, test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { Authentication, Container, Decorators, INVERSITY_TYPES, Middlewares } from "../../../dist/index.js";

const { ContainerBuilder, ContainerRegistry } = Container;
const { AuthConfig } = Decorators.auth;
const SECRET = "s3cr3t-token-value";

const SRC = fileURLToPath(new URL("../../../src", import.meta.url));

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return path.endsWith(".ts") && !path.endsWith(".test.ts") ? [path] : [];
  });
}

test("library code does not call console.*", () => {
  const offenders: string[] = [];
  for (const file of sourceFiles(SRC)) {
    readFileSync(file, "utf8").split("\n").forEach((line, i) => {
      const code = line.trim();
      if (code.startsWith("*") || code.startsWith("//") || code.startsWith("/*")) return;
      if (/\bconsole\.(log|info|warn|error|debug|trace|table)\b/.test(code)) {
        offenders.push(`${file.slice(SRC.length + 1)}:${i + 1}`);
      }
    });
  }
  assert.deepEqual(offenders, []);
});

describe("auth logging goes through the container logger without auth data", () => {
  let logs: string[];
  let consoleCalls: number;
  const original = { log: console.log, warn: console.warn, error: console.error, info: console.info };

  beforeEach(() => {
    logs = [];
    consoleCalls = 0;
    for (const k of Object.keys(original) as (keyof typeof original)[]) {
      console[k] = () => { consoleCalls += 1; };
    }
    const record = (level: string) => (msg: string, ...args: unknown[]) =>
      logs.push(`${level} ${msg} ${args.map((a) => JSON.stringify(a)).join(" ")}`);
    ContainerBuilder.create()
      .bind(INVERSITY_TYPES.LoggerFactory)
      .toValue({
        getLogger: () => ({ info: record("info"), debug: record("debug"), warn: record("warn"), error: record("error") }),
      } as any)
      .build();
  });

  afterEach(() => {
    Object.assign(console, original);
    AuthConfig.reset();
    ContainerRegistry.reset();
  });

  test("trackUnauthorized never prints req.authContext; a throwing tracker is logged by class only", async () => {
    AuthConfig.configure({
      onUnauthorized: () => {
        throw new Error(`tracker failed for ${SECRET}`);
      },
    });
    const req = { authContext: { isAuthenticated: true, token: SECRET, user: { email: SECRET } } } as any;
    AuthConfig.trackUnauthorized(req, new Decorators.auth.AuthorizationError("denied", {
      required: "x", actual: "y", failedValidator: "z",
    }));
    assert.equal(consoleCalls, 0);
    assert.ok(logs.some((l) => l.includes("onUnauthorized tracker threw: Error")), logs.join("\n"));
    assert.ok(!logs.join("\n").includes(SECRET), logs.join("\n"));
  });

  test("AuthConfig.configure logs option names, not values", () => {
    AuthConfig.configure({ userObjectPath: SECRET });
    assert.equal(consoleCalls, 0);
    assert.ok(!logs.join("\n").includes(SECRET), logs.join("\n"));
  });

  test("middlewareAuthContext logs a failed authentication without the error message", async () => {
    ContainerRegistry.getDefault()
      .getRawContainer()
      .bind(INVERSITY_TYPES.AuthStrategyRegistry)
      .toConstantValue({
        async authenticate() {
          throw new Authentication.AuthenticationError(`bad token ${SECRET}`, "TOKEN_INVALID");
        },
      });
    const req = { headers: {} } as any;
    await new Promise<void>((resolve) => Middlewares.userInfo.middlewareAuthContext(req, {} as any, () => resolve()));
    assert.equal(req.authContext.isAuthenticated, false);
    assert.equal(consoleCalls, 0);
    assert.ok(logs.some((l) => l.includes("AuthenticationError(TOKEN_INVALID)")), logs.join("\n"));
    assert.ok(!logs.join("\n").includes(SECRET), logs.join("\n"));
  });
});
