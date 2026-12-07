import { Errors } from "@theunionsquare/mangojs-core";

const ITEMS = new Map<number, { id: number; name: string }>([1, 2, 3].map((id) => [id, { id, name: `item-${id}` }]));

export class ItemService {
  patch(id: number, changes: { name?: string }) {
    const item = ITEMS.get(id);
    if (!item) throw new Errors.APIError(404, "ITEM-NOT-FOUND", `No item ${id}`);
    if (typeof changes.name === "string") item.name = changes.name;
    return item;
  }
}
