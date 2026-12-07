import pino, { Logger, LoggerOptions } from "pino";
import { ILoggerFactory } from "./types.js";
import { injectable } from "inversify";
import { getRequestId } from "../utils/requestContext.js";

/**
 * Pino-based logger implementation.
 *
 * Lines logged while a request is handled carry its `requestId`
 * (see `Utils.getRequestId()`).
 *
 * @example
 * const logger = new LoggerPino('my-app', 'info');
 * const pino = logger.getLogger();
 * pino.info('Hello world');
 */
@injectable()
export class LoggerPino implements ILoggerFactory {
  private logger: Logger;
  private loggerOptions: LoggerOptions;

  constructor(name: string, logLevel: string) {
    this.loggerOptions = {
      name,
      level: logLevel,
      mixin() {
        const requestId = getRequestId();
        return requestId ? { requestId } : {};
      },
    };
    this.logger = pino(this.loggerOptions);
  }

  getLogger() {
    return this.logger;
  }
}
