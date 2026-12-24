import test from 'node:test'; import assert from 'node:assert/strict';
import {dewPointC,relativeHumidity,absoluteHumidity} from '../src/core/dewPoint.js';
test('dewPoint',()=>{assert.ok(Math.abs(dewPointC(30,50)-18.4)<0.2);
assert.ok(Math.abs(dewPointC(20,100)-20)<0.01);
assert.ok(Math.abs(relativeHumidity(30,dewPointC(30,50))-50)<0.5);
assert.ok(absoluteHumidity(25,60)>10&&absoluteHumidity(25,60)<15);});
