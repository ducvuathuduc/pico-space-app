// Back-compat shim: the catalogue now lives in src/core/catalogueData.js
// (shared with the JSON export and the Unity scaffold). Kept so older
// imports keep working; new code should import from core/ directly.
export { EXHIBITS, EXHIBIT_COUNT, CATALOGUE } from './core/catalogueData.js';
import { ALLOWED_GEOMETRIES as ALLOWED_LIST } from './core/catalogueData.js';
export const ALLOWED_GEOMETRIES = new Set(ALLOWED_LIST);
