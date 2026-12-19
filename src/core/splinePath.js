// Smooth guided-tour camera path through exhibit waypoints.
export function catmullRom(p0, p1, p2, p3, t) {
  const t2 = t * t, t3 = t2 * t;
  const f = (a, b, c, d) => 0.5 * ((2 * b) + (-a + c) * t +
    (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  return { x: +f(p0.x,p1.x,p2.x,p3.x).toFixed(4), y: +f(p0.y,p1.y,p2.y,p3.y).toFixed(4),
           z: +f(p0.z,p1.z,p2.z,p3.z).toFixed(4) };
}
