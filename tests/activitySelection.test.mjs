import test from 'node:test'; import assert from 'node:assert/strict';
import { activitySelection, maxActivities, minRooms } from '../src/core/activitySelection.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('activitySelection', () => {
const iv = [[1, 4], [3, 5], [0, 6], [5, 7], [8, 9], [5, 9]];
assert.equal(maxActivities(iv), 3);
assert.deepEqual(activitySelection(iv), [[1, 4], [5, 7], [8, 9]]);
assert.equal(minRooms([[0, 10], [1, 2], [3, 4]]), 2);
assert.equal(minRooms([[0, 1], [1, 2], [2, 3]]), 1);
assert.equal(minRooms([[0, 5], [1, 6], [2, 7]]), 3);
});
