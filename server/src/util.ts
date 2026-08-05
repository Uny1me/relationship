/**
 * Whole days elapsed between an anniversary date (YYYY-MM-DD) and `now`.
 * Returns 0 for future anniversaries rather than a negative count.
 */
export function daysTogether(anniversary: string, now: Date = new Date()): number {
  const start = new Date(`${anniversary}T00:00:00Z`);
  if (Number.isNaN(start.getTime())) return 0;
  const startUtc = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate());
  const nowUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const diff = Math.floor((nowUtc - startUtc) / 86_400_000);
  return Math.max(0, diff);
}
