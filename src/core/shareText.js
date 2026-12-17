// Share text (pure logic): one formatter for clipboard/social sharing so
// every surface posts the same title, tagline and deep link.
import {formatDeepLink} from './deepLink.js';
export function shareText(exhibit,baseUrl){
  if(!exhibit?.id||!exhibit?.title) throw new Error('exhibit needs id and title');
  const link=`${String(baseUrl??'').replace(/\/$/,'')}/${formatDeepLink({exhibitId:exhibit.id})}`;
  const lines=[`${exhibit.title} — PicoSpace Gallery`];
  if(exhibit.subtitle) lines.push(exhibit.subtitle);
  lines.push(link); return lines.join('\n');}
export function truncateForShare(text,max=240){
  const s=String(text??''); if(s.length<=max) return s;
  return s.slice(0,Math.max(0,max-1)).trimEnd()+'…';}
