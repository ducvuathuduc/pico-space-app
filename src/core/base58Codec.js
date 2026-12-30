// PicoSpace Gallery core utility — pure, unit-tested.
// Bitcoin Base58 codec over byte arrays (leading zero bytes -> leading '1's).
const ALPHABET='123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
export const base58Encode = (bytes) => {
  if(!bytes.length) return '';
  let zeros=0; while(zeros<bytes.length&&bytes[zeros]===0) zeros++;
  let num=0n; for(const b of bytes) num=(num<<8n)+BigInt(b);
  let out='';
  while(num>0n){out=ALPHABET[Number(num%58n)]+out;num/=58n;}
  return '1'.repeat(zeros)+out;
};
export const base58Decode = (str) => {
  let zeros=0; while(zeros<str.length&&str[zeros]==='1') zeros++;
  let num=0n;
  for(const ch of str){const v=ALPHABET.indexOf(ch);if(v<0)throw new RangeError(`bad base58 char ${ch}`);num=num*58n+BigInt(v);}
  const body=[];
  while(num>0n){body.unshift(Number(num&0xffn));num>>=8n;}
  return [...new Array(zeros).fill(0),...body];
};
