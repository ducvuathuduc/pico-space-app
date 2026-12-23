// PicoSpace Gallery core utility — pure, unit-tested.
// Piecewise-linear ADSR envelope value at time t (seconds).
export function adsrValue(t,{attack,decay,sustain,release,noteOff}){if(t<0)return 0;
if(t<attack)return attack===0?1:t/attack;
if(t<attack+decay)return 1-(1-sustain)*((t-attack)/decay);
if(t<noteOff)return sustain;
if(t<noteOff+release)return sustain*(1-(t-noteOff)/release);
return 0;}
