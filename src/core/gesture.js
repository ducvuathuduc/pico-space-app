// Thumbstick gesture logic (pure): deadzone + hysteresis snap-turn trigger.
// Hysteresis (fire at 0.7, re-arm below 0.35) stops one flick firing twice.
export function createSnapTrigger({ threshold = 0.7, rearm = 0.35 } = {}) {
  if (!(rearm >= 0 && rearm < threshold && threshold <= 1)) throw new Error('need 0 <= rearm < threshold <= 1');
  let armed = true;
  return {
    /** Feed thumbstick x in [-1,1]; returns -1/0/+1 snap direction. */
    feed(x) {
      if (!Number.isFinite(x)) return 0;
      if (Math.abs(x) < rearm) { armed = true; return 0; }
      if (armed && Math.abs(x) > threshold) { armed = false; return x > 0 ? -1 : 1; }
      return 0;
    },
    get armed() { return armed; },
    reset() { armed = true; },
  };
}
export function applyDeadzone(x, deadzone = 0.15) {
  if (!Number.isFinite(x) || Math.abs(x) <= deadzone) return 0;
  return Math.sign(x) * ((Math.abs(x) - deadzone) / (1 - deadzone));
}
