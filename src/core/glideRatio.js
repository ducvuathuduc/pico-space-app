// PicoSpace Gallery core utility — pure, unit-tested.
// Still-air glide: range = altitude * ratio, sink = airspeed / ratio.
export const glideRangeM = (altitudeM, ratio) => altitudeM * ratio;
export const sinkRateMs = (airspeedMs, ratio) => airspeedMs / ratio;
export const glideTimeSec = (altitudeM, airspeedMs, ratio) =>
  altitudeM / sinkRateMs(airspeedMs, ratio);
export const glideAngleDeg = (ratio) => (Math.atan(1 / ratio) * 180) / Math.PI;
