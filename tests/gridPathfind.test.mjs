import test from 'node:test'; import assert from 'node:assert/strict';
import { findPath, pathSteps } from '../src/core/gridPathfind.js';
const grid = ['.....', '.###.', '.....'];
test('gridPathfind routes around blocked cells', () => {
  const path = findPath(grid, {x:0,y:1}, {x:4,y:1});
  assert.equal(pathSteps(path), 6); // detour via top or bottom row
  assert.deepEqual(path[0], {x:0,y:1});
  assert.deepEqual(path[path.length-1], {x:4,y:1});
  for (const p of path) assert.notEqual(grid[p.y][p.x], '#');
  assert.equal(findPath(['.#.'], {x:0,y:0}, {x:2,y:0}), null);
  assert.deepEqual(findPath(grid, {x:0,y:0}, {x:0,y:0}), [{x:0,y:0}]);
  assert.equal(findPath(grid, {x:1,y:1}, {x:4,y:1}), null); // start inside pedestal
});
