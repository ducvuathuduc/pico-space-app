// PicoSpace Gallery core utility — pure, unit-tested.
// Two-threshold hysteresis gate so proximity narration / highlights do
// not flicker when the visitor hovers at the trigger distance.
export function createHysteresisGate({ onAbove, offBelow }) {
  if (!(onAbove > offBelow)) throw new Error('onAbove must exceed offBelow');
  let on = false;
  return {
    update(value) {
      if (!on && value >= onAbove) on = true;
      else if (on && value <= offBelow) on = false;
      return on;
    },
    get isOn() { return on; },
    reset() { on = false; },
  };
}
