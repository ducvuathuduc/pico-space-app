// DOM HUD (desktop + pre-VR). In-headset, the 3D info panel is the primary
// surface; this HUD mirrors the same selection state for the flat screen.
import { helpLine } from '../core/keyboard.js';
import { t } from '../core/i18n.js';

export function createHud({ onSearch, onTour, onFavourite, onSort, onGeometry, language = 'en' } = {}) {
  const title = document.getElementById('info-title');
  const text = document.getElementById('info-text');
  const status = document.getElementById('xr-status');
  const quality = document.getElementById('quality-status');
  const searchInput = document.getElementById('exhibit-search');
  const searchStatus = document.getElementById('search-status');
  const tourButton = document.getElementById('tour-button');
  const favouriteButton = document.getElementById('favourite-button');
  const sortSelect = document.getElementById('sort-select');
  const geometrySelect = document.getElementById('geometry-select');
  const tourStatus = document.getElementById('tour-status');
  const relatedStatus = document.getElementById('related-status');
  const visitedStatus = document.getElementById('visited-status');
  if (searchInput && onSearch) searchInput.addEventListener('input', () => onSearch(searchInput.value));
  if (tourButton && onTour) tourButton.addEventListener('click', onTour);
  if (favouriteButton && onFavourite) favouriteButton.addEventListener('click', onFavourite);
  if (sortSelect && onSort) sortSelect.addEventListener('change', () => onSort(sortSelect.value));
  if (geometrySelect && onGeometry) geometrySelect.addEventListener('change', () => onGeometry(geometrySelect.value));
  if (searchInput) searchInput.placeholder = t(language, 'searchPlaceholder');

  return {
    showExhibit(exhibit) {
      if (!exhibit) {
        title.textContent = t(language, 'noSelection');
        text.textContent =
          'In VR: point and pull the trigger, thumbstick left/right to snap-turn. ' +
          `On desktop: click an exhibit, drag to look, WASD to move. ${helpLine()}.`;
        return;
      }
      title.textContent = `${exhibit.title} — ${exhibit.subtitle}`;
      text.textContent = exhibit.description;
    },
    setSearchStatus(message) { if (searchStatus) searchStatus.textContent = message; },
    setXrStatus(message) { if (status) status.textContent = message; },
    setQuality(tierName, meanMs) {
      if (!quality) return;
      quality.textContent = meanMs
        ? `Quality: ${tierName} · ${meanMs.toFixed(1)} ms/frame (adaptive)`
        : `Quality: ${tierName} (adaptive)`;
    },
    setTour(state) {
      if (tourStatus) tourStatus.textContent = state?.active
        ? `${t(language, 'tour')}: ${state.index + 1}/${state.total}` : '';
    },
    setFavourite(isFavourite) {
      if (favouriteButton) favouriteButton.setAttribute('aria-pressed', String(Boolean(isFavourite)));
    },
    setRelated(titles) {
      if (relatedStatus) relatedStatus.textContent = titles?.length
        ? `${t(language, 'related')}: ${titles.join(', ')}` : '';
    },
    setVisited(count, total) {
      if (visitedStatus) visitedStatus.textContent = count
        ? `${t(language, 'visited')}: ${count}/${total}` : '';
    },
    applyTextScale(scale) {
      const hud = document.getElementById('hud');
      if (hud) hud.style.fontSize = `${scale}rem`;
    },
  };
}
