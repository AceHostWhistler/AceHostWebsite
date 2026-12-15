/**
 * Server-only Guesty Open API client.
 *
 * Guesty allows only 5 OAuth token generations per 24h per client ID, so the
 * access token is cached and shared:
 *   1. in memory (per serverless instance)
 *   2. in Upstash Redis when KV_REST_API_URL/KV_REST_API_TOKEN (or
 *      UPSTASH_REDIS_REST_URL/UPSTASH_REDIS_REST_TOKEN) are set — production
 *   3. in a local git-ignored file (.guesty-token.json) — local development
 */
import { promises as fs } from "fs";
import path from "path";

const API_BASE = "https://open-api.guesty.com/v1";
const TOKEN_URL = "https://open-api.guesty.com/oauth2/token";
const CACHE_KEY = "guesty:open-api:token";
const LOCAL_CACHE_FILE = path.join(process.cwd(), ".guesty-token.json");
const MINT_BLOCK_FILE = path.join(process.cwd(), ".guesty-mint-block.json");
/** Refresh this long before Guesty's stated expiry. */
const EXPIRY_MARGIN_MS = 10 * 60 * 1000;
/** Skip further OAuth mints until this time after a 429. */
let mintBlockedUntil = 0;

type CachedToken = { accessToken: string; expiresAt: number };

/**
 * The local token file is used off Vercel (next dev, and local `next build` /
 * `next start`, whose parallel build workers would otherwise each request a
 * token). On Vercel the filesystem is per-instance, so Redis is required.
 */
const useLocalTokenFile = () => !process.env.VERCEL;

let memoryToken: CachedToken | null = null;
let inflightToken: Promise<CachedToken> | null = null;

export class GuestyError extends Error {
  constructor(
    message: string,
    public status: number,
    public body?: unknown
  ) {
    super(message);
    this.name = "GuestyError";
  }
}

export function redisConfig() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token =
    process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

export async function redisCommand(cmd: (string | number)[]): Promise<unknown> {
  const cfg = redisConfig();
  if (!cfg) return null;
  const res = await fetch(cfg.url, {
    method: "POST",
    headers: { Authorization: `Bearer ${cfg.token}` },
    body: JSON.stringify(cmd),
    cache: "no-store",
  });
  if (!res.ok) throw new Error(`Redis ${cmd[0]} failed: ${res.status}`);
  const json = (await res.json()) as { result?: unknown };
  return json.result ?? null;
}

/**
 * Distributed lock (Upstash). Returns true if acquired, false if held by
 * someone else, null if no Redis is configured.
 */
export async function redisTryLock(key: string, token: string, ttlMs: number): Promise<boolean | null> {
  if (!redisConfig()) return null;
  return (await redisCommand(["SET", key, token, "NX", "PX", ttlMs])) === "OK";
}

export async function redisUnlock(key: string, token: string): Promise<void> {
  if (!redisConfig()) return;
  await redisCommand([
    "EVAL",
    "if redis.call('get', KEYS[1]) == ARGV[1] then return redis.call('del', KEYS[1]) else return 0 end",
    1,
    key,
    token,
  ]).catch((err) => console.error("[guesty] unlock failed", err));
}

function isFresh(t: CachedToken | null, marginMs = EXPIRY_MARGIN_MS): t is CachedToken {
  return !!t && t.expiresAt - marginMs > Date.now();
}

/** Env JWT is still usable. On Vercel this is the shared token; do not mint another. */
function envTokenStillValid(): CachedToken | null {
  const t = envToken();
  return t && t.expiresAt > Date.now() + 30_000 ? t : null;
}

/**
 * A token provided in GUESTY_ACCESS_TOKEN (e.g. on Vercel before Redis is set
 * up), used while its JWT "exp" is in the future. Avoids minting new tokens.
 */
function envToken(): CachedToken | null {
  const raw = process.env.GUESTY_ACCESS_TOKEN?.trim();
  if (!raw) return null;
  try {
    const payload = JSON.parse(Buffer.from(raw.split(".")[1] ?? "", "base64url").toString("utf8")) as { exp?: number };
    return payload.exp ? { accessToken: raw, expiresAt: payload.exp * 1000 } : null;
  } catch {
    return null;
  }
}

async function readSharedToken(): Promise<CachedToken | null> {
  const fromEnv = envToken();
  if (isFresh(fromEnv)) return fromEnv;
  try {
    if (redisConfig()) {
      const raw = await redisCommand(["GET", CACHE_KEY]);
      return typeof raw === "string" ? (JSON.parse(raw) as CachedToken) : null;
    }
    if (useLocalTokenFile()) {
      const raw = await fs.readFile(LOCAL_CACHE_FILE, "utf8");
      return JSON.parse(raw) as CachedToken;
    }
  } catch {
    /* cache miss */
  }
  return null;
}

async function writeSharedToken(t: CachedToken): Promise<void> {
  try {
    if (redisConfig()) {
      const ttlSec = Math.max(60, Math.floor((t.expiresAt - Date.now()) / 1000));
      await redisCommand(["SET", CACHE_KEY, JSON.stringify(t), "EX", ttlSec]);
      return;
    }
    if (useLocalTokenFile()) {
      await fs.writeFile(LOCAL_CACHE_FILE, JSON.stringify(t), { mode: 0o600 });
    }
  } catch (err) {
    console.error("[guesty] could not persist token cache", err);
  }
}

