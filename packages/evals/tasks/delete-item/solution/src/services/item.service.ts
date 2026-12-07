import { Errors } from "@theunionsquare/mangojs-core";

const ITEMS = new Set([1, 2, 3]);

export class ItemService {
  remove(id: number): void {
    if (!ITEMS.delete(id)) throw new Errors.APIError(404, "ITEM-NOT-FOUND", `No item ${id}`);
  }
}
