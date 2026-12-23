// PicoSpace Gallery core utility — pure, unit-tested.
// MIDI note <-> frequency conversion (A4 = 69 = 440 Hz).
export function midiToFrequency(midi,a4=440){return a4*2**((midi-69)/12);}
export function frequencyToMidi(freq,a4=440){return 69+12*Math.log2(freq/a4);}
export function centsBetween(f1,f2){return 1200*Math.log2(f2/f1);}
