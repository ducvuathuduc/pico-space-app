import test from 'node:test'; import assert from 'node:assert/strict';
import {triangleArea,triangleCentroid,trianglePerimeter,isRightTriangle} from '../src/core/triangleGeometry.js';
test('triangleGeometry',()=>{const a={x:0,y:0},b={x:3,y:0},c={x:0,y:4};
assert.equal(triangleArea(a,b,c),6);assert.equal(trianglePerimeter(a,b,c),12);
assert.deepEqual(triangleCentroid(a,b,c),{x:1,y:4/3});assert.equal(isRightTriangle(a,b,c),true);});
