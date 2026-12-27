import test from 'node:test'; import assert from 'node:assert/strict';
import { windChillC, isWindChillApplicable, frostbiteRisk } from '../src/core/windChill.js';
const approx = (a, b, e = 0.3) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);
test('windChill', () => {
  approx(windChillC(-10, 30), -19.5);
  approx(windChillC(0, 20), -5.2);
  assert.ok(windChillC(-10, 60) < windChillC(-10, 30));
  assert.equal(isWindChillApplicable(-10, 30), true);
  assert.equal(isWindChillApplicable(15, 30), false);
  assert.equal(frostbiteRisk(-20), 'low');
  assert.equal(frostbiteRisk(-35), 'moderate');
  assert.equal(frostbiteRisk(-50), 'extreme');
});
