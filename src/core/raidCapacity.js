// PicoSpace Gallery core utility — pure, unit-tested.
// Usable capacity and fault tolerance for common RAID levels.
export const usableCapacity = (level, driveCount, driveSize) => {
  switch (level) {
    case 0: return driveCount * driveSize;
    case 1: return Math.floor(driveCount / 2) * driveSize;
    case 5: return (driveCount - 1) * driveSize;
    case 6: return (driveCount - 2) * driveSize;
    case 10: return (driveCount / 2) * driveSize;
    default: throw new RangeError(`unsupported RAID level ${level}`);
  }
};
export const faultTolerance = (level) => ({ 0: 0, 1: 1, 5: 1, 6: 2, 10: 1 })[level] ?? (() => { throw new RangeError(`unsupported RAID level ${level}`); })();
export const capacityEfficiency = (level, driveCount) =>
  usableCapacity(level, driveCount, 1) / driveCount;
