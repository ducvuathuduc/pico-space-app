// Keyboard shortcut mapping (pure logic): one table drives desktop input,
// the HUD help line and tests, so they can never drift apart.
export const SHORTCUTS = Object.freeze([
  { keys: ['tab'], action: 'next', help: 'Tab next exhibit' },
  { keys: ['shift+tab'], action: 'prev', help: 'Shift+Tab previous' },
  { keys: ['escape'], action: 'clear', help: 'Esc clear' },
  { keys: ['q'], action: 'snap-left', help: 'Q/E snap-turn' },
  { keys: ['e'], action: 'snap-right', help: 'Q/E snap-turn' },
  { keys: ['t'], action: 'tour-next', help: 'T guided tour' },
  { keys: ['f'], action: 'toggle-favourite', help: 'F favourite' },
  { keys: ['r'], action: 'toggle-reduced-motion', help: 'R reduced motion' },
]);
export function actionForKey(key, { shiftKey = false } = {}) {
  const k = String(key ?? '').toLowerCase();
  const combo = shiftKey && k === 'tab' ? 'shift+tab' : k;
  return SHORTCUTS.find((s) => s.keys.includes(combo))?.action ?? null;
}
export function helpLine() {
  return [...new Set(SHORTCUTS.map((s) => s.help))].join(' · ');
}
