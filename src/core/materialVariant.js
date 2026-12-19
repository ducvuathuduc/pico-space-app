// Physical materials on high tier, cheaper standard material below.
export function materialFor(tier, base) {
  if (tier === 'high') return { ...base, type: 'physical', clearcoat: 0.6 };
  if (tier === 'medium') return { ...base, type: 'standard', clearcoat: 0 };
  return { ...base, type: 'lambert', clearcoat: 0 };
}
