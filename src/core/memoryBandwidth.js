// PicoSpace Gallery core utility — pure, unit-tested.
// DRAM theoretical bandwidth and CAS latency in nanoseconds.
export const bandwidthGBs = (channels, megaTransfersPerSec, busWidthBytes = 8) =>
  channels * megaTransfersPerSec * busWidthBytes / 1000;
export const casLatencyNs = (casCycles, megaTransfersPerSec) =>
  casCycles * 2000 / megaTransfersPerSec;
export const effectiveBandwidthGBs = (peakGBs, utilisation) => peakGBs * utilisation;
