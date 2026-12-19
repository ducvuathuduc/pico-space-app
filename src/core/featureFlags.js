// Stable per-user rollout buckets without a server round trip.
export function bucket(userId, flag) {
  let h = 0; const s = `${flag}:${userId}`;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h % 100;
}
export function flagEnabled(userId, flag, rolloutPercent) {
  return bucket(userId, flag) < rolloutPercent;
}
