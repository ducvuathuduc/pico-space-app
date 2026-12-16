// DOM HUD (desktop + pre-VR). In-headset, the 3D info panel is the primary
// surface; this HUD mirrors the same selection state for the flat screen.
export function createHud({ onSearch } = {}) {
  const title = document.getElementById('info-title');
  const text = document.getElementById('info-text');
  const status = document.getElementById('xr-status');
  const quality = document.getElementById('quality-status');
  const searchInput = document.getElementById('exhibit-search');
  const searchStatus = document.getElementById('search-status');
  if (searchInput && onSearch) {
    searchInput.addEventListener('input', () => onSearch(searchInput.value));
  }

  return {
    showExhibit(exhibit) {
      if (!exhibit) {
        title.textContent = 'No exhibit selected';
        text.textContent =
          'In VR: point and pull the trigger, thumbstick left/right to snap-turn. ' +
          'On desktop: click an exhibit, drag to look, WASD to move, Q/E snap-turn, Tab cycles exhibits.';
        return;
      }
      title.textContent = `${exhibit.title} — ${exhibit.subtitle}`;
      text.textContent = exhibit.description;
    },
    setSearchStatus(message) {
      if (searchStatus) searchStatus.textContent = message;
    },
    setXrStatus(message) {
      if (status) status.textContent = message;
    },
    setQuality(tierName, meanMs) {
      if (!quality) return;
      quality.textContent = meanMs
        ? `Quality: ${tierName} · ${meanMs.toFixed(1)} ms/frame (adaptive)`
        : `Quality: ${tierName} (adaptive)`;
    },
  };
}
