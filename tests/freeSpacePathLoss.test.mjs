import test from 'node:test'; import assert from 'node:assert/strict';
import { freeSpacePathLossDb, eirpDbm, receivedPowerDbm, dbmToMilliwatts, milliwattsToDbm } from '../src/core/freeSpacePathLoss.js';
const approx = (a, b, e = 0.01) => assert.ok(Math.abs(a - b) <= e, `${a} !~= ${b}`);

test('freeSpacePathLoss', () => {
approx(freeSpacePathLossDb(1, 2400), 100.04, 0.01);
approx(freeSpacePathLossDb(10, 2400) - freeSpacePathLossDb(1, 2400), 20, 1e-9);
approx(eirpDbm(20, 5, 2), 23);
approx(receivedPowerDbm(23, 1, 2400, 5), 23 - 100.04 + 5, 0.01);
approx(dbmToMilliwatts(30), 1000);
approx(milliwattsToDbm(100), 20);
});
