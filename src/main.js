// PicoSpace Gallery — a minimal WebXR spatial gallery.
// Runs on PICO headsets through the PICO Browser (WebXR) and, without a
// headset, in any desktop browser with a mouse/keyboard fallback.
// No headset, no PICO Unity SDK and no Android build are required to run it.
//
// Visual quality pass (Blender-inspired, still real-time):
// - ACES filmic tone mapping + sRGB output (like Blender's Filmic/AgX view
//   transform), physically-based MeshPhysicalMaterial with clearcoat.
// - Image-based lighting from a PMREM RoomEnvironment (the real-time
//   equivalent of an HDRI world in Blender) so metals/crystals reflect.
// - Three-point lighting: warm key with soft shadows, cool fill, coloured
//   rim lights, plus a ceiling ring light and per-pedestal accent spots.
// - Sharpness: MSAA, pixel ratio capped at 2, anisotropic procedural
//   textures, higher-segment geometry, SMAA + subtle bloom on desktop,
//   XR framebuffer scale 1.2 with low fixed foveation in the headset.
// - Desktop renders through EffectComposer; XR renders directly (the
//   compositor path must stay native — no post chain inside the headset).
import * as THREE from 'three';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { EXHIBITS } from './gallery.js';
import { QUALITY, pixelRatioFor } from './quality.js';

const infoTitle = document.getElementById('info-title');
const infoText = document.getElementById('info-text');
const statusEl = document.getElementById('xr-status');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1020);
scene.fog = new THREE.Fog(0x0b1020, 9, 20);

const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.6, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(pixelRatioFor(window.devicePixelRatio));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = QUALITY.toneMappingExposure;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
renderer.xr.setFramebufferScaleFactor(QUALITY.xrFramebufferScale);
if (renderer.xr.setFoveation) renderer.xr.setFoveation(QUALITY.xrFoveation);
document.getElementById('app').appendChild(renderer.domElement);
document.body.appendChild(VRButton.createButton(renderer));

const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

// Image-based lighting: PMREM-filtered room environment for PBR reflections.
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = QUALITY.environmentIntensity;

