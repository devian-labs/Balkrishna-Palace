/**
 * Lightweight idempotency / dedupe store so that the verify route and the
 * webhook don't both push the same reservation into eZee.
 *
 * Uses Upstash Redis REST if configured (recommended for production on
 * serverless), otherwise falls back to an in-memory map. The in-memory fallback
 * resets per cold start, so it's only a best-effort guard — set the Upstash
 * env vars in production for a hard guarantee.
 */

const URL = process.env.UPSTASH_REDIS_REST_URL;
const TOKEN = process.env.UPSTASH_REDIS_REST_TOKEN;

const memory = new Map<string, string>();
const TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

/**
 * Atomically claim a key. Returns true if this caller won the claim (first to
 * process), false if it was already claimed.
 */
export async function claimOnce(key: string): Promise<boolean> {
  if (URL && TOKEN) {
    // SET key value NX EX ttl → returns "OK" only if newly set.
    const res = await fetch(
      `${URL}/set/${encodeURIComponent(key)}/1?NX=true&EX=${TTL_SECONDS}`,
      { headers: { Authorization: `Bearer ${TOKEN}` }, cache: "no-store" },
    );
    if (!res.ok) return true; // fail-open: don't block a real booking on store outage
    const data = (await res.json()) as { result: string | null };
    return data.result === "OK";
  }

  if (memory.has(key)) return false;
  memory.set(key, "1");
  return true;
}

/** Store the reservation id against a payment so the webhook can short-circuit. */
export async function recordReservation(key: string, reservationId: string): Promise<void> {
  if (URL && TOKEN) {
    await fetch(
      `${URL}/set/${encodeURIComponent(`res:${key}`)}/${encodeURIComponent(reservationId)}?EX=${TTL_SECONDS}`,
      { headers: { Authorization: `Bearer ${TOKEN}` }, cache: "no-store" },
    ).catch(() => {});
    return;
  }
  memory.set(`res:${key}`, reservationId);
}

export async function getReservation(key: string): Promise<string | null> {
  if (URL && TOKEN) {
    const res = await fetch(`${URL}/get/${encodeURIComponent(`res:${key}`)}`, {
      headers: { Authorization: `Bearer ${TOKEN}` },
      cache: "no-store",
    }).catch(() => null);
    if (!res || !res.ok) return null;
    const data = (await res.json()) as { result: string | null };
    return data.result;
  }
  return memory.get(`res:${key}`) ?? null;
}
