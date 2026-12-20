// PicoSpace Gallery core utility — pure, unit-tested.
export function isVisible(visiblePx,totalPx,threshold=0.02){return totalPx>0&&visiblePx/totalPx>=threshold;}
