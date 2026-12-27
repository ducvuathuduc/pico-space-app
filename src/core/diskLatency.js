// PicoSpace Gallery core utility — pure, unit-tested.
// Spinning-disk access time: seek + rotational latency + transfer.
export const rotationalLatencyMs = (rpm) => {
  if (!(rpm > 0)) throw new RangeError('rpm must be > 0');
  return 60000 / rpm / 2;
};
export const transferTimeMs = (sizeMB, rateMBs) => sizeMB / rateMBs * 1000;
export const accessTimeMs = (seekMs, rpm, sizeMB, rateMBs) =>
  seekMs + rotationalLatencyMs(rpm) + transferTimeMs(sizeMB, rateMBs);
export const randomIops = (accessMs) => 1000 / accessMs;
