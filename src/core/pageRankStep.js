// PicoSpace Gallery core utility — pure, unit-tested.
// One PageRank power-iteration step. edges: [from, to] index pairs;
// dangling nodes redistribute their rank uniformly.
export const pageRankStep = (ranks, edges, damping = 0.85) => {
  const n = ranks.length;
  const outDeg = new Array(n).fill(0);
  for (const [from] of edges) outDeg[from]++;
  const dangling = ranks.reduce((s, r, i) => s + (outDeg[i] === 0 ? r : 0), 0);
  const next = new Array(n).fill((1 - damping) / n + damping * dangling / n);
  for (const [from, to] of edges)
    next[to] += damping * ranks[from] / outDeg[from];
  return next;
};
export const pageRank = (nodeCount, edges, damping = 0.85, iterations = 100) => {
  let ranks = new Array(nodeCount).fill(1 / nodeCount);
  for (let i = 0; i < iterations; i++) ranks = pageRankStep(ranks, edges, damping);
  return ranks;
};
