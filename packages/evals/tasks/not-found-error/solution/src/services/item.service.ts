import { Errors } from "@theunionsquare/mangojs-core";

const ITEMS = [1, 2, 3].map((id) => ({ id, name: `item-${id}` }));

export class ItemService {
  get(id: number) {
    const item = ITEMS.find((i) => i.id === id);
    if (!item) throw new Errors.APIError(404, "ITEM-NOT-FOUND", `No item ${id}`);
    return item;
  }
}
