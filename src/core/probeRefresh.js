// Refresh environment probes on a budget: nearest stale probe first.
export function nextProbeToRefresh(probes, nowMs, maxAgeMs = 5000) {
  const stale = probes.filter(p => nowMs - p.updatedAt >= maxAgeMs);
  if (!stale.length) return null;
  return stale.sort((a, b) => a.distance - b.distance)[0].id;
}
