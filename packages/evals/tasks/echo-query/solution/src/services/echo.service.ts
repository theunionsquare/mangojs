export class EchoService {
  echo(msg: unknown): string {
    return typeof msg === "string" && msg ? msg : "hello";
  }
}
