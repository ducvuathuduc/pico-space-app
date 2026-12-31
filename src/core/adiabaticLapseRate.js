// PicoSpace Gallery core utility — pure, unit-tested.
// Dry adiabatic lapse ~9.8 C/km; saturated ~5.5 C/km (mid-latitude approx).
export const DRY_LAPSE_C_PER_KM=9.8;
export const SATURATED_LAPSE_C_PER_KM=5.5;
export const dryParcelTemperatureC=(surfaceC,altitudeM)=>
  surfaceC-DRY_LAPSE_C_PER_KM*altitudeM/1000;
export const saturatedParcelTemperatureC=(surfaceC,altitudeM)=>
  surfaceC-SATURATED_LAPSE_C_PER_KM*altitudeM/1000;
