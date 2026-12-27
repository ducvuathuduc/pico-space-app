import test from 'node:test'; import assert from 'node:assert/strict';
import { wallAreaM2, bricksPerM2, bricksNeeded } from '../src/core/brickWall.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('brickWall', () => {
  approx(wallAreaM2(10, 3), 30);
  approx(wallAreaM2(10, 3, 4), 26);
  approx(bricksPerM2(0.215, 0.065), 59.26);
  assert.equal(bricksNeeded(30, 0.215, 0.065), 1867);
  assert.ok(bricksNeeded(30, 0.215, 0.065, 0.01, 0) < bricksNeeded(30, 0.215, 0.065));
});
