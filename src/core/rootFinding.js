// PicoSpace Gallery core utility — pure, unit-tested.
// Iterative root finding for a continuous function f.
export const bisection = (f, a, b, tolerance = 1e-10, maxIterations = 200) => {
  let fa = f(a);
  if (fa * f(b) > 0) throw new RangeError('f(a) and f(b) must have opposite signs');
  for (let i = 0; i < maxIterations && (b - a) / 2 > tolerance; i++) {
    const mid = (a + b) / 2;
    if (fa * f(mid) <= 0) b = mid;
    else { a = mid; fa = f(a); }
  }
  return (a + b) / 2;
};
export const newton = (f, derivativeF, x0, tolerance = 1e-12, maxIterations = 100) => {
  let x = x0;
  for (let i = 0; i < maxIterations; i++) {
    const step = f(x) / derivativeF(x);
    x -= step;
    if (Math.abs(step) < tolerance) break;
  }
  return x;
};
export const secant = (f, x0, x1, tolerance = 1e-12, maxIterations = 100) => {
  for (let i = 0; i < maxIterations; i++) {
    const f1 = f(x1);
    const x2 = x1 - f1 * (x1 - x0) / (f1 - f(x0));
    if (Math.abs(x2 - x1) < tolerance) return x2;
    x0 = x1; x1 = x2;
  }
  return x1;
};