// --- Procedural textures (canvas-generated, anisotropic for sharp grazing
// angles — the floor is mostly seen at a shallow angle, where anisotropy
// matters most). ---
function canvasTexture(size, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  draw(canvas.getContext('2d'), size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

const floorTexture = canvasTexture(1024, (ctx, s) => {
  const grad = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
  grad.addColorStop(0, '#2b3a55');
  grad.addColorStop(0.7, '#1c2942');
  grad.addColorStop(1, '#131e33');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, s, s);
  // Concentric guide rings + fine speckle for a polished-stone feel.
  ctx.strokeStyle = 'rgba(148, 197, 255, 0.16)';
  for (let r = 60; r < s / 2; r += 64) {
    ctx.lineWidth = r % 192 === 60 ? 2 : 1;
    ctx.beginPath();
    ctx.arc(s / 2, s / 2, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let i = 0; i < 9000; i += 1) {
    ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.05})`;
    ctx.fillRect(Math.random() * s, Math.random() * s, 1.4, 1.4);
  }
});

const pedestalTexture = canvasTexture(512, (ctx, s) => {
  ctx.fillStyle = '#4b5a72';
  ctx.fillRect(0, 0, s, s);
  // Vertical brushed-metal streaks.
  for (let x = 0; x < s; x += 2) {
    ctx.fillStyle = `rgba(${Math.random() > 0.5 ? '255,255,255' : '0,0,0'},${Math.random() * 0.09})`;
    ctx.fillRect(x, 0, 1, s);
  }
});
pedestalTexture.wrapS = pedestalTexture.wrapT = THREE.RepeatWrapping;
pedestalTexture.repeat.set(3, 1);

// --- Lighting: three-point setup + gallery accents. ---
scene.add(new THREE.HemisphereLight(0xdbeafe, 0x1e293b, 0.5));

const keyLight = new THREE.DirectionalLight(0xfff1dd, 2.2);
keyLight.position.set(4, 8, 3);
keyLight.castShadow = true;
keyLight.shadow.mapSize.set(QUALITY.shadowMapSize, QUALITY.shadowMapSize);
keyLight.shadow.camera.left = keyLight.shadow.camera.bottom = -7;
keyLight.shadow.camera.right = keyLight.shadow.camera.top = 7;
keyLight.shadow.camera.far = 25;
keyLight.shadow.bias = -0.0004;
keyLight.shadow.normalBias = 0.02;
keyLight.shadow.radius = 4;
scene.add(keyLight);

const fillLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
fillLight.position.set(-6, 4, -2);
scene.add(fillLight);

const rimCyan = new THREE.PointLight(0x22d3ee, 18, 16, 1.8);
rimCyan.position.set(-5, 3.2, -5);
scene.add(rimCyan);
const rimMagenta = new THREE.PointLight(0xf472b6, 12, 16, 1.8);
rimMagenta.position.set(5, 2.6, -5);
scene.add(rimMagenta);

// --- Room: polished floor, curved wall, ceiling ring light. ---
const floor = new THREE.Mesh(
  new THREE.CircleGeometry(6.5, 96),
  new THREE.MeshPhysicalMaterial({
    map: floorTexture,
    roughness: 0.32,
    metalness: 0.25,
    clearcoat: 0.6,
    clearcoatRoughness: 0.25,
    envMapIntensity: 0.9,
  }),
);
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
scene.add(floor);

const wall = new THREE.Mesh(
  new THREE.CylinderGeometry(6.5, 6.5, 4.2, 96, 1, true),
  new THREE.MeshStandardMaterial({ color: 0x16223a, roughness: 0.85, metalness: 0.05, side: THREE.BackSide }),
);
wall.position.y = 2.1;
wall.receiveShadow = true;
scene.add(wall);

// Emissive ceiling ring — blooms softly on desktop, reads as a light
// fixture in XR.
const ringLight = new THREE.Mesh(
  new THREE.TorusGeometry(2.6, 0.045, 16, 128),
  new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xbfdbfe,
    emissiveIntensity: 2.4,
    roughness: 0.4,
  }),
);
ringLight.rotation.x = Math.PI / 2;
ringLight.position.y = 3.9;
scene.add(ringLight);

const ceilingSpot = new THREE.SpotLight(0xe0f2fe, 60, 14, Math.PI / 3.2, 0.55, 1.6);
ceilingSpot.position.set(0, 3.9, 0);
ceilingSpot.target.position.set(0, 0, 0);
scene.add(ceilingSpot, ceilingSpot.target);

// --- Pedestals + exhibits, arranged in a circle of radius 3 m. ---
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const meshes = [];
const clock = new THREE.Clock();
let selected = null;

function geometryFor(name) {
  switch (name) {
    case 'torusKnot': return new THREE.TorusKnotGeometry(0.35, 0.12, 240, 36);
    case 'icosahedron': return new THREE.IcosahedronGeometry(0.5, 0);
    case 'octahedron': return new THREE.OctahedronGeometry(0.55, 0);
    case 'dodecahedron': return new THREE.DodecahedronGeometry(0.5, 0);
    case 'cone': return new THREE.ConeGeometry(0.45, 0.9, 72);
    case 'torus': return new THREE.TorusGeometry(0.45, 0.16, 36, 108);
    default: throw new Error(`Unknown geometry: ${name}`);
  }
}

// Per-exhibit material character, Blender-principled style: faceted
// crystals get flat shading + clearcoat, the knot/torus read as polished
// metal, the cone as satin ceramic.
const MATERIAL_STYLE = {
  torusKnot: { roughness: 0.16, metalness: 0.9, clearcoat: 0.4 },
  icosahedron: { roughness: 0.12, metalness: 0.1, clearcoat: 1, flatShading: true },
  octahedron: { roughness: 0.14, metalness: 0.1, clearcoat: 1, flatShading: true },
  dodecahedron: { roughness: 0.28, metalness: 0.65, clearcoat: 0.5, flatShading: true },
  cone: { roughness: 0.38, metalness: 0.05, clearcoat: 0.7 },
  torus: { roughness: 0.2, metalness: 0.85, clearcoat: 0.4 },
};

const pedestalMaterial = new THREE.MeshPhysicalMaterial({
  map: pedestalTexture,
  roughness: 0.42,
  metalness: 0.55,
  clearcoat: 0.35,
  clearcoatRoughness: 0.3,
  envMapIntensity: 0.8,
});

EXHIBITS.forEach((exhibit, i) => {
  const angle = (i / EXHIBITS.length) * Math.PI * 2;
  const x = Math.sin(angle) * 3;
  const z = Math.cos(angle) * 3;
  const color = new THREE.Color(exhibit.color);

  const pedestal = new THREE.Mesh(new THREE.CylinderGeometry(0.52, 0.66, 1.0, 64), pedestalMaterial);
  pedestal.position.set(x, 0.5, z);
  pedestal.castShadow = true;
  pedestal.receiveShadow = true;
  scene.add(pedestal);

  // Glowing accent ring on the pedestal top, tinted per exhibit.
  const accent = new THREE.Mesh(
    new THREE.TorusGeometry(0.5, 0.018, 12, 72),
    new THREE.MeshStandardMaterial({
      color: exhibit.color,
      emissive: color,
      emissiveIntensity: 1.6,
      roughness: 0.4,
    }),
  );
  accent.rotation.x = Math.PI / 2;
  accent.position.set(x, 1.005, z);
  scene.add(accent);

  const style = MATERIAL_STYLE[exhibit.geometry] ?? {};
  const mesh = new THREE.Mesh(
    geometryFor(exhibit.geometry),
    new THREE.MeshPhysicalMaterial({
      color: exhibit.color,
      emissive: color,
      emissiveIntensity: 0.07,
      clearcoatRoughness: 0.18,
      envMapIntensity: 1.35,
      ...style,
    }),
  );
  mesh.position.set(x, 1.7, z);
  mesh.castShadow = true;
  mesh.userData.exhibit = exhibit;
  scene.add(mesh);
  meshes.push(mesh);

  // Small accent spot from above each exhibit (no shadows — one shadow
  // light is enough and keeps the PICO GPU budget sane).
  const spot = new THREE.SpotLight(0xffffff, 9, 6, Math.PI / 7, 0.6, 1.7);
  spot.position.set(x * 0.82, 3.6, z * 0.82);
  spot.target.position.set(x, 1.4, z);
  scene.add(spot, spot.target);
});

function select(mesh) {
  if (selected) {
    selected.material.emissiveIntensity = 0.07;
    selected.scale.setScalar(1);
  }
  selected = mesh;
  if (selected) {
    selected.material.emissiveIntensity = 0.45;
    selected.scale.setScalar(1.25);
    infoTitle.textContent = selected.userData.exhibit.title;
    infoText.textContent = selected.userData.exhibit.description;
  }
}

// VR controller: trigger selects the object the controller points at.
const controller = renderer.xr.getController(0);
controller.addEventListener('selectstart', () => {
  const tempMatrix = new THREE.Matrix4().identity().extractRotation(controller.matrixWorld);
  raycaster.ray.origin.setFromMatrixPosition(controller.matrixWorld);
  raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMatrix);
  const hit = raycaster.intersectObjects(meshes, false)[0];
  if (hit) select(hit.object);
});
scene.add(controller);

// Desktop fallback: click to select, drag to look around, WASD to move.
let dragging = false;
let lastX = 0;
let lastY = 0;
let yaw = 0;
let pitch = 0;
const keys = new Set();

renderer.domElement.addEventListener('pointerdown', (e) => {
  dragging = true;
  lastX = e.clientX;
  lastY = e.clientY;
});
window.addEventListener('pointerup', (e) => {
  if (!dragging) return;
  dragging = false;
  // A click (not a drag) selects an exhibit.
  if (Math.abs(e.clientX - lastX) < 5 && Math.abs(e.clientY - lastY) < 5) {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(meshes, false)[0];
    if (hit) select(hit.object);
  }
});
window.addEventListener('pointermove', (e) => {
  if (!dragging || renderer.xr.isPresenting) return;
  yaw -= (e.clientX - lastX) * 0.003;
  pitch -= (e.clientY - lastY) * 0.003;
  pitch = Math.max(-1.2, Math.min(1.2, pitch));
  lastX = e.clientX;
  lastY = e.clientY;
});
window.addEventListener('keydown', (e) => keys.add(e.key.toLowerCase()));
window.addEventListener('keyup', (e) => keys.delete(e.key.toLowerCase()));

function move(dt) {
  if (renderer.xr.isPresenting) return;
  const speed = 2.5 * dt;
  const forward = new THREE.Vector3(-Math.sin(yaw), 0, -Math.cos(yaw));
  const right = new THREE.Vector3(Math.cos(yaw), 0, -Math.sin(yaw));
  if (keys.has('w')) camera.position.addScaledVector(forward, speed);
  if (keys.has('s')) camera.position.addScaledVector(forward, -speed);
  if (keys.has('a')) camera.position.addScaledVector(right, -speed);
  if (keys.has('d')) camera.position.addScaledVector(right, speed);
  camera.position.x = Math.max(-5, Math.min(5, camera.position.x));
  camera.position.z = Math.max(-5, Math.min(5, camera.position.z));
  camera.rotation.set(pitch, yaw, 0, 'YXZ');
}

// Desktop post-processing: subtle bloom for the emissive accents + SMAA
// on top of MSAA for clean edges. OutputPass applies tone mapping/sRGB.
// Skipped while presenting in XR (native compositor path).
const composer = new EffectComposer(renderer);
composer.setPixelRatio(pixelRatioFor(window.devicePixelRatio));
composer.setSize(window.innerWidth, window.innerHeight);
composer.addPass(new RenderPass(scene, camera));
composer.addPass(new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  QUALITY.bloom.strength,
  QUALITY.bloom.radius,
  QUALITY.bloom.threshold,
));
composer.addPass(new SMAAPass(window.innerWidth, window.innerHeight));
composer.addPass(new OutputPass());

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  const ratio = pixelRatioFor(window.devicePixelRatio);
  renderer.setPixelRatio(ratio);
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setPixelRatio(ratio);
  composer.setSize(window.innerWidth, window.innerHeight);
});

// WebXR availability note (honest: no fake "VR ready" claim on desktop).
if ('xr' in navigator) {
  navigator.xr.isSessionSupported('immersive-vr').then((supported) => {
    statusEl.textContent = supported
      ? 'WebXR immersive-vr is supported — use ENTER VR.'
      : 'WebXR immersive-vr is not supported in this browser — desktop fallback active (drag / WASD / click).';
  }).catch(() => {
    statusEl.textContent = 'WebXR check failed — desktop fallback active.';
  });
} else {
  statusEl.textContent = 'This browser has no WebXR — desktop fallback active (drag / WASD / click).';
}

renderer.setAnimationLoop(() => {
  const dt = clock.getDelta();
  const t = clock.elapsedTime;
  meshes.forEach((mesh, i) => {
    mesh.rotation.y += dt * (selected === mesh ? 1.2 : 0.4);
    mesh.position.y = 1.7 + Math.sin(t * 1.2 + i) * 0.08;
  });
  move(dt);
  if (renderer.xr.isPresenting) {
    renderer.render(scene, camera);
  } else {
    composer.render();
  }
});
