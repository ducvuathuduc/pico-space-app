// PicoSpace Gallery core utility — pure, unit-tested.
// Uncompressed audio file size.
export const wavBytes=(seconds,sampleRate=44100,bitDepth=16,channels=2)=>seconds*sampleRate*(bitDepth/8)*channels;
export const wavMB=(...a)=>wavBytes(...a)/1e6;
