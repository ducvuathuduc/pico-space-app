// Crowding status for the minimap from current vs capacity visitors.
export function occupancyStatus(current, capacity) {
  if (capacity <= 0) return 'closed';
  const ratio = current / capacity;
  if (ratio >= 1) return 'full';
  if (ratio >= 0.75) return 'busy';
  if (ratio >= 0.4) return 'moderate';
  return 'quiet';
}
