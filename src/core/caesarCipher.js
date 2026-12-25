// PicoSpace Gallery core utility — pure, unit-tested.
// Caesar cipher.
export function caesar(text,shift){return text.replace(/[a-z]/gi,c=>{const base=c<='Z'?65:97;return String.fromCharCode((c.charCodeAt(0)-base+shift%26+26)%26+base);});}
export const rot13=text=>caesar(text,13);
