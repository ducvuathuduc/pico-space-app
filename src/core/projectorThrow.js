// PicoSpace Gallery core utility — pure, unit-tested.
// Projector throw ratio and image width.
export const throwRatio=(distanceM,imageWidthM)=>distanceM/imageWidthM;
export const imageWidth=(distanceM,ratio)=>distanceM/ratio;
export const imageHeight16x9=width=>width*9/16;
