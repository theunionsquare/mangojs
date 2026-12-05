import { Errors } from "@theunionsquare/mangojs-core";

export class SumService {
  sum(a: unknown, b: unknown): number {
    const x = Number(a), y = Number(b);
    if (a === undefined || b === undefined || Number.isNaN(x) || Number.isNaN(y)) throw new Errors.APIError(400, "VALIDATION-ERROR", "a and b must be numbers");
    return x + y;
  }
}
