// Lighting rig: image-based lighting (PMREM RoomEnvironment, the real-time
// equivalent of an HDRI world) + three-point setup + gallery accents.
// Exactly ONE shadow-casting light — shadow maps are the most expensive
// pass on a standalone headset GPU, so everything else is shadowless.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { QUALITY } from '../quality.js';

export function createLighting(scene, renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = QUALITY.environmentIntensity;

  const group = new THREE.Group();
  group.name = 'lighting';

  group.add(new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.5));

  const key = new THREE.DirectionalLight(0xfff1dd, 2.2);
  key.position.set(4, 8, 3);
  key.castShadow = true;
  key.shadow.mapSize.set(QUALITY.shadowMapSize, QUALITY.shadowMapSize);
  key.shadow.camera.left = key.shadow.camera.bottom = -7;
  key.shadow.camera.right = key.shadow.camera.top = 7;
  key.shadow.camera.far = 25;
  key.shadow.bias = -0.0004;
  key.shadow.normalBias = 0.02;
  key.shadow.radius = 4;
  group.add(key);

  const fill = new THREE.DirectionalLight(0x93c5fd, 0.55);
  fill.position.set(-6, 4, -2);
  group.add(fill);

  const rimCyan = new THREE.PointLight(0x22d3ee, 18, 16, 1.8);
  rimCyan.position.set(-5, 3.2, -5);
  const rimMagenta = new THREE.PointLight(0xf472b6, 12, 16, 1.8);
  rimMagenta.position.set(5, 2.6, -5);
  group.add(rimCyan, rimMagenta);

  const ceilingSpot = new THREE.SpotLight(0xe0f2fe, 60, 14, Math.PI / 3.2, 0.55, 1.6);
  ceilingSpot.position.set(0, 3.9, 0);
  ceilingSpot.target.position.set(0, 0, 0);
  group.add(ceilingSpot, ceilingSpot.target);

  scene.add(group);

  return {
    group,
    keyLight: key,
    accentLights: [rimCyan, rimMagenta],
    /** Governor hook: resize the shadow map (dispose forces realloc). */
    setShadowMapSize(size) {
      if (key.shadow.mapSize.x === size) return;
      key.shadow.mapSize.set(size, size);
      if (key.shadow.map) {
        key.shadow.map.dispose();
        key.shadow.map = null;
      }
    },
    setAccentLightsVisible(visible) {
      rimCyan.visible = visible;
      rimMagenta.visible = visible;
    },
  };
}
