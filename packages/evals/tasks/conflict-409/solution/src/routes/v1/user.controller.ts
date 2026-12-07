import { Controller, Post, Errors } from "@theunionsquare/mangojs-core";
import type { Request, Response } from "express";
import { UserService } from "../../services/user.service.js";

@Controller("/api/v1/users")
export class UserController {
  private readonly service = new UserService();

  @Post("/")
  handle(req: Request, res: Response) {
    try {
      return res.status(201).json({ ok: true, data: this.service.create(String(req.body?.email ?? "")) });
    } catch (e) {
      return Errors.errorHandler(res, e as Error);
    }
  }
}
