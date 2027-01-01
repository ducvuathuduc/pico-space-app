// PicoSpace Gallery core utility — pure, unit-tested.
// I = Is (e^(V/(n Vt)) - 1) with thermal voltage Vt = k T / q (~25.85 mV at 300 K).
export const thermalVoltageV=(tempK=300)=>1.380649e-23*tempK/1.602176634e-19;
export const diodeCurrentA=(voltageV,saturationCurrentA,ideality=1,tempK=300)=>
  saturationCurrentA*(Math.exp(voltageV/(ideality*thermalVoltageV(tempK)))-1);
export const diodeVoltageV=(currentA,saturationCurrentA,ideality=1,tempK=300)=>
  ideality*thermalVoltageV(tempK)*Math.log(currentA/saturationCurrentA+1);
export const diodeDynamicResistanceOhm=(currentA,ideality=1,tempK=300)=>
  ideality*thermalVoltageV(tempK)/currentA;
