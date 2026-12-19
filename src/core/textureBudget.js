// Pick the largest mip level whose estimated bytes fit the remaining budget.
export function mipBytes(width, height, bytesPerPixel = 4, level = 0) {
  const w = Math.max(1, width >> level), h = Math.max(1, height >> level);
  return w * h * bytesPerPixel;
}
export function chooseMip(width, height, budgetBytes, bytesPerPixel = 4) {
  for (let level = 0; level < 16; level++)
    if (mipBytes(width, height, bytesPerPixel, level) <= budgetBytes) return level;
  return 15;
}
