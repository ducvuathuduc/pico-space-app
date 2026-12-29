// PicoSpace Gallery core utility — pure, unit-tested.
const EPS = 1e-15;
// Loss for a predicted probability vector and the true class index.
export const crossEntropyLoss = (probs, targetIndex) =>
  -Math.log(Math.min(1, Math.max(EPS, probs[targetIndex])));
// Binary cross-entropy for label y in {0,1} and predicted p.
export const binaryCrossEntropy = (p, y) => {
  const c = Math.min(1 - EPS, Math.max(EPS, p));
  return -(y * Math.log(c) + (1 - y) * Math.log(1 - c));
};
// Mean loss over a batch of [probs, targetIndex] pairs.
export const meanCrossEntropy = (batch) =>
  batch.reduce((s, [probs, t]) => s + crossEntropyLoss(probs, t), 0) / batch.length;
