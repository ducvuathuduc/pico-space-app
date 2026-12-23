import test from 'node:test'; import assert from 'node:assert/strict';
import {illuminanceLux,lumensForLux,fixturesNeeded} from '../src/core/luxLighting.js';
test('luxLighting',()=>{assert.equal(illuminanceLux(100,2),25);
assert.equal(lumensForLux(100,10,1,1),1000);
assert.equal(fixturesNeeded(100,10,300,1,1),4);});
