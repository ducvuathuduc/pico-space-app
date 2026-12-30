import test from 'node:test'; import assert from 'node:assert/strict';
import { betaCoefficient, capmExpectedReturn, covariance, variance } from '../src/core/capmBeta.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('capmBeta', () => {
approx(betaCoefficient(0.03,0.02),1.5);
// Rf 3%, beta 1.5, market 10% -> 3 + 1.5*7 = 13.5%.
approx(capmExpectedReturn(0.03,1.5,0.10),0.135);
// Asset = 2x market moves -> beta 2.
const m=[0.01,-0.02,0.03,0.0], a=m.map(x=>2*x);
approx(betaCoefficient(covariance(a,m),variance(m)),2,1e-9);
});
