// PicoSpace Gallery core utility — pure, unit-tested.
// Average memory access time for one- and two-level caches.
export const hitRatio = (hits, accesses) => hits / accesses;
export const amat = (hitTime, missRate, missPenalty) => hitTime + missRate * missPenalty;
export const twoLevelAmat = (l1Hit, l1MissRate, l2Hit, l2MissRate, memoryPenalty) =>
  l1Hit + l1MissRate * (l2Hit + l2MissRate * memoryPenalty);
export const missRate = (misses, accesses) => misses / accesses;
