// PicoSpace Gallery core utility — pure, unit-tested.
// Return on investment and annualised ROI.
export const roi=(gain,cost)=>(gain-cost)/cost*100;
export const annualisedRoi=(gain,cost,years)=>(Math.pow(gain/cost,1/years)-1)*100;
