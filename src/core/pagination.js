// Pagination (pure logic) for HUD browse lists on small panels.
export function pageCount(total,perPage){
  if(!Number.isInteger(perPage)||perPage<=0) throw new Error('perPage must be a positive integer');
  return Math.max(1,Math.ceil(Math.max(0,total)/perPage));}
export function paginate(items,page,perPage){
  const pages=pageCount(items.length,perPage);
  const current=Math.min(pages,Math.max(1,Math.trunc(page)||1));
  const start=(current-1)*perPage;
  return {items:items.slice(start,start+perPage),page:current,pages,
    hasPrev:current>1,hasNext:current<pages,total:items.length};}
