/**
 * How old a quote is. The timestamps are arguments. Nothing is polled.
 */

export function quoteAge(quotedAt: number, nowSec: number, maxAgeSec: number): { ageSec: number; fresh: boolean } {
  if (!Number.isInteger(quotedAt) || quotedAt < 0) throw new Error("quotedAt must be a non-negative integer");
  if (!Number.isInteger(nowSec) || nowSec < 0) throw new Error("nowSec must be a non-negative integer");
  if (!Number.isInteger(maxAgeSec) || maxAgeSec < 1 || maxAgeSec > 86_400) throw new Error("maxAgeSec must be an integer from 1 to 86400");
  if (nowSec < quotedAt) throw new Error("nowSec is before quotedAt");
  const ageSec = nowSec - quotedAt;
  return { ageSec, fresh: ageSec <= maxAgeSec };
}

/** Seconds remaining until the quote becomes stale (0 when already stale). */
export function secondsUntilStale(quotedAt: number, nowSec: number, maxAgeSec: number): number {
  const { ageSec } = quoteAge(quotedAt, nowSec, maxAgeSec);
  const left = maxAgeSec - ageSec;
  return left > 0 ? left : 0;
}

/** Seconds past the max age (0 while still fresh). */
export function secondsPastStale(quotedAt: number, nowSec: number, maxAgeSec: number): number {
  const { ageSec, fresh } = quoteAge(quotedAt, nowSec, maxAgeSec);
  if (fresh) return 0;
  return ageSec - maxAgeSec;
}

/** True when age is within maxAgeSec (exact boundary is still fresh). */
export function isFresh(quotedAt: number, nowSec: number, maxAgeSec: number): boolean {
  return quoteAge(quotedAt, nowSec, maxAgeSec).fresh;
}

/** True when age is strictly past maxAgeSec. */
export function isStaleQuote(quotedAt: number, nowSec: number, maxAgeSec: number): boolean {
  return !quoteAge(quotedAt, nowSec, maxAgeSec).fresh;
}

/** True only on the inclusive boundary: ageSec === maxAgeSec. */
export function isExactFresh(quotedAt: number, nowSec: number, maxAgeSec: number): boolean {
  const row = quoteAge(quotedAt, nowSec, maxAgeSec);
  return row.fresh && row.ageSec === maxAgeSec;
}

/** True when ageSec is exactly 0 (quotedAt === nowSec). */
export function isZeroAge(quotedAt: number, nowSec: number, maxAgeSec: number): boolean {
  return quoteAge(quotedAt, nowSec, maxAgeSec).ageSec === 0;
}

/** Floor basis points of age toward maxAgeSec (capped at 10000 once stale). */
export function ageProgressBps(quotedAt: number, nowSec: number, maxAgeSec: number): number {
  const { ageSec } = quoteAge(quotedAt, nowSec, maxAgeSec);
  if (ageSec >= maxAgeSec) return 10_000;
  return Math.floor((ageSec * 10_000) / maxAgeSec);
}

/** True when age progress is exactly half of maxAgeSec (5000 bps). Nothing is polled. */
export function isHalfAge(quotedAt: number, nowSec: number, maxAgeSec: number): boolean {
  return ageProgressBps(quotedAt, nowSec, maxAgeSec) === 5_000;
}
