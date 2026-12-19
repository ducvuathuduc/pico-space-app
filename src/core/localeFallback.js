// vi-VN -> vi -> en fallback for UI strings.
export function fallbackChain(locale, fallback = 'en') {
  const parts = String(locale).split('-');
  const chain = [];
  for (let i = parts.length; i >= 1; i--) chain.push(parts.slice(0, i).join('-'));
  if (!chain.includes(fallback)) chain.push(fallback);
  return chain;
}
export function resolveString(dicts, locale, key) {
  for (const loc of fallbackChain(locale)) if (dicts[loc]?.[key]) return dicts[loc][key];
  return key;
}
