// PicoSpace Gallery — a minimal WebXR spatial gallery.
// Runs on PICO headsets through the PICO Browser (WebXR) and, without a
// headset, in any desktop browser with a mouse/keyboard fallback.
// No headset, no PICO Unity SDK and no Android build are required to run it.
import * as THREE from 'three';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { EXHIBITS } from './gallery.js';

const infoTitle = document.getElementById('info-title');
const infoText = document.getElementById('info-text');
const statusEl = document.getElementById('xr-status');

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1020);
scene.fog = new THREE.Fog(0x0b1020, 8, 18);

const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.6, 5);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.xr.enabled = true;
renderer.xr.setReferenceSpaceType('local-floor');
document.getElementById('app').appendChild(renderer.domElement);
document.body.appendChild(VRButton.createButton(renderer));

// Lights
scene.add(new THREE.HemisphereLight(0xffffff, 0x334155, 1.2));
const spot = new THREE.DirectionalLight(0xffffff, 1.5);
spot.position.set(4, 8, 4);
scene.add(spot);

// Floor: a dark circular gallery floor.
const floor = new THREE.Mesh(
  new THREE.CircleGeometry(6, 64),
  new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.9, metalness: 0.1 }),
);
floor.rotation.x = -Math.PI / 2;
scene.add(floor);

// Pedestals + exhibits, arranged in a circle of radius 3 m.
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const meshes = [];
const clock = new THREE.Clock();
let selected = null;

function geometryFor(name) {
  switch (name) {
    case 'torusKnot': return new THREE.TorusKnotGeometry(0.35, 0.12, 100, 16);
    case 'icosahedron': return new THREE.IcosahedronGeometry(0.5, 0);
    case 'octahedron': return new THREE.OctahedronGeometry(0.55, 0);
    case 'dodecahedron': return new THREE.DodecahedronGeometry(0.5, 0);
    case 'cone': return new THREE.ConeGeometry(0.45, 0.9, 32);
    case 'torus': return new THREE.TorusGeometry(0.45, 0.16, 16, 48);
    default: throw new Error(`Unknown geometry: ${name}`);
  }
}

EXHIBITS.forEach((exhibit, i) => {
  const angle = (i / EXHIBITS.length) * Math.PI * 2;
  const x = Math.sin(angle) * 3;
  const z = Math.cos(angle) * 3;

  const pedestal = new THREE.Mesh(
    new THREE.CylinderGeometry(0.55, 0.65, 1.0, 32),
    new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.7 }),
  );
  pedestal.position.set(x, 0.5, z);
  scene.add(pedestal);

  const mesh = new THREE.Mesh(
    geometryFor(exhibit.geometry),
    new THREE.MeshStandardMaterial({ color: exhibit.color, roughness: 0.35, metalness: 0.2 }),
  );
  mesh.position.set(x, 1.7, z);
  mesh.userData.exhibit = exhibit;
  scene.add(mesh);
  meshes.push(mesh);
});

function select(mesh) {
  if (selected) {
    selected.material.emissive.setHex(0x000000);
    selected.scale.setScalar(1);
  }
  selected = mesh;
  if (selected) {
    selected.material.emissive.setHex(0x222222);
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

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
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
  renderer.render(scene, camera);
});
