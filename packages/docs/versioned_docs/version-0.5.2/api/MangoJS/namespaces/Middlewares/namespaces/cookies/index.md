---
sidebar_label: cookies
---

# cookies

## Interfaces

### CookieParserOptions

Defined in: [packages/core/src/core/middlewares/cookies.ts:5](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/cookies.ts#L5)

Options for [createCookieParser](#createcookieparser) and `ServerBuilder.setCookieParser`.

#### Properties

##### secret?

```ts
optional secret: string | string[];
```

Defined in: [packages/core/src/core/middlewares/cookies.ts:12](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/cookies.ts#L12)

Secret(s) for signed cookies (`res.cookie(name, value, { signed: true })`,
which needs `req.secret`; this middleware sets it to the first secret).
Verified values go to `req.signedCookies`; a cookie with a bad signature
is `false` there, as with the `cookie-parser` package.

## Functions

### createCookieParser()

```ts
function createCookieParser(options?): RequestHandler;
```

Defined in: [packages/core/src/core/middlewares/cookies.ts:24](https://github.com/theunionsquare/mangojs/blob/e8ff91d416be41cf214b04cc3977a9d4dfcd4434/packages/core/src/core/middlewares/cookies.ts#L24)

Parses the `Cookie` header into `req.cookies` (and `req.signedCookies`).

Unlike `cookie-parser`, values are always strings: `j:` JSON cookies are
not decoded, so a cookie can never turn into an object (which would let a
client pass `{"$ne": ...}`-style values where a token string is expected).
Signed cookies use the `cookie-parser` format (`s:value.signature`,
HMAC-SHA256), so cookies set by either work with both.

#### Parameters

##### options?

[`CookieParserOptions`](#cookieparseroptions) = `{}`

#### Returns

`RequestHandler`
