// PicoSpace Gallery — Unity port scaffold (NOT compiled/verified in Unity).
// Builds the gallery from the shared catalogue: tries the catalogue's Unity
// prefab first (Prefabs/Exhibits/... under Resources, to be authored in the
// editor), and falls back to a procedural composite (pedestal + core + halo
// + satellites + shards) so the scene is never empty. The procedural path is
// a stand-in, not the final art — same honesty rule as the WebXR prototype.
using UnityEngine;

namespace PicoSpace
{
    public class ExhibitSpawner : MonoBehaviour
    {
        [SerializeField] private Material pedestalMaterial;
        [SerializeField] private Material coreMaterialTemplate;

        public GallerySelection Selection { get; private set; }
        public ExhibitInteractable[] Interactables { get; private set; }

        private void Awake()
        {
            var catalogue = ExhibitCatalogue.LoadFromResources();
            var ids = new string[catalogue.exhibits.Length];
            for (var i = 0; i < ids.Length; i++) ids[i] = catalogue.exhibits[i].id;
            Selection = new GallerySelection(ids);

            var slots = GalleryLayout.RingLayout(
                catalogue.exhibits.Length, catalogue.gallery.ringRadius);
            Interactables = new ExhibitInteractable[catalogue.exhibits.Length];

            for (var i = 0; i < catalogue.exhibits.Length; i++)
            {
                var data = catalogue.exhibits[i];
                var prefab = Resources.Load<GameObject>(data.unity.prefab);
                var root = prefab != null
                    ? Instantiate(prefab, transform)
                    : BuildProcedural(data);
                root.name = $"Exhibit_{data.id}";
                root.transform.position = slots[i].Position;
                root.transform.rotation = Quaternion.Euler(0f, slots[i].FacingYawDeg, 0f);

                var interactable = root.GetComponent<ExhibitInteractable>()
                                   ?? root.AddComponent<ExhibitInteractable>();
                // Procedural path wires its parts in BuildProcedural via
                // named children; prefab path expects the same child names.
                interactable.Initialise(
                    data,
                    root.transform.Find("Sculpture"),
                    root.transform.Find("Sculpture/Orbit"),
                    root.transform.Find("Sculpture/Shards"),
                    root.transform.Find("Sculpture/Core")?.GetComponent<Renderer>(),
                    root.transform.Find("FocusRing")?.GetComponent<Renderer>(),
                    i);
                Interactables[i] = interactable;
            }

            Selection.Changed += sel =>
            {
                foreach (var it in Interactables) it.ApplyState(sel);
            };
        }

        private GameObject BuildProcedural(Exhibit data)
        {
            var root = new GameObject("Exhibit");
            root.transform.SetParent(transform, false);

            // Three-part pedestal (base / column / cap), catalogue heights.
            AddPrimitive(root, "PedestalBase", PrimitiveType.Cylinder,
                new Vector3(0f, 0.07f, 0f), new Vector3(1.5f, 0.07f, 1.5f), pedestalMaterial);
            AddPrimitive(root, "PedestalColumn", PrimitiveType.Cylinder,
                new Vector3(0f, 0.5f, 0f), new Vector3(0.9f, 0.36f, 0.9f), pedestalMaterial);
            AddPrimitive(root, "PedestalCap", PrimitiveType.Cylinder,
                new Vector3(0f, data.layout.pedestalHeight - 0.07f, 0f),
                new Vector3(1.1f, 0.07f, 1.1f), pedestalMaterial);

            var sculpture = new GameObject("Sculpture");
            sculpture.transform.SetParent(root.transform, false);
            sculpture.transform.localPosition = new Vector3(0f, data.layout.exhibitHeight, 0f);

            // Core: stock primitive stand-in per catalogue geometry. The real
            // port replaces this with authored prefabs/GLBs — do not ship the
            // stand-ins as final art.
            // Stock Unity primitives only (Cube/Sphere/Capsule/Cylinder/
            // Plane/Quad) — these are volume stand-ins until prefabs land.
            var coreType = data.geometry == "cone" ? PrimitiveType.Cylinder
                : PrimitiveType.Sphere;
            var coreMat = coreMaterialTemplate != null
                ? new Material(coreMaterialTemplate) : new Material(Shader.Find("Standard"));
            coreMat.color = data.ColorValue;
            // URP Lit: smoothness = 1 - roughness; metallic passes through.
            if (coreMat.HasProperty("_Smoothness")) coreMat.SetFloat("_Smoothness", 1f - data.material.roughness);
            if (coreMat.HasProperty("_Metallic")) coreMat.SetFloat("_Metallic", data.material.metalness);
            AddPrimitive(sculpture, "Core", coreType, Vector3.zero, Vector3.one * 0.9f, coreMat);

            // Halo + satellite belt on a tilted orbit group.
            var orbit = new GameObject("Orbit");
            orbit.transform.SetParent(sculpture.transform, false);
            orbit.transform.localRotation = Quaternion.Euler(data.composition.haloTilt * Mathf.Rad2Deg, 0f, 0f);
            var accentMat = new Material(Shader.Find("Standard")) { color = data.AccentValue };
            for (var s = 0; s < data.composition.satellites; s++)
            {
                var a = s / (float)Mathf.Max(data.composition.satellites, 1) * Mathf.PI * 2f;
                AddPrimitive(orbit, $"Satellite_{s}", PrimitiveType.Sphere,
                    new Vector3(Mathf.Cos(a) * data.composition.haloRadius, 0f,
                        Mathf.Sin(a) * data.composition.haloRadius),
                    Vector3.one * 0.11f, accentMat);
            }

            // Shard crown spiralling above the core.
            var shards = new GameObject("Shards");
            shards.transform.SetParent(sculpture.transform, false);
            for (var s = 0; s < data.composition.shards; s++)
            {
                var t = data.composition.shards == 1 ? 0f : s / (float)(data.composition.shards - 1);
                var a = t * Mathf.PI * 4f;
                var r = 0.62f - t * 0.3f;
                AddPrimitive(shards, $"Shard_{s}", PrimitiveType.Cylinder,
                    new Vector3(Mathf.Cos(a) * r, -0.35f + t * 1.05f, Mathf.Sin(a) * r),
                    Vector3.one * 0.16f, coreMat);
            }

            // Focus ring at the pedestal base (hover/selection affordance).
            var ringMat = new Material(Shader.Find("Standard")) { color = data.AccentValue };
            // Flat disc stand-in for the focus ring until a ring mesh/prefab exists.
            AddPrimitive(root, "FocusRing", PrimitiveType.Cylinder,
                new Vector3(0f, 0.03f, 0f), new Vector3(1.44f, 0.012f, 1.44f), ringMat);
            return root;
        }

        private static GameObject AddPrimitive(GameObject parent, string name, PrimitiveType type,
            Vector3 localPos, Vector3 localScale, Material material)
        {
            var go = GameObject.CreatePrimitive(type);
            go.name = name;
            go.transform.SetParent(parent.transform, false);
            go.transform.localPosition = localPos;
            go.transform.localScale = localScale;
            if (material != null) go.GetComponent<Renderer>().material = material;
            return go;
        }
    }
}
