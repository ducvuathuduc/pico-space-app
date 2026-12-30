import test from 'node:test'; import assert from 'node:assert/strict';
import { portfolioVariance, portfolioVolatility, minVarianceWeight } from '../src/core/portfolioVariance.js';
const approx=(a,b,e=1e-9)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('portfolioVariance', () => {
// 50/50, both sd 20%, uncorrelated: vol = 20%/sqrt(2) = 14.14%.
approx(portfolioVolatility(0.5,0.2,0.2,0),0.141421,1e-6);
// Perfectly correlated equal assets: no diversification benefit.
approx(portfolioVolatility(0.5,0.2,0.2,1),0.2,1e-9);
approx(portfolioVariance(1,0.04,0.09,0),0.04);
approx(minVarianceWeight(0.04,0.04,0),0.5);
});
