// RFC-4180-style CSV: quote fields containing commas, quotes or newlines.
const esc=v=>{const s=String(v??'');return /[",\n]/.test(s)?`"${s.replaceAll('"','""')}"`:s;};
export function toCsv(rows,columns){
  const head=columns.map(esc).join(',');
  const body=rows.map(r=>columns.map(c=>esc(r[c])).join(','));
  return [head,...body].join('\n')+'\n';
}
