// PicoSpace Gallery core utility — pure, unit-tested.
// Dog age in human years (AVMA guideline).
export function dogToHuman(years){if(years<=0)return 0;if(years<=1)return 15*years;if(years<=2)return 15+9*(years-1);return 24+5*(years-2);}
