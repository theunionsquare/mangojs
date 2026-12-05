import { Controller, Get, Errors } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { SearchService } from "../../services/search.service.js";

@Controller("/api/v1/search")
export class SearchController {
  private readonly service = new SearchService();

  @Get("/")
  handle(req: Request, res: Response) {
    try {
      return res.status(200).json({ ok: true, data: this.service.search(String(req.query.q ?? "")) });
    } catch (e) {
      return Errors.errorHandler(res, e as Error);
    }
  }
}
