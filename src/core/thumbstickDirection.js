// PicoSpace Gallery core utility — pure, unit-tested.
// 8-way thumbstick direction (y up) with radial deadzone, for menu
// navigation and comfort-turn flicks.
const NAMES = ['E', 'NE', 'N', 'NW', 'W', 'SW', 'S', 'SE'];
export function thumbstickDirection(x, y, deadzone = 0.25) {
  const magnitude = Math.min(1, Math.hypot(x, y));
  if (magnitude < deadzone) return { direction: 'C', magnitude, angleDeg: 0 };
  const angle = Math.atan2(y, x);
  const sector = ((Math.round(angle / (Math.PI / 4)) % 8) + 8) % 8;
  return { direction: NAMES[sector], magnitude, angleDeg: (angle * 180) / Math.PI };
}
