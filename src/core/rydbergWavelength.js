// PicoSpace Gallery core utility — pure, unit-tested.
// Rydberg formula: 1/lambda = R_H (1/n1^2 - 1/n2^2), n2 > n1.
export const RYDBERG=1.0967758e7; // per metre, hydrogen
export const wavelengthM=(nLower,nUpper)=>
  1/(RYDBERG*(1/(nLower*nLower)-1/(nUpper*nUpper)));
export const wavelengthNm=(nLower,nUpper)=>wavelengthM(nLower,nUpper)*1e9;
export const seriesLimitNm=(nLower)=>1e9/(RYDBERG/(nLower*nLower));
