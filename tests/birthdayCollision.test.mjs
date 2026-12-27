import test from 'node:test'; import assert from 'node:assert/strict';
import { birthdayCollisionProb, hashCollisionProb, peopleForProbability } from '../src/core/birthdayCollision.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('birthdayCollision', () => {
  approx(birthdayCollisionProb(23), 0.507, 0.005);
  approx(birthdayCollisionProb(1), 0, 1e-9);
  assert.equal(birthdayCollisionProb(366), 1);
  approx(hashCollisionProb(23, 365), 0.5, 0.01);
  assert.equal(peopleForProbability(0.5), 23);
});
