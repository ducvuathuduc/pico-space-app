import test from 'node:test'; import assert from 'node:assert/strict';
import{portalAlpha}from'../src/core/portalFade.js';
test('portalFade',()=>{assert.equal(portalAlpha(0),0);assert.equal(portalAlpha(0.5),1);assert.equal(portalAlpha(1),0);});
