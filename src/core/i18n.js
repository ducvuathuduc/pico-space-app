// HUD strings en/vi (pure data + lookup). Catalogue copy stays English;
// chrome strings localise. Missing keys fall back to English, then the key.
export const STRINGS = {
  en: { noSelection: 'No exhibit selected', searchPlaceholder: 'Search exhibits (e.g. torus, crystal)…',
    tour: 'Guided tour', favourite: 'Favourite', related: 'Related', visited: 'Visited' },
  vi: { noSelection: 'Chưa chọn hiện vật', searchPlaceholder: 'Tìm hiện vật (vd: torus, crystal)…',
    tour: 'Tham quan có hướng dẫn', favourite: 'Yêu thích', related: 'Liên quan', visited: 'Đã xem' },
};
export function t(language, key) {
  return STRINGS[language]?.[key] ?? STRINGS.en[key] ?? key;
}
export function supportedLanguages() { return Object.keys(STRINGS); }
