import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e*Math.max(1,Math.abs(b)),`${a} !~= ${b}`);
import { serumOsmolality, osmolalGap } from '../src/core/serumOsmolality.js';
test('serumOsmolality', () => {
approx(serumOsmolality(140,90,14),290,1e-9);
approx(osmolalGap(300,290),10,1e-9);
});
