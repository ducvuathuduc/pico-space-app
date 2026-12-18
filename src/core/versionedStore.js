// Versioned JSON envelope so persisted settings can migrate across releases.
export function serializeVersioned(data,version=2){
  return JSON.stringify({version,data});
}
export function parseVersioned(raw,{currentVersion=2,migrate=null,fallback=null}={}){
  try{
    const parsed=JSON.parse(raw);
    if(!parsed||typeof parsed!=='object'||!('data'in parsed))return fallback;
    if(parsed.version===currentVersion)return parsed.data;
    if(migrate&&parsed.version<currentVersion)return migrate(parsed.data,parsed.version);
    return fallback;
  }catch{return fallback;}
}
