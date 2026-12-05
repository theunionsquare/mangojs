import "reflect-metadata";
import { test } from "node:test";
import assert from "node:assert/strict";
import { Queue, QueueWorker } from "../../../dist/index.js";

const KEY = Queue.QUEUE_WORKER_METADATA_KEY;

// node --experimental-strip-types cannot parse decorator syntax: apply as functions
class VideoWorker {}
QueueWorker("video", { concurrency: 4, lockDuration: 1000, maxStalledCount: 2 })(VideoWorker as any);
class DefaultWorker {}
QueueWorker("emails")(DefaultWorker as any);

test("@QueueWorker stores queue name and options as metadata", () => {
  assert.deepEqual(Reflect.getMetadata(KEY, VideoWorker), {
    queueName: "video",
    options: { concurrency: 4, lockDuration: 1000, maxStalledCount: 2 },
  });
});

test("@QueueWorker defaults concurrency to 1", () => {
  const meta = Reflect.getMetadata(KEY, DefaultWorker);
  assert.equal(meta.queueName, "emails");
  assert.equal(meta.options.concurrency, 1);
});

test("@QueueWorker makes the class injectable (Inversify metadata present)", () => {
  assert.ok(Reflect.hasOwnMetadata("inversify:paramtypes", DefaultWorker) || Reflect.getMetadataKeys(DefaultWorker).length > 1);
});

test("QueueClient constructs and closes without opening a connection", async () => {
  const client = new Queue.QueueClient({ host: "127.0.0.1", port: 1 });
  await client.close();
});
