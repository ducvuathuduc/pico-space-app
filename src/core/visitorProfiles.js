// Local visitor profiles (family headset sharing) with bounded slots.
export const MAX_PROFILES = 5;
export function validateProfile(p) {
  const errors = [];
  if (!p?.name?.trim()) errors.push('name required');
  if (p?.name?.length > 24) errors.push('name too long');
  if (!['en', 'vi'].includes(p?.language)) errors.push('language must be en or vi');
  return { ok: errors.length === 0, errors };
}
export function canAddProfile(existing) { return existing.length < MAX_PROFILES; }
