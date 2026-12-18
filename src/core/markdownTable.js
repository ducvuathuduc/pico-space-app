// GitHub-flavoured Markdown table; pipes in cell text are escaped.
const cell=v=>String(v??'').replaceAll('|','\\|').replaceAll('\n',' ');
export function toMarkdownTable(rows,columns){
  const head=`| ${columns.join(' | ')} |`;
  const sep=`| ${columns.map(()=>'---').join(' | ')} |`;
  const body=rows.map(r=>`| ${columns.map(c=>cell(r[c])).join(' | ')} |`);
  return [head,sep,...body].join('\n');
}
