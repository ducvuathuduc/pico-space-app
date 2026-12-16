// Catalogue schema validation + export helpers (pure, Node-testable).
// The same validation rules are mirrored in the Unity scaffold
// (ExhibitCatalogue.cs) so a catalogue that passes here loads there.
import {
  CATALOGUE,
  CATALOGUE_SCHEMA_VERSION,
  ALLOWED_GEOMETRIES,
  REQUIRED_SPATIAL_COMPONENTS,
} from './catalogueData.js';

const HEX = /^#[0-9a-f]{6}$/i;
const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const inRange = (v, lo, hi) => Number.isFinite(v) && v >= lo && v <= hi;

/**
 * Validate a catalogue object against schema v1.
 * Returns { ok, errors } — never throws on bad data, so callers can show
 * every problem at once. This is the contract the JSON export, the Unity
 * prefabs and the Spatial SDK entity mapping all rely on.
 */
export function validateCatalogue(data) {
  const errors = [];
  const err = (m) => errors.push(m);

  if (!data || typeof data !== 'object') return { ok: false, errors: ['catalogue is not an object'] };
  if (data.schemaVersion !== CATALOGUE_SCHEMA_VERSION) {
    err(`schemaVersion must be ${CATALOGUE_SCHEMA_VERSION}, got ${data.schemaVersion}`);
  }
  const g = data.gallery ?? {};
  if (!inRange(g.roomRadius, 3, 30)) err('gallery.roomRadius out of range [3,30]');
  if (!inRange(g.ringRadius, 1, (g.roomRadius ?? 0) - 0.5)) err('gallery.ringRadius must fit inside the room');
  if (!inRange(g.wallHeight, 2.5, 12)) err('gallery.wallHeight out of range [2.5,12]');

  if (!Array.isArray(data.exhibits) || data.exhibits.length === 0) {
    err('exhibits must be a non-empty array');
    return { ok: false, errors };
  }

  const ids = new Set();
  const prefabs = new Set();
  for (const e of data.exhibits) {
    const tag = e?.id ?? '<missing id>';
    if (!ID.test(e?.id ?? '')) err(`${tag}: id must be kebab-case`);
    if (ids.has(e.id)) err(`${tag}: duplicate id`);
    ids.add(e.id);
    if (!e.title?.trim()) err(`${tag}: title is empty`);
    if (!e.subtitle?.trim()) err(`${tag}: subtitle is empty`);
    if (!e.description || e.description.length < 40) err(`${tag}: description too short (<40 chars)`);
    if (!ALLOWED_GEOMETRIES.includes(e.geometry)) err(`${tag}: geometry '${e.geometry}' not allowed`);
    if (!HEX.test(e.color ?? '')) err(`${tag}: color must be #rrggbb`);
    if (!HEX.test(e.accent ?? '')) err(`${tag}: accent must be #rrggbb`);

    const m = e.material ?? {};
    if (!inRange(m.roughness, 0, 1)) err(`${tag}: material.roughness out of [0,1]`);
    if (!inRange(m.metalness, 0, 1)) err(`${tag}: material.metalness out of [0,1]`);
    if (!inRange(m.clearcoat, 0, 1)) err(`${tag}: material.clearcoat out of [0,1]`);
    if (typeof m.flatShading !== 'boolean') err(`${tag}: material.flatShading must be boolean`);
    if (!inRange(m.envMapIntensity, 0, 3)) err(`${tag}: material.envMapIntensity out of [0,3]`);

    const c = e.composition ?? {};
    if (!inRange(c.haloRadius, 0.4, 1.4)) err(`${tag}: composition.haloRadius out of [0.4,1.4]`);
    if (!inRange(c.haloTilt, -Math.PI, Math.PI)) err(`${tag}: composition.haloTilt out of [-pi,pi]`);
    if (!Number.isInteger(c.satellites) || c.satellites < 0 || c.satellites > 24) err(`${tag}: satellites must be int in [0,24]`);
    if (!Number.isInteger(c.shards) || c.shards < 0 || c.shards > 32) err(`${tag}: shards must be int in [0,32]`);
    if (!inRange(c.innerCoreScale, 0.05, 0.9)) err(`${tag}: innerCoreScale out of [0.05,0.9]`);
    if (!inRange(c.spinSpeed, 0, 2)) err(`${tag}: spinSpeed out of [0,2]`);
    if (!inRange(c.bobAmplitude, 0, 0.3)) err(`${tag}: bobAmplitude out of [0,0.3]`);

    const l = e.layout ?? {};
    if (!inRange(l.pedestalHeight, 0.4, 1.6)) err(`${tag}: layout.pedestalHeight out of [0.4,1.6]`);
    if (!inRange(l.exhibitHeight, l.pedestalHeight + 0.3, 2.4)) err(`${tag}: layout.exhibitHeight must clear the pedestal`);

    // Unity mapping: 1 exhibit == 1 prefab, interactable id == exhibit id.
    if (!e.unity?.prefab?.startsWith('Prefabs/Exhibits/')) err(`${tag}: unity.prefab must be under Prefabs/Exhibits/`);
    if (prefabs.has(e.unity?.prefab)) err(`${tag}: duplicate unity prefab`);
    prefabs.add(e.unity?.prefab);
    if (e.unity?.interactableId !== e.id) err(`${tag}: unity.interactableId must equal id`);

    // Spatial SDK mapping: 1 exhibit == 1 ECS entity with required components.
    if (!e.spatialSdk?.entity) err(`${tag}: spatialSdk.entity missing`);
    for (const comp of REQUIRED_SPATIAL_COMPONENTS) {
      if (!e.spatialSdk?.components?.includes(comp)) err(`${tag}: spatialSdk missing component ${comp}`);
    }
  }
  return { ok: errors.length === 0, errors };
}

/** The exact JSON document written to catalogue/exhibits.json (+ Unity copy). */
export function catalogueToJSON(data = CATALOGUE) {
  const { ok, errors } = validateCatalogue(data);
  if (!ok) throw new Error(`Refusing to export invalid catalogue:\n- ${errors.join('\n- ')}`);
  return `${JSON.stringify(data, null, 2)}\n`;
}

export function exhibitById(id, data = CATALOGUE) {
  return data.exhibits.find((e) => e.id === id) ?? null;
}
