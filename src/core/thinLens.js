// PicoSpace Gallery core utility — pure, unit-tested.
// Thin-lens image distance and magnification.
export const imageDistance=(focalM,objectM)=>1/(1/focalM-1/objectM);
export const lensMagnification=(imageM,objectM)=>-imageM/objectM;
export const objectDistance=(focalM,imageM)=>1/(1/focalM-1/imageM);
