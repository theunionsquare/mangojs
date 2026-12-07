import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import { DatabaseManager } from "../../../dist/index.js";

const SECRET = "Sup3rS3cret";

function captureLogger() {
  const lines: string[] = [];
  const record = (...args: unknown[]) => lines.push(args.map((a) => (typeof a === "string" ? a : JSON.stringify(a))).join(" "));
  const logger = { info: record, debug: record, warn: record, error: record };
  return { lines, logger, factory: { getLogger: () => logger } };
}

function assertNoSecret(where: string, text: string) {
  assert.ok(!text.includes(SECRET), `password leaked in ${where}: ${text}`);
}

test("Mongoose factory: constructor log, connect log and ConnectionError are redacted", async () => {
  const { lines, factory } = captureLogger();
  // Malformed host makes the driver fail immediately, no server needed.
  const f = new DatabaseManager.MongooseDBManagerFactory(`mongodb://root:${SECRET}@:1`, "app", factory as any);
  const err = await f.getConnection().then(
    () => assert.fail("expected connection to fail"),
    (e: Error) => e,
  );
  assert.equal(err.name, "DATABASE CONNECTION ERROR");
  assertNoSecret("error message", err.message);
  assert.match(err.message, /root:\*\*\*@/);
  assert.ok(lines.length >= 2, "expected constructor and connect logs");
  for (const line of lines) assertNoSecret("log", line);
  assert.ok(lines.some((l) => l.includes("root:***@")));
});

for (const [name, Factory] of [
  ["Postgres", DatabaseManager.PostgresDBManagerFactory],
  ["Cockroach", DatabaseManager.CockRoachDBManagerFactory],
] as const) {
  test(`${name} factory: URL debug log and ConnectionError are redacted`, async () => {
    const { lines, logger } = captureLogger();
    // Port 1 on loopback refuses immediately, no server needed.
    const f = new Factory({ url: `postgres://app:${SECRET}@127.0.0.1:1/main?sslmode=disable` }, [], false, false);
    (f as any)._logger = logger;
    const err = await f.getConnection().then(
      () => assert.fail("expected connection to fail"),
      (e: Error) => e,
    );
    assertNoSecret("error message", err.message);
    assert.match(err.message, /app:\*\*\*@127\.0\.0\.1:1/);
    assert.ok(lines.some((l) => l.includes("app:***@127.0.0.1:1")), `expected a redacted URL log, got ${lines.join(" | ")}`);
    for (const line of lines) assertNoSecret("log", line);
  });
}
