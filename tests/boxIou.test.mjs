import test from 'node:test'; import assert from 'node:assert/strict';
import { boxArea, boxIntersectionArea, boxIou } from '../src/core/boxIou.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('boxIou', () => {
const a = { x1: 0, y1: 0, x2: 2, y2: 2 };
approx(boxArea(a), 4);
approx(boxIou(a, a), 1);
approx(boxIou(a, { x1: 5, y1: 5, x2: 7, y2: 7 }), 0);
approx(boxIntersectionArea(a, { x1: 1, y1: 0, x2: 3, y2: 2 }), 2);
approx(boxIou(a, { x1: 1, y1: 0, x2: 3, y2: 2 }), 1 / 3, 1e-12);
});
