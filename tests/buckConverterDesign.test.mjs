import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { buckDutyCycle, buckInductorRippleA, buckOutputRippleV } from '../src/core/buckConverterDesign.js';
test('buckConverterDesign', () => {
approx(buckDutyCycle(12,5),0.416667,1e-6);
approx(buckInductorRippleA(12,5,10e-6,500e3),0.583333,1e-5);
approx(buckOutputRippleV(0.583333,500e3,22e-6),0.0066288,1e-6);
});
