// PicoSpace Gallery core utility — pure, unit-tested.
// Morse code encode/decode.
const MAP={A:'.-',B:'-...',C:'-.-.',D:'-..',E:'.',F:'..-.',G:'--.',H:'....',I:'..',J:'.---',K:'-.-',L:'.-..',M:'--',N:'-.',O:'---',P:'.--.',Q:'--.-',R:'.-.',S:'...',T:'-',U:'..-',V:'...-',W:'.--',X:'-..-',Y:'-.--',Z:'--..','1':'.----','2':'..---','3':'...--','4':'....-','5':'.....','6':'-....','7':'--...','8':'---..','9':'----.','0':'-----'};
const REV=Object.fromEntries(Object.entries(MAP).map(([k,v])=>[v,k]));
export const toMorse=text=>text.toUpperCase().split('').map(c=>c===' '?'/':MAP[c]??'').filter(Boolean).join(' ');
export const fromMorse=code=>code.split(' ').map(c=>c==='/'?' ':REV[c]??'').join('');
