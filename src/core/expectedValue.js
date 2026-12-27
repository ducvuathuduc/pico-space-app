// PicoSpace Gallery core utility — pure, unit-tested.
// Outcomes as [value, probability] pairs; probabilities should sum to 1.
export const expectedValue = (outcomes) =>
  outcomes.reduce((sum, [v, p]) => sum + v * p, 0);
export const outcomeVariance = (outcomes) => {
  const ev = expectedValue(outcomes);
  return outcomes.reduce((sum, [v, p]) => sum + p * (v - ev) ** 2, 0);
};
export const outcomeStdDev = (outcomes) => Math.sqrt(outcomeVariance(outcomes));
export const probabilitySum = (outcomes) => outcomes.reduce((s, [, p]) => s + p, 0);
