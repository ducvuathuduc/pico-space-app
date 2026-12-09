// Post-build static verification (no browser / no headset needed).
// Checks the built output and the source for the WebXR features this app
// actually claims. Exits non-zero on any failure.
import { readFileSync, existsSync } from 'node:fs';

const fail = (msg) => {
  console.error(`VERIFY FAIL: ${msg}`);
  process.exit(1);
};

const main = readFileSync(new URL('../src/main.js', import.meta.url), 'utf8');
const required = [
  'navigator.xr',
  'immersive-vr',
  'renderer.xr.enabled',
  'local-floor',
  'VRButton',
  'getController',
  'selectstart',
  'setAnimationLoop',
];
for (const s of required) {
  if (!main.includes(s)) fail(`src/main.js is missing WebXR feature: ${s}`);
}

if (!existsSync(new URL('../dist/index.html', import.meta.url))) {
  fail('dist/index.html does not exist — run `npm run build` first');
}
const dist = readFileSync(new URL('../dist/index.html', import.meta.url), 'utf8');
if (!dist.includes('PicoSpace Gallery')) fail('dist/index.html is missing the app title');
if (!existsSync(new URL('../dist/assets', import.meta.url))) fail('dist/assets is missing');

console.log('VERIFY OK: WebXR features present in src/main.js, dist/ built with assets.');
