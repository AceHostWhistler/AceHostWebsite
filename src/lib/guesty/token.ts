/**
 * Server-only Guesty access token, renewed by the site itself.
 *
 * Guesty tokens last 24 hours and only 5 may be requested per 24 hours per
 * client ID. So one token is shared by all server instances (sharedStore), and:
 *   - it is renewed RENEW_AHEAD_MS before it expires, while the old one still
 *     works, by whichever instance gets the lock (about 1.3 requests a day)
 *   - a failed renewal is harmless: the old token stays in use and the
 *     renewal is tried again
 *   - no token is ever requested unless it can be shared and recorded
 *   - requests are counted and capped below Guesty's limit, and a 429 is
 *     remembered by every instance
 *   - only production renews; previews and builds must not use up the limit
 *
 * GUESTY_ACCESS_TOKEN is optional: used while valid, never relied upon.
 */
import { createHash } from "crypto";
import { GuestyError } from "./error";
import { sharedStore, type SharedStore } from "./sharedStore";

const TOKEN_URL = "https://open-api.guesty.com/oauth2/token";
const HOUR = 60 * 60_000;
const DAY = 24 * HOUR;
/** Renew when less than this is left. */
const RENEW_AHEAD_MS = 6 * HOUR;
/** A token with less than this left is not used. */
const MIN_LEFT_MS = 60_000;
/** Guesty allows 5; keep one in reserve. */
const MAX_REQUESTS_PER_DAY = 4;
/** After a failed renewal or a busy lock, leave the shared store alone this long. */
const RECHECK_MS = 60_000;
/** A token Guesty rejects within this time of issue is not an expiry problem. */
const MIN_AGE_TO_REPLACE_MS = HOUR;

export type AccessToken = { accessToken: string; expiresAt: number };
/** blocked until (ms), and when tokens were requested in the last 24 hours. */
type RenewalState = { until?: number; requests?: number[]; client?: string };

let memory: AccessToken | null = null;
let nextCheckAt = 0;
/** While Guesty refuses new tokens: fail fast instead of taking the lock on every request. */
let failFast: { until: number; error: unknown } | null = null;
let inflight: Promise<AccessToken> | null = null;
const rejected = new Set<string>();

/** New Guesty credentials get their own token, count and block. */
function clientKey(): string {
  return createHash("sha256")
    .update(process.env.GUESTY_CLIENT_ID ?? "")
    .digest("hex")
    .slice(0, 12);
}
const tokenKey = () => `guesty:token:${clientKey()}`;
const stateKey = () => `guesty:state:${clientKey()}`;
const lockKey = () => `guesty:lock:${clientKey()}`;

const left = (t: AccessToken) => t.expiresAt - Date.now();

function usable(t: AccessToken | null | undefined): t is AccessToken {
  return !!t?.accessToken && left(t) > MIN_LEFT_MS && !rejected.has(t.accessToken);
}

function longest(...tokens: (AccessToken | null | undefined)[]): AccessToken | null {
  return tokens.filter(usable).sort((a, b) => b.expiresAt - a.expiresAt)[0] ?? null;
}

function envToken(): AccessToken | null {
  const raw = process.env.GUESTY_ACCESS_TOKEN?.trim();
  if (!raw) return null;
  try {
    const { exp } = JSON.parse(Buffer.from(raw.split(".")[1] ?? "", "base64url").toString("utf8")) as {
      exp?: number;
    };
    return exp ? { accessToken: raw, expiresAt: exp * 1000 } : null;
  } catch {
    return null;
  }
}

async function readState(store: SharedStore): Promise<RenewalState> {
  const s = (await store.get<RenewalState>(stateKey())) ?? {};
  // The local file name does not include the client ID.
  if (s.client && s.client !== clientKey()) return {};
  return { ...s, requests: (s.requests ?? []).filter((t) => Date.now() - t < DAY) };
}

async function writeState(store: SharedStore, s: RenewalState): Promise<void> {
  await store.set(stateKey(), { ...s, client: clientKey() }, DAY / 1000);
}

/** Why this process may not request tokens, or null if it may. */
function renewalDisabled(): string | null {
  if (!process.env.GUESTY_CLIENT_ID || !process.env.GUESTY_CLIENT_SECRET) {
    return "GUESTY_CLIENT_ID / GUESTY_CLIENT_SECRET not set";
  }
  if (process.env.VERCEL) {
    if (process.env.VERCEL_ENV !== "production") return "only production renews the Guesty token";
    if (process.env.NEXT_PHASE === "phase-production-build") return "builds do not renew the Guesty token";
  }
  return null;
}

const blockedError = (until: number) =>
  new GuestyError(`Guesty token requests are blocked until ${new Date(until).toISOString()}`, 429);

