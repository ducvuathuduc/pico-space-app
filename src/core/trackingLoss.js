// PicoSpace Gallery core utility — pure, unit-tested.
export function trackingAction(lostMs){return lostMs<200?'hold':lostMs<1500?'fade':'recenter';}
