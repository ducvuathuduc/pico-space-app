// PicoSpace Gallery core utility — pure, unit-tested.
export function densityLevel(people,areaM2){const d=areaM2>0?people/areaM2:0;return d<0.2?'quiet':d<0.5?'moderate':d<1?'busy':'crowded';}
