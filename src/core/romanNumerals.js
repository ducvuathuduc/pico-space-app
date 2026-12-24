// PicoSpace Gallery core utility — pure, unit-tested.
// Roman numerals for gallery wing / exhibit numbering (I..MMMCMXCIX).
const TABLE=[[1000,'M'],[900,'CM'],[500,'D'],[400,'CD'],[100,'C'],[90,'XC'],[50,'L'],[40,'XL'],[10,'X'],[9,'IX'],[5,'V'],[4,'IV'],[1,'I']];
export function toRoman(n){if(!Number.isInteger(n)||n<1||n>3999)throw new RangeError('1..3999');let out='';
for(const [v,s] of TABLE)while(n>=v){out+=s;n-=v;}return out;}
export function fromRoman(s){const vals={I:1,V:5,X:10,L:50,C:100,D:500,M:1000};let total=0;
for(let i=0;i<s.length;i++){const cur=vals[s[i]];if(cur===undefined)throw new RangeError('bad numeral');
const next=vals[s[i+1]]||0;total+=cur<next?-cur:cur;}if(toRoman(total)!==s)throw new RangeError('non-canonical');return total;}