async function readMintBlock(): Promise<void> {
  if (mintBlockedUntil > Date.now()) return;
  try {
    const raw = await fs.readFile(MINT_BLOCK_FILE, "utf8");
    const until = (JSON.parse(raw) as { until?: number }).until;
    if (typeof until === "number") mintBlockedUntil = until;
  } catch {
    /* no block file */
  }
}

async function blockMinting(seconds: number): Promise<void> {
  mintBlockedUntil = Date.now() + Math.max(60, seconds) * 1000;
  if (!useLocalTokenFile()) return;
  try {
    await fs.writeFile(MINT_BLOCK_FILE, JSON.stringify({ until: mintBlockedUntil }), { mode: 0o600 });
  } catch (err) {
    console.error("[guesty] could not persist mint block", err);
  }
}

async function requestNewToken(): Promise<CachedToken> {
  const clientId = process.env.GUESTY_CLIENT_ID;
  const clientSecret = process.env.GUESTY_CLIENT_SECRET;
  if (!clientId || !clientSecret) {
    throw new GuestyError("GUESTY_CLIENT_ID / GUESTY_CLIENT_SECRET not set", 500);
  }
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/x-www-form-urlencoded",
    },
    body: new URLSearchParams({
      grant_type: "client_credentials",
      scope: "open-api",
      client_id: clientId,
      client_secret: clientSecret,
    }),
    cache: "no-store",
  });
  const json = (await res.json().catch(() => ({}))) as {
    access_token?: string;
    expires_in?: number;
  };
  if (res.status === 429) {
    const wait = Number(res.headers.get("retry-after") || res.headers.get("ratelimit-reset") || "3600");
    await blockMinting(Number.isFinite(wait) ? wait : 3600);
    throw new GuestyError(`Guesty token request failed (${res.status})`, res.status);
  }
  if (!res.ok || !json.access_token) {
    throw new GuestyError(`Guesty token request failed (${res.status})`, res.status);
  }
  return {
    accessToken: json.access_token,
    expiresAt: Date.now() + (json.expires_in ?? 86400) * 1000,
  };
}

async function getToken(forceRefresh = false): Promise<string> {
  if (!forceRefresh && isFresh(memoryToken)) return memoryToken.accessToken;

  // Vercel has no shared Redis. GUESTY_ACCESS_TOKEN is the one token every
  // instance must use. Minting on cold starts burns Guesty's daily cap and
  // takes date search down to website-only homes (Nest / Hygge).
  if (!useLocalTokenFile()) {
    const env = envToken();
    if (env) {
      memoryToken = env;
      return env.accessToken;
    }
    throw new GuestyError("GUESTY_ACCESS_TOKEN is not set", 502);
  }

  const envValid = envTokenStillValid();
  if (!forceRefresh && envValid) {
    memoryToken = envValid;
    return envValid.accessToken;
  }

  if (!forceRefresh) {
    const shared = await readSharedToken();
    if (isFresh(shared)) {
      memoryToken = shared;
      return shared.accessToken;
    }
  }

  await readMintBlock();
  if (Date.now() < mintBlockedUntil) {
    throw new GuestyError("Guesty token request failed (429)", 429);
  }

  if (!inflightToken) {
    inflightToken = requestNewToken()
      .then(async (t) => {
        memoryToken = t;
        await writeSharedToken(t);
        return t;
      })
      .finally(() => {
        inflightToken = null;
      });
  }
  return (await inflightToken).accessToken;
}

type FetchOpts = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  query?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
};

export async function guestyFetch<T = unknown>(
  pathname: string,
  { method = "GET", query, body }: FetchOpts = {}
): Promise<T> {
  const url = new URL(API_BASE + pathname);
  for (const [k, v] of Object.entries(query ?? {})) {
    if (v !== undefined) url.searchParams.set(k, String(v));
  }

  for (let attempt = 0; attempt < 3; attempt++) {
    const token = await getToken();
    const res = await fetch(url, {
      method,
      headers: {
        Accept: "application/json",
        Authorization: `Bearer ${token}`,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      body: body ? JSON.stringify(body) : undefined,
      cache: "no-store",
    });

    if ((res.status === 401 || res.status === 403) && attempt === 0) {
      // On Vercel never mint a replacement. One shared env JWT is the quota.
      if (!useLocalTokenFile() && envToken()) {
        const msg =
          (safeJson(await res.text()) as { error?: { message?: string }; message?: string } | null)
            ?.error?.message ||
          "Guesty rejected the site access token";
        throw new GuestyError(typeof msg === "string" ? msg : "Guesty unauthorized", res.status);
      }
      memoryToken = null;
      await redisCommand(["DEL", CACHE_KEY]).catch(() => null);
      await fs.unlink(LOCAL_CACHE_FILE).catch(() => null);
      continue;
    }
    if (res.status === 429 && attempt < 2) {
      const wait = Number(res.headers.get("retry-after") ?? "1");
      await new Promise((r) => setTimeout(r, Math.min(wait, 5) * 1000));
      continue;
    }

    const text = await res.text();
    const json = text ? safeJson(text) : null;
    if (!res.ok) {
      const msg =
        (json as { message?: string; error?: { message?: string } } | null)
          ?.error?.message ||
        (json as { message?: string } | null)?.message ||
        `Guesty ${method} ${pathname} failed`;
      throw new GuestyError(msg, res.status, json ?? text);
    }
    return json as T;
  }
  throw new GuestyError("Guesty request failed after retries", 502);
}

function safeJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
