// PicoSpace Gallery core utility — pure, unit-tested.
export const printInches = (pixels, dpi) => pixels / dpi;
export const printCm = (pixels, dpi) => (pixels / dpi) * 2.54;
export const dpiForPrint = (pixels, inches) => pixels / inches;
export const megapixels = (widthPx, heightPx) => (widthPx * heightPx) / 1e6;
export const pixelsForPrint = (inches, dpi) => Math.round(inches * dpi);
