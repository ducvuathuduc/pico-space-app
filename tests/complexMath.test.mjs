import test from 'node:test'; import assert from 'node:assert/strict';
import {complex,addComplex,multiplyComplex,divideComplex,absComplex,argComplex,conjugate} from '../src/core/complexMath.js';
test('complexMath',()=>{assert.deepEqual(addComplex(complex(1,2),complex(3,4)),{re:4,im:6});
assert.deepEqual(multiplyComplex(complex(0,1),complex(0,1)),{re:-1,im:0});
assert.deepEqual(divideComplex(complex(1,1),complex(1,-1)),{re:0,im:1});
assert.equal(absComplex(complex(3,4)),5);assert.ok(Math.abs(argComplex(complex(0,1))-Math.PI/2)<1e-12);
assert.deepEqual(conjugate(complex(2,-3)),{re:2,im:3});});
