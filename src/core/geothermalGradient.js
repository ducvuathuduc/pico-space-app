// PicoSpace Gallery core utility — pure, unit-tested.
// Crustal temperature rises roughly linearly: T(z) = T_surface + G*z.
export const temperatureAtDepthC=(surfaceC,gradientCPerKm,depthKm)=>
  surfaceC+gradientCPerKm*depthKm;
export const depthForTemperatureKm=(surfaceC,gradientCPerKm,targetC)=>
  (targetC-surfaceC)/gradientCPerKm;
