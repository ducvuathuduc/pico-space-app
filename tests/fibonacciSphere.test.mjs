import test from 'node:test'; import assert from 'node:assert/strict';
import {fibonacciSphere} from '../src/core/fibonacciSphere.js';
test('fibonacciSphere',()=>{const pts=fibonacciSphere(50);assert.equal(pts.length,50);
for(const p of pts)assert.ok(Math.abs(Math.hypot(p.x,p.y,p.z)-1)<1e-9);
assert.equal(pts[0].y,1);});
