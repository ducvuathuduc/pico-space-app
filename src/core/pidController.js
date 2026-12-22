// PicoSpace Gallery core utility — pure, unit-tested.
// PID controller with derivative-on-measurement, integral clamping and
// output limits: the info panel gliding to its target pose.
export function createPid({ kp = 1, ki = 0, kd = 0, outputMin = -Infinity, outputMax = Infinity, integralLimit = Infinity } = {}) {
  let integral = 0, prevMeasurement = null;
  return {
    update(setpoint, measurement, dt) {
      if (dt <= 0) throw new Error('dt must be positive');
      const error = setpoint - measurement;
      integral = Math.max(-integralLimit, Math.min(integralLimit, integral + error * dt));
      const derivative = prevMeasurement === null ? 0 : -(measurement - prevMeasurement) / dt;
      prevMeasurement = measurement;
      const out = kp * error + ki * integral + kd * derivative;
      return Math.max(outputMin, Math.min(outputMax, out));
    },
    reset() { integral = 0; prevMeasurement = null; },
  };
}
