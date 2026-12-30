import test from 'node:test'; import assert from 'node:assert/strict';
import { octileDistance, chebyshevDistance, manhattanDistance } from '../src/core/octileDistance.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('octileDistance', () => {
approx(octileDistance(3,3),3*Math.SQRT2);
approx(octileDistance(5,2),2*Math.SQRT2+3);
approx(octileDistance(0,4),4);
assert.equal(chebyshevDistance(5,2),5);
assert.equal(manhattanDistance(5,-2),7);
});
