import { Controller, Get, Errors } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { EchoService } from "../../services/echo.service.js";

@Controller("/api/v1/echo")
export class EchoController {
  private readonly service = new EchoService();

  @Get("/")
  handle(req: Request, res: Response) {
    try {
      return res.status(200).json({ ok: true, message: this.service.echo(req.query.msg) });
    } catch (e) {
      return Errors.errorHandler(res, e as Error);
    }
  }
}
