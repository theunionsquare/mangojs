/** Query-string / key=value parameters whose values are secrets. Compared case-insensitively. */
const SENSITIVE_PARAMS = new Set([
  "password",
  "pass",
  "pwd",
  "sslpassword",
  "sslkey",
  "secret",
  "token",
  "access_token",
  "apikey",
  "api_key",
  "authmechanismproperties",
  "options",
]);

const MASK = "***";

/**
 * Masks credentials in a database connection string so it can be logged or
 * put in an error message.
 *
 * - URL form (`postgres://`, `postgresql://`, `mongodb://`, `mongodb+srv://`,
 *   multi-host, ...): the password in the user-info part becomes `***`; the
 *   username, hosts, port and database stay visible. Sensitive query parameters
 *   (`password`, `sslpassword`, `sslkey`, `options`, ...) are masked too.
 * - `key=value` form (libpq style): `password=...` and other sensitive keys
 *   are masked.
 *
 * Never throws; empty or non-string input returns `""`.
 *
 * @example
 * redactConnectionString("postgres://app:s3cret@db:5432/main?sslmode=require")
 * // => "postgres://app:***@db:5432/main?sslmode=require"
 */
export function redactConnectionString(connectionString: unknown): string {
  if (typeof connectionString !== "string" || connectionString === "") {
    return "";
  }
  const schemeMatch = /^[a-z][a-z0-9+.-]*:\/\//i.exec(connectionString);
  return schemeMatch
    ? redactUrlForm(connectionString, schemeMatch[0].length)
    : redactKeyValueForm(connectionString);
}

function redactUrlForm(value: string, afterScheme: number): string {
  // The user-info "@" is the last "@" before the first "/", "?" or "#" that
  // follows the first "@". This keeps passwords with a raw "@", "?" or "#"
  // fully masked, and ignores "@" that only appear in the path or query.
  const firstAt = value.indexOf("@", afterScheme);
  let authorityEnd = firstIndexOf(value, ["/", "?", "#"], afterScheme);
  let head = value.slice(0, authorityEnd);

  if (firstAt !== -1) {
    const delimiterAfterAt = firstIndexOf(value, ["/", "?", "#"], firstAt);
    const at = value.lastIndexOf("@", delimiterAfterAt - 1);
    const userInfo = value.slice(afterScheme, at);
    const colon = userInfo.indexOf(":");
    // user:password never spans a "/"; "host:5432/db?x=a@b" has no user-info.
    if (colon !== -1 && !userInfo.includes("/")) {
      authorityEnd = delimiterAfterAt;
      head =
        value.slice(0, afterScheme) +
        userInfo.slice(0, colon + 1) +
        MASK +
        value.slice(at, authorityEnd);
    }
  }

  return head + redactQuery(value.slice(authorityEnd));
}

function redactQuery(rest: string): string {
  // rest = "/path?query#fragment" (any part optional)
  const q = rest.indexOf("?");
  if (q === -1) return rest;
  return rest.slice(0, q) + redactQueryString(rest.slice(q));
}

function redactQueryString(tail: string): string {
  if (!tail.startsWith("?")) return tail;
  const hash = tail.indexOf("#");
  const query = hash === -1 ? tail.slice(1) : tail.slice(1, hash);
  const fragment = hash === -1 ? "" : tail.slice(hash);
  const parts = query.split("&").map((pair) => {
    const eq = pair.indexOf("=");
    if (eq === -1) return pair;
    return isSensitive(pair.slice(0, eq)) ? `${pair.slice(0, eq)}=${MASK}` : pair;
  });
  return `?${parts.join("&")}${fragment}`;
}

function redactKeyValueForm(value: string): string {
  return value.replace(
    /([A-Za-z_]+)(\s*=\s*)('(?:[^'\\]|\\.)*'|\S+)/g,
    (match, key: string, sep: string) => (isSensitive(key) ? `${key}${sep}${MASK}` : match),
  );
}

function isSensitive(key: string): boolean {
  let decoded = key;
  try {
    decoded = decodeURIComponent(key);
  } catch {
    // keep raw key
  }
  return SENSITIVE_PARAMS.has(decoded.trim().toLowerCase());
}

function firstIndexOf(value: string, chars: string[], from: number): number {
  let min = value.length;
  for (const c of chars) {
    const i = value.indexOf(c, from);
    if (i !== -1 && i < min) min = i;
  }
  return min;
}
