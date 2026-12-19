// Drop shadow resolution before dropping exhibit geometry.
export function shadowTier(fps) {
  if (fps >= 80) return { mapSize: 2048, radius: 4 };
  if (fps >= 60) return { mapSize: 1024, radius: 3 };
  if (fps >= 45) return { mapSize: 512, radius: 2 };
  return { mapSize: 0, radius: 0 };
}
