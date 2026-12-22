// PicoSpace Gallery core utility — pure, unit-tested.
// Scalar Kalman filter for slowly-varying signals (head height, ambient
// light) measured with noise.
export function createKalman1d({ processNoise = 0.01, measurementNoise = 1, initial = 0, initialVariance = 1 } = {}) {
  let estimate = initial, variance = initialVariance;
  return {
    update(measurement) {
      variance += processNoise;
      const gain = variance / (variance + measurementNoise);
      estimate += gain * (measurement - estimate);
      variance *= 1 - gain;
      return estimate;
    },
    state: () => ({ estimate, variance }),
  };
}
