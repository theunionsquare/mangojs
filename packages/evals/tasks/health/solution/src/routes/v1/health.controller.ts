import { Controller, Get } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { HealthService } from "../../services/health.service.js";

@Controller("/health")
export class HealthController {
  private readonly service = new HealthService();

  @Get("/")
  health(_req: Request, res: Response) {
    return res.status(200).json({ ok: true, uptime: this.service.uptime() });
  }
}
