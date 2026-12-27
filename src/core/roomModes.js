// PicoSpace Gallery core utility — pure, unit-tested.
// Axial room mode frequency (Hz): f = n * c / (2L).
export const axialModeHz = (lengthM, n = 1, soundSpeed = 343) =>
  (n * soundSpeed) / (2 * lengthM);
export const axialModes = (lengthM, count = 4, soundSpeed = 343) =>
  Array.from({ length: count }, (_, i) => axialModeHz(lengthM, i + 1, soundSpeed));
// Schroeder frequency: above this the room behaves diffusely.
export const schroederHz = (rt60Sec, volumeM3) => 2000 * Math.sqrt(rt60Sec / volumeM3);
