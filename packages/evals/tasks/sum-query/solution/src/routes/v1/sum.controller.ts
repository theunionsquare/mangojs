import { Controller, Get, Errors } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { SumService } from "../../services/sum.service.js";

@Controller("/api/v1/sum")
export class SumController {
  private readonly service = new SumService();

  @Get("/")
  handle(req: Request, res: Response) {
    try {
      return res.status(200).json({ ok: true, result: this.service.sum(Number(req.query.a), Number(req.query.b)) });
    } catch (e) {
      return Errors.errorHandler(res, e as Error);
    }
  }
}
