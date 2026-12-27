import test from 'node:test'; import assert from 'node:assert/strict';
import { sharpeFromStats, annualisedSharpe, annualisedVolatility, sharpeOfSeries } from '../src/core/sharpeRatio.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('sharpeRatio', () => {
  approx(sharpeFromStats(0.12, 0.04, 0.16), 0.5, 1e-9);
  approx(annualisedSharpe(0.1), 1.587, 0.01);
  approx(annualisedVolatility(0.01), 0.1587, 0.001);
  assert.ok(sharpeOfSeries([0.01, 0.02, 0.015, 0.005]) > 0);
  assert.throws(() => sharpeFromStats(0.1, 0.02, 0), RangeError);
});
