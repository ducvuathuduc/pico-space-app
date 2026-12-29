import test from 'node:test'; import assert from 'node:assert/strict';
import { pageRankStep, pageRank } from '../src/core/pageRankStep.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('pageRankStep', () => {
const mutual = pageRank(2, [[0, 1], [1, 0]]);
approx(mutual[0], 0.5, 1e-9); approx(mutual[1], 0.5, 1e-9);
approx(pageRank(1, [])[0], 1, 1e-12);
const star = pageRank(3, [[0, 2], [1, 2], [2, 0], [2, 1]]);
assert.ok(star[2] > star[0]);
approx(star.reduce((a, b) => a + b, 0), 1, 1e-9);
});
