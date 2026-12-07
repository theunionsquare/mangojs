---
sidebar_label: Email
---

# Email

## Description

Email integration with pluggable providers (Brevo, Resend, Dummy).

## Example

```ts
import { EmailServiceFactory, BrevoProvider } from '@anthropic/mangojs';

const provider = new BrevoProvider({ apiKey: '...', senderEmail: '...', senderName: '...' });
const emailService = new EmailServiceFactory(provider);
await emailService.send({ receiver: 'user@example.com', subject: 'Hello', htmlContent: '<p>Hi!</p>' });
```

## Classes

### BrevoProvider

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L8)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L8)
========
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Base interface that all email providers must implement.

#### Implements

- [`IEmailProvider`](#iemailprovider)

#### Constructors

##### Constructor

```ts
new BrevoProvider(config): BrevoProvider;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L15)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L15)
========
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Parameters

###### config

[`BrevoProviderConfig`](#brevoproviderconfig)

###### Returns

[`BrevoProvider`](#brevoprovider)

#### Properties

##### providerName

```ts
readonly providerName: "brevo" = "brevo";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L9)
========
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L9)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Implementation of

[`IEmailProvider`](#iemailprovider).[`providerName`](#providername-3)

#### Methods

##### send()

```ts
send(payload): Promise<EmailSendResult>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L21)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L21)
========
Defined in: [packages/core/src/core/integrations/emails/providers/BrevoProvider.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/BrevoProvider.ts#L21)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Parameters

###### payload

[`EmailPayload`](#emailpayload)

###### Returns

`Promise`\<[`EmailSendResult`](#emailsendresult)\>

###### Implementation of

[`IEmailProvider`](#iemailprovider).[`send`](#send-4)

***

### DummyProvider

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L8)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L8)
========
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Base interface that all email providers must implement.

#### Implements

- [`IEmailProvider`](#iemailprovider)

#### Constructors

##### Constructor

```ts
new DummyProvider(config?): DummyProvider;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L12)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L12)
========
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L12)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Parameters

###### config?

