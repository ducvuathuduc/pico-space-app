// PicoSpace Gallery core utility — pure, unit-tested.
export const loadAmps = (watts, volts) => watts / volts;
// Continuous loads may use only 80% of breaker rating (NEC rule).
export const requiredBreakerAmps = (watts, volts, continuous = true) =>
  loadAmps(watts, volts) / (continuous ? 0.8 : 1);
const STANDARD = [15, 20, 25, 30, 40, 50, 60, 70, 80, 90, 100, 125, 150, 200];
export const nextStandardBreaker = (amps) => STANDARD.find((s) => s >= amps) ?? null;
export const maxWatts = (breakerAmps, volts, continuous = true) =>
  breakerAmps * volts * (continuous ? 0.8 : 1);
