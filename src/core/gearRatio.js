// PicoSpace Gallery core utility — pure, unit-tested.
// Gear ratio and output speed/torque.
export const gearRatio=(driverTeeth,drivenTeeth)=>drivenTeeth/driverTeeth;
export const outputRpm=(inputRpm,ratio)=>inputRpm/ratio;
export const outputTorque=(inputTorque,ratio,efficiency=1)=>inputTorque*ratio*efficiency;
