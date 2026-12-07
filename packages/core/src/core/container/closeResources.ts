import type { Container } from "inversify";
import { INVERSITY_TYPES } from "../types/inversifyTypes.js";

/** Bindings whose instances hold connections and expose `close()`. */
const CLOSABLE_BINDINGS = [
  INVERSITY_TYPES.QueueClient,
  INVERSITY_TYPES.DatabaseManagerFactory,
] as const;

/**
 * Close the connections owned by `container`: the database manager factory and
 * the queue client, when bound **in this container** (bindings inherited from a
 * parent are left to the parent). Every resource is attempted; failures are
 * collected and rethrown together as an AggregateError.
 *
 * @internal Used by ContainerManager.close() and WorkerBuilder.shutdown().
 */
export async function closeContainerResources(container: Container): Promise<void> {
  const errors: unknown[] = [];
  for (const id of CLOSABLE_BINDINGS) {
    if (!container.isCurrentBound(id)) continue;
    try {
      const resource = container.get<{ close?: () => Promise<void> }>(id);
      if (typeof resource?.close === "function") {
        await resource.close();
      }
    } catch (e) {
      errors.push(e);
    }
  }
  if (errors.length > 0) {
    throw new AggregateError(errors, "Failed to close container resources");
  }
}
