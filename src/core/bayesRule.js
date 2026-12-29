// PicoSpace Gallery core utility — pure, unit-tested.
// Posterior P(H|E) from prior, sensitivity P(E|H) and false-positive rate P(E|~H).
export const bayesPosterior = (prior, sensitivity, falsePositiveRate) => {
  const num = sensitivity * prior;
  const den = num + falsePositiveRate * (1 - prior);
  return den === 0 ? 0 : num / den;
};
// Posterior odds = prior odds x likelihood ratio.
export const bayesOdds = (prior, sensitivity, falsePositiveRate) =>
  (prior / (1 - prior)) * (sensitivity / falsePositiveRate);
export const oddsToProbability = (odds) => odds / (1 + odds);
