import test from 'node:test'; import assert from 'node:assert/strict';
import { julianDateFromUnixMs, unixMsFromJulianDate, modifiedJulianDate } from '../src/core/julianDate.js';
const approx=(a,b,e=1e-6)=>assert.ok(Math.abs(a-b)<=e,`${a} !~= ${b}`);
test('julianDate', () => {
approx(julianDateFromUnixMs(0),2440587.5);
approx(julianDateFromUnixMs(Date.UTC(2000,0,1,12)),2451545.0,1e-6);
approx(unixMsFromJulianDate(2440587.5),0);
approx(modifiedJulianDate(0),40587);
});