/** Ask Guesty for a token. Caller holds the lock. */
async function requestToken(store: SharedStore): Promise<AccessToken> {
  const state = await readState(store);
  if (state.until && state.until > Date.now()) {
    throw blockedError(state.until);
  }
  const requests = state.requests ?? [];
  if (requests.length >= MAX_REQUESTS_PER_DAY) {
    throw new GuestyError("Guesty token request limit reached for today", 429);
  }
  // Count it first, so a crash or timeout can never lead to uncounted requests.
  requests.push(Date.now());
  await writeState(store, { requests });

  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      scope: "open-api",
      client_id: process.env.GUESTY_CLIENT_ID!,
      client_secret: process.env.GUESTY_CLIENT_SECRET!,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  const json = (await res.json().catch(() => ({}))) as { access_token?: string; expires_in?: number };
  if (!res.ok || !json.access_token) {
    const asked = Number(res.headers.get("retry-after") || res.headers.get("ratelimit-reset"));
    const fallbackSec = res.status === 429 ? 3600 : 120;
    const waitSec = Math.min(Math.max(60, asked > 0 ? asked : fallbackSec), DAY / 1000);
    // Guesty issued nothing, so this one does not count towards our own cap.
    requests.pop();
    await writeState(store, { requests, until: Date.now() + waitSec * 1000 });
    throw new GuestyError(`Guesty token request failed (${res.status})`, res.status === 429 ? 429 : 502);
  }
  const token = {
    accessToken: json.access_token,
    expiresAt: Date.now() + (json.expires_in ?? 86400) * 1000,
  };
  await store.set(tokenKey(), token, left(token) / 1000);
  console.log("[guesty] access token renewed, valid until", new Date(token.expiresAt).toISOString());
  return token;
}

/** Find the best shared token and renew it when it is due. */
async function resolveToken(): Promise<AccessToken> {
  const store = sharedStore();
  const readShared = () =>
    store
      ? store.get<AccessToken>(tokenKey()).catch((err) => {
          console.error("[guesty] shared token read failed", err);
          return null;
        })
      : Promise.resolve(null);

  let best = longest(memory, await readShared(), envToken());
  if (best && left(best) > RENEW_AHEAD_MS) return best;

  const disabled = store ? renewalDisabled() : "no shared store for the Guesty token";
  let problem: unknown = disabled ? new GuestyError(disabled, 502) : null;
  if (!best && failFast && failFast.until > Date.now()) throw failFast.error;
  if (!disabled && store) {
    try {
      const state = await readState(store);
      if (state.until && state.until > Date.now()) throw blockedError(state.until);
      if (await store.tryLock(lockKey(), 30)) {
        try {
          // Another instance may have renewed it just before we got the lock.
          const shared = await readShared();
          if (usable(shared) && left(shared) > RENEW_AHEAD_MS) return shared;
          return await requestToken(store);
        } finally {
          await store.del(lockKey()).catch(() => undefined);
        }
      }
      // Another instance is renewing. Only wait for it if there is no token to use.
      for (let i = 0; !best && i < 16; i++) {
        await new Promise((r) => setTimeout(r, 500));
        best = longest(await readShared());
      }
    } catch (err) {
      problem = err;
      console.error("[guesty] token renewal failed", err instanceof Error ? err.message : err);
    }
  }
  if (best) {
    nextCheckAt = Date.now() + RECHECK_MS;
    return best;
  }
  const error = problem ?? new GuestyError("No Guesty access token available", 502);
  failFast = { until: Date.now() + 15_000, error };
  throw error;
}

export async function getAccessToken(): Promise<AccessToken> {
  if (usable(memory) && (left(memory) > RENEW_AHEAD_MS || Date.now() < nextCheckAt)) return memory;
  if (!inflight) {
    inflight = resolveToken()
      .then((t) => (memory = t))
      .finally(() => {
        inflight = null;
      });
  }
  return inflight;
}

/**
 * Guesty answered 401/403. Returns true if the token was dropped and the call
 * is worth repeating with another. A recently issued token is kept: replacing
 * it would not help, and repeating that would use up the daily limit.
 */
export async function reportRejectedToken(t: AccessToken, status: number): Promise<boolean> {
  const age = DAY - left(t);
  // 403 also means "no permission for this endpoint", so only believe it near expiry.
  if (age < MIN_AGE_TO_REPLACE_MS || (status === 403 && left(t) > 5 * 60_000)) return false;
  rejected.add(t.accessToken);
  if (memory?.accessToken === t.accessToken) memory = null;
  return true;
}

/** For the health check. Contains no secrets. */
export async function tokenStatus() {
  const store = sharedStore();
  const state = store ? await readState(store).catch(() => null) : null;
  const blockedUntil = state?.until && state.until > Date.now() ? state.until : null;
  return {
    store: store?.kind ?? "none",
    renewal: renewalDisabled() ?? "on",
    validUntil: usable(memory) ? new Date(memory.expiresAt).toISOString() : null,
    requestsLast24h: state?.requests?.length ?? null,
    blockedUntil: blockedUntil ? new Date(blockedUntil).toISOString() : null,
  };
}
