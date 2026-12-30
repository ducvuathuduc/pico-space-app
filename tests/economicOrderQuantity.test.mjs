import test from 'node:test'; import assert from 'node:assert/strict';
import { economicOrderQuantity, totalInventoryCost, ordersPerYear } from '../src/core/economicOrderQuantity.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('economicOrderQuantity', () => {
// D=10000,S=50,H=2 -> EOQ = sqrt(500000) = 707.1.
const q=economicOrderQuantity(10000,50,2);
approx(q,707.107,0.001);
// At EOQ ordering cost equals holding cost (total = 2*707.1=1414.2).
approx(totalInventoryCost(10000,50,2,q),1414.21,0.1);
assert.ok(totalInventoryCost(10000,50,2,500)>totalInventoryCost(10000,50,2,q));
approx(ordersPerYear(10000,q),14.142,0.001);
});
