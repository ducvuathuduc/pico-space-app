// PicoSpace Gallery core utility — pure, unit-tested.
// Camera exposure value.
export const exposureValue=(aperture,shutterSec)=>Math.log2(aperture*aperture/shutterSec);
export const shutterForEv=(aperture,ev)=>aperture*aperture/2**ev;
