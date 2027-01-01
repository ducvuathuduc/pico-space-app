// PicoSpace Gallery core utility — pure, unit-tested.
// Capstan equation: load tension = holding tension * e^(mu * wrap angle).
export const capstanTensionRatio=(mu,wrapAngleRad)=>Math.exp(mu*wrapAngleRad);
export const holdingForceN=(loadN,mu,wrapAngleRad)=>loadN/capstanTensionRatio(mu,wrapAngleRad);
export const wrapAngleNeededRad=(tensionRatio,mu)=>Math.log(tensionRatio)/mu;
export const wrapTurnsNeeded=(tensionRatio,mu)=>wrapAngleNeededRad(tensionRatio,mu)/(2*Math.PI);
