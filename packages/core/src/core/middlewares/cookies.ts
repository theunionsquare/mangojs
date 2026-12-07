import { createHmac, timingSafeEqual } from "node:crypto";
import type { NextFunction, Request, Response, RequestHandler } from "express";

/** Options for {@link createCookieParser} and `ServerBuilder.setCookieParser`. */
export interface CookieParserOptions {
  /**
   * Secret(s) for signed cookies (`res.cookie(name, value, { signed: true })`,
   * which needs `req.secret`; this middleware sets it to the first secret).
   * Verified values go to `req.signedCookies`; a cookie with a bad signature
   * is `false` there, as with the `cookie-parser` package.
   */
  secret?: string | string[];
}

/**
 * Parses the `Cookie` header into `req.cookies` (and `req.signedCookies`).
 *
 * Unlike `cookie-parser`, values are always strings: `j:` JSON cookies are
 * not decoded, so a cookie can never turn into an object (which would let a
 * client pass `{"$ne": ...}`-style values where a token string is expected).
 * Signed cookies use the `cookie-parser` format (`s:value.signature`,
 * HMAC-SHA256), so cookies set by either work with both.
 */
export function createCookieParser(options: CookieParserOptions = {}): RequestHandler {
  const secrets = options.secret === undefined ? [] : [options.secret].flat();
  return (req: Request, _res: Response, next: NextFunction) => {
    const r = req as Request & {
      cookies?: Record<string, string>;
      signedCookies?: Record<string, string | false>;
      secret?: string;
    };
    if (secrets.length > 0) r.secret = secrets[0];
    const cookies: Record<string, string> = Object.create(null);
    const signed: Record<string, string | false> = Object.create(null);

    for (const [name, value] of parseCookieHeader(req.headers.cookie)) {
      if (secrets.length > 0 && value.startsWith("s:")) {
        signed[name] = unsign(value.slice(2), secrets);
      } else {
        cookies[name] = value;
      }
    }
    r.cookies = cookies;
    r.signedCookies = signed;
    next();
  };
}

function parseCookieHeader(header: string | undefined): [string, string][] {
  if (!header) return [];
  const out: [string, string][] = [];
  const seen = new Set<string>();
  for (const part of header.split(";")) {
    const eq = part.indexOf("=");
    if (eq <= 0) continue;
    const name = part.slice(0, eq).trim();
    if (!name || seen.has(name)) continue; // first occurrence wins, as in `cookie`
    let value = part.slice(eq + 1).trim();
    if (value.startsWith('"') && value.endsWith('"') && value.length >= 2) {
      value = value.slice(1, -1);
    }
    try {
      value = decodeURIComponent(value);
    } catch {
      // keep the raw value
    }
    seen.add(name);
    out.push([name, value]);
  }
  return out;
}

function unsign(input: string, secrets: string[]): string | false {
  const dot = input.lastIndexOf(".");
  if (dot < 0) return false;
  const value = input.slice(0, dot);
  const given = Buffer.from(input.slice(dot + 1));
  for (const secret of secrets) {
    const expected = Buffer.from(
      createHmac("sha256", secret).update(value).digest("base64").replace(/=+$/, ""),
    );
    if (expected.length === given.length && timingSafeEqual(expected, given)) {
      return value;
    }
  }
  return false;
}
