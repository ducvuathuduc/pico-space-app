// PicoSpace Gallery — bootstrap / composition root.
//
// WebXR spatial gallery prototype: runs on PICO headsets through the PICO
// Browser (WebXR immersive-vr) and in any desktop browser with a
// mouse/keyboard fallback. It is NOT a PICO Spatial SDK / Unity build —
// those tracks need a Windows/macOS host (see PICO-SDK-RESEARCH.md); the
// shared catalogue + unity/ scaffold are the port path (docs/ARCHITECTURE.md).
//
// This file only wires modules together:
//   core/      catalogue, selection state machine, layout math, input
//   scene/     environment, lighting, composite exhibits, textures
//   ui/        DOM HUD + spatial 3D info panel
//   quality.js adaptive quality governor (frame-time driven tiers)
import * as THREE from 'three';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';

import { CATALOGUE } from './core/catalogueData.js';
import { validateCatalogue, exhibitById } from './core/catalogue.js';
import { createSelectionMachine } from './core/stateMachine.js';
import { searchExhibits } from './core/search.js';
import { createInteraction } from './core/interaction.js';
import { createLighting } from './scene/lighting.js';
import { createEnvironment } from './scene/environment.js';
import { createExhibits } from './scene/exhibits.js';
import { createHud } from './ui/hud.js';
import { createInfoPanel } from './ui/infoPanel.js';
import { QUALITY, createQualityGovernor, pixelRatioFor } from './quality.js';

const { ok, errors } = validateCatalogue(CATALOGUE);
if (!ok) throw new Error(`Invalid exhibit catalogue:\n- ${errors.join('\n- ')}`);

// --- Renderer / scene / player rig ---------------------------------------
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b1020);
scene.fog = new THREE.Fog(0x0b1020, 9, 20);

const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(0, 1.6, 0);

// Player rig: camera + controllers live inside it so snap-turn rotates the
// whole player (comfort locomotion) and desktop WASD moves the rig.
const rig = new THREE.Group();
rig.name = 'player-rig';
rig.position.set(0, 0, 4.6);
rig.add(camera);
scene.add(rig);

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

// --- World ----------------------------------------------------------------
const lighting = createLighting(scene, renderer);
const environment = createEnvironment({
  roomRadius: CATALOGUE.gallery.roomRadius,
  wallHeight: CATALOGUE.gallery.wallHeight,
  maxAnisotropy,
});
scene.add(environment.group);

const exhibits = createExhibits(CATALOGUE, { maxAnisotropy });
scene.add(exhibits.group);

const infoPanel = createInfoPanel();
scene.add(infoPanel.group);

let onSearchQuery = () => {};
const hud = createHud({ onSearch: (query) => onSearchQuery(query) });
hud.showExhibit(null);

// --- Selection state machine -> visuals -----------------------------------
const machine = createSelectionMachine(CATALOGUE.exhibits.map((e) => e.id));

function onSelectionState(state) {
  exhibits.applyState(state);
  const focus = state.focusId ? exhibitById(state.focusId) : null;
  hud.showExhibit(focus);
  infoPanel.show(focus, focus ? exhibits.byId.get(focus.id).position : null);
}
exhibits.applyState(machine.state);

// HUD search: typing selects the best-ranked match immediately (desktop
// shortcut to the same selection machine the controller ray drives).
onSearchQuery = (query) => {
  if (!query.trim()) {
    hud.setSearchStatus('');
    return;
  }
  const results = searchExhibits(CATALOGUE.exhibits, query);
  if (results.length === 0) {
    hud.setSearchStatus(`No exhibit matches “${query.trim()}”.`);
    return;
  }
  hud.setSearchStatus(
    `${results.length} match${results.length === 1 ? '' : 'es'} — showing ${results[0].exhibit.title}.`,
  );
  onSelectionState(machine.dispatch({ type: 'select', id: results[0].exhibit.id }));
};

