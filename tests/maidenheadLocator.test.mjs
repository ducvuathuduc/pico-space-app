import test from 'node:test'; import assert from 'node:assert/strict';
import { maidenheadLocator, maidenheadCentre } from '../src/core/maidenheadLocator.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('maidenheadLocator', () => {
assert.equal(maidenheadLocator(0, 0), 'JJ00aa');
assert.match(maidenheadLocator(51.5074, -0.1276), /^[A-R]{2}[0-9]{2}[a-x]{2}$/);
assert.equal(maidenheadLocator(51.5074, -0.1276).slice(0, 4), 'IO91');
const c = maidenheadCentre(maidenheadLocator(10.7769, 106.7009));
approx(c.lat, 10.7769, 0.03);
approx(c.lon, 106.7009, 0.06);
});
