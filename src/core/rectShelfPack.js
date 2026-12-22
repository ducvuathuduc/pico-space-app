// PicoSpace Gallery core utility — pure, unit-tested.
// Shelf (row) packing of rectangles into a fixed width: tag chips and
// label cards on the spatial info panel.
export function shelfPack(items, maxWidth, gap = 0) {
  const placements = [], unplaced = [];
  let x = 0, y = 0, shelfHeight = 0, usedArea = 0;
  for (const item of items) {
    if (item.w > maxWidth) { unplaced.push(item.id); continue; }
    if (x > 0 && x + item.w > maxWidth) { y += shelfHeight + gap; x = 0; shelfHeight = 0; }
    placements.push({ id: item.id, x, y });
    x += item.w + gap;
    shelfHeight = Math.max(shelfHeight, item.h);
    usedArea += item.w * item.h;
  }
  const totalHeight = placements.length ? y + shelfHeight : 0;
  return { placements, unplaced, totalHeight,
    utilization: totalHeight ? usedArea / (maxWidth * totalHeight) : 0 };
}
