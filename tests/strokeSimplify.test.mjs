import test from 'node:test'; import assert from 'node:assert/strict';
import { simplifyStroke } from '../src/core/strokeSimplify.js';
test('strokeSimplify collapses collinear points, keeps real corners', () => {
  const line=[[0,0],[1,0.001],[2,0],[3,0]];
  assert.deepEqual(simplifyStroke(line,0.01),[[0,0],[3,0]]);
  const corner=[[0,0],[1,0],[1,1]];
  assert.deepEqual(simplifyStroke(corner,0.01),corner);
  assert.deepEqual(simplifyStroke([[0,0]],0.01),[[0,0]]);
});
