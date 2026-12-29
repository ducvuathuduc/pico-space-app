// PicoSpace Gallery core utility — pure, unit-tested.
// Softmax with temperature: lower T sharpens, higher T flattens.
export const softmax = (logits, temperature = 1) => {
  const scaled = logits.map((x) => x / temperature);
  const m = Math.max(...scaled);
  const exps = scaled.map((x) => Math.exp(x - m));
  const total = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / total);
};
export const softmaxEntropy = (logits, temperature = 1) =>
  -softmax(logits, temperature).reduce((s, p) => (p === 0 ? s : s + p * Math.log(p)), 0);
