// PicoSpace Gallery core utility — pure, unit-tested.
// T(t) = Tenv + (T0 - Tenv) e^(-k t) for lumped-capacitance cooling.
export const cooledTemperature=(envTemp,initialTemp,kPerTime,time)=>
  envTemp+(initialTemp-envTemp)*Math.exp(-kPerTime*time);
export const coolingHalfTime=(kPerTime)=>Math.LN2/kPerTime;
export const coolingConstantFromTemps=(envTemp,initialTemp,tempAtTime,time)=>
  -Math.log((tempAtTime-envTemp)/(initialTemp-envTemp))/time;
