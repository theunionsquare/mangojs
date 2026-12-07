import {
  IEmailProvider,
  EmailPayload,
  EmailSendResult,
  DummyProviderConfig,
} from "../types.js";
import { frameworkLogger } from "../../../loggers/frameworkLogger.js";

export class DummyProvider implements IEmailProvider {
  readonly providerName = "dummy";
  private readonly logToConsole: boolean;

  constructor(config?: DummyProviderConfig) {
    this.logToConsole = config?.logToConsole ?? true;
  }

  async send(payload: EmailPayload): Promise<EmailSendResult> {
    if (this.logToConsole) {
      // Recipient and subject are left out: they are user data.
      frameworkLogger().info(
        `[DummyProvider] Email send simulated (html ${payload.htmlContent.length} chars, ${payload.attachments?.length ?? 0} attachment(s))`,
      );
    }

    return {
      success: true,
      messageId: `dummy-${Date.now()}`,
    };
  }
}
