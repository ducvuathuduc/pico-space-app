// PicoSpace Gallery core utility — pure, unit-tested.
// Floyd-Warshall all-pairs shortest paths on a weight matrix
// (Infinity = no edge, diagonal ignored).
export const floydWarshall = (weights) => {
  const n = weights.length;
  const dist = weights.map((row, i) =>
    row.map((w, j) => (i === j ? 0 : w)));
  for (let k = 0; k < n; k++)
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++)
        if (dist[i][k] + dist[k][j] < dist[i][j])
          dist[i][j] = dist[i][k] + dist[k][j];
  return dist;
};
export const hasNegativeCycleMatrix = (weights) =>
  floydWarshall(weights).some((row, i) => row[i] < 0);
