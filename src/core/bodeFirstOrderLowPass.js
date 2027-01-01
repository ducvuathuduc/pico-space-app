// PicoSpace Gallery core utility — pure, unit-tested.
// Single-pole RC low-pass H(jf) = 1 / (1 + j f/fc): magnitude, dB and phase.
export const lowPassMagnitude=(frequencyHz,cutoffHz)=>
  1/Math.sqrt(1+(frequencyHz/cutoffHz)**2);
export const lowPassMagnitudeDb=(frequencyHz,cutoffHz)=>
  20*Math.log10(lowPassMagnitude(frequencyHz,cutoffHz));
export const lowPassPhaseDeg=(frequencyHz,cutoffHz)=>
  -Math.atan(frequencyHz/cutoffHz)*180/Math.PI;
