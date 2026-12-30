// PicoSpace Gallery core utility — pure, unit-tested.
// Octile distance: admissible A* heuristic for 8-connected grids.
export const octileDistance = (dx, dy, straightCost=1, diagonalCost=Math.SQRT2) => {
  const ax=Math.abs(dx), ay=Math.abs(dy);
  const lo=Math.min(ax,ay), hi=Math.max(ax,ay);
  return diagonalCost*lo+straightCost*(hi-lo);
};
// Chebyshev (king moves) and Manhattan for comparison.
export const chebyshevDistance = (dx,dy) => Math.max(Math.abs(dx),Math.abs(dy));
export const manhattanDistance = (dx,dy) => Math.abs(dx)+Math.abs(dy);
