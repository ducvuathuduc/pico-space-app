import test from 'node:test'; import assert from 'node:assert/strict';
import { dijkstra } from '../src/core/dijkstraGraph.js';
test('dijkstra finds cheapest route and reports unreachable', () => {
  const graph = { A: [['B', 1], ['C', 10]], B: [['C', 2], ['D', 5]], C: [['D', 1]], D: [], E: [] };
  assert.deepEqual(dijkstra(graph, 'A', 'D'), { distance: 4, path: ['A', 'B', 'C', 'D'] });
  assert.deepEqual(dijkstra(graph, 'A', 'A'), { distance: 0, path: ['A'] });
  assert.deepEqual(dijkstra(graph, 'A', 'E'), { distance: Infinity, path: [] });
  assert.throws(() => dijkstra({ A: [['B', -1]] }, 'A', 'B'));
});
