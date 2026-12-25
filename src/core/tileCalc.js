// PicoSpace Gallery core utility — pure, unit-tested.
// Tile count with wastage.
export function tilesNeeded(roomM2,tileWcm,tileHcm,wastagePct=10){const tileM2=tileWcm*tileHcm/10000;return Math.ceil(roomM2/tileM2*(1+wastagePct/100));}
export const boxesNeeded=(tiles,perBox)=>Math.ceil(tiles/perBox);
