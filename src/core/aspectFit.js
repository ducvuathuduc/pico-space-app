// PicoSpace Gallery core utility — pure, unit-tested.

// Fit exhibit photos/video into a fixed panel: 'contain' letterboxes,
// 'cover' fills and crops. Returns size + centred offset in panel space.
export function fitRect(contentW, contentH, boxW, boxH, mode = 'contain') {
  for (const v of [contentW, contentH, boxW, boxH]) {
    if (!(v > 0)) throw new RangeError('dimensions must be > 0');
  }
  if (mode !== 'contain' && mode !== 'cover') throw new RangeError(`unknown mode ${mode}`);
  const scale = mode === 'contain'
    ? Math.min(boxW/contentW, boxH/contentH)
    : Math.max(boxW/contentW, boxH/contentH);
  const width = contentW*scale, height = contentH*scale;
  return { width, height, scale, x:(boxW-width)/2, y:(boxH-height)/2 };
}
