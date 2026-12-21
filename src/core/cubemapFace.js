// PicoSpace Gallery core utility — pure, unit-tested.

// Direction -> cubemap face + UV, for sampling the gallery environment map
// in reflections and for debugging probe captures.
const FACES = [
  ['+x', d => [-d.z, -d.y, d.x]], ['-x', d => [d.z, -d.y, -d.x]],
  ['+y', d => [d.x, d.z, d.y]],   ['-y', d => [d.x, -d.z, -d.y]],
  ['+z', d => [d.x, -d.y, d.z]],  ['-z', d => [-d.x, -d.y, -d.z]],
];
export function directionToCubemap(dir) {
  const ax = Math.abs(dir.x), ay = Math.abs(dir.y), az = Math.abs(dir.z);
  if (ax === 0 && ay === 0 && az === 0) throw new RangeError('zero direction');
  const idx = ax >= ay && ax >= az ? (dir.x >= 0 ? 0 : 1)
    : ay >= az ? (dir.y >= 0 ? 2 : 3) : (dir.z >= 0 ? 4 : 5);
  const [face, project] = FACES[idx];
  const [sc, tc, ma] = project(dir);
  return { face, u: (sc/ma + 1)/2, v: (tc/ma + 1)/2 };
}
