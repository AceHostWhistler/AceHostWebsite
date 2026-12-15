/**
 * Server-only small key/value store shared by every server instance.
 *
 *   1. Upstash Redis, when its env vars are set
 *   2. Vercel Runtime Cache: built in, no setup, kept across deployments,
 *      shared by all functions of the environment in a region
 *   3. git-ignored local files, off Vercel (next dev / local next build)
 *
 * sharedStore() returns null when nothing genuinely shared is available.
 * @vercel/functions silently falls back to per-instance memory in that case,
 * which would let every instance request its own Guesty token and burn the
 * daily limit, so the real cache is detected explicitly.
 */
import { promises as fs } from "fs";
import path from "path";
import { getCache } from "@vercel/functions";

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
    signal: AbortSignal.timeout(5_000),
  });
  if (!res.ok) throw new Error(`Redis ${cmd[0]} failed: ${res.status}`);
  const json = (await res.json()) as { result?: unknown };
  return json.result ?? null;
}

export type SharedStore = {
  kind: "redis" | "runtime-cache" | "file";
  get<T>(key: string): Promise<T | null>;
  set(key: string, value: unknown, ttlSec: number): Promise<void>;
  del(key: string): Promise<void>;
  /** True only if this caller now holds the key. Expires by itself. */
  tryLock(key: string, ttlSec: number): Promise<boolean>;
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
const randomId = () => `${Date.now()}-${Math.random().toString(36).slice(2)}`;

const redisStore: SharedStore = {
  kind: "redis",
  async get<T>(key: string) {
    const raw = await redisCommand(["GET", key]);
    return typeof raw === "string" ? (JSON.parse(raw) as T) : null;
  },
  async set(key, value, ttlSec) {
    await redisCommand(["SET", key, JSON.stringify(value), "EX", Math.max(1, Math.ceil(ttlSec))]);
  },
  async del(key) {
    await redisCommand(["DEL", key]);
  },
  async tryLock(key, ttlSec) {
    return (await redisCommand(["SET", key, randomId(), "NX", "EX", ttlSec])) === "OK";
  },
};

const runtimeCacheStore: SharedStore = {
  kind: "runtime-cache",
  async get<T>(key: string) {
    const raw = await getCache().get(key);
    return typeof raw === "string" ? (JSON.parse(raw) as T) : null;
  },
  async set(key, value, ttlSec) {
    await getCache().set(key, JSON.stringify(value), { ttl: Math.max(1, Math.ceil(ttlSec)) });
  },
  async del(key) {
    await getCache().delete(key);
  },
  /**
   * The cache has no atomic "set if absent". Write an id, let racing writers
   * finish, and see whose id stayed. Reading our own id back also proves that
   * the cache really stores data; if it does not, nobody gets the lock.
   */
  async tryLock(key, ttlSec) {
    if (await this.get(key)) return false;
    const id = randomId();
    await this.set(key, id, ttlSec);
    await sleep(400 + Math.random() * 200);
    return (await this.get<string>(key)) === id;
  },
};

const LOCAL_FILES: Record<string, string> = {
  // Name and shape are shared with scripts/guesty-*.mjs.
  token: ".guesty-token.json",
  state: ".guesty-mint-block.json",
};
const localFile = (key: string) => {
  const name = LOCAL_FILES[key.split(":")[1]];
  // turbopackIgnore: otherwise the build bundles the whole project with the server code.
  return path.join(/*turbopackIgnore: true*/ process.cwd(), name ?? `.guesty-cache-${key.replace(/[^a-z0-9]+/gi, "-").slice(0, 80)}.json`);
};

const fileStore: SharedStore = {
  kind: "file",
  async get<T>(key: string) {
    try {
      return JSON.parse(await fs.readFile(localFile(key), "utf8")) as T;
    } catch {
      return null;
    }
  },
  async set(key, value) {
    await fs.writeFile(localFile(key), JSON.stringify(value), { mode: 0o600 });
  },
  async del(key) {
    await fs.unlink(localFile(key)).catch(() => undefined);
  },
  async tryLock(key, ttlSec) {
    const file = localFile(key);
    const age = await fs.stat(file).then((s) => Date.now() - s.mtimeMs, () => null);
    if (age !== null && age > ttlSec * 1000) await fs.unlink(file).catch(() => undefined);
    try {
      await fs.writeFile(file, JSON.stringify(randomId()), { flag: "wx", mode: 0o600 });
      return true;
    } catch {
      return false;
    }
  },
};

function runtimeCacheAvailable(): boolean {
  const ctx = (globalThis as Record<symbol, { get?: () => { cache?: unknown } | undefined } | undefined>)[
    Symbol.for("@vercel/request-context")
  ];
  if (ctx?.get?.()?.cache) return true;
  return !!(process.env.RUNTIME_CACHE_ENDPOINT && process.env.RUNTIME_CACHE_HEADERS);
}

export function sharedStore(): SharedStore | null {
  if (redisConfig()) return redisStore;
  if (!process.env.VERCEL) return fileStore;
  return runtimeCacheAvailable() ? runtimeCacheStore : null;
}