const interaction = createInteraction({
  renderer,
  camera,
  rig,
  scene,
  hitMeshes: exhibits.hitMeshes,
  machine,
  roomRadius: CATALOGUE.gallery.roomRadius,
  onState: onSelectionState,
});

// --- Desktop post chain (XR renders directly; native compositor path) -----
const composer = new EffectComposer(renderer);
composer.setPixelRatio(pixelRatioFor(window.devicePixelRatio));
composer.setSize(window.innerWidth, window.innerHeight);
composer.addPass(new RenderPass(scene, camera));
const bloomPass = new UnrealBloomPass(
  new THREE.Vector2(window.innerWidth, window.innerHeight),
  QUALITY.bloomSettings.strength,
  QUALITY.bloomSettings.radius,
  QUALITY.bloomSettings.threshold,
);
composer.addPass(bloomPass);
composer.addPass(new SMAAPass(window.innerWidth, window.innerHeight));
composer.addPass(new OutputPass());

// --- Adaptive quality governor --------------------------------------------
const governor = createQualityGovernor({ initialTier: 'ultra' });
hud.setQuality(governor.tier.name, null);

function applyTier(tier) {
  const ratio = pixelRatioFor(window.devicePixelRatio, tier);
  renderer.setPixelRatio(ratio);
  composer.setPixelRatio(ratio);
  bloomPass.enabled = tier.bloom;
  environment.setParticleFraction(tier.particleFraction);
  lighting.setShadowMapSize(tier.shadowMapSize);
  lighting.setAccentLightsVisible(tier.accentLights);
  // XR framebuffer scale/foveation are set for the next session start;
  // runtimes may ignore mid-session changes, which is acceptable.
  renderer.xr.setFramebufferScaleFactor(tier.xrFramebufferScale);
  if (renderer.xr.setFoveation) renderer.xr.setFoveation(tier.xrFoveation);
}

// Standalone headset GPUs start one tier down; the governor climbs back up
// only on sustained headroom. Desktop starts at ultra.
renderer.xr.addEventListener('sessionstart', () => {
  governor.setTier('high');
  applyTier(governor.tier);
  hud.setQuality(governor.tier.name, null);
});
renderer.xr.addEventListener('sessionend', () => {
  governor.setTier('ultra');
  applyTier(governor.tier);
  hud.setQuality(governor.tier.name, null);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  composer.setSize(window.innerWidth, window.innerHeight);
});

// --- WebXR availability (honest status, no fake "VR ready" claim) ---------
if ('xr' in navigator) {
  navigator.xr.isSessionSupported('immersive-vr').then((supported) => {
    hud.setXrStatus(supported
      ? 'WebXR immersive-vr is supported — use ENTER VR.'
      : 'WebXR immersive-vr is not supported in this browser — desktop fallback active (drag / WASD / click).');
  }).catch(() => hud.setXrStatus('WebXR check failed — desktop fallback active.'));
} else {
  hud.setXrStatus('This browser has no WebXR — desktop fallback active (drag / WASD / click).');
}

// --- Frame loop -------------------------------------------------------------
const clock = new THREE.Clock();
const cameraWorldPos = new THREE.Vector3();
let lastFrameStart = performance.now();

renderer.setAnimationLoop(() => {
  const frameStart = performance.now();
  const frameMs = frameStart - lastFrameStart;
  lastFrameStart = frameStart;

  const { tier, changed, meanMs } = governor.update(frameMs);
  if (changed) applyTier(tier);
  if (meanMs !== null) hud.setQuality(tier.name, meanMs);

  const dt = Math.min(clock.getDelta(), 0.05);
  const t = clock.elapsedTime;

  interaction.update(dt);
  exhibits.update(dt, t);
  environment.update(dt, t);
  camera.getWorldPosition(cameraWorldPos);
  infoPanel.update(dt, cameraWorldPos);

  if (renderer.xr.isPresenting) {
    renderer.render(scene, camera);
  } else {
    composer.render();
  }
});
