// PicoSpace Gallery — Unity port scaffold (NOT compiled/verified in Unity).
// Spatial info panel: world-space canvas that glides to the selected
// exhibit and yaw-billboards to the viewer. Mirror of src/ui/infoPanel.js.
using UnityEngine;
using UnityEngine.UI;

namespace PicoSpace
{
    public class InfoPanel : MonoBehaviour
    {
        [SerializeField] private Text titleText;
        [SerializeField] private Text subtitleText;
        [SerializeField] private Text bodyText;
        [SerializeField] private Transform viewer;

        private Vector3 _targetPos = new Vector3(0f, 1.55f, -1.9f);
        private string _currentId;

        public void Show(Exhibit exhibit, Vector3 exhibitWorldPos)
        {
            if (exhibit != null && exhibit.id == _currentId) return;
            _currentId = exhibit?.id;
            if (exhibit == null)
            {
                titleText.text = "PicoSpace Gallery";
                subtitleText.text = "";
                bodyText.text = "Point at a sculpture and pull the trigger to read its story here.";
                _targetPos = new Vector3(0f, 1.55f, -1.9f);
                return;
            }
            titleText.text = exhibit.title;
            subtitleText.text = exhibit.subtitle.ToUpperInvariant();
            subtitleText.color = exhibit.AccentValue;
            bodyText.text = exhibit.description;
            _targetPos = GalleryLayout.PanelPoseFor(exhibitWorldPos);
        }

        private void Update()
        {
            var dt = Time.deltaTime;
            var p = transform.position;
            p.x = GalleryLayout.Damp(p.x, _targetPos.x, 4.5f, dt);
            p.y = GalleryLayout.Damp(p.y, _targetPos.y, 4.5f, dt);
            p.z = GalleryLayout.Damp(p.z, _targetPos.z, 4.5f, dt);
            transform.position = p;

            if (viewer != null)
            {
                var toViewer = viewer.position - p;
                toViewer.y = 0f;
                if (toViewer.sqrMagnitude > 0.001f)
                {
                    var desired = Quaternion.LookRotation(toViewer.normalized);
                    transform.rotation = Quaternion.Slerp(
                        transform.rotation, desired, 1f - Mathf.Exp(-5f * dt));
                }
            }
        }
    }
}
