/**
 * @module Email
 * @description Email integration with pluggable providers (Brevo, Resend, Dummy).
 *
 * @example
 * import { EmailServiceFactory, BrevoProvider } from '@theunionsquare/mangojs-core';
 *
 * const provider = new BrevoProvider({ apiKey: '...', senderEmail: '...', senderName: '...' });
 * const emailService = new EmailServiceFactory(provider);
 * await emailService.send({ receiver: 'user@example.com', subject: 'Hello', htmlContent: '<p>Hi!</p>' });
 */

// Types
export * from "./types.js";

// Factory
export { EmailServiceFactory } from "./EmailServiceFactory.js";

// Providers
export * from "./providers/index.js";

