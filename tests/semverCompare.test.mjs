import test from 'node:test'; import assert from 'node:assert/strict';
import {parseSemver,compareSemver,satisfiesMin} from '../src/core/semverCompare.js';
test('semverCompare',()=>{assert.deepEqual(parseSemver('v1.2.3-beta.1'),{major:1,minor:2,patch:3,prerelease:['beta','1']});
assert.equal(compareSemver('1.10.0','1.9.9'),1);assert.equal(compareSemver('1.0.0-alpha','1.0.0'),-1);
assert.equal(compareSemver('2.0.0','2.0.0'),0);assert.ok(satisfiesMin('1.2.0','1.2.0'));assert.ok(!satisfiesMin('1.1.9','1.2.0'));});
