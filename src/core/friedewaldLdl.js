// PicoSpace Gallery core utility — pure, unit-tested.
// Friedewald LDL = TC - HDL - TG/5 (mg/dL, valid TG<400); non-HDL cholesterol.
export const friedewaldLdl=(tc,hdl,tg)=>tc-hdl-tg/5;
export const nonHdlCholesterol=(tc,hdl)=>tc-hdl;
