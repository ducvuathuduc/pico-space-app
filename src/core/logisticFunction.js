// PicoSpace Gallery core utility — pure, unit-tested.
// Numerically stable logistic sigmoid.
export const sigmoid = (x) =>
  x >= 0 ? 1 / (1 + Math.exp(-x)) : Math.exp(x) / (1 + Math.exp(x));
// Inverse sigmoid (log-odds).
export const logit = (p) => Math.log(p / (1 - p));
export const sigmoidDerivative = (x) => { const s = sigmoid(x); return s * (1 - s); };
// Softplus, the integral of the sigmoid, stably.
export const softplus = (x) => x > 30 ? x : Math.log1p(Math.exp(x));
