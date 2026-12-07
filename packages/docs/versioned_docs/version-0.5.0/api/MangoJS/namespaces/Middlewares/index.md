---
sidebar_label: Middlewares
---

# Middlewares

Middleware patterns

## Namespaces

- [rateLimit](namespaces/rateLimit/index.md)
- [requestTime](namespaces/requestTime/index.md)
- [securityHeaders](namespaces/securityHeaders/index.md)
- [userInfo](namespaces/userInfo/index.md)

## Interfaces

### AuthenticatedRequest

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/types.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/types.ts#L11)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/index.md
Defined in: [packages/core/src/core/middlewares/types.ts:11](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/types.ts#L11)
========
Defined in: [packages/core/src/core/middlewares/types.ts:11](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/types.ts#L11)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/index.md
>>>>>>> origin/main

Extended request type with auth context.
Available after middlewareAuthContext runs.

#### Extends

<<<<<<< HEAD
- [`Request`](../../../index.md#request)
=======
- [`Request`](../Types/namespaces/Types.api/index.md#request)
>>>>>>> origin/main

#### Properties

##### ~~aborted~~

```ts
aborted: boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1260
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1249
>>>>>>> origin/main

The `message.aborted` property will be `true` if the request has
been aborted.

###### Since

v10.1.0

###### Deprecated

Since v17.0.0,v16.12.0 - Check `message.destroyed` from \<a href="stream.html#class-streamreadable" class="type"\>stream.Readable\</a\>.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`aborted`](../../../index.md#aborted)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`aborted`](../Types/namespaces/Types.api/index.md#aborted)
>>>>>>> origin/main

##### accepted

```ts
accepted: MediaType[];
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:530

Return an array of Accepted media types
ordered from highest quality to lowest.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`accepted`](../../../index.md#accepted)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`accepted`](../Types/namespaces/Types.api/index.md#accepted)
>>>>>>> origin/main

##### app

```ts
app: Application;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:661

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`app`](../../../index.md#app)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`app`](../Types/namespaces/Types.api/index.md#app)
>>>>>>> origin/main

##### authContext?

```ts
optional authContext: IAuthContext;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/middlewares/types.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/types.ts#L12)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/index.md
Defined in: [packages/core/src/core/middlewares/types.ts:12](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/middlewares/types.ts#L12)
========
Defined in: [packages/core/src/core/middlewares/types.ts:12](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/middlewares/types.ts#L12)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/index.md
>>>>>>> origin/main

##### baseUrl

```ts
baseUrl: string;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:659

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`baseUrl`](../../../index.md#baseurl)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`baseUrl`](../Types/namespaces/Types.api/index.md#baseurl)
>>>>>>> origin/main

##### body

```ts
body: any;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:640

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`body`](../../../index.md#body)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`body`](../Types/namespaces/Types.api/index.md#body)
>>>>>>> origin/main

##### closed

```ts
readonly closed: boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:157
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:157
>>>>>>> origin/main

Is `true` after `'close'` has been emitted.

###### Since

v18.0.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`closed`](../../../index.md#closed)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`closed`](../Types/namespaces/Types.api/index.md#closed)
>>>>>>> origin/main

##### complete

```ts
complete: boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1295
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1284
>>>>>>> origin/main

The `message.complete` property will be `true` if a complete HTTP message has
been received and successfully parsed.

This property is particularly useful as a means of determining if a client or
server fully transmitted a message before a connection was terminated:

```js
const req = http.request({
  host: '127.0.0.1',
  port: 8080,
  method: 'POST',
}, (res) => {
  res.resume();
  res.on('end', () => {
    if (!res.complete)
      console.error(
        'The connection was terminated while the message was still being sent');
  });
});
```

###### Since

v0.3.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`complete`](../../../index.md#complete)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`complete`](../Types/namespaces/Types.api/index.md#complete)
>>>>>>> origin/main

##### ~~connection~~

```ts
connection: Socket;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1301
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1290
>>>>>>> origin/main

Alias for `message.socket`.

###### Since

v0.1.90

###### Deprecated

Since v16.0.0 - Use `socket`.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`connection`](../../../index.md#connection)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`connection`](../Types/namespaces/Types.api/index.md#connection)
>>>>>>> origin/main

##### cookies

```ts
cookies: any;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:643

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`cookies`](../../../index.md#cookies)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`cookies`](../Types/namespaces/Types.api/index.md#cookies)
>>>>>>> origin/main

##### destroyed

```ts
destroyed: boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:152
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:152
>>>>>>> origin/main

Is `true` after `readable.destroy()` has been called.

###### Since

v8.0.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`destroyed`](../../../index.md#destroyed)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`destroyed`](../Types/namespaces/Types.api/index.md#destroyed)
>>>>>>> origin/main

##### errored

```ts
<<<<<<< HEAD
readonly errored: Error;
```

Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:162
=======
readonly errored: Error | null;
```

Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:162
>>>>>>> origin/main

Returns error if the stream has been destroyed with an error.

###### Since

v18.0.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`errored`](../../../index.md#errored)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`errored`](../Types/namespaces/Types.api/index.md#errored)
>>>>>>> origin/main

##### fresh

```ts
readonly fresh: boolean;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:625

Check if the request is fresh, aka
Last-Modified and/or the ETag
still match.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`fresh`](../../../index.md#fresh)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`fresh`](../Types/namespaces/Types.api/index.md#fresh)
>>>>>>> origin/main

##### headers

```ts
headers: IncomingHttpHeaders;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1341
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1330
>>>>>>> origin/main

The request/response headers object.

Key-value pairs of header names and values. Header names are lower-cased.

```js
// Prints something like:
//
// { 'user-agent': 'curl/7.22.0',
//   host: '127.0.0.1:8000',
//   accept: '*' }
console.log(request.headers);
```

Duplicates in raw headers are handled in the following ways, depending on the
header name:

* Duplicates of `age`, `authorization`, `content-length`, `content-type`, `etag`, `expires`, `from`, `host`, `if-modified-since`, `if-unmodified-since`, `last-modified`, `location`,
`max-forwards`, `proxy-authorization`, `referer`, `retry-after`, `server`, or `user-agent` are discarded.
To allow duplicate values of the headers listed above to be joined,
use the option `joinDuplicateHeaders` in request and createServer. See RFC 9110 Section 5.3 for more
information.
* `set-cookie` is always an array. Duplicates are added to the array.
* For duplicate `cookie` headers, the values are joined together with `; `.
* For all other headers, the values are joined together with `, `.

###### Since

v0.1.5

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`headers`](../../../index.md#headers)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`headers`](../Types/namespaces/Types.api/index.md#headers)
>>>>>>> origin/main

##### headersDistinct

```ts
headersDistinct: Dict<string[]>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1356
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1345
>>>>>>> origin/main

Similar to `message.headers`, but there is no join logic and the values are
always arrays of strings, even for headers received just once.

```js
// Prints something like:
//
// { 'user-agent': ['curl/7.22.0'],
//   host: ['127.0.0.1:8000'],
//   accept: ['*'] }
console.log(request.headersDistinct);
```

###### Since

v18.3.0, v16.17.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`headersDistinct`](../../../index.md#headersdistinct)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`headersDistinct`](../Types/namespaces/Types.api/index.md#headersdistinct)
>>>>>>> origin/main

##### host

```ts
readonly host: string;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:618

Contains the host derived from the `Host` HTTP header.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`host`](../../../index.md#host)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`host`](../Types/namespaces/Types.api/index.md#host)
>>>>>>> origin/main

##### hostname

```ts
readonly hostname: string;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:613

Contains the hostname derived from the `Host` HTTP header.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`hostname`](../../../index.md#hostname)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`hostname`](../Types/namespaces/Types.api/index.md#hostname)
>>>>>>> origin/main

##### httpVersion

```ts
httpVersion: string;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1269
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1258
>>>>>>> origin/main

In case of server request, the HTTP version sent by the client. In the case of
client response, the HTTP version of the connected-to server.
Probably either `'1.1'` or `'1.0'`.

Also `message.httpVersionMajor` is the first integer and `message.httpVersionMinor` is the second.

###### Since

v0.1.1

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`httpVersion`](../../../index.md#httpversion)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`httpVersion`](../Types/namespaces/Types.api/index.md#httpversion)
>>>>>>> origin/main

##### httpVersionMajor

```ts
httpVersionMajor: number;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1270

###### Inherited from

[`Request`](../../../index.md#request).[`httpVersionMajor`](../../../index.md#httpversionmajor)
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1259

###### Inherited from

[`Request`](../Types/namespaces/Types.api/index.md#request).[`httpVersionMajor`](../Types/namespaces/Types.api/index.md#httpversionmajor)
>>>>>>> origin/main

##### httpVersionMinor

```ts
httpVersionMinor: number;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1271

###### Inherited from

[`Request`](../../../index.md#request).[`httpVersionMinor`](../../../index.md#httpversionminor)
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1260

###### Inherited from

[`Request`](../Types/namespaces/Types.api/index.md#request).[`httpVersionMinor`](../Types/namespaces/Types.api/index.md#httpversionminor)
>>>>>>> origin/main

##### ip

```ts
<<<<<<< HEAD
readonly ip: string;
=======
readonly ip: string | undefined;
>>>>>>> origin/main
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:580

Return the remote address, or when
"trust proxy" is `true` return
the upstream addr.

Value may be undefined if the `req.socket` is destroyed
(for example, if the client disconnected).

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`ip`](../../../index.md#ip)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`ip`](../Types/namespaces/Types.api/index.md#ip)
>>>>>>> origin/main

##### ips

```ts
readonly ips: string[];
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:590

When "trust proxy" is `true`, parse
the "X-Forwarded-For" ip address list.

For example if the value were "client, proxy1, proxy2"
you would receive the array `["client", "proxy1", "proxy2"]`
where "proxy2" is the furthest down-stream.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`ips`](../../../index.md#ips)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`ips`](../Types/namespaces/Types.api/index.md#ips)
>>>>>>> origin/main

##### method

```ts
method: string;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:645

**Only valid for request obtained from Server.**

The request method as a string. Read only. Examples: `'GET'`, `'DELETE'`.

###### Since

v0.1.1

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`method`](../../../index.md#method-1)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`method`](../Types/namespaces/Types.api/index.md#method)
>>>>>>> origin/main

##### next?

```ts
optional next: NextFunction;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:668

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`next`](../../../index.md#next)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`next`](../Types/namespaces/Types.api/index.md#next)
>>>>>>> origin/main

##### originalUrl

```ts
originalUrl: string;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:655

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`originalUrl`](../../../index.md#originalurl)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`originalUrl`](../Types/namespaces/Types.api/index.md#originalurl)
>>>>>>> origin/main

##### params

```ts
params: any;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:647

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`params`](../../../index.md#params)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`params`](../Types/namespaces/Types.api/index.md#params)
>>>>>>> origin/main

##### path

```ts
readonly path: string;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:608

Short-hand for `url.parse(req.url).pathname`.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`path`](../../../index.md#path-1)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`path`](../Types/namespaces/Types.api/index.md#path)
>>>>>>> origin/main

##### protocol

```ts
readonly protocol: string;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:563

Return the protocol string "http" or "https"
when requested with TLS. When the "trust proxy"
setting is enabled the "X-Forwarded-Proto" header
field will be trusted. If you're running behind
a reverse proxy that supplies https for you this
may be enabled.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`protocol`](../../../index.md#protocol)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`protocol`](../Types/namespaces/Types.api/index.md#protocol)
>>>>>>> origin/main

##### query

```ts
query: any;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:649

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`query`](../../../index.md#query)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`query`](../Types/namespaces/Types.api/index.md#query)
>>>>>>> origin/main

##### rawHeaders

```ts
rawHeaders: string[];
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1381
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1370
>>>>>>> origin/main

The raw request/response headers list exactly as they were received.

The keys and values are in the same list. It is _not_ a
list of tuples. So, the even-numbered offsets are key values, and the
odd-numbered offsets are the associated values.

Header names are not lowercased, and duplicates are not merged.

```js
// Prints something like:
//
// [ 'user-agent',
//   'this is invalid because there can be only one',
//   'User-Agent',
//   'curl/7.22.0',
//   'Host',
//   '127.0.0.1:8000',
//   'ACCEPT',
//   '*' ]
console.log(request.rawHeaders);
```

###### Since

v0.11.6

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`rawHeaders`](../../../index.md#rawheaders)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`rawHeaders`](../Types/namespaces/Types.api/index.md#rawheaders)
>>>>>>> origin/main

##### rawTrailers

```ts
rawTrailers: string[];
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1399
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1388
>>>>>>> origin/main

The raw request/response trailer keys and values exactly as they were
received. Only populated at the `'end'` event.

###### Since

v0.11.6

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`rawTrailers`](../../../index.md#rawtrailers)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`rawTrailers`](../Types/namespaces/Types.api/index.md#rawtrailers)
>>>>>>> origin/main

##### readable

```ts
readable: boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:109
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:109
>>>>>>> origin/main

Is `true` if it is safe to call [read](#read), which means
the stream has not been destroyed or emitted `'error'` or `'end'`.

###### Since

v11.4.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`readable`](../../../index.md#readable)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`readable`](../Types/namespaces/Types.api/index.md#readable)
>>>>>>> origin/main

##### readableAborted

```ts
readonly readableAborted: boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:103
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:103
>>>>>>> origin/main

Returns whether the stream was destroyed or errored before emitting `'end'`.

###### Since

v16.8.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`readableAborted`](../../../index.md#readableaborted)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`readableAborted`](../Types/namespaces/Types.api/index.md#readableaborted)
>>>>>>> origin/main

##### readableDidRead

```ts
readonly readableDidRead: boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:114
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:114
>>>>>>> origin/main

Returns whether `'data'` has been emitted.

###### Since

v16.7.0, v14.18.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`readableDidRead`](../../../index.md#readabledidread)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`readableDidRead`](../Types/namespaces/Types.api/index.md#readabledidread)
>>>>>>> origin/main

##### readableEncoding

```ts
<<<<<<< HEAD
readonly readableEncoding: BufferEncoding;
```

Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:119
=======
readonly readableEncoding: BufferEncoding | null;
```

Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:119
>>>>>>> origin/main

Getter for the property `encoding` of a given `Readable` stream. The `encoding` property can be set using the [setEncoding](#setencoding) method.

###### Since

v12.7.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`readableEncoding`](../../../index.md#readableencoding)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`readableEncoding`](../Types/namespaces/Types.api/index.md#readableencoding)
>>>>>>> origin/main

##### readableEnded

```ts
readonly readableEnded: boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:124

Becomes `true` when [`'end'`](https://nodejs.org/docs/latest-v24.x/api/stream.html#event-end) event is emitted.
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:124

Becomes `true` when [`'end'`](https://nodejs.org/docs/latest-v22.x/api/stream.html#event-end) event is emitted.
>>>>>>> origin/main

###### Since

v12.9.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`readableEnded`](../../../index.md#readableended)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`readableEnded`](../Types/namespaces/Types.api/index.md#readableended)
>>>>>>> origin/main

##### readableFlowing

```ts
<<<<<<< HEAD
readonly readableFlowing: boolean;
```

Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:130

This property reflects the current state of a `Readable` stream as described
in the [Three states](https://nodejs.org/docs/latest-v24.x/api/stream.html#three-states) section.
=======
readonly readableFlowing: boolean | null;
```

Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:130

This property reflects the current state of a `Readable` stream as described
in the [Three states](https://nodejs.org/docs/latest-v22.x/api/stream.html#three-states) section.
>>>>>>> origin/main

###### Since

v9.4.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`readableFlowing`](../../../index.md#readableflowing)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`readableFlowing`](../Types/namespaces/Types.api/index.md#readableflowing)
>>>>>>> origin/main

##### readableHighWaterMark

```ts
readonly readableHighWaterMark: number;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:135
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:135
>>>>>>> origin/main

Returns the value of `highWaterMark` passed when creating this `Readable`.

###### Since

v9.3.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`readableHighWaterMark`](../../../index.md#readablehighwatermark)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`readableHighWaterMark`](../Types/namespaces/Types.api/index.md#readablehighwatermark)
>>>>>>> origin/main

##### readableLength

```ts
readonly readableLength: number;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:142
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:142
>>>>>>> origin/main

This property contains the number of bytes (or objects) in the queue
ready to be read. The value provides introspection data regarding
the status of the `highWaterMark`.

###### Since

v9.4.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`readableLength`](../../../index.md#readablelength)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`readableLength`](../Types/namespaces/Types.api/index.md#readablelength)
>>>>>>> origin/main

##### readableObjectMode

```ts
readonly readableObjectMode: boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:147
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:147
>>>>>>> origin/main

Getter for the property `objectMode` of a given `Readable` stream.

###### Since

v12.3.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`readableObjectMode`](../../../index.md#readableobjectmode)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`readableObjectMode`](../Types/namespaces/Types.api/index.md#readableobjectmode)
>>>>>>> origin/main

##### requestTime?

```ts
optional requestTime: string;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/api/index.ts:94](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/api/index.ts#L94)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/index.md
Defined in: [packages/core/src/core/types/api/index.ts:94](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/api/index.ts#L94)
========
Defined in: [packages/core/src/core/types/api/index.ts:94](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/api/index.ts#L94)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/index.md
>>>>>>> origin/main

Request timestamp set by middleware

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`requestTime`](../../../index.md#requesttime)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`requestTime`](../Types/namespaces/Types.api/index.md#requesttime)
>>>>>>> origin/main

##### res?

```ts
optional res: Response<any, Record<string, any>, number>;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:667

After middleware.init executed, Request will contain res and next properties
See: express/lib/middleware/init.js

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`res`](../../../index.md#res)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`res`](../Types/namespaces/Types.api/index.md#res)
>>>>>>> origin/main

##### route

```ts
route: any;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:651

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`route`](../../../index.md#route)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`route`](../Types/namespaces/Types.api/index.md#route)
>>>>>>> origin/main

##### secure

```ts
readonly secure: boolean;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:570

Short-hand for:

   req.protocol == 'https'

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`secure`](../../../index.md#secure)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`secure`](../Types/namespaces/Types.api/index.md#secure)
>>>>>>> origin/main

##### signedCookies

```ts
signedCookies: any;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:653

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`signedCookies`](../../../index.md#signedcookies)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`signedCookies`](../Types/namespaces/Types.api/index.md#signedcookies)
>>>>>>> origin/main

##### socket

```ts
socket: Socket;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1313
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1302
>>>>>>> origin/main

The `net.Socket` object associated with the connection.

With HTTPS support, use `request.socket.getPeerCertificate()` to obtain the
client's authentication details.

This property is guaranteed to be an instance of the `net.Socket` class,
a subclass of `stream.Duplex`, unless the user specified a socket
type other than `net.Socket` or internally nulled.

###### Since

v0.3.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`socket`](../../../index.md#socket)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`socket`](../Types/namespaces/Types.api/index.md#socket)
>>>>>>> origin/main

##### stale

```ts
readonly stale: boolean;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:632

Check if the request is stale, aka
"Last-Modified" and / or the "ETag" for the
resource has changed.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`stale`](../../../index.md#stale)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`stale`](../Types/namespaces/Types.api/index.md#stale)
>>>>>>> origin/main

##### statusCode?

```ts
optional statusCode: number;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1461
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1450
>>>>>>> origin/main

**Only valid for response obtained from ClientRequest.**

The 3-digit HTTP response status code. E.G. `404`.

###### Since

v0.1.1

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`statusCode`](../../../index.md#statuscode)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`statusCode`](../Types/namespaces/Types.api/index.md#statuscode)
>>>>>>> origin/main

##### statusMessage?

```ts
optional statusMessage: string;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1468
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1457
>>>>>>> origin/main

**Only valid for response obtained from ClientRequest.**

The HTTP response status message (reason phrase). E.G. `OK` or `Internal Server Error`.

###### Since

v0.11.10

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`statusMessage`](../../../index.md#statusmessage)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`statusMessage`](../Types/namespaces/Types.api/index.md#statusmessage)
>>>>>>> origin/main

##### subdomains

```ts
readonly subdomains: string[];
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:603

Return subdomains as an array.

Subdomains are the dot-separated parts of the host before the main domain of
the app. By default, the domain of the app is assumed to be the last two
parts of the host. This can be changed by setting "subdomain offset".

For example, if the domain is "tobi.ferrets.example.com":
If "subdomain offset" is not set, req.subdomains is `["ferrets", "tobi"]`.
If "subdomain offset" is 3, req.subdomains is `["tobi"]`.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`subdomains`](../../../index.md#subdomains)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`subdomains`](../Types/namespaces/Types.api/index.md#subdomains)
>>>>>>> origin/main

##### trailers

```ts
trailers: Dict<string>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1386
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1375
>>>>>>> origin/main

The request/response trailers object. Only populated at the `'end'` event.

###### Since

v0.3.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`trailers`](../../../index.md#trailers)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`trailers`](../Types/namespaces/Types.api/index.md#trailers)
>>>>>>> origin/main

##### trailersDistinct

```ts
trailersDistinct: Dict<string[]>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1393
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1382
>>>>>>> origin/main

Similar to `message.trailers`, but there is no join logic and the values are
always arrays of strings, even for headers received just once.
Only populated at the `'end'` event.

###### Since

v18.3.0, v16.17.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`trailersDistinct`](../../../index.md#trailersdistinct)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`trailersDistinct`](../Types/namespaces/Types.api/index.md#trailersdistinct)
>>>>>>> origin/main

##### url

```ts
url: string;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:657

**Only valid for request obtained from Server.**

Request URL string. This contains only the URL that is present in the actual
HTTP request. Take the following request:

```http
GET /status?name=ryan HTTP/1.1
Accept: text/plain
```

To parse the URL into its parts:

```js
new URL(`http://${process.env.HOST ?? 'localhost'}${request.url}`);
```

When `request.url` is `'/status?name=ryan'` and `process.env.HOST` is undefined:

```console
$ node
> new URL(`http://${process.env.HOST ?? 'localhost'}${request.url}`);
URL {
  href: 'http://localhost/status?name=ryan',
  origin: 'http://localhost',
  protocol: 'http:',
  username: '',
  password: '',
  host: 'localhost',
  hostname: 'localhost',
  port: '',
  pathname: '/status',
  search: '?name=ryan',
  searchParams: URLSearchParams { 'name' => 'ryan' },
  hash: ''
}
```

Ensure that you set `process.env.HOST` to the server's host name, or consider replacing this part entirely. If using `req.headers.host`, ensure proper
validation is used, as clients may specify a custom `Host` header.

###### Since

v0.1.90

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`url`](../../../index.md#url)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`url`](../Types/namespaces/Types.api/index.md#url)
>>>>>>> origin/main

##### user?

```ts
optional user: MiddlewareUserInfo;
```

<<<<<<< HEAD
Defined in: [packages/core/src/core/types/api/index.ts:96](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/api/index.ts#L96)
=======
<<<<<<<< HEAD:packages/docs/docs/api/MangoJS/namespaces/Middlewares/index.md
Defined in: [packages/core/src/core/types/api/index.ts:96](https://github.com/theunionsquare/mangojs/blob/9d4fa3aec64711a005a743cc006556ec35c346b5/packages/core/src/core/types/api/index.ts#L96)
========
Defined in: [packages/core/src/core/types/api/index.ts:96](https://github.com/theunionsquare/mangojs/blob/f7b224f75ffa2daca22096098985eed07e8948f5/packages/core/src/core/types/api/index.ts#L96)
>>>>>>>> origin/main:packages/docs/versioned_docs/version-0.5.0/api/MangoJS/namespaces/Middlewares/index.md
>>>>>>> origin/main

Authenticated user info set by auth middleware

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`user`](../../../index.md#user)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`user`](../Types/namespaces/Types.api/index.md#user)
>>>>>>> origin/main

##### xhr

```ts
readonly xhr: boolean;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:637

Check if the request was an _XMLHttpRequest_.

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`xhr`](../../../index.md#xhr)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`xhr`](../Types/namespaces/Types.api/index.md#xhr)
>>>>>>> origin/main

#### Methods

##### \_construct()?

```ts
optional _construct(callback): void;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:164
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:164
>>>>>>> origin/main

###### Parameters

###### callback

(`error?`) => `void`

###### Returns

`void`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`_construct`](../../../index.md#_construct)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`_construct`](../Types/namespaces/Types.api/index.md#_construct)
>>>>>>> origin/main

##### \_destroy()

```ts
_destroy(error, callback): void;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:605
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:605
>>>>>>> origin/main

###### Parameters

###### error

<<<<<<< HEAD
`Error`
=======
`Error` | `null`
>>>>>>> origin/main

###### callback

(`error?`) => `void`

###### Returns

`void`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`_destroy`](../../../index.md#_destroy)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`_destroy`](../Types/namespaces/Types.api/index.md#_destroy)
>>>>>>> origin/main

##### \_read()

```ts
_read(size): void;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:165
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:165
>>>>>>> origin/main

###### Parameters

###### size

`number`

###### Returns

`void`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`_read`](../../../index.md#_read)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`_read`](../Types/namespaces/Types.api/index.md#_read)
>>>>>>> origin/main

##### \[asyncDispose\]()

```ts
asyncDispose: Promise<void>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:628

Calls `readable.destroy()` with an `AbortError` and returns
a promise that fulfills when the stream is finished.
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:690

Calls `readable.destroy()` with an `AbortError` and returns a promise that fulfills when the stream is finished.
>>>>>>> origin/main

###### Returns

`Promise`\<`void`\>

###### Since

v20.4.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`[asyncDispose]`](../../../index.md#asyncdispose)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`[asyncDispose]`](../Types/namespaces/Types.api/index.md#asyncdispose)
>>>>>>> origin/main

##### \[asyncIterator\]()

```ts
asyncIterator: AsyncIterator<any>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:622
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:685
>>>>>>> origin/main

###### Returns

`AsyncIterator`\<`any`\>

<<<<<<< HEAD
`AsyncIterator` to fully consume the stream.

###### Since

v10.0.0

###### Inherited from

[`Request`](../../../index.md#request).[`[asyncIterator]`](../../../index.md#asynciterator)
=======
###### Inherited from

[`Request`](../Types/namespaces/Types.api/index.md#request).[`[asyncIterator]`](../Types/namespaces/Types.api/index.md#asynciterator)
>>>>>>> origin/main

##### \[captureRejectionSymbol\]()?

```ts
optional [captureRejectionSymbol]<K>(
   error, 
   event, ...
   args): void;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/events.d.ts:103
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/events.d.ts:103
>>>>>>> origin/main

###### Type Parameters

###### K

`K`

###### Parameters

###### error

`Error`

###### event

`string` | `symbol`

###### args

...`AnyRest`

###### Returns

`void`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`[captureRejectionSymbol]`](../../../index.md#capturerejectionsymbol)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`[captureRejectionSymbol]`](../Types/namespaces/Types.api/index.md#capturerejectionsymbol)
>>>>>>> origin/main

##### accepts()

###### Call Signature

```ts
accepts(): string[];
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:471

Check if the given `type(s)` is acceptable, returning
the best match when true, otherwise `undefined`, in which
case you should respond with 406 "Not Acceptable".

The `type` value may be a single mime type string
such as "application/json", the extension name
such as "json", a comma-delimted list such as "json, html, text/plain",
or an array `["json", "html", "text/plain"]`. When a list
or array is given the _best_ match, if any is returned.

Examples:

    // Accept: text/html
    req.accepts('html');
    // =\> "html"

    // Accept: text/*, application/json
    req.accepts('html');
    // =\> "html"
    req.accepts('text/html');
    // =\> "text/html"
    req.accepts('json, text');
    // =\> "json"
    req.accepts('application/json');
    // =\> "application/json"

    // Accept: text/*, application/json
    req.accepts('image/png');
    req.accepts('png');
    // =\> false

    // Accept: text/*;q=.5, application/json
    req.accepts(['html', 'json']);
    req.accepts('html, json');
    // =\> "json"

###### Returns

`string`[]

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`accepts`](../../../index.md#accepts)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`accepts`](../Types/namespaces/Types.api/index.md#accepts)
>>>>>>> origin/main

###### Call Signature

```ts
accepts(type): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:472

###### Parameters

###### type

`string`

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`accepts`](../../../index.md#accepts)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`accepts`](../Types/namespaces/Types.api/index.md#accepts)
>>>>>>> origin/main

###### Call Signature

```ts
accepts(type): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:473

###### Parameters

###### type

`string`[]

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`accepts`](../../../index.md#accepts)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`accepts`](../Types/namespaces/Types.api/index.md#accepts)
>>>>>>> origin/main

###### Call Signature

```ts
accepts(...type): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:474

###### Parameters

###### type

...`string`[]

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`accepts`](../../../index.md#accepts)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`accepts`](../Types/namespaces/Types.api/index.md#accepts)
>>>>>>> origin/main

##### acceptsCharsets()

###### Call Signature

```ts
acceptsCharsets(): string[];
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:483

Returns the first accepted charset of the specified character sets,
based on the request's Accept-Charset HTTP header field.
If none of the specified charsets is accepted, returns false.

For more information, or if you have issues or concerns, see accepts.

###### Returns

`string`[]

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsCharsets`](../../../index.md#acceptscharsets)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsCharsets`](../Types/namespaces/Types.api/index.md#acceptscharsets)
>>>>>>> origin/main

###### Call Signature

```ts
acceptsCharsets(charset): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:484

###### Parameters

###### charset

`string`

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsCharsets`](../../../index.md#acceptscharsets)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsCharsets`](../Types/namespaces/Types.api/index.md#acceptscharsets)
>>>>>>> origin/main

###### Call Signature

```ts
acceptsCharsets(charset): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:485

###### Parameters

###### charset

`string`[]

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsCharsets`](../../../index.md#acceptscharsets)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsCharsets`](../Types/namespaces/Types.api/index.md#acceptscharsets)
>>>>>>> origin/main

###### Call Signature

```ts
acceptsCharsets(...charset): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:486

###### Parameters

###### charset

...`string`[]

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsCharsets`](../../../index.md#acceptscharsets)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsCharsets`](../Types/namespaces/Types.api/index.md#acceptscharsets)
>>>>>>> origin/main

##### acceptsEncodings()

###### Call Signature

```ts
acceptsEncodings(): string[];
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:495

Returns the first accepted encoding of the specified encodings,
based on the request's Accept-Encoding HTTP header field.
If none of the specified encodings is accepted, returns false.

For more information, or if you have issues or concerns, see accepts.

###### Returns

`string`[]

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsEncodings`](../../../index.md#acceptsencodings)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsEncodings`](../Types/namespaces/Types.api/index.md#acceptsencodings)
>>>>>>> origin/main

###### Call Signature

```ts
acceptsEncodings(encoding): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:496

###### Parameters

###### encoding

`string`

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsEncodings`](../../../index.md#acceptsencodings)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsEncodings`](../Types/namespaces/Types.api/index.md#acceptsencodings)
>>>>>>> origin/main

###### Call Signature

```ts
acceptsEncodings(encoding): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:497

###### Parameters

###### encoding

`string`[]

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsEncodings`](../../../index.md#acceptsencodings)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsEncodings`](../Types/namespaces/Types.api/index.md#acceptsencodings)
>>>>>>> origin/main

###### Call Signature

```ts
acceptsEncodings(...encoding): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:498

###### Parameters

###### encoding

...`string`[]

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsEncodings`](../../../index.md#acceptsencodings)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsEncodings`](../Types/namespaces/Types.api/index.md#acceptsencodings)
>>>>>>> origin/main

##### acceptsLanguages()

###### Call Signature

```ts
acceptsLanguages(): string[];
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:507

Returns the first accepted language of the specified languages,
based on the request's Accept-Language HTTP header field.
If none of the specified languages is accepted, returns false.

For more information, or if you have issues or concerns, see accepts.

###### Returns

`string`[]

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsLanguages`](../../../index.md#acceptslanguages)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsLanguages`](../Types/namespaces/Types.api/index.md#acceptslanguages)
>>>>>>> origin/main

###### Call Signature

```ts
acceptsLanguages(lang): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:508

###### Parameters

###### lang

`string`

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsLanguages`](../../../index.md#acceptslanguages)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsLanguages`](../Types/namespaces/Types.api/index.md#acceptslanguages)
>>>>>>> origin/main

###### Call Signature

```ts
acceptsLanguages(lang): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:509

###### Parameters

###### lang

`string`[]

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsLanguages`](../../../index.md#acceptslanguages)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsLanguages`](../Types/namespaces/Types.api/index.md#acceptslanguages)
>>>>>>> origin/main

###### Call Signature

```ts
acceptsLanguages(...lang): string | false;
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:510

###### Parameters

###### lang

...`string`[]

###### Returns

`string` \| `false`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`acceptsLanguages`](../../../index.md#acceptslanguages)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`acceptsLanguages`](../Types/namespaces/Types.api/index.md#acceptslanguages)
>>>>>>> origin/main

##### addListener()

###### Call Signature

```ts
addListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:640
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:629
>>>>>>> origin/main

Event emitter
The defined events on documents including:
1. close
2. data
3. end
4. error
5. pause
6. readable
7. resume

###### Parameters

###### event

`"close"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`addListener`](../../../index.md#addlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`addListener`](../Types/namespaces/Types.api/index.md#addlistener)
>>>>>>> origin/main

###### Call Signature

```ts
addListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:641
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:630
>>>>>>> origin/main

Event emitter
The defined events on documents including:
1. close
2. data
3. end
4. error
5. pause
6. readable
7. resume

###### Parameters

###### event

`"data"`

###### listener

(`chunk`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`addListener`](../../../index.md#addlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`addListener`](../Types/namespaces/Types.api/index.md#addlistener)
>>>>>>> origin/main

###### Call Signature

```ts
addListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:642
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:631
>>>>>>> origin/main

Event emitter
The defined events on documents including:
1. close
2. data
3. end
4. error
5. pause
6. readable
7. resume

###### Parameters

###### event

`"end"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`addListener`](../../../index.md#addlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`addListener`](../Types/namespaces/Types.api/index.md#addlistener)
>>>>>>> origin/main

###### Call Signature

```ts
addListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:643
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:632
>>>>>>> origin/main

Event emitter
The defined events on documents including:
1. close
2. data
3. end
4. error
5. pause
6. readable
7. resume

###### Parameters

###### event

`"error"`

###### listener

(`err`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`addListener`](../../../index.md#addlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`addListener`](../Types/namespaces/Types.api/index.md#addlistener)
>>>>>>> origin/main

###### Call Signature

```ts
addListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:644
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:633
>>>>>>> origin/main

Event emitter
The defined events on documents including:
1. close
2. data
3. end
4. error
5. pause
6. readable
7. resume

###### Parameters

###### event

`"pause"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`addListener`](../../../index.md#addlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`addListener`](../Types/namespaces/Types.api/index.md#addlistener)
>>>>>>> origin/main

###### Call Signature

```ts
addListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:645
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:634
>>>>>>> origin/main

Event emitter
The defined events on documents including:
1. close
2. data
3. end
4. error
5. pause
6. readable
7. resume

###### Parameters

###### event

`"readable"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`addListener`](../../../index.md#addlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`addListener`](../Types/namespaces/Types.api/index.md#addlistener)
>>>>>>> origin/main

###### Call Signature

```ts
addListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:646
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:635
>>>>>>> origin/main

Event emitter
The defined events on documents including:
1. close
2. data
3. end
4. error
5. pause
6. readable
7. resume

###### Parameters

###### event

`"resume"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`addListener`](../../../index.md#addlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`addListener`](../Types/namespaces/Types.api/index.md#addlistener)
>>>>>>> origin/main

###### Call Signature

```ts
addListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:647
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:636
>>>>>>> origin/main

Event emitter
The defined events on documents including:
1. close
2. data
3. end
4. error
5. pause
6. readable
7. resume

###### Parameters

###### event

`string` | `symbol`

###### listener

(...`args`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`addListener`](../../../index.md#addlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`addListener`](../Types/namespaces/Types.api/index.md#addlistener)
>>>>>>> origin/main

##### asIndexedPairs()

```ts
asIndexedPairs(options?): Readable;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:580
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:580
>>>>>>> origin/main

This method returns a new stream with chunks of the underlying stream paired with a counter
in the form `[index, chunk]`. The first index value is `0` and it increases by 1 for each chunk produced.

###### Parameters

###### options?

`Pick`\<`ArrayOptions`, `"signal"`\>

###### Returns

`Readable`

a stream of indexed pairs.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`asIndexedPairs`](../../../index.md#asindexedpairs)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`asIndexedPairs`](../Types/namespaces/Types.api/index.md#asindexedpairs)
>>>>>>> origin/main

##### compose()

```ts
compose<T>(stream, options?): T;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:35
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:35
>>>>>>> origin/main

###### Type Parameters

###### T

`T` *extends* `ReadableStream`

###### Parameters

###### stream

`T` | `ComposeFnParam` | `Iterable`\<`T`, `any`, `any`\> | `AsyncIterable`\<`T`, `any`, `any`\>

###### options?

###### signal

`AbortSignal`

###### Returns

`T`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`compose`](../../../index.md#compose)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`compose`](../Types/namespaces/Types.api/index.md#compose)
>>>>>>> origin/main

##### destroy()

```ts
destroy(error?): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1474
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1463
>>>>>>> origin/main

Calls `destroy()` on the socket that received the `IncomingMessage`. If `error` is provided, an `'error'` event is emitted on the socket and `error` is passed
as an argument to any listeners on the event.

###### Parameters

###### error?

`Error`

###### Returns

`this`

###### Since

v0.3.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`destroy`](../../../index.md#destroy)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`destroy`](../Types/namespaces/Types.api/index.md#destroy)
>>>>>>> origin/main

##### drop()

```ts
drop(limit, options?): Readable;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:566
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:566
>>>>>>> origin/main

This method returns a new stream with the first *limit* chunks dropped from the start.

###### Parameters

###### limit

`number`

the number of chunks to drop from the readable.

###### options?

`Pick`\<`ArrayOptions`, `"signal"`\>

###### Returns

`Readable`

a stream with *limit* chunks dropped from the start.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`drop`](../../../index.md#drop)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`drop`](../Types/namespaces/Types.api/index.md#drop)
>>>>>>> origin/main

##### emit()

###### Call Signature

```ts
emit(event): boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:648
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:637
>>>>>>> origin/main

Synchronously calls each of the listeners registered for the event named `eventName`, in the order they were registered, passing the supplied arguments
to each.

Returns `true` if the event had listeners, `false` otherwise.

```js
import { EventEmitter } from 'node:events';
const myEmitter = new EventEmitter();

// First listener
myEmitter.on('event', function firstListener() {
  console.log('Helloooo! first listener');
});
// Second listener
myEmitter.on('event', function secondListener(arg1, arg2) {
  console.log(`event with parameters ${arg1}, ${arg2} in second listener`);
});
// Third listener
myEmitter.on('event', function thirdListener(...args) {
  const parameters = args.join(', ');
  console.log(`event with parameters ${parameters} in third listener`);
});

console.log(myEmitter.listeners('event'));

myEmitter.emit('event', 1, 2, 3, 4, 5);

// Prints:
// [
//   [Function: firstListener],
//   [Function: secondListener],
//   [Function: thirdListener]
// ]
// Helloooo! first listener
// event with parameters 1, 2 in second listener
// event with parameters 1, 2, 3, 4, 5 in third listener
```

###### Parameters

###### event

`"close"`

###### Returns

`boolean`

###### Since

v0.1.26

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`emit`](../../../index.md#emit)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`emit`](../Types/namespaces/Types.api/index.md#emit)
>>>>>>> origin/main

###### Call Signature

```ts
emit(event, chunk): boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:649
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:638
>>>>>>> origin/main

###### Parameters

###### event

`"data"`

###### chunk

`any`

###### Returns

`boolean`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`emit`](../../../index.md#emit)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`emit`](../Types/namespaces/Types.api/index.md#emit)
>>>>>>> origin/main

###### Call Signature

```ts
emit(event): boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:650
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:639
>>>>>>> origin/main

###### Parameters

###### event

`"end"`

###### Returns

`boolean`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`emit`](../../../index.md#emit)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`emit`](../Types/namespaces/Types.api/index.md#emit)
>>>>>>> origin/main

###### Call Signature

```ts
emit(event, err): boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:651
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:640
>>>>>>> origin/main

###### Parameters

###### event

`"error"`

###### err

`Error`

###### Returns

`boolean`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`emit`](../../../index.md#emit)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`emit`](../Types/namespaces/Types.api/index.md#emit)
>>>>>>> origin/main

###### Call Signature

```ts
emit(event): boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:652
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:641
>>>>>>> origin/main

###### Parameters

###### event

`"pause"`

###### Returns

`boolean`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`emit`](../../../index.md#emit)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`emit`](../Types/namespaces/Types.api/index.md#emit)
>>>>>>> origin/main

###### Call Signature

```ts
emit(event): boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:653
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:642
>>>>>>> origin/main

###### Parameters

###### event

`"readable"`

###### Returns

`boolean`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`emit`](../../../index.md#emit)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`emit`](../Types/namespaces/Types.api/index.md#emit)
>>>>>>> origin/main

###### Call Signature

```ts
emit(event): boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:654
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:643
>>>>>>> origin/main

###### Parameters

###### event

`"resume"`

###### Returns

`boolean`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`emit`](../../../index.md#emit)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`emit`](../Types/namespaces/Types.api/index.md#emit)
>>>>>>> origin/main

###### Call Signature

```ts
emit(event, ...args): boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:655
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:644
>>>>>>> origin/main

###### Parameters

###### event

`string` | `symbol`

###### args

...`any`[]

###### Returns

`boolean`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`emit`](../../../index.md#emit)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`emit`](../Types/namespaces/Types.api/index.md#emit)
>>>>>>> origin/main

##### eventNames()

```ts
eventNames(): (string | symbol)[];
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/events.d.ts:967
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/events.d.ts:967
>>>>>>> origin/main

Returns an array listing the events for which the emitter has registered
listeners. The values in the array are strings or `Symbol`s.

```js
import { EventEmitter } from 'node:events';

const myEE = new EventEmitter();
myEE.on('foo', () => {});
myEE.on('bar', () => {});

const sym = Symbol('symbol');
myEE.on(sym, () => {});

console.log(myEE.eventNames());
// Prints: [ 'foo', 'bar', Symbol(symbol) ]
```

###### Returns

(`string` \| `symbol`)[]

###### Since

v6.0.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`eventNames`](../../../index.md#eventnames)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`eventNames`](../Types/namespaces/Types.api/index.md#eventnames)
>>>>>>> origin/main

##### every()

```ts
every(fn, options?): Promise<boolean>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:545
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:545
>>>>>>> origin/main

This method is similar to `Array.prototype.every` and calls *fn* on each chunk in the stream
to check if all awaited return values are truthy value for *fn*. Once an *fn* call on a chunk
`await`ed return value is falsy, the stream is destroyed and the promise is fulfilled with `false`.
If all of the *fn* calls on the chunks return a truthy value, the promise is fulfilled with `true`.

###### Parameters

###### fn

(`data`, `options?`) => `boolean` \| `Promise`\<`boolean`\>

a function to call on each chunk of the stream. Async or not.

###### options?

`ArrayOptions`

###### Returns

`Promise`\<`boolean`\>

a promise evaluating to `true` if *fn* returned a truthy value for every one of the chunks.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`every`](../../../index.md#every)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`every`](../Types/namespaces/Types.api/index.md#every)
>>>>>>> origin/main

##### filter()

```ts
filter(fn, options?): Readable;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:473
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:473
>>>>>>> origin/main

This method allows filtering the stream. For each chunk in the stream the *fn* function will be called
and if it returns a truthy value, the chunk will be passed to the result stream.
If the *fn* function returns a promise - that promise will be `await`ed.

###### Parameters

###### fn

(`data`, `options?`) => `boolean` \| `Promise`\<`boolean`\>

a function to filter chunks from the stream. Async or not.

###### options?

`ArrayOptions`

###### Returns

`Readable`

a stream filtered with the predicate *fn*.

###### Since

v17.4.0, v16.14.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`filter`](../../../index.md#filter)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`filter`](../Types/namespaces/Types.api/index.md#filter)
>>>>>>> origin/main

##### find()

###### Call Signature

```ts
<<<<<<< HEAD
find<T>(fn, options?): Promise<T>;
```

Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:528
=======
find<T>(fn, options?): Promise<T | undefined>;
```

Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:528
>>>>>>> origin/main

This method is similar to `Array.prototype.find` and calls *fn* on each chunk in the stream
to find a chunk with a truthy value for *fn*. Once an *fn* call's awaited return value is truthy,
the stream is destroyed and the promise is fulfilled with value for which *fn* returned a truthy value.
If all of the *fn* calls on the chunks return a falsy value, the promise is fulfilled with `undefined`.

###### Type Parameters

###### T

`T`

###### Parameters

###### fn

(`data`, `options?`) => `data is T`

a function to call on each chunk of the stream. Async or not.

###### options?

`ArrayOptions`

###### Returns

<<<<<<< HEAD
`Promise`\<`T`\>
=======
`Promise`\<`T` \| `undefined`\>
>>>>>>> origin/main

a promise evaluating to the first chunk for which *fn* evaluated with a truthy value,
or `undefined` if no element was found.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`find`](../../../index.md#find-1)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`find`](../Types/namespaces/Types.api/index.md#find)
>>>>>>> origin/main

###### Call Signature

```ts
find(fn, options?): Promise<any>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:532
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:532
>>>>>>> origin/main

This method is similar to `Array.prototype.find` and calls *fn* on each chunk in the stream
to find a chunk with a truthy value for *fn*. Once an *fn* call's awaited return value is truthy,
the stream is destroyed and the promise is fulfilled with value for which *fn* returned a truthy value.
If all of the *fn* calls on the chunks return a falsy value, the promise is fulfilled with `undefined`.

###### Parameters

###### fn

(`data`, `options?`) => `boolean` \| `Promise`\<`boolean`\>

a function to call on each chunk of the stream. Async or not.

###### options?

`ArrayOptions`

###### Returns

`Promise`\<`any`\>

a promise evaluating to the first chunk for which *fn* evaluated with a truthy value,
or `undefined` if no element was found.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`find`](../../../index.md#find-1)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`find`](../Types/namespaces/Types.api/index.md#find)
>>>>>>> origin/main

##### flatMap()

```ts
flatMap(fn, options?): Readable;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:559
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:559
>>>>>>> origin/main

This method returns a new stream by applying the given callback to each chunk of the stream
and then flattening the result.

It is possible to return a stream or another iterable or async iterable from *fn* and the result streams
will be merged (flattened) into the returned stream.

###### Parameters

###### fn

(`data`, `options?`) => `any`

a function to map over every chunk in the stream. May be async. May be a stream or generator.

###### options?

`ArrayOptions`

###### Returns

`Readable`

a stream flat-mapped with the function *fn*.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`flatMap`](../../../index.md#flatmap)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`flatMap`](../Types/namespaces/Types.api/index.md#flatmap)
>>>>>>> origin/main

##### forEach()

```ts
forEach(fn, options?): Promise<void>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:492
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:492
>>>>>>> origin/main

This method allows iterating a stream. For each chunk in the stream the *fn* function will be called.
If the *fn* function returns a promise - that promise will be `await`ed.

This method is different from `for await...of` loops in that it can optionally process chunks concurrently.
In addition, a `forEach` iteration can only be stopped by having passed a `signal` option
and aborting the related AbortController while `for await...of` can be stopped with `break` or `return`.
In either case the stream will be destroyed.

This method is different from listening to the `'data'` event in that it uses the `readable` event
in the underlying machinary and can limit the number of concurrent *fn* calls.

###### Parameters

###### fn

(`data`, `options?`) => `void` \| `Promise`\<`void`\>

a function to call on each chunk of the stream. Async or not.

###### options?

`ArrayOptions`

###### Returns

`Promise`\<`void`\>

a promise for when the stream has finished.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`forEach`](../../../index.md#foreach)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`forEach`](../Types/namespaces/Types.api/index.md#foreach)
>>>>>>> origin/main

##### get()

###### Call Signature

```ts
<<<<<<< HEAD
get(name): string[];
=======
get(name): string[] | undefined;
>>>>>>> origin/main
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:428

Return request header.

The `Referrer` header field is special-cased,
both `Referrer` and `Referer` are interchangeable.

Examples:

    req.get('Content-Type');
    // =\> "text/plain"

    req.get('content-type');
    // =\> "text/plain"

    req.get('Something');
    // =\> undefined

Aliased as `req.header()`.

###### Parameters

###### name

`"set-cookie"`

###### Returns

<<<<<<< HEAD
`string`[]

###### Inherited from

[`Request`](../../../index.md#request).[`get`](../../../index.md#get-1)
=======
`string`[] \| `undefined`

###### Inherited from

[`Request`](../Types/namespaces/Types.api/index.md#request).[`get`](../Types/namespaces/Types.api/index.md#get)
>>>>>>> origin/main

###### Call Signature

```ts
<<<<<<< HEAD
get(name): string;
=======
get(name): string | undefined;
>>>>>>> origin/main
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:429

###### Parameters

###### name

`string`

###### Returns

<<<<<<< HEAD
`string`

###### Inherited from

[`Request`](../../../index.md#request).[`get`](../../../index.md#get-1)
=======
`string` \| `undefined`

###### Inherited from

[`Request`](../Types/namespaces/Types.api/index.md#request).[`get`](../Types/namespaces/Types.api/index.md#get)
>>>>>>> origin/main

##### getMaxListeners()

```ts
getMaxListeners(): number;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/events.d.ts:819
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/events.d.ts:819
>>>>>>> origin/main

Returns the current max listener value for the `EventEmitter` which is either
set by `emitter.setMaxListeners(n)` or defaults to EventEmitter.defaultMaxListeners.

###### Returns

`number`

###### Since

v1.0.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`getMaxListeners`](../../../index.md#getmaxlisteners)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`getMaxListeners`](../Types/namespaces/Types.api/index.md#getmaxlisteners)
>>>>>>> origin/main

##### header()

###### Call Signature

```ts
<<<<<<< HEAD
header(name): string[];
=======
header(name): string[] | undefined;
>>>>>>> origin/main
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:431

###### Parameters

###### name

`"set-cookie"`

###### Returns

<<<<<<< HEAD
`string`[]

###### Inherited from

[`Request`](../../../index.md#request).[`header`](../../../index.md#header)
=======
`string`[] \| `undefined`

###### Inherited from

[`Request`](../Types/namespaces/Types.api/index.md#request).[`header`](../Types/namespaces/Types.api/index.md#header)
>>>>>>> origin/main

###### Call Signature

```ts
<<<<<<< HEAD
header(name): string;
=======
header(name): string | undefined;
>>>>>>> origin/main
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:432

###### Parameters

###### name

`string`

###### Returns

<<<<<<< HEAD
`string`

###### Inherited from

[`Request`](../../../index.md#request).[`header`](../../../index.md#header)
=======
`string` \| `undefined`

###### Inherited from

[`Request`](../Types/namespaces/Types.api/index.md#request).[`header`](../Types/namespaces/Types.api/index.md#header)
>>>>>>> origin/main

##### is()

```ts
<<<<<<< HEAD
is(type): string | false;
=======
is(type): string | false | null;
>>>>>>> origin/main
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:553

Check if the incoming request contains the "Content-Type"
header field, and it contains the give mime `type`.

Examples:

     // With Content-Type: text/html; charset=utf-8
     req.is('html');
     req.is('text/html');
     req.is('text/*');
     // =\> true

     // When Content-Type is application/json
     req.is('json');
     req.is('application/json');
     req.is('application/*');
     // =\> true

     req.is('html');
     // =\> false

###### Parameters

###### type

`string` | `string`[]

###### Returns

<<<<<<< HEAD
`string` \| `false`

###### Inherited from

[`Request`](../../../index.md#request).[`is`](../../../index.md#is)
=======
`string` \| `false` \| `null`

###### Inherited from

[`Request`](../Types/namespaces/Types.api/index.md#request).[`is`](../Types/namespaces/Types.api/index.md#is)
>>>>>>> origin/main

##### isPaused()

```ts
isPaused(): boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:326
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:326
>>>>>>> origin/main

The `readable.isPaused()` method returns the current operating state of the `Readable`.
This is used primarily by the mechanism that underlies the `readable.pipe()` method.
In most typical cases, there will be no reason to use this method directly.

```js
const readable = new stream.Readable();

readable.isPaused(); // === false
readable.pause();
readable.isPaused(); // === true
readable.resume();
readable.isPaused(); // === false
```

###### Returns

`boolean`

###### Since

v0.11.14

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`isPaused`](../../../index.md#ispaused)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`isPaused`](../Types/namespaces/Types.api/index.md#ispaused)
>>>>>>> origin/main

##### iterator()

```ts
iterator(options?): AsyncIterator<any>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:456
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:456
>>>>>>> origin/main

The iterator created by this method gives users the option to cancel the destruction
of the stream if the `for await...of` loop is exited by `return`, `break`, or `throw`,
or if the iterator should destroy the stream if the stream emitted an error during iteration.

###### Parameters

###### options?

###### destroyOnReturn?

`boolean`

When set to `false`, calling `return` on the async iterator,
or exiting a `for await...of` iteration using a `break`, `return`, or `throw` will not destroy the stream.
**Default: `true`**.

###### Returns

`AsyncIterator`\<`any`\>

###### Since

v16.3.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`iterator`](../../../index.md#iterator)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`iterator`](../Types/namespaces/Types.api/index.md#iterator)
>>>>>>> origin/main

##### listenerCount()

```ts
listenerCount<K>(eventName, listener?): number;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/events.d.ts:913
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/events.d.ts:913
>>>>>>> origin/main

Returns the number of listeners listening for the event named `eventName`.
If `listener` is provided, it will return how many times the listener is found
in the list of the listeners of the event.

###### Type Parameters

###### K

`K`

###### Parameters

###### eventName

The name of the event being listened for

`string` | `symbol`

###### listener?

`Function`

The event handler function

###### Returns

`number`

###### Since

v3.2.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`listenerCount`](../../../index.md#listenercount)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`listenerCount`](../Types/namespaces/Types.api/index.md#listenercount)
>>>>>>> origin/main

##### listeners()

```ts
listeners<K>(eventName): Function[];
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/events.d.ts:832
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/events.d.ts:832
>>>>>>> origin/main

Returns a copy of the array of listeners for the event named `eventName`.

```js
server.on('connection', (stream) => {
  console.log('someone connected!');
});
console.log(util.inspect(server.listeners('connection')));
// Prints: [ [Function] ]
```

###### Type Parameters

###### K

`K`

###### Parameters

###### eventName

`string` | `symbol`

###### Returns

`Function`[]

###### Since

v0.1.26

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`listeners`](../../../index.md#listeners)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`listeners`](../Types/namespaces/Types.api/index.md#listeners)
>>>>>>> origin/main

##### map()

```ts
map(fn, options?): Readable;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:464
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:464
>>>>>>> origin/main

This method allows mapping over the stream. The *fn* function will be called for every chunk in the stream.
If the *fn* function returns a promise - that promise will be `await`ed before being passed to the result stream.

###### Parameters

###### fn

(`data`, `options?`) => `any`

a function to map over every chunk in the stream. Async or not.

###### options?

`ArrayOptions`

###### Returns

`Readable`

a stream mapped with the function *fn*.

###### Since

v17.4.0, v16.14.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`map`](../../../index.md#map)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`map`](../Types/namespaces/Types.api/index.md#map)
>>>>>>> origin/main

##### off()

```ts
off<K>(eventName, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/events.d.ts:792
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/events.d.ts:792
>>>>>>> origin/main

Alias for `emitter.removeListener()`.

###### Type Parameters

###### K

`K`

###### Parameters

###### eventName

`string` | `symbol`

###### listener

(...`args`) => `void`

###### Returns

`this`

###### Since

v10.0.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`off`](../../../index.md#off)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`off`](../Types/namespaces/Types.api/index.md#off)
>>>>>>> origin/main

##### on()

###### Call Signature

```ts
on(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:656
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:645
>>>>>>> origin/main

Adds the `listener` function to the end of the listeners array for the event
named `eventName`. No checks are made to see if the `listener` has already
been added. Multiple calls passing the same combination of `eventName` and
`listener` will result in the `listener` being added, and called, multiple times.

```js
server.on('connection', (stream) => {
  console.log('someone connected!');
});
```

Returns a reference to the `EventEmitter`, so that calls can be chained.

By default, event listeners are invoked in the order they are added. The `emitter.prependListener()` method can be used as an alternative to add the
event listener to the beginning of the listeners array.

```js
import { EventEmitter } from 'node:events';
const myEE = new EventEmitter();
myEE.on('foo', () => console.log('a'));
myEE.prependListener('foo', () => console.log('b'));
myEE.emit('foo');
// Prints:
//   b
//   a
```

###### Parameters

###### event

`"close"`

###### listener

() => `void`

The callback function

###### Returns

`this`

###### Since

v0.1.101

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`on`](../../../index.md#on)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`on`](../Types/namespaces/Types.api/index.md#on)
>>>>>>> origin/main

###### Call Signature

```ts
on(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:657
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:646
>>>>>>> origin/main

###### Parameters

###### event

`"data"`

###### listener

(`chunk`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`on`](../../../index.md#on)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`on`](../Types/namespaces/Types.api/index.md#on)
>>>>>>> origin/main

###### Call Signature

```ts
on(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:658
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:647
>>>>>>> origin/main

###### Parameters

###### event

`"end"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`on`](../../../index.md#on)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`on`](../Types/namespaces/Types.api/index.md#on)
>>>>>>> origin/main

###### Call Signature

```ts
on(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:659
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:648
>>>>>>> origin/main

###### Parameters

###### event

`"error"`

###### listener

(`err`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`on`](../../../index.md#on)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`on`](../Types/namespaces/Types.api/index.md#on)
>>>>>>> origin/main

###### Call Signature

```ts
on(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:660
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:649
>>>>>>> origin/main

###### Parameters

###### event

`"pause"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`on`](../../../index.md#on)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`on`](../Types/namespaces/Types.api/index.md#on)
>>>>>>> origin/main

###### Call Signature

```ts
on(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:661
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:650
>>>>>>> origin/main

###### Parameters

###### event

`"readable"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`on`](../../../index.md#on)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`on`](../Types/namespaces/Types.api/index.md#on)
>>>>>>> origin/main

###### Call Signature

```ts
on(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:662
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:651
>>>>>>> origin/main

###### Parameters

###### event

`"resume"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`on`](../../../index.md#on)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`on`](../Types/namespaces/Types.api/index.md#on)
>>>>>>> origin/main

###### Call Signature

```ts
on(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:663
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:652
>>>>>>> origin/main

###### Parameters

###### event

`string` | `symbol`

###### listener

(...`args`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`on`](../../../index.md#on)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`on`](../Types/namespaces/Types.api/index.md#on)
>>>>>>> origin/main

##### once()

###### Call Signature

```ts
once(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:664
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:653
>>>>>>> origin/main

Adds a **one-time** `listener` function for the event named `eventName`. The
next time `eventName` is triggered, this listener is removed and then invoked.

```js
server.once('connection', (stream) => {
  console.log('Ah, we have our first user!');
});
```

Returns a reference to the `EventEmitter`, so that calls can be chained.

By default, event listeners are invoked in the order they are added. The `emitter.prependOnceListener()` method can be used as an alternative to add the
event listener to the beginning of the listeners array.

```js
import { EventEmitter } from 'node:events';
const myEE = new EventEmitter();
myEE.once('foo', () => console.log('a'));
myEE.prependOnceListener('foo', () => console.log('b'));
myEE.emit('foo');
// Prints:
//   b
//   a
```

###### Parameters

###### event

`"close"`

###### listener

() => `void`

The callback function

###### Returns

`this`

###### Since

v0.3.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`once`](../../../index.md#once)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`once`](../Types/namespaces/Types.api/index.md#once)
>>>>>>> origin/main

###### Call Signature

```ts
once(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:665
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:654
>>>>>>> origin/main

###### Parameters

###### event

`"data"`

###### listener

(`chunk`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`once`](../../../index.md#once)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`once`](../Types/namespaces/Types.api/index.md#once)
>>>>>>> origin/main

###### Call Signature

```ts
once(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:666
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:655
>>>>>>> origin/main

###### Parameters

###### event

`"end"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`once`](../../../index.md#once)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`once`](../Types/namespaces/Types.api/index.md#once)
>>>>>>> origin/main

###### Call Signature

```ts
once(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:667
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:656
>>>>>>> origin/main

###### Parameters

###### event

`"error"`

###### listener

(`err`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`once`](../../../index.md#once)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`once`](../Types/namespaces/Types.api/index.md#once)
>>>>>>> origin/main

###### Call Signature

```ts
once(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:668
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:657
>>>>>>> origin/main

###### Parameters

###### event

`"pause"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`once`](../../../index.md#once)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`once`](../Types/namespaces/Types.api/index.md#once)
>>>>>>> origin/main

###### Call Signature

```ts
once(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:669
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:658
>>>>>>> origin/main

###### Parameters

###### event

`"readable"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`once`](../../../index.md#once)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`once`](../Types/namespaces/Types.api/index.md#once)
>>>>>>> origin/main

###### Call Signature

```ts
once(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:670
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:659
>>>>>>> origin/main

###### Parameters

###### event

`"resume"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`once`](../../../index.md#once)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`once`](../Types/namespaces/Types.api/index.md#once)
>>>>>>> origin/main

###### Call Signature

```ts
once(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:671
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:660
>>>>>>> origin/main

###### Parameters

###### event

`string` | `symbol`

###### listener

(...`args`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`once`](../../../index.md#once)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`once`](../Types/namespaces/Types.api/index.md#once)
>>>>>>> origin/main

##### pause()

```ts
pause(): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:290
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:290
>>>>>>> origin/main

The `readable.pause()` method will cause a stream in flowing mode to stop
emitting `'data'` events, switching out of flowing mode. Any data that
becomes available will remain in the internal buffer.

```js
const readable = getReadableStreamSomehow();
readable.on('data', (chunk) => {
  console.log(`Received ${chunk.length} bytes of data.`);
  readable.pause();
  console.log('There will be no additional data for 1 second.');
  setTimeout(() => {
    console.log('Now data will start flowing again.');
    readable.resume();
  }, 1000);
});
```

The `readable.pause()` method has no effect if there is a `'readable'` event listener.

###### Returns

`this`

###### Since

v0.9.4

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`pause`](../../../index.md#pause)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`pause`](../Types/namespaces/Types.api/index.md#pause)
>>>>>>> origin/main

##### pipe()

```ts
pipe<T>(destination, options?): T;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:29
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:29
>>>>>>> origin/main

###### Type Parameters

###### T

`T` *extends* `WritableStream`

###### Parameters

###### destination

`T`

###### options?

###### end?

`boolean`

###### Returns

`T`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`pipe`](../../../index.md#pipe)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`pipe`](../Types/namespaces/Types.api/index.md#pipe)
>>>>>>> origin/main

##### prependListener()

###### Call Signature

```ts
prependListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:672
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:661
>>>>>>> origin/main

Adds the `listener` function to the _beginning_ of the listeners array for the
event named `eventName`. No checks are made to see if the `listener` has
already been added. Multiple calls passing the same combination of `eventName`
and `listener` will result in the `listener` being added, and called, multiple times.

```js
server.prependListener('connection', (stream) => {
  console.log('someone connected!');
});
```

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Parameters

###### event

`"close"`

###### listener

() => `void`

The callback function

###### Returns

`this`

###### Since

v6.0.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependListener`](../../../index.md#prependlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependListener`](../Types/namespaces/Types.api/index.md#prependlistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:673
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:662
>>>>>>> origin/main

###### Parameters

###### event

`"data"`

###### listener

(`chunk`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependListener`](../../../index.md#prependlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependListener`](../Types/namespaces/Types.api/index.md#prependlistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:674
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:663
>>>>>>> origin/main

###### Parameters

###### event

`"end"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependListener`](../../../index.md#prependlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependListener`](../Types/namespaces/Types.api/index.md#prependlistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:675
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:664
>>>>>>> origin/main

###### Parameters

###### event

`"error"`

###### listener

(`err`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependListener`](../../../index.md#prependlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependListener`](../Types/namespaces/Types.api/index.md#prependlistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:676
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:665
>>>>>>> origin/main

###### Parameters

###### event

`"pause"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependListener`](../../../index.md#prependlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependListener`](../Types/namespaces/Types.api/index.md#prependlistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:677
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:666
>>>>>>> origin/main

###### Parameters

###### event

`"readable"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependListener`](../../../index.md#prependlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependListener`](../Types/namespaces/Types.api/index.md#prependlistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:678
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:667
>>>>>>> origin/main

###### Parameters

###### event

`"resume"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependListener`](../../../index.md#prependlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependListener`](../Types/namespaces/Types.api/index.md#prependlistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:679
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:668
>>>>>>> origin/main

###### Parameters

###### event

`string` | `symbol`

###### listener

(...`args`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependListener`](../../../index.md#prependlistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependListener`](../Types/namespaces/Types.api/index.md#prependlistener)
>>>>>>> origin/main

##### prependOnceListener()

###### Call Signature

```ts
prependOnceListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:680
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:669
>>>>>>> origin/main

Adds a **one-time**`listener` function for the event named `eventName` to the _beginning_ of the listeners array. The next time `eventName` is triggered, this
listener is removed, and then invoked.

```js
server.prependOnceListener('connection', (stream) => {
  console.log('Ah, we have our first user!');
});
```

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Parameters

###### event

`"close"`

###### listener

() => `void`

The callback function

###### Returns

`this`

###### Since

v6.0.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependOnceListener`](../../../index.md#prependoncelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependOnceListener`](../Types/namespaces/Types.api/index.md#prependoncelistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependOnceListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:681
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:670
>>>>>>> origin/main

###### Parameters

###### event

`"data"`

###### listener

(`chunk`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependOnceListener`](../../../index.md#prependoncelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependOnceListener`](../Types/namespaces/Types.api/index.md#prependoncelistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependOnceListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:682
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:671
>>>>>>> origin/main

###### Parameters

###### event

`"end"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependOnceListener`](../../../index.md#prependoncelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependOnceListener`](../Types/namespaces/Types.api/index.md#prependoncelistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependOnceListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:683
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:672
>>>>>>> origin/main

###### Parameters

###### event

`"error"`

###### listener

(`err`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependOnceListener`](../../../index.md#prependoncelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependOnceListener`](../Types/namespaces/Types.api/index.md#prependoncelistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependOnceListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:684
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:673
>>>>>>> origin/main

###### Parameters

###### event

`"pause"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependOnceListener`](../../../index.md#prependoncelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependOnceListener`](../Types/namespaces/Types.api/index.md#prependoncelistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependOnceListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:685
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:674
>>>>>>> origin/main

###### Parameters

###### event

`"readable"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependOnceListener`](../../../index.md#prependoncelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependOnceListener`](../Types/namespaces/Types.api/index.md#prependoncelistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependOnceListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:686
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:675
>>>>>>> origin/main

###### Parameters

###### event

`"resume"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependOnceListener`](../../../index.md#prependoncelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependOnceListener`](../Types/namespaces/Types.api/index.md#prependoncelistener)
>>>>>>> origin/main

###### Call Signature

```ts
prependOnceListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:687
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:676
>>>>>>> origin/main

###### Parameters

###### event

`string` | `symbol`

###### listener

(...`args`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`prependOnceListener`](../../../index.md#prependoncelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`prependOnceListener`](../Types/namespaces/Types.api/index.md#prependoncelistener)
>>>>>>> origin/main

##### push()

```ts
push(chunk, encoding?): boolean;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:446
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:446
>>>>>>> origin/main

###### Parameters

###### chunk

`any`

###### encoding?

`BufferEncoding`

###### Returns

`boolean`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`push`](../../../index.md#push)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`push`](../Types/namespaces/Types.api/index.md#push)
>>>>>>> origin/main

##### range()

```ts
<<<<<<< HEAD
range(size, options?): Ranges | Result;
=======
range(size, options?): Ranges | Result | undefined;
>>>>>>> origin/main
```

Defined in: node\_modules/.pnpm/@types+express-serve-static-core@5.1.1/node\_modules/@types/express-serve-static-core/index.d.ts:524

Parse Range header field, capping to the given `size`.

Unspecified ranges such as "0-" require knowledge of your resource length. In
the case of a byte range this is of course the total number of bytes.
If the Range header field is not given `undefined` is returned.
If the Range header field is given, return value is a result of range-parser.
See more ./types/range-parser/index.d.ts

NOTE: remember that ranges are inclusive, so for example "Range: users=0-3"
should respond with 4 users when available, not 3.

###### Parameters

###### size

`number`

###### options?

`Options`

###### Returns

<<<<<<< HEAD
`Ranges` \| `Result`

###### Inherited from

[`Request`](../../../index.md#request).[`range`](../../../index.md#range)
=======
`Ranges` \| `Result` \| `undefined`

###### Inherited from

[`Request`](../Types/namespaces/Types.api/index.md#request).[`range`](../Types/namespaces/Types.api/index.md#range)
>>>>>>> origin/main

##### rawListeners()

```ts
rawListeners<K>(eventName): Function[];
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/events.d.ts:863
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/events.d.ts:863
>>>>>>> origin/main

Returns a copy of the array of listeners for the event named `eventName`,
including any wrappers (such as those created by `.once()`).

```js
import { EventEmitter } from 'node:events';
const emitter = new EventEmitter();
emitter.once('log', () => console.log('log once'));

// Returns a new Array with a function `onceWrapper` which has a property
// `listener` which contains the original listener bound above
const listeners = emitter.rawListeners('log');
const logFnWrapper = listeners[0];

// Logs "log once" to the console and does not unbind the `once` event
logFnWrapper.listener();

// Logs "log once" to the console and removes the listener
logFnWrapper();

emitter.on('log', () => console.log('log persistently'));
// Will return a new Array with a single function bound by `.on()` above
const newListeners = emitter.rawListeners('log');

// Logs "log persistently" twice
newListeners[0]();
emitter.emit('log');
```

###### Type Parameters

###### K

`K`

###### Parameters

###### eventName

`string` | `symbol`

###### Returns

`Function`[]

###### Since

v9.4.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`rawListeners`](../../../index.md#rawlisteners)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`rawListeners`](../Types/namespaces/Types.api/index.md#rawlisteners)
>>>>>>> origin/main

##### read()

```ts
read(size?): any;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:243
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:243
>>>>>>> origin/main

The `readable.read()` method reads data out of the internal buffer and
returns it. If no data is available to be read, `null` is returned. By default,
the data is returned as a `Buffer` object unless an encoding has been
specified using the `readable.setEncoding()` method or the stream is operating
in object mode.

The optional `size` argument specifies a specific number of bytes to read. If
`size` bytes are not available to be read, `null` will be returned _unless_ the
stream has ended, in which case all of the data remaining in the internal buffer
will be returned.

If the `size` argument is not specified, all of the data contained in the
internal buffer will be returned.

The `size` argument must be less than or equal to 1 GiB.

The `readable.read()` method should only be called on `Readable` streams
operating in paused mode. In flowing mode, `readable.read()` is called
automatically until the internal buffer is fully drained.

```js
const readable = getReadableStreamSomehow();

// 'readable' may be triggered multiple times as data is buffered in
readable.on('readable', () => {
  let chunk;
  console.log('Stream is readable (new data received in buffer)');
  // Use a loop to make sure we read all currently available data
  while (null !== (chunk = readable.read())) {
    console.log(`Read ${chunk.length} bytes of data...`);
  }
});

// 'end' will be triggered once when there is no more data available
readable.on('end', () => {
  console.log('Reached end of stream.');
});
```

Each call to `readable.read()` returns a chunk of data, or `null`. The chunks
are not concatenated. A `while` loop is necessary to consume all data
currently in the buffer. When reading a large file `.read()` may return `null`,
having consumed all buffered content so far, but there is still more data to
come not yet buffered. In this case a new `'readable'` event will be emitted
when there is more data in the buffer. Finally the `'end'` event will be
emitted when there is no more data to come.

Therefore to read a file's whole contents from a `readable`, it is necessary
to collect chunks across multiple `'readable'` events:

```js
const chunks = [];

readable.on('readable', () => {
  let chunk;
  while (null !== (chunk = readable.read())) {
    chunks.push(chunk);
  }
});

readable.on('end', () => {
  const content = chunks.join('');
});
```

A `Readable` stream in object mode will always return a single item from
a call to `readable.read(size)`, regardless of the value of the `size` argument.

If the `readable.read()` method returns a chunk of data, a `'data'` event will
also be emitted.

Calling [read](#read) after the `'end'` event has
been emitted will return `null`. No runtime error will be raised.

###### Parameters

###### size?

`number`

Optional argument to specify how much data to read.

###### Returns

`any`

###### Since

v0.9.4

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`read`](../../../index.md#read)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`read`](../Types/namespaces/Types.api/index.md#read)
>>>>>>> origin/main

##### reduce()

###### Call Signature

```ts
reduce<T>(
   fn, 
   initial?, 
options?): Promise<T>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:595
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:595
>>>>>>> origin/main

This method calls *fn* on each chunk of the stream in order, passing it the result from the calculation
on the previous element. It returns a promise for the final value of the reduction.

If no *initial* value is supplied the first chunk of the stream is used as the initial value.
If the stream is empty, the promise is rejected with a `TypeError` with the `ERR_INVALID_ARGS` code property.

The reducer function iterates the stream element-by-element which means that there is no *concurrency* parameter
or parallelism. To perform a reduce concurrently, you can extract the async function to `readable.map` method.

###### Type Parameters

###### T

`T` = `any`

###### Parameters

###### fn

(`previous`, `data`, `options?`) => `T`

a reducer function to call over every chunk in the stream. Async or not.

###### initial?

`undefined`

the initial value to use in the reduction.

###### options?

`Pick`\<`ArrayOptions`, `"signal"`\>

###### Returns

`Promise`\<`T`\>

a promise for the final value of the reduction.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`reduce`](../../../index.md#reduce)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`reduce`](../Types/namespaces/Types.api/index.md#reduce)
>>>>>>> origin/main

###### Call Signature

```ts
reduce<T>(
   fn, 
   initial, 
options?): Promise<T>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:600
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:600
>>>>>>> origin/main

This method calls *fn* on each chunk of the stream in order, passing it the result from the calculation
on the previous element. It returns a promise for the final value of the reduction.

If no *initial* value is supplied the first chunk of the stream is used as the initial value.
If the stream is empty, the promise is rejected with a `TypeError` with the `ERR_INVALID_ARGS` code property.

The reducer function iterates the stream element-by-element which means that there is no *concurrency* parameter
or parallelism. To perform a reduce concurrently, you can extract the async function to `readable.map` method.

###### Type Parameters

###### T

`T` = `any`

###### Parameters

###### fn

(`previous`, `data`, `options?`) => `T`

a reducer function to call over every chunk in the stream. Async or not.

###### initial

`T`

the initial value to use in the reduction.

###### options?

`Pick`\<`ArrayOptions`, `"signal"`\>

###### Returns

`Promise`\<`T`\>

a promise for the final value of the reduction.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`reduce`](../../../index.md#reduce)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`reduce`](../Types/namespaces/Types.api/index.md#reduce)
>>>>>>> origin/main

##### removeAllListeners()

```ts
removeAllListeners(eventName?): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/events.d.ts:803
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/events.d.ts:803
>>>>>>> origin/main

Removes all listeners, or those of the specified `eventName`.

It is bad practice to remove listeners added elsewhere in the code,
particularly when the `EventEmitter` instance was created by some other
component or module (e.g. sockets or file streams).

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Parameters

###### eventName?

`string` | `symbol`

###### Returns

`this`

###### Since

v0.1.26

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`removeAllListeners`](../../../index.md#removealllisteners)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`removeAllListeners`](../Types/namespaces/Types.api/index.md#removealllisteners)
>>>>>>> origin/main

##### removeListener()

###### Call Signature

```ts
removeListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:688
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:677
>>>>>>> origin/main

Removes the specified `listener` from the listener array for the event named `eventName`.

```js
const callback = (stream) => {
  console.log('someone connected!');
};
server.on('connection', callback);
// ...
server.removeListener('connection', callback);
```

`removeListener()` will remove, at most, one instance of a listener from the
listener array. If any single listener has been added multiple times to the
listener array for the specified `eventName`, then `removeListener()` must be
called multiple times to remove each instance.

Once an event is emitted, all listeners attached to it at the
time of emitting are called in order. This implies that any `removeListener()` or `removeAllListeners()` calls _after_ emitting and _before_ the last listener finishes execution
will not remove them from`emit()` in progress. Subsequent events behave as expected.

```js
import { EventEmitter } from 'node:events';
class MyEmitter extends EventEmitter {}
const myEmitter = new MyEmitter();

const callbackA = () => {
  console.log('A');
  myEmitter.removeListener('event', callbackB);
};

const callbackB = () => {
  console.log('B');
};

myEmitter.on('event', callbackA);

myEmitter.on('event', callbackB);

// callbackA removes listener callbackB but it will still be called.
// Internal listener array at time of emit [callbackA, callbackB]
myEmitter.emit('event');
// Prints:
//   A
//   B

// callbackB is now removed.
// Internal listener array [callbackA]
myEmitter.emit('event');
// Prints:
//   A
```

Because listeners are managed using an internal array, calling this will
change the position indices of any listener registered _after_ the listener
being removed. This will not impact the order in which listeners are called,
but it means that any copies of the listener array as returned by
the `emitter.listeners()` method will need to be recreated.

When a single function has been added as a handler multiple times for a single
event (as in the example below), `removeListener()` will remove the most
recently added instance. In the example the `once('ping')` listener is removed:

```js
import { EventEmitter } from 'node:events';
const ee = new EventEmitter();

function pong() {
  console.log('pong');
}

ee.on('ping', pong);
ee.once('ping', pong);
ee.removeListener('ping', pong);

ee.emit('ping');
ee.emit('ping');
```

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Parameters

###### event

`"close"`

###### listener

() => `void`

###### Returns

`this`

###### Since

v0.1.26

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`removeListener`](../../../index.md#removelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`removeListener`](../Types/namespaces/Types.api/index.md#removelistener)
>>>>>>> origin/main

###### Call Signature

```ts
removeListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:689
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:678
>>>>>>> origin/main

###### Parameters

###### event

`"data"`

###### listener

(`chunk`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`removeListener`](../../../index.md#removelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`removeListener`](../Types/namespaces/Types.api/index.md#removelistener)
>>>>>>> origin/main

###### Call Signature

```ts
removeListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:690
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:679
>>>>>>> origin/main

###### Parameters

###### event

`"end"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`removeListener`](../../../index.md#removelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`removeListener`](../Types/namespaces/Types.api/index.md#removelistener)
>>>>>>> origin/main

###### Call Signature

```ts
removeListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:691
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:680
>>>>>>> origin/main

###### Parameters

###### event

`"error"`

###### listener

(`err`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`removeListener`](../../../index.md#removelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`removeListener`](../Types/namespaces/Types.api/index.md#removelistener)
>>>>>>> origin/main

###### Call Signature

```ts
removeListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:692
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:681
>>>>>>> origin/main

###### Parameters

###### event

`"pause"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`removeListener`](../../../index.md#removelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`removeListener`](../Types/namespaces/Types.api/index.md#removelistener)
>>>>>>> origin/main

###### Call Signature

```ts
removeListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:693
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:682
>>>>>>> origin/main

###### Parameters

###### event

`"readable"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`removeListener`](../../../index.md#removelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`removeListener`](../Types/namespaces/Types.api/index.md#removelistener)
>>>>>>> origin/main

###### Call Signature

```ts
removeListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:694
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:683
>>>>>>> origin/main

###### Parameters

###### event

`"resume"`

###### listener

() => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`removeListener`](../../../index.md#removelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`removeListener`](../Types/namespaces/Types.api/index.md#removelistener)
>>>>>>> origin/main

###### Call Signature

```ts
removeListener(event, listener): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:695
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:684
>>>>>>> origin/main

###### Parameters

###### event

`string` | `symbol`

###### listener

(...`args`) => `void`

###### Returns

`this`

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`removeListener`](../../../index.md#removelistener)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`removeListener`](../Types/namespaces/Types.api/index.md#removelistener)
>>>>>>> origin/main

##### resume()

```ts
resume(): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:309
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:309
>>>>>>> origin/main

The `readable.resume()` method causes an explicitly paused `Readable` stream to
resume emitting `'data'` events, switching the stream into flowing mode.

The `readable.resume()` method can be used to fully consume the data from a
stream without actually processing any of that data:

```js
getReadableStreamSomehow()
  .resume()
  .on('end', () => {
    console.log('Reached the end, but did not read anything.');
  });
```

The `readable.resume()` method has no effect if there is a `'readable'` event listener.

###### Returns

`this`

###### Since

v0.9.4

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`resume`](../../../index.md#resume)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`resume`](../Types/namespaces/Types.api/index.md#resume)
>>>>>>> origin/main

##### setEncoding()

```ts
setEncoding(encoding): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:268
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:268
>>>>>>> origin/main

The `readable.setEncoding()` method sets the character encoding for
data read from the `Readable` stream.

By default, no encoding is assigned and stream data will be returned as `Buffer` objects. Setting an encoding causes the stream data
to be returned as strings of the specified encoding rather than as `Buffer` objects. For instance, calling `readable.setEncoding('utf8')` will cause the
output data to be interpreted as UTF-8 data, and passed as strings. Calling `readable.setEncoding('hex')` will cause the data to be encoded in hexadecimal
string format.

The `Readable` stream will properly handle multi-byte characters delivered
through the stream that would otherwise become improperly decoded if simply
pulled from the stream as `Buffer` objects.

```js
const readable = getReadableStreamSomehow();
readable.setEncoding('utf8');
readable.on('data', (chunk) => {
  assert.equal(typeof chunk, 'string');
  console.log('Got %d characters of string data:', chunk.length);
});
```

###### Parameters

###### encoding

`BufferEncoding`

The encoding to use.

###### Returns

`this`

###### Since

v0.9.4

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`setEncoding`](../../../index.md#setencoding)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`setEncoding`](../Types/namespaces/Types.api/index.md#setencoding)
>>>>>>> origin/main

##### setMaxListeners()

```ts
setMaxListeners(n): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/events.d.ts:813
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/events.d.ts:813
>>>>>>> origin/main

By default `EventEmitter`s will print a warning if more than `10` listeners are
added for a particular event. This is a useful default that helps finding
memory leaks. The `emitter.setMaxListeners()` method allows the limit to be
modified for this specific `EventEmitter` instance. The value can be set to `Infinity` (or `0`) to indicate an unlimited number of listeners.

Returns a reference to the `EventEmitter`, so that calls can be chained.

###### Parameters

###### n

`number`

###### Returns

`this`

###### Since

v0.3.5

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`setMaxListeners`](../../../index.md#setmaxlisteners)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`setMaxListeners`](../Types/namespaces/Types.api/index.md#setmaxlisteners)
>>>>>>> origin/main

##### setTimeout()

```ts
setTimeout(msecs, callback?): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/http.d.ts:1404
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/http.d.ts:1393
>>>>>>> origin/main

Calls `message.socket.setTimeout(msecs, callback)`.

###### Parameters

###### msecs

`number`

###### callback?

() => `void`

###### Returns

`this`

###### Since

v0.5.9

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`setTimeout`](../../../index.md#settimeout)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`setTimeout`](../Types/namespaces/Types.api/index.md#settimeout)
>>>>>>> origin/main

##### some()

```ts
some(fn, options?): Promise<boolean>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:514
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:514
>>>>>>> origin/main

This method is similar to `Array.prototype.some` and calls *fn* on each chunk in the stream
until the awaited return value is `true` (or any truthy value). Once an *fn* call on a chunk
`await`ed return value is truthy, the stream is destroyed and the promise is fulfilled with `true`.
If none of the *fn* calls on the chunks return a truthy value, the promise is fulfilled with `false`.

###### Parameters

###### fn

(`data`, `options?`) => `boolean` \| `Promise`\<`boolean`\>

a function to call on each chunk of the stream. Async or not.

###### options?

`ArrayOptions`

###### Returns

`Promise`\<`boolean`\>

a promise evaluating to `true` if *fn* returned a truthy value for at least one of the chunks.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`some`](../../../index.md#some)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`some`](../Types/namespaces/Types.api/index.md#some)
>>>>>>> origin/main

##### take()

```ts
take(limit, options?): Readable;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:573
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:573
>>>>>>> origin/main

This method returns a new stream with the first *limit* chunks.

###### Parameters

###### limit

`number`

the number of chunks to take from the readable.

###### options?

`Pick`\<`ArrayOptions`, `"signal"`\>

###### Returns

`Readable`

a stream with *limit* chunks taken.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`take`](../../../index.md#take)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`take`](../Types/namespaces/Types.api/index.md#take)
>>>>>>> origin/main

##### toArray()

```ts
toArray(options?): Promise<any[]>;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:504
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:504
>>>>>>> origin/main

This method allows easily obtaining the contents of a stream.

As this method reads the entire stream into memory, it negates the benefits of streams. It's intended
for interoperability and convenience, not as the primary way to consume streams.

###### Parameters

###### options?

`Pick`\<`ArrayOptions`, `"signal"`\>

###### Returns

`Promise`\<`any`[]\>

a promise containing an array with the contents of the stream.

###### Since

v17.5.0

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`toArray`](../../../index.md#toarray)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`toArray`](../Types/namespaces/Types.api/index.md#toarray)
>>>>>>> origin/main

##### unpipe()

```ts
unpipe(destination?): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:353
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:353
>>>>>>> origin/main

The `readable.unpipe()` method detaches a `Writable` stream previously attached
using the [pipe](#pipe) method.

If the `destination` is not specified, then _all_ pipes are detached.

If the `destination` is specified, but no pipe is set up for it, then
the method does nothing.

```js
import fs from 'node:fs';
const readable = getReadableStreamSomehow();
const writable = fs.createWriteStream('file.txt');
// All the data from readable goes into 'file.txt',
// but only for the first second.
readable.pipe(writable);
setTimeout(() => {
  console.log('Stop writing to file.txt.');
  readable.unpipe(writable);
  console.log('Manually close the file stream.');
  writable.end();
}, 1000);
```

###### Parameters

###### destination?

`WritableStream`

Optional specific stream to unpipe

###### Returns

`this`

###### Since

v0.9.4

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`unpipe`](../../../index.md#unpipe)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`unpipe`](../Types/namespaces/Types.api/index.md#unpipe)
>>>>>>> origin/main

##### unshift()

```ts
unshift(chunk, encoding?): void;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:419
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:419
>>>>>>> origin/main

Passing `chunk` as `null` signals the end of the stream (EOF) and behaves the
same as `readable.push(null)`, after which no more data can be written. The EOF
signal is put at the end of the buffer and any buffered data will still be
flushed.

The `readable.unshift()` method pushes a chunk of data back into the internal
buffer. This is useful in certain situations where a stream is being consumed by
code that needs to "un-consume" some amount of data that it has optimistically
pulled out of the source, so that the data can be passed on to some other party.

The `stream.unshift(chunk)` method cannot be called after the `'end'` event
has been emitted or a runtime error will be thrown.

Developers using `stream.unshift()` often should consider switching to
use of a `Transform` stream instead. See the `API for stream implementers` section for more information.

```js
// Pull off a header delimited by \n\n.
// Use unshift() if we get too much.
// Call the callback with (error, header, stream).
import { StringDecoder } from 'node:string_decoder';
function parseHeader(stream, callback) {
  stream.on('error', callback);
  stream.on('readable', onReadable);
  const decoder = new StringDecoder('utf8');
  let header = '';
  function onReadable() {
    let chunk;
    while (null !== (chunk = stream.read())) {
      const str = decoder.write(chunk);
      if (str.includes('\n\n')) {
        // Found the header boundary.
        const split = str.split(/\n\n/);
        header += split.shift();
        const remaining = split.join('\n\n');
        const buf = Buffer.from(remaining, 'utf8');
        stream.removeListener('error', callback);
        // Remove the 'readable' listener before unshifting.
        stream.removeListener('readable', onReadable);
        if (buf.length)
          stream.unshift(buf);
        // Now the body of the message can be read from the stream.
        callback(null, header, stream);
        return;
      }
      // Still reading the header.
      header += str;
    }
  }
}
```

Unlike [push](#push), `stream.unshift(chunk)` will not
end the reading process by resetting the internal reading state of the stream.
This can cause unexpected results if `readable.unshift()` is called during a
read (i.e. from within a [\_read](#_read) implementation on a
custom stream). Following the call to `readable.unshift()` with an immediate [push](#push) will reset the reading state appropriately,
however it is best to simply avoid calling `readable.unshift()` while in the
process of performing a read.

###### Parameters

###### chunk

`any`

Chunk of data to unshift onto the read queue. For streams not operating in object mode, `chunk` must
be a \{string\}, \{Buffer\}, \{TypedArray\}, \{DataView\} or `null`. For object mode streams, `chunk` may be any JavaScript value.

###### encoding?

`BufferEncoding`

Encoding of string chunks. Must be a valid `Buffer` encoding, such as `'utf8'` or `'ascii'`.

###### Returns

`void`

###### Since

v0.9.11

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`unshift`](../../../index.md#unshift)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`unshift`](../Types/namespaces/Types.api/index.md#unshift)
>>>>>>> origin/main

##### wrap()

```ts
wrap(stream): this;
```

<<<<<<< HEAD
Defined in: node\_modules/.pnpm/@types+node@24.10.9/node\_modules/@types/node/stream.d.ts:445
=======
Defined in: node\_modules/.pnpm/@types+node@22.20.7/node\_modules/@types/node/stream.d.ts:445
>>>>>>> origin/main

Prior to Node.js 0.10, streams did not implement the entire `node:stream` module API as it is currently defined. (See `Compatibility` for more
information.)

When using an older Node.js library that emits `'data'` events and has a [pause](#pause) method that is advisory only, the `readable.wrap()` method can be used to create a `Readable`
stream that uses
the old stream as its data source.

It will rarely be necessary to use `readable.wrap()` but the method has been
provided as a convenience for interacting with older Node.js applications and
libraries.

```js
import { OldReader } from './old-api-module.js';
import { Readable } from 'node:stream';
const oreader = new OldReader();
const myReader = new Readable().wrap(oreader);

myReader.on('readable', () => {
  myReader.read(); // etc.
});
```

###### Parameters

###### stream

`ReadableStream`

An "old style" readable stream

###### Returns

`this`

###### Since

v0.9.4

###### Inherited from

<<<<<<< HEAD
[`Request`](../../../index.md#request).[`wrap`](../../../index.md#wrap)
=======
[`Request`](../Types/namespaces/Types.api/index.md#request).[`wrap`](../Types/namespaces/Types.api/index.md#wrap)
>>>>>>> origin/main
