// PicoSpace Gallery — Unity port scaffold (NOT compiled/verified in Unity).
// Per-exhibit visuals: damped scale / emissive / focus-ring, halo orbit,
// shard crown rotation, bob — mirroring src/scene/exhibits.js targets.
using UnityEngine;

namespace PicoSpace
{
    public class ExhibitInteractable : MonoBehaviour
    {
        public Exhibit Data { get; private set; }
        public string Id => Data?.id;

        [SerializeField] private Transform sculpture;
        [SerializeField] private Transform orbit;
        [SerializeField] private Transform shards;
        [SerializeField] private Renderer coreRenderer;
        [SerializeField] private Renderer focusRingRenderer;

        private float _scale = 1f, _emissive = 0.07f, _ringOpacity, _spinBoost = 1f;
        private float _tScale = 1f, _tEmissive = 0.07f, _tRingOpacity, _tSpinBoost = 1f;
        private float _phase;
        private Material _coreMaterial;
        private Material _ringMaterial;

        public void Initialise(Exhibit data, Transform sculptureRoot, Transform orbitRoot,
            Transform shardRoot, Renderer core, Renderer focusRing, int index)
        {
            Data = data;
            sculpture = sculptureRoot;
            orbit = orbitRoot;
            shards = shardRoot;
            coreRenderer = core;
            focusRingRenderer = focusRing;
            _phase = index * 1.37f;
            if (coreRenderer != null) _coreMaterial = coreRenderer.material;
            if (focusRingRenderer != null) _ringMaterial = focusRingRenderer.material;
        }

        /// <summary>Translate GallerySelection state into visual targets.</summary>
        public void ApplyState(GallerySelection selection)
        {
            var selected = selection.SelectedId == Id;
            var hovered = selection.HoverId == Id;
            if (selected)      { _tScale = 1.22f; _tEmissive = 0.50f; _tRingOpacity = 0.95f; _tSpinBoost = 2.6f; }
            else if (hovered)  { _tScale = 1.08f; _tEmissive = 0.28f; _tRingOpacity = 0.55f; _tSpinBoost = 1.7f; }
            else               { _tScale = 1.00f; _tEmissive = 0.07f; _tRingOpacity = 0.00f; _tSpinBoost = 1.0f; }
        }

        private void Update()
        {
            if (Data == null) return;
            var dt = Time.deltaTime;
            var t = Time.time;
            _scale = GalleryLayout.Damp(_scale, _tScale, 7f, dt);
            _emissive = GalleryLayout.Damp(_emissive, _tEmissive, 7f, dt);
            _ringOpacity = GalleryLayout.Damp(_ringOpacity, _tRingOpacity, 9f, dt);
            _spinBoost = GalleryLayout.Damp(_spinBoost, _tSpinBoost, 4f, dt);

            if (sculpture != null)
            {
                sculpture.localScale = Vector3.one * _scale;
                var p = sculpture.localPosition;
                p.y = Data.layout.exhibitHeight +
                      Mathf.Sin(t * 1.15f + _phase) * Data.composition.bobAmplitude;
                sculpture.localPosition = p;
                sculpture.Rotate(0f, Data.composition.spinSpeed * _spinBoost *
                    Mathf.Rad2Deg * dt, 0f, Space.Self);
            }
            if (orbit != null)
                orbit.Rotate(0f, -Data.composition.spinSpeed * _spinBoost * 0.65f *
                    Mathf.Rad2Deg * dt, 0f, Space.Self);
            if (shards != null)
                shards.Rotate(0f, Data.composition.spinSpeed * _spinBoost * 0.4f *
                    Mathf.Rad2Deg * dt, 0f, Space.Self);

            if (_coreMaterial != null && _coreMaterial.HasProperty("_EmissionColor"))
                _coreMaterial.SetColor("_EmissionColor", Data.ColorValue * _emissive);
            if (_ringMaterial != null)
            {
                var c = _ringMaterial.color;
                c.a = _ringOpacity;
                _ringMaterial.color = c;
                focusRingRenderer.enabled = _ringOpacity > 0.01f;
            }
        }
    }
}
