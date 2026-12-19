// Score a scene against the gallery accessibility checklist.
export const A11Y_CHECKS = ['captions', 'seatedMode', 'snapTurn', 'highContrast',
  'reducedMotion', 'audioGuide', 'textScaling'];
export function auditScore(enabled) {
  const passed = A11Y_CHECKS.filter(c => enabled[c]);
  return { passed: passed.length, total: A11Y_CHECKS.length,
           score: +(passed.length / A11Y_CHECKS.length).toFixed(4),
           missing: A11Y_CHECKS.filter(c => !enabled[c]) };
}
