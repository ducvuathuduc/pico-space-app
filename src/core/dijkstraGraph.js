// PicoSpace Gallery core utility — pure, unit-tested.
// Dijkstra shortest path over the room graph (weighted by walk time),
// for guided-tour routing and nearest-exit guidance.
export function dijkstra(graph, start, goal) {
  const dist = new Map([[start, 0]]);
  const prev = new Map();
  const visited = new Set();
  for (;;) {
    let node = null, best = Infinity;
    for (const [n, d] of dist) if (!visited.has(n) && d < best) { best = d; node = n; }
    if (node === null) break;
    if (node === goal) break;
    visited.add(node);
    for (const [to, weight] of graph[node] ?? []) {
      if (weight < 0) throw new Error('negative edge weight');
      const nd = best + weight;
      if (nd < (dist.get(to) ?? Infinity)) { dist.set(to, nd); prev.set(to, node); }
    }
  }
  if (!dist.has(goal)) return { distance: Infinity, path: [] };
  const path = [goal];
  while (path[0] !== start) path.unshift(prev.get(path[0]));
  return { distance: dist.get(goal), path };
}
