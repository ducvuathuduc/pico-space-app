// PicoSpace Gallery core utility — pure, unit-tested.
// Air-standard Diesel efficiency with compression ratio r and cutoff ratio rc;
 // rc -> 1 recovers the Otto efficiency at the same r.
export const dieselEfficiency=(compressionRatio,cutoffRatio,gamma=1.4)=>{
  if(cutoffRatio===1) return 1-compressionRatio**(1-gamma);
  const bracket=(cutoffRatio**gamma-1)/(gamma*(cutoffRatio-1));
  return 1-bracket/compressionRatio**(gamma-1);
};
