// PicoSpace Gallery core utility — pure, unit-tested.
export function boundaryWarn(dist){return dist<0.3?'danger':dist<0.8?'caution':'safe';}
