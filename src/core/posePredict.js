// PicoSpace Gallery core utility — pure, unit-tested.

// Short-horizon pose extrapolation (late latching): predict where the head
// or controller will be at display time. Horizon is clamped so a stalled
// frame never extrapolates wildly.
export function predictPosition(pos, vel, dtSeconds, {accel=null, maxDt=0.05}={}) {
  const dt = Math.min(maxDt, Math.max(0, dtSeconds));
  const a = accel ?? {x:0,y:0,z:0};
  return {
    x: pos.x + vel.x*dt + 0.5*a.x*dt*dt,
    y: pos.y + vel.y*dt + 0.5*a.y*dt*dt,
    z: pos.z + vel.z*dt + 0.5*a.z*dt*dt,
  };
}
export function predictYaw(yaw, angularVel, dtSeconds, maxDt = 0.05) {
  const dt = Math.min(maxDt, Math.max(0, dtSeconds));
  const t = Math.PI * 2;
  return ((yaw + angularVel*dt + Math.PI) % t + t) % t - Math.PI;
}
