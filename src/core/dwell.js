// Gaze-dwell selection: fires once after continuous focus, resets on leave.
export function createDwell({ dwellMs = 1200 } = {}) {
  if (!(dwellMs > 0)) throw new RangeError('dwellMs must be positive');
  let target = null, since = null, fired = false;
  return {
    focus(id, now) { if (id !== target) { target = id; since = now; fired = false; } },
    blur(id) { if (id === target) { target = null; since = null; fired = false; } },
    progress(now) { return target == null ? 0 : Math.min(1, Math.max(0, (now - since) / dwellMs)); },
    poll(now) {
      if (target == null || fired || now - since < dwellMs) return null;
      fired = true; return target;
    },
    get target() { return target; },
  };
}
