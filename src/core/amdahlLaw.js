// PicoSpace Gallery core utility — pure, unit-tested.
// Amdahl's law for parallel speedup limits.
export const speedup = (parallelFraction, processorSpeedup) =>
  1 / ((1 - parallelFraction) + parallelFraction / processorSpeedup);
export const maxSpeedup = (parallelFraction) => 1 / (1 - parallelFraction);
export const efficiency = (achievedSpeedup, processors) => achievedSpeedup / processors;
export const parallelFractionForSpeedup = (targetSpeedup, processorSpeedup) =>
  (1 - 1 / targetSpeedup) / (1 - 1 / processorSpeedup);
