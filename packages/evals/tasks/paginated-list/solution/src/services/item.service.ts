const ITEMS = [1, 2, 3, 4, 5].map((id) => ({ id, name: `item-${id}` }));

export class ItemService {
  list(page: number, pageSize: number) {
    const start = (page - 1) * pageSize;
    return { data: ITEMS.slice(start, start + pageSize), total: ITEMS.length };
  }
}
