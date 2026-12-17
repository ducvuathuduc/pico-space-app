// PicoSpace Gallery — Unity port scaffold (NOT compiled/verified in Unity).
// Mirror of src/core/tour.js: catalogue-order guided tour with wrap control.
using System;
using System.Collections.Generic;

namespace PicoSpace
{
    public class GalleryTour
    {
        private readonly List<string> _ids;
        private readonly bool _wrap;
        private int _index = -1;

        public bool Active => _index >= 0;
        public int Index => _index;
        public string CurrentId => Active ? _ids[_index] : null;
        public int Total => _ids.Count;
        public float Progress => Active ? (_index + 1f) / _ids.Count : 0f;
        public bool IsLast => _index == _ids.Count - 1;

        public event Action<GalleryTour> Changed;

        public GalleryTour(IEnumerable<string> ids, bool wrap = true)
        {
            _ids = new List<string>(ids);
            if (_ids.Count == 0) throw new ArgumentException("needs a non-empty id list", nameof(ids));
            if (new HashSet<string>(_ids).Count != _ids.Count)
                throw new ArgumentException("duplicate tour ids", nameof(ids));
            _wrap = wrap;
        }

        public string Start(string atId = null)
        {
            int i = atId == null ? 0 : _ids.IndexOf(atId);
            if (i < 0) throw new ArgumentException($"unknown tour id: {atId}", nameof(atId));
            _index = i; Changed?.Invoke(this); return CurrentId;
        }

        public string Next()
        {
            if (_index < 0) _index = 0;
            else if (_index < _ids.Count - 1) _index++;
            else if (_wrap) _index = 0;
            Changed?.Invoke(this); return CurrentId;
        }

        public string Prev()
        {
            if (_index < 0) _index = _ids.Count - 1;
            else if (_index > 0) _index--;
            else if (_wrap) _index = _ids.Count - 1;
            Changed?.Invoke(this); return CurrentId;
        }

        public void Stop() { _index = -1; Changed?.Invoke(this); }
    }
}
