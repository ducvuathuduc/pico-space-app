// PicoSpace Gallery core utility — pure, unit-tested.
// IBAN validation (ISO 13616 mod-97) for creator payout details.
export function isValidIban(iban){const s=String(iban).replace(/\s/g,'').toUpperCase();
if(!/^[A-Z]{2}\d{2}[A-Z0-9]{11,30}$/.test(s))return false;
const rearranged=s.slice(4)+s.slice(0,4);let remainder=0;
for(const ch of rearranged){const digits=/[A-Z]/.test(ch)?String(ch.charCodeAt(0)-55):ch;
for(const d of digits)remainder=(remainder*10+Number(d))%97;}
return remainder===1;}
export function formatIban(iban){return String(iban).replace(/\s/g,'').toUpperCase().replace(/(.{4})/g,'$1 ').trim();}
