import test from 'node:test'; import assert from 'node:assert/strict';
import {hostCount,subnetMask} from '../src/core/subnetCalc.js';
test('subnetCalc',()=>{assert.equal(hostCount(24),254);assert.equal(hostCount(30),2);assert.equal(subnetMask(24),'255.255.255.0');assert.equal(subnetMask(26),'255.255.255.192');});
