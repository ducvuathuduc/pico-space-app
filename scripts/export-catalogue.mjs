// Export the shared exhibit catalogue as JSON for the Unity scaffold and
// any future Spatial SDK port. Source of truth: src/core/catalogueData.js.
// Both copies are generated — never hand-edit the JSON.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname } from 'node:path';
import { catalogueToJSON } from '../src/core/catalogue.js';

const json = catalogueToJSON();
const targets = [
  new URL('../catalogue/exhibits.json', import.meta.url),
  new URL('../unity/Assets/PicoSpace/Resources/exhibits.json', import.meta.url),
];
for (const target of targets) {
  mkdirSync(dirname(target.pathname), { recursive: true });
  writeFileSync(target, json);
  console.log(`wrote ${target.pathname} (${json.length} bytes)`);
}
