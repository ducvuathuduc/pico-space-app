// PicoSpace Gallery — Unity port scaffold (NOT compiled/verified in Unity,
// does NOT import the PICO Unity Integration SDK; see ../../README.md).
// Mirrors src/core/catalogueData.js + catalogue.js: same JSON, same rules.
using System;
using System.Collections.Generic;
using UnityEngine;

namespace PicoSpace
{
    [Serializable] public class GalleryInfo
    {
        public string id; public string title;
        public float roomRadius; public float ringRadius; public float wallHeight;
    }

    [Serializable] public class ExhibitMaterial
    {
        public float roughness; public float metalness; public float clearcoat;
        public bool flatShading; public float envMapIntensity;
    }

    [Serializable] public class ExhibitComposition
    {
        public float haloRadius; public float haloTilt;
        public int satellites; public int shards;
        public float innerCoreScale; public float spinSpeed; public float bobAmplitude;
    }

    [Serializable] public class ExhibitLayout
    {
        public float pedestalHeight; public float exhibitHeight;
    }

    [Serializable] public class ExhibitUnityMapping
    {
        public string prefab; public string interactableId;
    }

    [Serializable] public class ExhibitSpatialMapping
    {
        public string entity; public string[] components;
    }

    [Serializable] public class Exhibit
    {
        public string id; public string title; public string subtitle;
        public string description; public string geometry;
        public string color; public string accent;
        public ExhibitMaterial material;
        public ExhibitComposition composition;
        public ExhibitLayout layout;
        public ExhibitUnityMapping unity;
        public ExhibitSpatialMapping spatialSdk;

        public Color ColorValue => ColorUtility.TryParseHtmlString(color, out var c) ? c : Color.white;
        public Color AccentValue => ColorUtility.TryParseHtmlString(accent, out var c) ? c : Color.white;
    }

    [Serializable] public class ExhibitCatalogue
    {
        public int schemaVersion;
        public GalleryInfo gallery;
        public Exhibit[] exhibits;

        public const int SupportedSchemaVersion = 1;

        /// <summary>Load Resources/exhibits.json (generated from the web catalogue).</summary>
        public static ExhibitCatalogue LoadFromResources(string resourceName = "exhibits")
        {
            var asset = Resources.Load<TextAsset>(resourceName);
            if (asset == null) throw new InvalidOperationException(
                $"Catalogue '{resourceName}' not found in Resources. Run `npm run export:catalogue` in the web repo.");
            var catalogue = JsonUtility.FromJson<ExhibitCatalogue>(asset.text);
            var errors = catalogue.Validate();
            if (errors.Count > 0)
                throw new InvalidOperationException("Invalid exhibit catalogue:\n- " + string.Join("\n- ", errors));
            return catalogue;
        }

        /// <summary>Same contract as validateCatalogue() in src/core/catalogue.js.</summary>
        public List<string> Validate()
        {
            var errors = new List<string>();
            if (schemaVersion != SupportedSchemaVersion)
                errors.Add($"schemaVersion must be {SupportedSchemaVersion}, got {schemaVersion}");
            if (exhibits == null || exhibits.Length == 0)
            {
                errors.Add("exhibits must be a non-empty array");
                return errors;
            }
            var ids = new HashSet<string>();
            foreach (var e in exhibits)
            {
                if (string.IsNullOrEmpty(e.id) || !ids.Add(e.id)) errors.Add($"{e.id}: missing/duplicate id");
                if (string.IsNullOrWhiteSpace(e.title)) errors.Add($"{e.id}: title is empty");
                if (e.unity == null || e.unity.interactableId != e.id)
                    errors.Add($"{e.id}: unity.interactableId must equal id");
                if (e.unity == null || e.unity.prefab == null ||
                    !e.unity.prefab.StartsWith("Prefabs/Exhibits/", StringComparison.Ordinal))
                    errors.Add($"{e.id}: unity.prefab must be under Prefabs/Exhibits/");
            }
            return errors;
        }

        public Exhibit ById(string id)
        {
            foreach (var e in exhibits) if (e.id == id) return e;
            return null;
        }
    }
}
