// PicoSpace Gallery core utility — pure, unit-tested.
// Mirror equation 1/f = 1/do + 1/di; magnification m = -di/do.
export const imageDistance=(focalLength,objectDistance)=>
  1/(1/focalLength-1/objectDistance);
export const magnification=(focalLength,objectDistance)=>
  -imageDistance(focalLength,objectDistance)/objectDistance;
export const focalLengthFromDistances=(objectDistance,imageDist)=>
  1/(1/objectDistance+1/imageDist);
