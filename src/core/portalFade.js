// PicoSpace Gallery core utility — pure, unit-tested.
export function portalAlpha(progress){const p=Math.min(1,Math.max(0,progress));return p<0.5?p*2:(1-p)*2;}
