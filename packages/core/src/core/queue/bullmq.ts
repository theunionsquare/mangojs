import { createRequire } from "node:module";
import type * as BullMQ from "bullmq";

const nodeRequire = createRequire(import.meta.url);
let cached: typeof BullMQ | undefined;

/**
 * Load `bullmq` lazily. It is an optional peer dependency, so the framework
 * can be imported and run without it; only the queue features need it.
 */
export function loadBullMQ(): typeof BullMQ {
  if (cached) return cached;
  try {
    cached = nodeRequire("bullmq") as typeof BullMQ;
    return cached;
  } catch (e) {
    throw Object.assign(
      new Error(
        "The queue features require the optional peer dependency 'bullmq'. Install it with: npm install bullmq",
      ),
      { cause: e },
    );
  }
}
