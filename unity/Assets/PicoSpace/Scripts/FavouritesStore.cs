// PicoSpace Gallery — Unity port scaffold (NOT compiled/verified in Unity).
// Mirror of src/core/favourites.js; persistence via PlayerPrefs string,
// same JSON-array format the web build stores in localStorage.
using System;
using System.Collections.Generic;
using UnityEngine;

namespace PicoSpace
{
    public class FavouritesStore
    {
        private const string PrefsKey = "picospace-favourites";
        private readonly HashSet<string> _set = new HashSet<string>();
        private readonly List<string> _order = new List<string>();

        public int Count => _set.Count;
        public IReadOnlyList<string> List => _order;
        public event Action<FavouritesStore> Changed;

        public bool Has(string id) => _set.Contains(id);

        public bool Toggle(string id)
        {
            if (_set.Remove(id)) _order.Remove(id);
            else { _set.Add(id); _order.Add(id); }
            Save(); Changed?.Invoke(this);
            return _set.Contains(id);
        }

        public void Load(IEnumerable<string> validIds)
        {
            _set.Clear(); _order.Clear();
            var valid = new HashSet<string>(validIds);
            string json = PlayerPrefs.GetString(PrefsKey, "[]");
            // Minimal parse of a JSON string array (ids are slug-safe).
            foreach (string part in json.Trim('[', ']').Split(','))
            {
                string id = part.Trim().Trim('"');
                if (id.Length > 0 && valid.Contains(id) && _set.Add(id)) _order.Add(id);
            }
        }

        private void Save()
        {
            PlayerPrefs.SetString(PrefsKey, "[\"" + string.Join("\",\"", _order) + "\"]");
            PlayerPrefs.Save();
        }
    }
}
