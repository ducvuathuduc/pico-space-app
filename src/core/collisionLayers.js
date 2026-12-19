// Bitmask layers: exhibits, visitor, UI, guardian.
export const LAYERS = { exhibit: 1, visitor: 2, ui: 4, guardian: 8 };
export function maskOf(...names) { return names.reduce((m, n) => m | (LAYERS[n] ?? 0), 0); }
export function collides(maskA, maskB) { return (maskA & maskB) !== 0; }
