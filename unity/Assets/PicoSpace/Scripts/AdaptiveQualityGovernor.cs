// PicoSpace Gallery — Unity port scaffold (NOT compiled/verified in Unity).
// Mirror of src/quality.js: windowed frame-time evaluation, fast step-down,
// slow step-up (hysteresis), spike clamping, cooldown after each change.
using System;
using UnityEngine;

namespace PicoSpace
{
    [Serializable]
    public class QualityTier
    {
        public string name;
        public float renderScale;        // XRSettings.eyeTextureResolutionScale analogue
        public int shadowMapSize;
        public float particleFraction;
        public bool accentLights;
    }

    public class AdaptiveQualityGovernor : MonoBehaviour
    {
        public static readonly QualityTier[] Tiers =
        {
            new QualityTier { name = "ultra",       renderScale = 1.2f, shadowMapSize = 2048, particleFraction = 1.0f,  accentLights = true },
            new QualityTier { name = "high",        renderScale = 1.1f, shadowMapSize = 2048, particleFraction = 0.7f,  accentLights = true },
            new QualityTier { name = "balanced",    renderScale = 1.0f, shadowMapSize = 1024, particleFraction = 0.4f,  accentLights = true },
            new QualityTier { name = "performance", renderScale = 0.9f, shadowMapSize = 1024, particleFraction = 0.15f, accentLights = false },
        };

        [SerializeField] private int windowSize = 45;
        [SerializeField] private float downgradeMs = 12.5f;
        [SerializeField] private float upgradeMs = 9.5f;
        [SerializeField] private int upgradeWindows = 3;
        [SerializeField] private int cooldownWindows = 2;

        private int _tierIndex;
        private int _samples;
        private float _sumMs;
        private int _goodWindows;
        private int _cooldown;

        public QualityTier Tier => Tiers[_tierIndex];
        public event Action<QualityTier> TierChanged;

        private void Update()
        {
            // unscaledDeltaTime in ms; first frames after load are noisy but
            // spike clamping (50 ms) keeps one hitch from tanking the tier.
            Feed(Time.unscaledDeltaTime * 1000f);
        }

        public void Feed(float frameMs)
        {
            if (frameMs <= 0f || float.IsNaN(frameMs)) return;
            _samples++;
            _sumMs += Mathf.Min(frameMs, 50f);
            if (_samples < windowSize) return;
            var mean = _sumMs / _samples;
            _samples = 0;
            _sumMs = 0f;
            Evaluate(mean);
        }

        private void Evaluate(float meanMs)
        {
            if (_cooldown > 0) { _cooldown--; return; }
            if (meanMs > downgradeMs && _tierIndex < Tiers.Length - 1)
            {
                _tierIndex = Mathf.Min(Tiers.Length - 1,
                    _tierIndex + (meanMs > downgradeMs * 1.8f ? 2 : 1));
                _goodWindows = 0;
                _cooldown = cooldownWindows;
                Apply();
                return;
            }
            if (meanMs < upgradeMs && _tierIndex > 0)
            {
                if (++_goodWindows >= upgradeWindows)
                {
                    _tierIndex--;
                    _goodWindows = 0;
                    _cooldown = cooldownWindows;
                    Apply();
                }
                return;
            }
            _goodWindows = 0;
        }

        private void Apply()
        {
            // NOTE for the native port: eyeTextureResolutionScale is the
            // stock-Unity knob. With the PICO Unity Integration SDK, prefer
            // its display refresh / foveation settings where they exist —
            // wire that here once the SDK is actually imported and verified.
            UnityEngine.XR.XRSettings.eyeTextureResolutionScale = Tier.renderScale;
            TierChanged?.Invoke(Tier);
        }

        public bool SetTier(string name)
        {
            for (var i = 0; i < Tiers.Length; i++)
            {
                if (Tiers[i].name != name) continue;
                _tierIndex = i;
                _samples = 0; _sumMs = 0f; _goodWindows = 0;
                _cooldown = cooldownWindows;
                Apply();
                return true;
            }
            return false;
        }
    }
}
