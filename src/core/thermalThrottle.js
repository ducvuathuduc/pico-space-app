// Shed quality tiers as device temperature climbs.
export function thermalTier(tempC) {
  if (tempC >= 45) return 'minimal';
  if (tempC >= 42) return 'low';
  if (tempC >= 39) return 'medium';
  return 'high';
}
export function shouldWarn(tempC) { return tempC >= 44; }
