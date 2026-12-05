import { Controller, Get, Errors } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { VersionService } from "../../services/version.service.js";

@Controller("/api/v1/version")
export class VersionController {
  private readonly service = new VersionService();

  @Get("/")
  handle(req: Request, res: Response) {
    try {
      return res.status(200).json({ ok: true, version: this.service.version() });
    } catch (e) {
      return Errors.errorHandler(res, e as Error);
    }
  }
}
