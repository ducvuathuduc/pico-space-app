import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { gcContentPercent, wallaceMeltingTempC, basicMeltingTempC } from '../src/core/dnaMeltingTemperature.js';
test('dnaMeltingTemperature', () => {
approx(gcContentPercent(10,10,5,5),33.3333,1e-3);
approx(wallaceMeltingTempC(10,10,5,5),80,1e-9);
approx(basicMeltingTempC(10,10,5,5),56.1533,1e-3);
});
