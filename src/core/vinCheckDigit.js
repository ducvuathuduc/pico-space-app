// PicoSpace Gallery core utility — pure, unit-tested.
// North American VIN check digit (position 9), transliteration + weights.
const VALUES={A:1,B:2,C:3,D:4,E:5,F:6,G:7,H:8,J:1,K:2,L:3,M:4,N:5,P:7,R:9,S:2,T:3,U:4,V:5,W:6,X:7,Y:8,Z:9};
const WEIGHTS=[8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2];
export const vinCheckDigit = (vin) => {
  const s=String(vin).toUpperCase();
  if(s.length!==17) throw new RangeError('VIN must be 17 characters');
  let sum=0;
  for(let i=0;i<17;i++){
    const ch=s[i];
    const v=/\d/.test(ch)?Number(ch):VALUES[ch];
    if(v===undefined) throw new RangeError(`invalid VIN character ${ch}`);
    sum+=v*WEIGHTS[i];
  }
  const r=sum%11;
  return r===10?'X':String(r);
};
export const isValidVin = (vin) => {
  try{return vinCheckDigit(vin)===String(vin).toUpperCase()[8];}catch{return false;}
};
