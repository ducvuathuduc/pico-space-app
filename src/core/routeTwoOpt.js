// PicoSpace Gallery core utility — pure, unit-tested.
// 2-opt local search over an open tour path (start fixed): removes
// crossings from the guided-tour exhibit order.
export function pathLength(points, order) {
  let total = 0;
  for (let i = 1; i < order.length; i++) {
    const a = points[order[i - 1]], b = points[order[i]];
    total += Math.hypot(a[0] - b[0], a[1] - b[1]);
  }
  return total;
}
export function twoOptRoute(points) {
  const order = points.map((_, i) => i);
  let improved = true;
  while (improved) {
    improved = false;
    for (let i = 1; i < order.length - 1 && !improved; i++)
      for (let j = i + 1; j < order.length && !improved; j++) {
        const candidate = [...order.slice(0, i), ...order.slice(i, j + 1).reverse(), ...order.slice(j + 1)];
        if (pathLength(points, candidate) < pathLength(points, order) - 1e-12) {
          order.splice(0, order.length, ...candidate);
          improved = true;
        }
      }
  }
  return { order, length: pathLength(points, order) };
}
