import test from 'node:test'; import assert from 'node:assert/strict';
import{shippingZone}from'../src/core/shippingZones.js';
test('shippingZones',()=>{assert.equal(shippingZone('VN'),'domestic');assert.equal(shippingZone('SG'),'asean');assert.equal(shippingZone('US'),'world');});
