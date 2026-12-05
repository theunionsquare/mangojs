import { Controller, Patch, Errors } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { ItemService } from "../../services/item.service.js";

@Controller("/api/v1/items")
export class ItemController {
  private readonly service = new ItemService();

  @Patch("/:id")
  patch(req: Request, res: Response) {
    try {
      return res.status(200).json({ ok: true, data: this.service.patch(Number(req.params.id), req.body ?? {}) });
    } catch (e) {
      return Errors.errorHandler(res, e as Error);
    }
  }
}
