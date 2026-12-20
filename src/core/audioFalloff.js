// PicoSpace Gallery core utility — pure, unit-tested.
export function audioGain(dist,ref=1,max=10){if(dist<=ref)return 1;if(dist>=max)return 0;return ref/dist;}
