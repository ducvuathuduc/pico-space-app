// Layout + animation math (pure, Node-testable). All units are metres /
// radians, matching both Three.js and Unity world space, so the ring layout
// computed here is the layout the Unity spawner reproduces from the same
// catalogue numbers.

export const TAU = Math.PI * 2;

/** Normalise an angle to (-pi, pi]. */
export function wrapAngle(a) {
  let r = a % TAU;
  if (r > Math.PI) r -= TAU;
  if (r <= -Math.PI) r += TAU;
  return r;
}

/**
 * Ring layout for `count` exhibits. Exhibit i sits at angle i/count*TAU,
 * position (sin*r, cos*r) so exhibit 0 is on +Z (behind the desktop spawn,
 * facing the room centre). facingAngle is the yaw that turns a local +Z
 * forward toward the centre — used for pedestals, panels and Unity prefabs.
 */
export function ringLayout(count, { radius = 3, startAngle = 0 } = {}) {
  if (!Number.isInteger(count) || count <= 0) throw new Error('count must be a positive integer');
  if (!(radius > 0)) throw new Error('radius must be positive');
  return Array.from({ length: count }, (_, i) => {
    const angle = startAngle + (i / count) * TAU;
    return {
      index: i,
      angle,
      x: Math.sin(angle) * radius,
      z: Math.cos(angle) * radius,
      facingAngle: wrapAngle(angle + Math.PI),
    };
  });
}

/** Minimum centre-to-centre spacing on the ring (collision sanity check). */
export function ringSpacing(count, radius) {
  if (count < 2) return Infinity;
  return 2 * radius * Math.sin(Math.PI / count);
}

/**
 * Where the 3D info panel floats for an exhibit: pulled toward the room
 * centre from the exhibit, raised to reading height, yawed to face centre.
 */
export function panelPoseFor(exhibitPos, { pullIn = 1.05, height = 1.55 } = {}) {
  const dist = Math.hypot(exhibitPos.x, exhibitPos.z) || 1;
  const scale = Math.max(dist - pullIn, 0.4) / dist;
  return {
    x: exhibitPos.x * scale,
    y: height,
    z: exhibitPos.z * scale,
    yaw: Math.atan2(exhibitPos.x, exhibitPos.z),
  };
}

/** Clamp a ground-plane position inside the circular room (with margin). */
export function clampToRoom(pos, roomRadius, margin = 0.6) {
  const max = Math.max(roomRadius - margin, 0);
  const d = Math.hypot(pos.x, pos.z);
  if (d <= max || d === 0) return { x: pos.x, z: pos.z };
  const s = max / d;
  return { x: pos.x * s, z: pos.z * s };
}

/**
 * Comfort snap turn: rotate the player rig by a fixed step (default 30°,
 * the VR comfort standard) instead of smooth turning. Returns the new yaw,
 * wrapped. dir: +1 = turn left, -1 = turn right.
 */
export function snapTurn(currentYaw, dir, stepDeg = 30) {
  if (dir === 0) return wrapAngle(currentYaw);
  return wrapAngle(currentYaw + Math.sign(dir) * (stepDeg * Math.PI) / 180);
}

/**
 * Frame-rate-independent exponential smoothing (the "lerp" used for scale,
 * emissive and panel motion). lambda ~ stiffness: 8 = snappy, 3 = floaty.
 */
export function damp(current, target, lambda, dt) {
  if (!(dt > 0)) return current;
  const t = 1 - Math.exp(-lambda * dt);
  return current + (target - current) * t;
}

/** Angle-aware damp (takes the shortest way around the circle). */
export function dampAngle(current, target, lambda, dt) {
  return wrapAngle(current + wrapAngle(target - current) * (dt > 0 ? 1 - Math.exp(-lambda * dt) : 0));
}

export function easeOutCubic(t) {
  const c = Math.min(Math.max(t, 0), 1);
  return 1 - (1 - c) ** 3;
}

/** Deterministic pseudo-random in [0,1) from an integer seed (stable dust/shards). */
export function seededRandom(seed) {
  let s = (seed >>> 0) || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}
