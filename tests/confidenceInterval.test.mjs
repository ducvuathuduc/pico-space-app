import test from 'node:test'; import assert from 'node:assert/strict';
import {meanCi,proportionCi} from '../src/core/confidenceInterval.js';
test('confidenceInterval',()=>{const ci=meanCi([2,4,6]);assert.equal(ci.mean,4);
assert.ok(ci.low<4&&ci.high>4);const pc=proportionCi(50,100);
assert.equal(pc.mean,0.5);assert.ok(Math.abs(pc.margin-0.098)<1e-9);});
