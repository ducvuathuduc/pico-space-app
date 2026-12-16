// PicoSpace Gallery — Unity port scaffold (NOT compiled/verified in Unity,
// does NOT import the PICO Unity Integration SDK).
// Comfort locomotion + generic XR input polling via UnityEngine.XR. When
// the PICO SDK is imported on a supported host, prefer its rig/input and
// keep only the snap-turn policy (30 degrees, thumbstick, cooldown).
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.XR;

namespace PicoSpace
{
    public class PlayerRig : MonoBehaviour
    {
        [SerializeField] private float roomRadius = 6.5f;
        [SerializeField] private float snapStepDeg = 30f;
        [SerializeField] private float snapCooldownSeconds = 0.35f;

        private float _cooldown;
        private readonly List<InputDevice> _devices = new List<InputDevice>();

        private void Update()
        {
            _cooldown = Mathf.Max(0f, _cooldown - Time.deltaTime);
            if (_cooldown > 0f) return;

            InputDevices.GetDevicesWithCharacteristics(
                InputDeviceCharacteristics.Controller, _devices);
            foreach (var device in _devices)
            {
                if (!device.TryGetFeatureValue(CommonUsages.primary2DAxis, out var axis))
                    continue;
                if (Mathf.Abs(axis.x) > 0.7f)
                {
                    SnapTurn(axis.x > 0f ? -1 : +1);
                    _cooldown = snapCooldownSeconds;
                    return;
                }
            }

            // Desktop/editor fallback.
            if (Input.GetKeyDown(KeyCode.Q)) SnapTurn(+1);
            if (Input.GetKeyDown(KeyCode.E)) SnapTurn(-1);
        }

        public void SnapTurn(int dir)
        {
            var yaw = GalleryLayout.SnapTurnDeg(transform.eulerAngles.y, dir, snapStepDeg);
            transform.rotation = Quaternion.Euler(0f, yaw, 0f);
            transform.position = GalleryLayout.ClampToRoom(transform.position, roomRadius);
        }
    }
}
