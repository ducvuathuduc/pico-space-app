// Selection state machine (pure logic, no DOM / no Three.js).
//
// States:
//   idle              nothing hovered, nothing selected
//   hovering          a ray rests on an exhibit, nothing selected yet
//   selected          an exhibit is selected, ray is elsewhere
//   selected-hovering an exhibit is selected AND the ray rests on one
//                     (possibly a different one — confirm() switches)
//
// Events: hover(id|null), select(id), confirm(), clear(), next(), prev().
// Unknown ids and no-op transitions are rejected (accepted:false) rather
// than throwing, because raycasts produce noisy input every frame.
// The Unity scaffold mirrors this exact machine in ExhibitInteractable.cs /
// GallerySelection.cs so behaviour is identical across ports.

export const SelectionStatus = Object.freeze({
  IDLE: 'idle',
  HOVERING: 'hovering',
  SELECTED: 'selected',
  SELECTED_HOVERING: 'selected-hovering',
});

function statusFor(hoverId, selectedId) {
  if (hoverId && selectedId) return SelectionStatus.SELECTED_HOVERING;
  if (selectedId) return SelectionStatus.SELECTED;
  if (hoverId) return SelectionStatus.HOVERING;
  return SelectionStatus.IDLE;
}

export function createSelectionMachine(ids) {
  if (!Array.isArray(ids) || ids.length === 0) {
    throw new Error('createSelectionMachine needs a non-empty id list');
  }
  if (new Set(ids).size !== ids.length) throw new Error('duplicate exhibit ids');

  const known = new Set(ids);
  let hoverId = null;
  let selectedId = null;
  const history = [];

  const snapshot = (accepted, event) => {
    const state = {
      status: statusFor(hoverId, selectedId),
      hoverId,
      selectedId,
      // What the info panel / HUD should describe right now.
      focusId: selectedId ?? hoverId,
      accepted,
      event,
    };
    if (accepted) {
      history.push({ event, status: state.status, hoverId, selectedId });
      if (history.length > 64) history.shift();
    }
    return state;
  };

  function dispatch(event) {
    if (!event || typeof event.type !== 'string') return snapshot(false, event);
    switch (event.type) {
      case 'hover': {
        const id = event.id ?? null;
        if (id !== null && !known.has(id)) return snapshot(false, event);
        if (id === hoverId) return snapshot(false, event);
        hoverId = id;
        return snapshot(true, event);
      }
      case 'select': {
        if (!known.has(event.id)) return snapshot(false, event);
        if (event.id === selectedId) return snapshot(false, event);
        selectedId = event.id;
        return snapshot(true, event);
      }
      case 'confirm': {
        // Trigger pull: select whatever is hovered; empty space clears.
        if (hoverId === null) {
          if (selectedId === null) return snapshot(false, event);
          selectedId = null;
          return snapshot(true, event);
        }
        if (hoverId === selectedId) return snapshot(false, event);
        selectedId = hoverId;
        return snapshot(true, event);
      }
      case 'clear': {
        if (selectedId === null && hoverId === null) return snapshot(false, event);
        selectedId = null;
        hoverId = null;
        return snapshot(true, event);
      }
      case 'next':
      case 'prev': {
        const dir = event.type === 'next' ? 1 : -1;
        const base = selectedId ?? hoverId;
        const idx = base === null ? (dir === 1 ? -1 : 0) : ids.indexOf(base);
        const nextId = ids[(idx + dir + ids.length) % ids.length];
        selectedId = nextId;
        hoverId = nextId;
        return snapshot(true, event);
      }
      default:
        return snapshot(false, event);
    }
  }

  return {
    dispatch,
    get state() {
      return {
        status: statusFor(hoverId, selectedId),
        hoverId,
        selectedId,
        focusId: selectedId ?? hoverId,
      };
    },
    get history() {
      return [...history];
    },
    ids: [...ids],
  };
}
