// PicoSpace Gallery core utility — pure, unit-tested.
// Analog trigger shaping: deadzone + saturation remap, then a response
// curve, for grab strength and brush pressure.
const CURVES = {
  linear: (x) => x,
  quadratic: (x) => x * x,
  cubic: (x) => x * x * x,
  sqrt: (x) => Math.sqrt(x),
};
export function applyTriggerCurve(value, { deadzone = 0.05, saturation = 0.95, curve = 'linear' } = {}) {
  const fn = CURVES[curve];
  if (!fn) throw new Error(`unknown curve: ${curve}`);
  const norm = (value - deadzone) / (saturation - deadzone);
  return fn(Math.max(0, Math.min(1, norm)));
}
