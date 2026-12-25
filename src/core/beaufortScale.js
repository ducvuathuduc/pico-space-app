// PicoSpace Gallery core utility — pure, unit-tested.
// Beaufort wind scale.
const LIMITS=[1,6,12,20,29,39,50,62,75,89,103,118];
export function beaufort(kmh){let n=0;while(n<12&&kmh>=LIMITS[n])n++;return n;}
export const BEAUFORT_NAMES=['Calm','Light air','Light breeze','Gentle breeze','Moderate breeze','Fresh breeze','Strong breeze','Near gale','Gale','Strong gale','Storm','Violent storm','Hurricane'];
