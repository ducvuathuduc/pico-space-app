// PicoSpace Gallery core utility — pure, unit-tested.
// 2x2 and 3x3 matrix determinant, trace and 2x2 inverse.
export const determinant2 = ([[a, b], [c, d]]) => a * d - b * c;
export const determinant3 = (m) =>
  m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) -
  m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0]) +
  m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]);
export const trace = (m) => m.reduce((s, row, i) => s + row[i], 0);
export const inverse2 = (m) => {
  const det = determinant2(m);
  if (det === 0) throw new RangeError('matrix is singular');
  const [[a, b], [c, d]] = m;
  return [[d / det, -b / det], [-c / det, a / det]];
};
