/**
 * Server-only Guesty Open API client. The access token is shared and renewed
 * automatically: see ./token.
 */
import { GuestyError } from "./error";
import { redisCommand, redisConfig } from "./sharedStore";
import { getAccessToken, reportRejectedToken } from "./token";

export { GuestyError, redisCommand, redisConfig };

const API_BASE = "https://open-api.guesty.com/v1";
/** Reads are safe to give up on and repeat; writes are never cut short. */
const READ_TIMEOUT_MS = 12_000;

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

type FetchOpts = {
  method?: "GET" | "POST" | "PUT" | "DELETE";
  query?: Record<string, string | number | boolean | undefined>;
  body?: unknown;
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function guestyFetch<T = unknown>(
  pathname: string,
  { method = "GET", query, body }: FetchOpts = {}
): Promise<T> {
  const url = new URL(API_BASE + pathname);
  for (const [k, v] of Object.entries(query ?? {})) {
    if (v !== undefined) url.searchParams.set(k, String(v));
  }
  const isRead = method === "GET";

  for (let attempt = 0; attempt < 3; attempt++) {
    const lastTry = attempt === 2;
    const token = await getAccessToken();
    let res: Response;
    let text: string;
    try {
      res = await fetch(url, {
        method,
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token.accessToken}`,
          ...(body ? { "Content-Type": "application/json" } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
        cache: "no-store",
        ...(isRead ? { signal: AbortSignal.timeout(READ_TIMEOUT_MS) } : {}),
      });
      text = await res.text();
    } catch (err) {
      // Never repeat a write: Guesty may have processed it.
      if (isRead && attempt === 0) continue;
      throw new GuestyError(`Guesty ${method} ${pathname} unreachable: ${(err as Error).message}`, 502);
    }

    if ((res.status === 401 || res.status === 403) && attempt === 0) {
      if (await reportRejectedToken(token, res.status)) continue;
    }
    if (res.status === 429 && !lastTry) {
      const wait = Number(res.headers.get("retry-after") ?? "1");
      await sleep(Math.min(Number.isFinite(wait) ? Math.max(wait, 0.5) : 1, 5) * 1000);
      continue;
    }
    if (res.status >= 500 && isRead && attempt === 0) {
      await sleep(400);
      continue;
    }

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
