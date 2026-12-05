import { Controller, Post, Errors } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { ItemService } from "../../services/item.service.js";

@Controller("/api/v1/items")
export class ItemController {
  private readonly service = new ItemService();

  @Post("/")
  create(req: Request, res: Response) {
    try {
      return res.status(201).json({ ok: true, data: this.service.create(req.body?.name) });
    } catch (e) {
      return Errors.errorHandler(res, e as Error);
    }
  }
}
