import { Errors } from "@theunionsquare/mangojs-core";

export class ItemService {
  private nextId = 1;

  create(name: unknown) {
    if (typeof name !== "string" || name.trim() === "") throw new Errors.APIError(400, "VALIDATION-ERROR", "name is required");
    return { id: this.nextId++, name };
  }
}
