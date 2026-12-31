// PicoSpace Gallery core utility — pure, unit-tested.
// Compton shift: delta_lambda = (h/(m_e c)) (1 - cos theta).
export const COMPTON_WAVELENGTH_PM=2.42631024;
export const wavelengthShiftPm=(thetaDeg)=>
  COMPTON_WAVELENGTH_PM*(1-Math.cos(thetaDeg*Math.PI/180));
export const scatteredWavelengthPm=(incidentPm,thetaDeg)=>
  incidentPm+wavelengthShiftPm(thetaDeg);
