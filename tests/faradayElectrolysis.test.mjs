import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { molesElectrons, massDepositedG, chargeForMassC, FARADAY } from '../src/core/faradayElectrolysis.js';
test('faradayElectrolysis', () => {
approx(molesElectrons(1,FARADAY),1,1e-9);
// One Faraday through Cu2+ plates half a mole of copper, 31.775 g.
approx(massDepositedG(1,FARADAY,63.55,2),31.775,1e-6);
approx(chargeForMassC(31.775,63.55,2),FARADAY,1e-3);
});
