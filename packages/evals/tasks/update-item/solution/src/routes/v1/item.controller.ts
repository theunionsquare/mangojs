import { Controller, Put, Errors } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { ItemService } from "../../services/item.service.js";

@Controller("/api/v1/items")
export class ItemController {
  private readonly service = new ItemService();

  @Put("/:id")
  handle(req: Request, res: Response) {
    try {
      return res.status(200).json({ ok: true, data: this.service.rename(Number(req.params.id), String(req.body?.name ?? "")) });
    } catch (e) {
      return Errors.errorHandler(res, e as Error);
    }
  }
}
