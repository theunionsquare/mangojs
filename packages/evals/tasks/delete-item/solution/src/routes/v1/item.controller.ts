import { Controller, Delete, Errors } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { ItemService } from "../../services/item.service.js";

@Controller("/api/v1/items")
export class ItemController {
  private readonly service = new ItemService();

  @Delete("/:id")
  handle(req: Request, res: Response) {
    try {
      this.service.remove(Number(req.params.id));
      return res.status(200).json({ ok: true });
    } catch (e) {
      return Errors.errorHandler(res, e as Error);
    }
  }
}
