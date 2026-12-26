import test from 'node:test'; import assert from 'node:assert/strict';
import {kmToMiles,milesToKm,kgToLb,cToF,fToC,metresToFeet} from '../src/core/unitConvert.js';
test('unitConvert',()=>{assert.ok(Math.abs(kmToMiles(1.609344)-1)<1e-9);assert.ok(Math.abs(milesToKm(1)-1.609344)<1e-9);assert.ok(Math.abs(kgToLb(1)-2.2046226218487757)<1e-12);assert.equal(cToF(100),212);assert.equal(fToC(32),0);assert.ok(Math.abs(metresToFeet(0.3048)-1)<1e-9);});
