import test from 'node:test'; import assert from 'node:assert/strict';
import { cloudBaseMetres, cloudBaseFeet, dewPointDepression, lclTemperatureC } from '../src/core/cloudBaseLcl.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('cloudBaseLcl', () => {
approx(cloudBaseMetres(30, 20), 1250);
approx(cloudBaseMetres(20, 20), 0);
approx(cloudBaseFeet(30, 20), 4101.05, 0.1);
approx(dewPointDepression(30, 20), 10);
approx(lclTemperatureC(30, 20), 17.75, 0.01);
});
