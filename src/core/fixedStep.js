// Fixed-step simulation with a spiral-of-death guard.
export function planSteps(accumulatorMs, frameMs, stepMs = 1000 / 90, maxSteps = 4) {
  let acc = accumulatorMs + frameMs;
  let steps = Math.floor(acc / stepMs);
  if (steps > maxSteps) { steps = maxSteps; acc = 0; }
  else acc -= steps * stepMs;
  return { steps, remainderMs: +acc.toFixed(3) };
}
