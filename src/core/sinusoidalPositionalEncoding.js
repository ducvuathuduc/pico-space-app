// PicoSpace Gallery core utility — pure, unit-tested.
// Transformer positional encoding: sin on even dims, cos on odd dims, with
 // wavelength growing geometrically across dimensions.
export const positionalEncodingValue=(position,dimIndex,dModel)=>{
  const angle=position/10000**((dimIndex-dimIndex%2)/dModel);
  return dimIndex%2===0?Math.sin(angle):Math.cos(angle);
};
export const positionalEncodingVector=(position,dModel)=>
  Array.from({length:dModel},(_,i)=>positionalEncodingValue(position,i,dModel));
