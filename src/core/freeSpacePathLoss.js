// PicoSpace Gallery core utility — pure, unit-tested.
// Free-space path loss in dB: 20log10(d_km) + 20log10(f_MHz) + 32.44.
export const freeSpacePathLossDb = (distanceKm, freqMHz) =>
  20 * Math.log10(distanceKm) + 20 * Math.log10(freqMHz) + 32.44;
// Effective isotropic radiated power in dBm.
export const eirpDbm = (txPowerDbm, antennaGainDbi, cableLossDb = 0) =>
  txPowerDbm + antennaGainDbi - cableLossDb;
// Received power: EIRP - path loss + receive antenna gain.
export const receivedPowerDbm = (eirp, distanceKm, freqMHz, rxGainDbi = 0) =>
  eirp - freeSpacePathLossDb(distanceKm, freqMHz) + rxGainDbi;
export const dbmToMilliwatts = (dbm) => 10 ** (dbm / 10);
export const milliwattsToDbm = (mw) => 10 * Math.log10(mw);
