import { createPublicKey, type KeyObject } from "node:crypto";
import { AuthenticationError } from "../errors/AuthenticationError.js";

/** Options for JWKS key lookup (`JWTStrategyOptions.jwks`). */
export interface JwksOptions {
  /** How long fetched keys are reused, in ms. Default 10 minutes. */
  cacheTtlMs?: number;
  /** Minimum time between refetches triggered by an unknown `kid`, in ms. Default 30 s. */
  cooldownMs?: number;
  /** Fetch timeout in ms. Default 5000. */
  timeoutMs?: number;
}

interface Jwk {
  kid?: string;
  kty?: string;
  use?: string;
  [k: string]: unknown;
}

/**
 * Fetches and caches the signing keys published at a JWKS URI (Auth0,
 * Cognito, Entra ID, Keycloak, Google). Keys are refetched after `cacheTtlMs`,
 * or early when a token names an unknown `kid` (at most once per
 * `cooldownMs`, so bad tokens cannot flood the provider).
 *
 * An unreachable endpoint fails with `AuthenticationError.unavailable()` (503).
 *
 * @internal Used by JWTStrategy.
 */
export class JwksKeySource {
  private keys = new Map<string, KeyObject>();
  private fetchedAt = 0;
  private lastAttempt = 0;
  private inFlight: Promise<void> | null = null;
  private readonly ttl: number;
  private readonly cooldown: number;
  private readonly timeout: number;

  constructor(private readonly uri: string, options: JwksOptions = {}) {
    this.ttl = options.cacheTtlMs ?? 10 * 60_000;
    this.cooldown = options.cooldownMs ?? 30_000;
    this.timeout = options.timeoutMs ?? 5000;
  }

  /** The key for `kid` (or the only key when the token has no `kid`). */
  async getKey(kid: string | undefined): Promise<KeyObject> {
    const now = Date.now();
    const stale = now - this.fetchedAt > this.ttl;
    const unknown = kid !== undefined && !this.keys.has(kid);
    if (this.keys.size === 0 || stale || (unknown && now - this.lastAttempt > this.cooldown)) {
      try {
        await this.refresh();
      } catch (error) {
        // Serve cached keys while the provider is down; fail only without any.
        if (this.keys.size === 0) throw error;
      }
    }
    const key = kid !== undefined ? this.keys.get(kid) : this.keys.size === 1 ? [...this.keys.values()][0] : undefined;
    if (!key) {
      throw AuthenticationError.invalidToken("unknown signing key");
    }
    return key;
  }

  private refresh(): Promise<void> {
    if (!this.inFlight) {
      this.inFlight = this.fetchKeys().finally(() => {
        this.inFlight = null;
      });
    }
    return this.inFlight;
  }

  private async fetchKeys(): Promise<void> {
    this.lastAttempt = Date.now();
    let body: { keys?: Jwk[] };
    try {
      const res = await fetch(this.uri, { signal: AbortSignal.timeout(this.timeout) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      body = (await res.json()) as { keys?: Jwk[] };
    } catch {
      throw AuthenticationError.unavailable(30);
    }
    const next = new Map<string, KeyObject>();
    for (const jwk of body.keys ?? []) {
      if (jwk.use && jwk.use !== "sig") continue;
      try {
        next.set(jwk.kid ?? "", createPublicKey({ key: jwk as any, format: "jwk" }));
      } catch {
        // skip keys Node cannot import
      }
    }
    if (next.size === 0) throw AuthenticationError.unavailable(30);
    this.keys = next;
    this.fetchedAt = Date.now();
  }
}
