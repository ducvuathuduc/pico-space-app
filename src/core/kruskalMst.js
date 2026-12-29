// PicoSpace Gallery core utility — pure, unit-tested.
// Kruskal MST over n nodes with weighted edges [u, v, weight].
export const kruskalMst = (nodeCount, edges) => {
  const parent = Array.from({ length: nodeCount }, (_, i) => i);
  const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));
  const chosen = [];
  let totalWeight = 0;
  for (const [u, v, w] of [...edges].sort((a, b) => a[2] - b[2])) {
    const ru = find(u), rv = find(v);
    if (ru !== rv) {
      parent[ru] = rv;
      chosen.push([u, v, w]);
      totalWeight += w;
      if (chosen.length === nodeCount - 1) break;
    }
  }
  return { edges: chosen, totalWeight, connected: chosen.length === nodeCount - 1 };
};
