import { Controller, Get } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { ItemService } from "../../services/item.service.js";

@Controller("/api/v1/items")
export class ItemController {
  private readonly service = new ItemService();

  @Get("/")
  list(req: Request, res: Response) {
    const page = Math.max(1, Number(req.query.page ?? 1) || 1);
    const pageSize = Math.max(1, Number(req.query.pageSize ?? 10) || 10);
    const { data, total } = this.service.list(page, pageSize);
    return res.status(200).json({ ok: true, data, page, pageSize, total });
  }
}
