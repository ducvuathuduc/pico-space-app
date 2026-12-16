// PicoSpace Gallery — Unity port scaffold (NOT compiled/verified in Unity).
// Mirror of src/core/layout.js: identical numbers, identical results.
using System;
using UnityEngine;

namespace PicoSpace
{
    public static class GalleryLayout
    {
        public struct RingSlot
        {
            public int Index; public float Angle;
            public Vector3 Position; public float FacingYawDeg;
        }

        public static float WrapAngle(float a)
        {
            var r = a % (Mathf.PI * 2f);
            if (r > Mathf.PI) r -= Mathf.PI * 2f;
            if (r <= -Mathf.PI) r += Mathf.PI * 2f;
            return r;
        }

        /// <summary>Exhibit i at angle i/count*TAU, (sin*r, 0, cos*r), facing centre.</summary>
        public static RingSlot[] RingLayout(int count, float radius = 3f, float startAngle = 0f)
        {
            if (count <= 0) throw new ArgumentOutOfRangeException(nameof(count));
            var slots = new RingSlot[count];
            for (var i = 0; i < count; i++)
            {
                var angle = startAngle + (i / (float)count) * Mathf.PI * 2f;
                slots[i] = new RingSlot
                {
                    Index = i,
                    Angle = angle,
                    Position = new Vector3(Mathf.Sin(angle) * radius, 0f, Mathf.Cos(angle) * radius),
                    // Unity yaw is degrees around +Y; +Z forward toward centre.
                    FacingYawDeg = WrapAngle(angle + Mathf.PI) * Mathf.Rad2Deg,
                };
            }
            return slots;
        }

        public static Vector3 PanelPoseFor(Vector3 exhibitPos, float pullIn = 1.05f, float height = 1.55f)
        {
            var flat = new Vector2(exhibitPos.x, exhibitPos.z);
            var dist = Mathf.Max(flat.magnitude, 0.001f);
            var scale = Mathf.Max(dist - pullIn, 0.4f) / dist;
            return new Vector3(exhibitPos.x * scale, height, exhibitPos.z * scale);
        }

        public static Vector3 ClampToRoom(Vector3 pos, float roomRadius, float margin = 0.6f)
        {
            var max = Mathf.Max(roomRadius - margin, 0f);
            var flat = new Vector2(pos.x, pos.z);
            if (flat.magnitude <= max || flat.magnitude == 0f) return pos;
            var s = max / flat.magnitude;
            return new Vector3(pos.x * s, pos.y, pos.z * s);
        }

        /// <summary>Comfort snap turn, default 30 degrees. dir +1 left, -1 right.</summary>
        public static float SnapTurnDeg(float currentYawDeg, int dir, float stepDeg = 30f)
        {
            if (dir == 0) return currentYawDeg;
            var yaw = currentYawDeg + Math.Sign(dir) * stepDeg;
            return Mathf.Repeat(yaw + 180f, 360f) - 180f;
        }

        /// <summary>Frame-rate-independent exponential smoothing (core/layout.damp).</summary>
        public static float Damp(float current, float target, float lambda, float dt)
        {
            if (dt <= 0f) return current;
            return current + (target - current) * (1f - Mathf.Exp(-lambda * dt));
        }
    }
}
