import test from 'node:test'; import assert from 'node:assert/strict';
import {transmittance,absorbance,thicknessForTransmittance} from '../src/core/beerLambert.js';
test('beerLambert',()=>{assert.equal(transmittance(0.5,0),1);
assert.ok(Math.abs(transmittance(0.5,2)-Math.exp(-1))<1e-12);
assert.equal(absorbance(0.1),1);
assert.ok(Math.abs(thicknessForTransmittance(Math.exp(-1),0.5)-2)<1e-12);});
