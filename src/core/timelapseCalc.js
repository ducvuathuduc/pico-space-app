// PicoSpace Gallery core utility — pure, unit-tested.
export const framesForClip = (clipSec, fps) => Math.round(clipSec * fps);
export const intervalSec = (shootSec, clipSec, fps) => shootSec / framesForClip(clipSec, fps);
export const clipSecFor = (shootSec, interval, fps) => shootSec / interval / fps;
export const storageMb = (frames, mbPerFrame) => frames * mbPerFrame;
export const speedupFactor = (shootSec, clipSec) => shootSec / clipSec;
