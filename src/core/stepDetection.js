// PicoSpace Gallery core utility — pure, unit-tested.
// Peak-picking step detection over accelerometer magnitude samples for
// walking-in-place locomotion.
export function detectSteps(magnitudes, { threshold = 11, minInterval = 8 } = {}) {
  const steps = [];
  let last = -Infinity;
  for (let i = 1; i < magnitudes.length - 1; i++) {
    const v = magnitudes[i];
    if (v > threshold && v >= magnitudes[i - 1] && v > magnitudes[i + 1] && i - last >= minInterval) {
      steps.push(i); last = i;
    }
  }
  return steps;
}
export function stepCadencePerMinute(stepIndices, sampleRateHz) {
  if (stepIndices.length < 2) return 0;
  const spanSec = (stepIndices[stepIndices.length - 1] - stepIndices[0]) / sampleRateHz;
  return spanSec > 0 ? ((stepIndices.length - 1) / spanSec) * 60 : 0;
}
