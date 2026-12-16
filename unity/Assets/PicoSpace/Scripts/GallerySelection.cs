// PicoSpace Gallery — Unity port scaffold (NOT compiled/verified in Unity).
// Mirror of src/core/stateMachine.js: same states, same transitions.
using System;
using System.Collections.Generic;

namespace PicoSpace
{
    public enum SelectionStatus { Idle, Hovering, Selected, SelectedHovering }

    /// <summary>
    /// Selection state machine. Input code (controller ray, gaze, mouse)
    /// dispatches Hover/Confirm/Clear/Next/Prev; visuals subscribe to Changed.
    /// Invalid or no-op transitions return false instead of throwing, because
    /// raycasts produce noisy input every frame.
    /// </summary>
    public class GallerySelection
    {
        private readonly List<string> _ids;
        private readonly HashSet<string> _known;

        public string HoverId { get; private set; }
        public string SelectedId { get; private set; }
        public string FocusId => SelectedId ?? HoverId;
        public SelectionStatus Status =>
            HoverId != null && SelectedId != null ? SelectionStatus.SelectedHovering :
            SelectedId != null ? SelectionStatus.Selected :
            HoverId != null ? SelectionStatus.Hovering : SelectionStatus.Idle;

        public event Action<GallerySelection> Changed;

        public GallerySelection(IEnumerable<string> ids)
        {
            _ids = new List<string>(ids);
            if (_ids.Count == 0) throw new ArgumentException("needs a non-empty id list", nameof(ids));
            _known = new HashSet<string>(_ids);
            if (_known.Count != _ids.Count) throw new ArgumentException("duplicate exhibit ids", nameof(ids));
        }

        private bool Accept() { Changed?.Invoke(this); return true; }

        public bool Hover(string id)
        {
            if (id != null && !_known.Contains(id)) return false;
            if (id == HoverId) return false;
            HoverId = id;
            return Accept();
        }

        public bool Select(string id)
        {
            if (id == null || !_known.Contains(id) || id == SelectedId) return false;
            SelectedId = id;
            return Accept();
        }

        /// <summary>Trigger pull: select hovered; empty space clears.</summary>
        public bool Confirm()
        {
            if (HoverId == null)
            {
                if (SelectedId == null) return false;
                SelectedId = null;
                return Accept();
            }
            if (HoverId == SelectedId) return false;
            SelectedId = HoverId;
            return Accept();
        }

        public bool Clear()
        {
            if (SelectedId == null && HoverId == null) return false;
            SelectedId = null;
            HoverId = null;
            return Accept();
        }

        public bool Next() => Cycle(+1);
        public bool Prev() => Cycle(-1);

        private bool Cycle(int dir)
        {
            var baseId = SelectedId ?? HoverId;
            var idx = baseId == null ? (dir == 1 ? -1 : 0) : _ids.IndexOf(baseId);
            var next = _ids[((idx + dir) % _ids.Count + _ids.Count) % _ids.Count];
            SelectedId = next;
            HoverId = next;
            return Accept();
        }
    }
}
