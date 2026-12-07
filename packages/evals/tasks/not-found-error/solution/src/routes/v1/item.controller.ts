import { Controller, Get, Errors } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { ItemService } from "../../services/item.service.js";

@Controller("/api/v1/items")
export class ItemController {
  private readonly service = new ItemService();

  @Get("/:id")
  get(req: Request, res: Response) {
    try {
      return res.status(200).json({ ok: true, data: this.service.get(Number(req.params.id)) });
    } catch (e) {
      return Errors.errorHandler(res, e as Error);
    }
  }
}
