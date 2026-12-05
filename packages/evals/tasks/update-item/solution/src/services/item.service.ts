import { Errors } from "@theunionsquare/mangojs-core";

const ITEMS = new Map([[1, "a"], [2, "b"], [3, "c"]]);

export class ItemService {
  rename(id: number, name: string) {
    if (!ITEMS.has(id)) throw new Errors.APIError(404, "ITEM-NOT-FOUND", `No item ${id}`);
    ITEMS.set(id, name);
    return { id, name };
  }
}
