import "reflect-metadata";
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { Persistence } from "../../../dist/index.js";

/**
 * Fake TypeORM EntityManager: `transaction()` mimics BEGIN / COMMIT / ROLLBACK
 * and hands the callback a distinct transactional manager.
 */
function createFakeDb() {
  const events: string[] = [];
  let txCount = 0;
  const root = {
    name: "root",
    async transaction(a: unknown, b?: unknown) {
      const [isolation, work] =
        typeof a === "function" ? [undefined, a as (em: unknown) => Promise<unknown>] : [a, b as (em: unknown) => Promise<unknown>];
      const id = ++txCount;
      events.push(isolation ? `BEGIN#${id} ${isolation}` : `BEGIN#${id}`);
      const txManager = { name: `tx#${id}` };
      try {
        const result = await work(txManager);
        events.push(`COMMIT#${id}`);
        return result;
      } catch (e) {
        events.push(`ROLLBACK#${id}`);
        throw e;
      }
    },
  };
  const factory = {
    dbConnection() {},
    async getConnection() {
      return root;
    },
    getStatus() {
      return true;
    },
  };
  return { events, root, factory };
}

const contexts = [
  ["PostgresPersistenceContext", Persistence.PostgresPersistenceContext],
  ["CockroachPersistenceContext", Persistence.CockroachPersistenceContext],
] as const;

for (const [name, Ctx] of contexts) {
  describe(`${name}.inTransaction`, () => {
    test("commits and returns the callback result, using a transactional manager", async () => {
      const { events, root, factory } = createFakeDb();
      const ctx = new Ctx(factory as any);
      let received: any;
      const result = await ctx.inTransaction(async (em: any) => {
        received = em;
        return 42;
      });
      assert.equal(result, 42);
      assert.notEqual(received, root);
      assert.equal(received.name, "tx#1");
      assert.deepEqual(events, ["BEGIN#1", "COMMIT#1"]);
    });

    test("rolls back and rethrows when the callback throws", async () => {
      const { events, factory } = createFakeDb();
      const ctx = new Ctx(factory as any);
      const boom = new Error("boom");
      await assert.rejects(
        ctx.inTransaction(async () => {
          throw boom;
        }),
        (e) => e === boom,
      );
      assert.deepEqual(events, ["BEGIN#1", "ROLLBACK#1"]);
    });

    test("forwards the isolation level", async () => {
      const { events, factory } = createFakeDb();
      const ctx = new Ctx(factory as any);
      await ctx.inTransaction(async () => undefined, { isolationLevel: "SERIALIZABLE" });
      assert.deepEqual(events, ["BEGIN#1 SERIALIZABLE", "COMMIT#1"]);
    });

    test("nested calls join the outer transaction", async () => {
      const { events, factory } = createFakeDb();
      const ctx = new Ctx(factory as any);
      const seen: string[] = [];
      await ctx.inTransaction(async (outer: any) => {
        seen.push(outer.name);
        await ctx.inTransaction(async (inner: any) => {
          seen.push(inner.name);
          await ctx.inTransaction(async (deepest: any) => {
            seen.push(deepest.name);
          });
        });
      });
      assert.deepEqual(seen, ["tx#1", "tx#1", "tx#1"]);
      assert.deepEqual(events, ["BEGIN#1", "COMMIT#1"]);
    });

    test("an error in a nested call rolls back the whole transaction", async () => {
      const { events, factory } = createFakeDb();
      const ctx = new Ctx(factory as any);
      await assert.rejects(
        ctx.inTransaction(async () => {
          await ctx.inTransaction(async () => {
            throw new Error("inner failure");
          });
        }),
        /inner failure/,
      );
      assert.deepEqual(events, ["BEGIN#1", "ROLLBACK#1"]);
    });

    test("concurrent top-level calls get separate transactions", async () => {
      const { events, factory } = createFakeDb();
      const ctx = new Ctx(factory as any);
      const names = await Promise.all([
        ctx.inTransaction(async (em: any) => {
          await new Promise((r) => setTimeout(r, 5));
          return em.name;
        }),
        ctx.inTransaction(async (em: any) => em.name),
      ]);
      assert.notEqual(names[0], names[1]);
      assert.equal(events.filter((e) => e.startsWith("BEGIN")).length, 2);
      assert.equal(events.filter((e) => e.startsWith("COMMIT")).length, 2);
    });

    test("a call after the transaction ended opens a new one", async () => {
      const { events, factory } = createFakeDb();
      const ctx = new Ctx(factory as any);
      await ctx.inTransaction(async () => undefined);
      await ctx.inTransaction(async () => undefined);
      assert.deepEqual(events, ["BEGIN#1", "COMMIT#1", "BEGIN#2", "COMMIT#2"]);
    });

    test("separate context instances do not share transactions", async () => {
      const a = createFakeDb();
      const b = createFakeDb();
      const ctxA = new Ctx(a.factory as any);
      const ctxB = new Ctx(b.factory as any);
      await ctxA.inTransaction(async () => {
        await ctxB.inTransaction(async () => undefined);
      });
      assert.deepEqual(a.events, ["BEGIN#1", "COMMIT#1"]);
      assert.deepEqual(b.events, ["BEGIN#1", "COMMIT#1"]);
    });
  });
}
