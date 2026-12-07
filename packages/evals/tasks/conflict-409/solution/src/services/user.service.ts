import { Errors } from "@theunionsquare/mangojs-core";

export class UserService {
  create(email: string) {
    if (email === "taken@example.com") throw new Errors.APIError(409, "EMAIL-TAKEN", "Email already registered");
    return { email };
  }
}
