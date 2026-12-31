// PicoSpace Gallery core utility — pure, unit-tested.
// CO = heart rate x stroke volume; EF = (EDV-ESV)/EDV.
export const cardiacOutputLMin=(heartRateBpm,strokeVolumeMl)=>
  heartRateBpm*strokeVolumeMl/1000;
export const ejectionFractionPct=(endDiastolicMl,endSystolicMl)=>
  (endDiastolicMl-endSystolicMl)/endDiastolicMl*100;
export const strokeVolumeMl=(endDiastolicMl,endSystolicMl)=>
  endDiastolicMl-endSystolicMl;
