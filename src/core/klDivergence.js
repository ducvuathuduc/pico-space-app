// PicoSpace Gallery core utility — pure, unit-tested.
// Kullback-Leibler divergence D(p || q) in nats; terms with p=0 contribute 0.
export const klDivergence = (p, q) => p.reduce((s, pi, i) =>
  pi === 0 ? s : s + pi * Math.log(pi / q[i]), 0);
// Jensen-Shannon divergence: symmetric, bounded by ln 2.
export const jensenShannonDivergence = (p, q) => {
  const m = p.map((pi, i) => (pi + q[i]) / 2);
  return (klDivergence(p, m) + klDivergence(q, m)) / 2;
};
export const crossEntropyNats = (p, q) => klDivergence(p, q) -
  p.reduce((s, pi) => (pi === 0 ? s : s + pi * Math.log(pi)), 0);
