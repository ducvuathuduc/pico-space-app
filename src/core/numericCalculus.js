// PicoSpace Gallery core utility — pure, unit-tested.
// Numerical differentiation and integration (trapezoid / Simpson).
export const derivative = (f, x, h = 1e-6) => (f(x + h) - f(x - h)) / (2 * h);
export const trapezoidalIntegral = (f, a, b, steps = 1000) => {
  const h = (b - a) / steps;
  let sum = 0.5 * (f(a) + f(b));
  for (let i = 1; i < steps; i++) sum += f(a + i * h);
  return sum * h;
};
export const simpsonIntegral = (f, a, b, steps = 1000) => {
  if (steps % 2 !== 0) throw new RangeError('Simpson steps must be even');
  const h = (b - a) / steps;
  let sum = f(a) + f(b);
  for (let i = 1; i < steps; i++) sum += (i % 2 === 0 ? 2 : 4) * f(a + i * h);
  return sum * h / 3;
};