[`DummyProviderConfig`](#dummyproviderconfig)

###### Returns

[`DummyProvider`](#dummyprovider)

#### Properties

##### providerName

```ts
readonly providerName: "dummy" = "dummy";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L9)
========
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L9)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Implementation of

[`IEmailProvider`](#iemailprovider).[`providerName`](#providername-3)

#### Methods

##### send()

```ts
send(payload): Promise<EmailSendResult>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L16)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L16)
========
Defined in: [packages/core/src/core/integrations/emails/providers/DummyProvider.ts:16](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/DummyProvider.ts#L16)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Parameters

###### payload

[`EmailPayload`](#emailpayload)

###### Returns

`Promise`\<[`EmailSendResult`](#emailsendresult)\>

###### Implementation of

[`IEmailProvider`](#iemailprovider).[`send`](#send-4)

***

<<<<<<< HEAD
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main
### ~~EmailServiceBrevo~~

Defined in: [packages/core/src/core/integrations/emails/EmailService.brevo.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.brevo.ts#L10)

Legacy Brevo email service.

#### Deprecated

Use BrevoProvider with EmailServiceFactory instead.

#### Implements

- [`IEmailService`](#iemailservice)

#### Constructors

##### Constructor

```ts
new EmailServiceBrevo(
   senderEmail, 
   senderName, 
   brevoApiKey): EmailServiceBrevo;
```

Defined in: [packages/core/src/core/integrations/emails/EmailService.brevo.ts:17](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.brevo.ts#L17)

###### Parameters

###### senderEmail

`string`

###### senderName

`string`

###### brevoApiKey

`string`

###### Returns

[`EmailServiceBrevo`](#emailservicebrevo)

#### Properties

##### ~~brevoApiKey~~

```ts
brevoApiKey: string;
```

Defined in: [packages/core/src/core/integrations/emails/EmailService.brevo.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.brevo.ts#L12)

##### ~~provider~~

```ts
provider: string;
```

Defined in: [packages/core/src/core/integrations/emails/EmailService.brevo.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.brevo.ts#L11)

##### ~~senderEmail~~

```ts
senderEmail: string;
```

Defined in: [packages/core/src/core/integrations/emails/EmailService.brevo.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.brevo.ts#L13)

##### ~~senderName~~

```ts
senderName: string;
```

Defined in: [packages/core/src/core/integrations/emails/EmailService.brevo.ts:14](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.brevo.ts#L14)

##### ~~url~~

```ts
url: string;
```

Defined in: [packages/core/src/core/integrations/emails/EmailService.brevo.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.brevo.ts#L15)

#### Methods

##### ~~sendTransactionEmail()~~

```ts
sendTransactionEmail(
   receiver, 
   subject, 
   templateHtml, 
   attachments?): Promise<{
}>;
```

Defined in: [packages/core/src/core/integrations/emails/EmailService.brevo.ts:28](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.brevo.ts#L28)

###### Parameters

###### receiver

`string`

###### subject

`string`

###### templateHtml

`string`

###### attachments?

`object`[]

###### Returns

`Promise`\<\{
\}\>

###### Implementation of

[`IEmailService`](#iemailservice).[`sendTransactionEmail`](#sendtransactionemail-2)

***

### ~~EmailServiceDummy~~

Defined in: [packages/core/src/core/integrations/emails/EmailService.dummy.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.dummy.ts#L10)

Legacy dummy email service for testing.

#### Deprecated

Use DummyProvider with EmailServiceFactory instead.

#### Implements

- [`IEmailService`](#iemailservice)

#### Constructors

##### Constructor

```ts
new EmailServiceDummy(): EmailServiceDummy;
```

Defined in: [packages/core/src/core/integrations/emails/EmailService.dummy.ts:13](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.dummy.ts#L13)

###### Returns

[`EmailServiceDummy`](#emailservicedummy)

#### Properties

##### ~~provider~~

```ts
provider: string;
```

Defined in: [packages/core/src/core/integrations/emails/EmailService.dummy.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.dummy.ts#L11)

#### Methods

##### ~~sendTransactionEmail()~~

```ts
sendTransactionEmail(
   receiver, 
   subject, 
   templatePath, 
   attachments?): Promise<{
}>;
```

Defined in: [packages/core/src/core/integrations/emails/EmailService.dummy.ts:16](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailService.dummy.ts#L16)

###### Parameters

###### receiver

`string`

###### subject

`string`

###### templatePath

`string`

###### attachments?

`object`[]

###### Returns

`Promise`\<\{
\}\>

###### Implementation of

[`IEmailService`](#iemailservice).[`sendTransactionEmail`](#sendtransactionemail-2)

***

### EmailServiceFactory

Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:28](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L28)
<<<<<<< HEAD
=======
========
### EmailServiceFactory

Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:28](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L28)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Factory for sending emails through configurable providers.

#### Examples

```ts
// Binding Option 1: Set provider later
container.bind<EmailServiceFactory>(TYPES.EmailServiceFactory).to(EmailServiceFactory);

// Usage
const factory = container.get<EmailServiceFactory>(TYPES.EmailServiceFactory);
const brevoProvider = new BrevoProvider({ apiKey: '...', senderEmail: '...', senderName: '...' });
factory.setProvider(brevoProvider);
await factory.send({ receiver: '...', subject: '...', htmlContent: '...' });
```

```ts
// Binding Option 2: Set provider at bind time
const brevoProvider = new BrevoProvider({ apiKey: '...', senderEmail: '...', senderName: '...' });
container.bind<EmailServiceFactory>(TYPES.EmailServiceFactory)
  .toConstantValue(new EmailServiceFactory(brevoProvider));

// Usage
const factory = container.get<EmailServiceFactory>(TYPES.EmailServiceFactory);
await factory.send({ receiver: '...', subject: '...', htmlContent: '...' });
```

#### Constructors

##### Constructor

```ts
new EmailServiceFactory(provider?): EmailServiceFactory;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:31](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L31)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:31](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L31)
========
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:31](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L31)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Parameters

###### provider?

[`IEmailProvider`](#iemailprovider)

###### Returns

[`EmailServiceFactory`](#emailservicefactory)

#### Methods

##### getProvider()

```ts
<<<<<<< HEAD
getProvider(): IEmailProvider;
```

Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:51](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L51)
=======
getProvider(): IEmailProvider | null;
```

<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:51](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L51)
========
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:51](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L51)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Gets the current provider instance.

###### Returns

<<<<<<< HEAD
[`IEmailProvider`](#iemailprovider)
=======
[`IEmailProvider`](#iemailprovider) \| `null`
>>>>>>> origin/main

The current provider or null if not set

##### send()

```ts
send(payload): Promise<EmailSendResult>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:61](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L61)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:61](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L61)
========
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:61](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L61)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Sends an email using the configured provider.

###### Parameters

###### payload

[`EmailPayload`](#emailpayload)

The email payload (receiver, subject, htmlContent, attachments)

###### Returns

`Promise`\<[`EmailSendResult`](#emailsendresult)\>

Promise with the send result

###### Throws

Error if no provider has been set

##### setProvider()

```ts
setProvider(provider): this;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:42](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L42)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:42](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L42)
========
Defined in: [packages/core/src/core/integrations/emails/EmailServiceFactory.ts:42](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/EmailServiceFactory.ts#L42)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Sets the email provider instance to use.

###### Parameters

###### provider

[`IEmailProvider`](#iemailprovider)

An initialized IEmailProvider instance

###### Returns

`this`

this - for method chaining

***

### ResendProvider

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L8)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L8)
========
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Base interface that all email providers must implement.

#### Implements

- [`IEmailProvider`](#iemailprovider)

#### Constructors

##### Constructor

```ts
new ResendProvider(config): ResendProvider;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L15)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:15](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L15)
========
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:15](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L15)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Parameters

###### config

[`ResendProviderConfig`](#resendproviderconfig)

###### Returns

[`ResendProvider`](#resendprovider)

#### Properties

##### providerName

```ts
readonly providerName: "resend" = "resend";
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L9)
========
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L9)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Implementation of

[`IEmailProvider`](#iemailprovider).[`providerName`](#providername-3)

#### Methods

##### send()

```ts
send(payload): Promise<EmailSendResult>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L21)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L21)
========
Defined in: [packages/core/src/core/integrations/emails/providers/ResendProvider.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/providers/ResendProvider.ts#L21)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Parameters

###### payload

[`EmailPayload`](#emailpayload)

###### Returns

`Promise`\<[`EmailSendResult`](#emailsendresult)\>

###### Implementation of

[`IEmailProvider`](#iemailprovider).[`send`](#send-4)

## Interfaces

### BrevoProviderConfig

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L36)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:36](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L36)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:36](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L36)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Brevo provider configuration.

#### Properties

##### apiKey

```ts
apiKey: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L37)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:37](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L37)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:37](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L37)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

##### senderEmail

```ts
senderEmail: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L38)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:38](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L38)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:38](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L38)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

##### senderName

```ts
senderName: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L39)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:39](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L39)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:39](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L39)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

***

### DummyProviderConfig

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:54](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L54)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:54](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L54)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:54](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L54)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Dummy provider configuration for testing.

#### Properties

##### logToConsole?

```ts
optional logToConsole: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:55](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L55)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:55](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L55)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:55](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L55)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

***

### EmailPayload

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L8)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L8)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:8](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L8)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Email payload for sending transactional emails.

#### Properties

##### attachments?

```ts
optional attachments: object[];
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L12)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L12)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L12)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### content

```ts
content: string;
```

###### name

```ts
name: string;
```

##### htmlContent

```ts
htmlContent: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L11)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L11)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

##### receiver

```ts
receiver: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L9)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:9](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L9)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:9](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L9)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

##### subject

```ts
subject: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L10)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:10](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L10)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:10](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L10)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

***

### EmailSendResult

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L18)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:18](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L18)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:18](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L18)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Result of sending an email.

#### Properties

##### error?

```ts
optional error: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L21)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:21](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L21)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:21](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L21)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

