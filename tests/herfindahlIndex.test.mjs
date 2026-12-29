import test from 'node:test'; import assert from 'node:assert/strict';
import { herfindahlIndex, effectiveCompetitors, concentrationBand } from '../src/core/herfindahlIndex.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('herfindahlIndex', () => {
approx(herfindahlIndex([0.5, 0.3, 0.2]), 0.38);
approx(effectiveCompetitors([0.5, 0.5]), 2);
approx(herfindahlIndex([1]), 1);
assert.equal(concentrationBand([0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.1]), 'unconcentrated');
assert.equal(concentrationBand([0.7, 0.3]), 'highly concentrated');
});
