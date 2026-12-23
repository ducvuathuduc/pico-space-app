import test from 'node:test'; import assert from 'node:assert/strict';
import {normalPdf,normalCdf} from '../src/core/normalDistribution.js';
test('normalDistribution',()=>{assert.ok(Math.abs(normalPdf(0)-0.3989423)<1e-6);
assert.ok(Math.abs(normalCdf(0)-0.5)<1e-6);
assert.ok(Math.abs(normalCdf(1.96)-0.975)<0.001);});
