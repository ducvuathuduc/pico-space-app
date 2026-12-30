import test from 'node:test'; import assert from 'node:assert/strict';
import { criticalFractile, inverseNormalCdf, optimalStockNormal } from '../src/core/newsvendorFractile.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('newsvendorFractile', () => {
approx(criticalFractile(9,1),0.9,1e-12);
approx(inverseNormalCdf(0.5),0,1e-9);
approx(inverseNormalCdf(0.975),1.959964,0.001);
approx(inverseNormalCdf(0.9),1.281552,0.001);
// Mean 100 sd 20, fractile 0.9 -> stock about 125.6.
approx(optimalStockNormal(100,20,9,1),125.63,0.1);
});
