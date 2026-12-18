// URL slug: strips diacritics (incl. Vietnamese đ), collapses separators.
export function slugify(text){
  return String(text??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'')
    .replace(/[đĐ]/g,'d').toLowerCase().replace(/[^a-z0-9]+/g,'-')
    .replace(/^-+|-+$/g,'')||'exhibit';
}
