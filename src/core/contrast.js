// WCAG 2.x contrast for info-panel text over scene backgrounds.
function channel(v) { const c = v / 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }
export function relativeLuminance([r, g, b]) { return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b); }
export function contrastRatio(fg, bg) {
  const [hi, lo] = [relativeLuminance(fg), relativeLuminance(bg)].sort((a, b) => b - a);
  return (hi + 0.05) / (lo + 0.05);
}
export function meetsAA(fg, bg, largeText = false) { return contrastRatio(fg, bg) >= (largeText ? 3 : 4.5); }
export function bestTextOn(bg) { return contrastRatio([0,0,0], bg) >= contrastRatio([255,255,255], bg) ? [0,0,0] : [255,255,255]; }