##### messageId?

```ts
optional messageId: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L20)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:20](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L20)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:20](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L20)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

##### raw?

```ts
optional raw: unknown;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L22)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:22](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L22)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:22](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L22)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

##### success

```ts
success: boolean;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:19](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L19)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:19](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L19)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:19](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L19)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

***

### IEmailProvider

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:28](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L28)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:28](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L28)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:28](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L28)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Base interface that all email providers must implement.

#### Properties

##### providerName

```ts
readonly providerName: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:29](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L29)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:29](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L29)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:29](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L29)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

#### Methods

##### send()

```ts
send(payload): Promise<EmailSendResult>;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L30)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:30](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L30)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:30](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L30)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

###### Parameters

###### payload

[`EmailPayload`](#emailpayload)

###### Returns

`Promise`\<[`EmailSendResult`](#emailsendresult)\>

***

<<<<<<< HEAD
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main
### ~~IEmailService~~

Defined in: [packages/core/src/core/integrations/emails/IEmailService.ts:6](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/IEmailService.ts#L6)

Legacy email service interface.

#### Deprecated

Use IEmailProvider and EmailServiceFactory instead.

#### Methods

##### ~~sendTransactionEmail()~~

```ts
sendTransactionEmail(
   receiver, 
   subject, 
   templatePath, 
   attachments?): Promise<{
}>;
```

Defined in: [packages/core/src/core/integrations/emails/IEmailService.ts:8](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/IEmailService.ts#L8)

###### Parameters

###### receiver

`string`

###### subject

`string`

###### templatePath

`string`

###### attachments?

`object`[]

###### Returns

`Promise`\<\{
\}\>

***

### ResendProviderConfig

Defined in: [packages/core/src/core/integrations/emails/types.ts:45](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L45)
<<<<<<< HEAD
=======
========
### ResendProviderConfig

Defined in: [packages/core/src/core/integrations/emails/types.ts:45](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L45)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

Resend provider configuration.

#### Properties

##### apiKey

```ts
apiKey: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:46](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L46)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:46](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L46)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:46](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L46)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

##### fromEmail

```ts
fromEmail: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:47](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L47)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:47](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L47)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:47](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L47)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main

##### fromName?

```ts
optional fromName: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/integrations/emails/types.ts:48](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L48)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
Defined in: [packages/core/src/core/integrations/emails/types.ts:48](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/integrations/emails/types.ts#L48)
========
Defined in: [packages/core/src/core/integrations/emails/types.ts:48](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/integrations/emails/types.ts#L48)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Integrations/namespaces/Email/index.md
>>>>>>> origin/main
