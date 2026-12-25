// PicoSpace Gallery core utility — pure, unit-tested.
// Screen diagonal and PPI.
export const diagonalInches=(w,h)=>Math.hypot(w,h);
export const ppi=(wPx,hPx,diagIn)=>Math.hypot(wPx,hPx)/diagIn;
