// PicoSpace Gallery core utility — pure, unit-tested.
// Delta-to-wye: Ra=Rab*Rca/(Rab+Rbc+Rca) cyclic; balanced case Rwye=Rdelta/3.
export const deltaToWye=(rab,rbc,rca)=>{const s=rab+rbc+rca;return [rab*rca/s,rab*rbc/s,rbc*rca/s];};
export const balancedWyeFromDelta=(rDelta)=>rDelta/3;
