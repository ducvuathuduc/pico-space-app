// PicoSpace Gallery core utility — pure, unit-tested.
// Doppler shift for a moving sound source / listener.
export function dopplerFrequency(freq,sourceSpeed,listenerSpeed=0,soundSpeed=343){return freq*(soundSpeed+listenerSpeed)/(soundSpeed-sourceSpeed);}
export function dopplerCents(freq,sourceSpeed,soundSpeed=343){return 1200*Math.log2(dopplerFrequency(freq,sourceSpeed,0,soundSpeed)/freq);}
