import type * as BullMQ from "bullmq";
import { requireOptional } from "../utils/optionalDependency.js";

/** Load `bullmq` lazily; it is an optional peer dependency. */
export function loadBullMQ(): typeof BullMQ {
  return requireOptional<typeof BullMQ>("bullmq", "The queue features");
}
