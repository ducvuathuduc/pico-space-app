import test from 'node:test'; import assert from 'node:assert/strict';
import { confusionMetrics, balancedAccuracy } from '../src/core/confusionMetrics.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('confusionMetrics', () => {
const m = confusionMetrics({ tp: 80, fp: 10, fn: 20, tn: 90 });
approx(m.precision, 80 / 90, 1e-12);
approx(m.recall, 0.8);
approx(m.f1, 0.84211, 1e-5);
approx(m.accuracy, 0.85);
approx(m.specificity, 0.9);
approx(balancedAccuracy({ tp: 80, fp: 10, fn: 20, tn: 90 }), 0.85);
});
