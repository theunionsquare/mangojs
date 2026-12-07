import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import { EventEmitter } from "node:events";
import { injectable } from "inversify";
import { Middlewares, Queue, QueueWorker } from "../../../dist/index.js";

const { toIORedisOptions, QueueClient, QueueManager } = Queue;

test("RedisConfig url: rediss:// enables TLS and carries user, password and db (#15)", () => {
  assert.deepEqual(toIORedisOptions({ url: "rediss://app:p%40ss@cache.example.com:6380/2" }), {
    host: "cache.example.com",
    port: 6380,
    username: "app",
    password: "p@ss",
    db: 2,
    tls: {},
  });
});

test("RedisConfig: explicit fields override the url; tls false disables it; options apply last", () => {
  assert.deepEqual(
    toIORedisOptions({
      url: "rediss://cache:6379",
      password: "explicit",
      tls: false,
      options: { connectTimeout: 5000 },
    }),
    { host: "cache", port: 6379, password: "explicit", connectTimeout: 5000 },
  );
  assert.deepEqual(toIORedisOptions({ host: "h", port: 1, tls: { servername: "h" } }), {
    host: "h",
    port: 1,
    tls: { servername: "h" },
  });
  assert.deepEqual(toIORedisOptions({}), { host: "localhost", port: 6379 });
});

test("an invalid Redis url is rejected without echoing it", () => {
  assert.throws(
    () => toIORedisOptions({ url: "http://user:hunter2@host" }),
    (e: Error) => !e.message.includes("hunter2"),
  );
});

/** QueueClient with a fake BullMQ queue injected for `name`. */
function clientWithFakeQueue(name: string, fake: object) {
  const client = new QueueClient({ host: "127.0.0.1", port: 1 });
  (client as any).queues.set(name, fake);
  return client;
}

test("addJob passes every BullMQ job option through (#16)", async () => {
  let seen: any;
  const client = clientWithFakeQueue("q", {
    async add(_name: string, _data: unknown, opts: unknown) { seen = opts; return { id: "1" }; },
  });
  const opts = {
    attempts: 3,
    removeOnComplete: { age: 3600, count: 100 },
    deduplication: { id: "order-7" },
    lifo: true,
  };
  assert.equal(await client.addJob("q", "job", {}, opts), "1");
  assert.deepEqual(seen, opts);
});

test("upsertJobScheduler / removeJobScheduler call BullMQ's job schedulers (#16)", async () => {
  const calls: unknown[] = [];
  const client = clientWithFakeQueue("reports", {
    async upsertJobScheduler(...args: unknown[]) { calls.push(["upsert", ...args]); return { id: "repeat:nightly:1" }; },
    async removeJobScheduler(id: string) { calls.push(["remove", id]); return true; },
  });
  const id = await client.upsertJobScheduler("reports", "nightly", { pattern: "0 3 * * *" }, { name: "build", data: { k: 1 } });
  assert.equal(id, "repeat:nightly:1");
  assert.equal(await client.removeJobScheduler("reports", "nightly"), true);
  assert.deepEqual(calls, [
    ["upsert", "nightly", { pattern: "0 3 * * *" }, { name: "build", data: { k: 1 } }],
    ["remove", "nightly"],
  ]);
});

test("getJobStatus never reports completed with a stale null return value (#17)", async () => {
  // The job completes the moment its state is read: the old code returned the
  // snapshot loaded before that, i.e. completed + returnValue null.
  let completed = false;
  const complete = async () => { completed = true; return "completed"; };
  const client = clientWithFakeQueue("q", {
    async getJobState() { return complete(); },
    async getJob(id: string) {
      return {
        id, name: "n", data: {}, progress: 100, attemptsMade: 1, timestamp: 1,
        failedReason: undefined,
        returnvalue: completed ? 42 : null,
        getState: complete,
      };
    },
  });
  const status = await client.getJobStatus("q", "7");
  assert.equal(status?.status, "completed");
  assert.equal(status?.returnValue, 42);
});

test("getJobStatus returns null for an unknown job", async () => {
  const client = clientWithFakeQueue("q", {
    async getJobState() { return "unknown"; },
    async getJob() { return undefined; },
  });
  assert.equal(await client.getJobStatus("q", "missing"), null);
});

test("@QueueWorker accepts an options factory, read at registration (#20)", () => {
  let reads = 0;
  class EnvWorker { async process() {} }
  QueueWorker("env-q", () => { reads += 1; return { concurrency: 7, limiter: { max: 10, duration: 1000 } }; })(EnvWorker);
  assert.equal(reads, 0);
  const meta = Reflect.getMetadata(Queue.QUEUE_WORKER_METADATA_KEY, EnvWorker);
  assert.equal(typeof meta.options, "function");
  assert.deepEqual(meta.options(), { concurrency: 7, limiter: { max: 10, duration: 1000 } });
});

test("@QueueWorker accepts classes with constructor parameters and an earlier @injectable() (#20)", () => {
  class Mailer {}
  class MailWorker {
    mailer: Mailer;
    constructor(mailer: Mailer, _retries: number) { this.mailer = mailer; }
    async process() {}
  }
  injectable()(MailWorker);
  assert.doesNotThrow(() => QueueWorker("mail", { concurrency: 2 })(MailWorker));
  assert.equal(Reflect.getMetadata(Queue.QUEUE_WORKER_METADATA_KEY, MailWorker).queueName, "mail");
});

test("QueueManager passes extra BullMQ worker options through, resolving the factory", () => {
  const manager = new QueueManager({ url: "rediss://cache:6380" });
  class LimitedWorker { async process() {} }
  QueueWorker("limited", () => ({ concurrency: 3, limiter: { max: 5, duration: 1000 }, autorun: false }))(LimitedWorker);
  manager.register(LimitedWorker as any);
  const entry = (manager as any).workers.get("limited");
  try {
    assert.equal(entry.worker.opts.concurrency, 3);
    assert.deepEqual(entry.worker.opts.limiter, { max: 5, duration: 1000 });
    assert.equal(entry.worker.opts.autorun, false);
  } finally {
    return entry.worker.close(true).catch(() => {});
  }
});

test("createRateLimiter accepts an existing ioredis client and reports its errors (#21)", () => {
  const fake = Object.assign(new EventEmitter(), {
    async incr() { return 1; }, async pexpire() { return 1; }, async pttl() { return 1000; },
    async decr() { return 0; }, async del() { return 1; },
  });
  const errors: string[] = [];
  Middlewares.rateLimit.createRateLimiter({
    windowMs: 1000, limit: 1, redis: fake as any, onRedisError: (e: Error) => errors.push(e.message),
  });
  // Without a listener, an ioredis 'error' event would be unhandled.
  assert.ok(fake.listenerCount("error") >= 1);
  fake.emit("error", new Error("ECONNRESET"));
  assert.deepEqual(errors, ["ECONNRESET"]);
});
