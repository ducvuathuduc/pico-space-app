// PicoSpace Gallery core utility — pure, unit-tested.
// deltaTf = i * Kf * molality; water Kf = 1.86 C*kg/mol.
export const KF_WATER=1.86;
export const depressionC=(molality,vanTHoff=1,kf=KF_WATER)=>
  vanTHoff*kf*molality;
export const solutionFreezingPointC=(molality,vanTHoff=1,kf=KF_WATER)=>
  -depressionC(molality,vanTHoff,kf);
export const molalityForDepression=(depression,vanTHoff=1,kf=KF_WATER)=>
  depression/(vanTHoff*kf);
