// Compact relative time for visit history ("5m ago" / "5 phút trước").
export function relativeTime(diffMs,locale='en'){
  const s=Math.floor(Math.abs(diffMs)/1000);const past=diffMs>=0;
  const units=[[86400,'d','ngày'],[3600,'h','giờ'],[60,'m','phút'],[1,'s','giây']];
  for(const[sec,en,vi]of units)if(s>=sec||sec===1){
    const n=Math.floor(s/sec);
    if(locale==='vi')return past?`${n} ${vi} trước`:`sau ${n} ${vi}`;
    return past?`${n}${en} ago`:`in ${n}${en}`;
  }
}
