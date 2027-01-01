import test from 'node:test'; import assert from 'node:assert/strict';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
import { boostDutyCycle, boostVoltageGain, boostInductorRippleA, boostInputCurrentA } from '../src/core/boostConverterDesign.js';
test('boostConverterDesign', () => {
approx(boostDutyCycle(5,12),0.583333,1e-6);
approx(boostVoltageGain(0.583333),2.4,1e-4);
approx(boostInductorRippleA(5,12,10e-6,500e3),0.583333,1e-5);
approx(boostInputCurrentA(1,0.583333),2.4,1e-4);
});
