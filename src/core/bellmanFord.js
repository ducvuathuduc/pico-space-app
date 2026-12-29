// PicoSpace Gallery core utility — pure, unit-tested.
// Bellman-Ford single-source shortest paths; tolerates negative edges and
// reports whether a negative cycle is reachable.
export const bellmanFord = (nodeCount, edges, source) => {
  const dist = new Array(nodeCount).fill(Infinity);
  dist[source] = 0;
  for (let i = 0; i < nodeCount - 1; i++) {
    let changed = false;
    for (const [u, v, w] of edges)
      if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; changed = true; }
    if (!changed) break;
  }
  const hasNegativeCycle = edges.some(([u, v, w]) => dist[u] + w < dist[v]);
  return { dist, hasNegativeCycle };
};
