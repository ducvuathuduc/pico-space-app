// PicoSpace Gallery core utility — pure, unit-tested.
// Synchronous speed ns=120f/P rpm; slip s=(ns-n)/ns; rotor frequency s*f.
export const synchronousSpeedRpm=(freq,poles)=>120*freq/poles;
export const motorSlip=(ns,n)=>(ns-n)/ns;
export const rotorFrequency=(slip,freq)=>slip*freq;
