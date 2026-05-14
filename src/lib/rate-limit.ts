/**
 * In-memory rate limiter. Sufficient at launch (single Vercel instance).
 * Each entry tracks hit count + window expiry. Expired entries are pruned
 * lazily on every check to prevent unbounded memory growth.
 */

type Entry = {
  count: number;
  expiresAt: number;
};

const store = new Map<string, Entry>();

type RateLimitResult =
  | { allowed: true }
  | { allowed: false; retryAfterSeconds: number };

/**
 * @param key    Unique key — combine action name + IP, e.g. "newsletter:1.2.3.4"
 * @param limit  Max hits allowed within the window
 * @param windowMs  Window duration in milliseconds
 */
export function checkRateLimit(
  key: string,
  limit: number,
  windowMs: number,
): RateLimitResult {
  const now = Date.now();

  // Lazy prune expired entries
  for (const [k, entry] of store) {
    if (entry.expiresAt <= now) store.delete(k);
  }

  const entry = store.get(key);

  if (!entry || entry.expiresAt <= now) {
    store.set(key, { count: 1, expiresAt: now + windowMs });
    return { allowed: true };
  }

  if (entry.count >= limit) {
    return {
      allowed: false,
      retryAfterSeconds: Math.ceil((entry.expiresAt - now) / 1000),
    };
  }

  entry.count += 1;
  return { allowed: true };
}

/**
 * Extracts the client IP from Next.js Server Action / Route Handler headers.
 * Falls back to "unknown" when headers are unavailable (e.g. tests).
 */
export function getClientIp(headersList: Headers): string {
  return (
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headersList.get("x-real-ip") ??
    "unknown"
  );
}
