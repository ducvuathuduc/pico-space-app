// Input layer: XR controllers (ray + hover + trigger + thumbstick snap
// turn) and the desktop fallback (click / drag-look / WASD / Q-E snap turn /
// Tab cycle). All input is translated into selection-machine events — this
// module owns no selection state of its own, so behaviour is testable
// through the pure machine and identical in the Unity port.
import * as THREE from 'three';
import { clampToRoom, snapTurn } from './layout.js';
import { actionForKey } from './keyboard.js';
import { createSnapTrigger } from './gesture.js';

const RAY_LENGTH = 7;

function makeRayVisual(color) {
  const geo = new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 0, -1),
  ]);
  const line = new THREE.Line(
    geo,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.75 }),
  );
  line.scale.z = RAY_LENGTH;
  line.frustumCulled = false;
  return line;
}

export function createInteraction({ renderer, camera, rig, scene, hitMeshes, machine, roomRadius, onState, onAction = () => {}, snapTurnDeg = 30 }) {
  const raycaster = new THREE.Raycaster();
  raycaster.far = RAY_LENGTH;
  const tempMatrix = new THREE.Matrix4();
  const pointer = new THREE.Vector2(-2, -2);

  const emit = (result) => {
    if (result.accepted) onState(machine.state);
    return result;
  };

  // --- XR controllers -----------------------------------------------------
  const controllers = [0, 1].map((i) => {
    const controller = renderer.xr.getController(i);
    const ray = makeRayVisual(i === 0 ? 0x7dd3fc : 0xf9a8d4);
    controller.add(ray);
    rig.add(controller);

    const reticle = new THREE.Mesh(
      new THREE.RingGeometry(0.035, 0.05, 32),
      new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false }),
    );
    reticle.visible = false;
    scene.add(reticle);

    controller.addEventListener('selectstart', () => {
      const hit = castFromController(controller);
      emit(machine.dispatch({ type: 'hover', id: hit?.object.userData.exhibitId ?? null }));
      emit(machine.dispatch({ type: 'confirm' }));
    });
    controller.addEventListener('squeezestart', () => {
      emit(machine.dispatch({ type: 'clear' }));
    });
    return { controller, ray, reticle, hit: null };
  });

  function castFromController(controller) {
    tempMatrix.identity().extractRotation(controller.matrixWorld);
    raycaster.ray.origin.setFromMatrixPosition(controller.matrixWorld);
    raycaster.ray.direction.set(0, 0, -1).applyMatrix4(tempMatrix);
    return raycaster.intersectObjects(hitMeshes, false)[0] ?? null;
  }

  // --- Desktop fallback ---------------------------------------------------
  let dragging = false;
  let downX = 0;
  let downY = 0;
  let lastX = 0;
  let lastY = 0;
  let yaw = 0;
  let pitch = 0;
  const keys = new Set();
  const dom = renderer.domElement;

  function castFromPointer() {
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(hitMeshes, false)[0] ?? null;
  }

  dom.addEventListener('pointerdown', (e) => {
    dragging = true;
    downX = lastX = e.clientX;
    downY = lastY = e.clientY;
  });
  window.addEventListener('pointerup', (e) => {
    if (!dragging) return;
    dragging = false;
    if (Math.abs(e.clientX - downX) < 5 && Math.abs(e.clientY - downY) < 5 && !renderer.xr.isPresenting) {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
      const hit = castFromPointer();
      emit(machine.dispatch({ type: 'hover', id: hit?.object.userData.exhibitId ?? null }));
      emit(machine.dispatch({ type: 'confirm' }));
    }
  });
  window.addEventListener('pointermove', (e) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    if (!dragging || renderer.xr.isPresenting) return;
    yaw -= (e.clientX - lastX) * 0.003;
    pitch = Math.max(-1.2, Math.min(1.2, pitch - (e.clientY - lastY) * 0.003));
    lastX = e.clientX;
    lastY = e.clientY;
  });
  window.addEventListener('keydown', (e) => {
    // Typing in the HUD search box must not move the rig / cycle exhibits.
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    const key = e.key.toLowerCase();
    const action = actionForKey(key, { shiftKey: e.shiftKey });
    if (action === 'next' || action === 'prev') {
      e.preventDefault();
      emit(machine.dispatch({ type: action }));
    } else if (action === 'clear') {
      emit(machine.dispatch({ type: 'clear' }));
    } else if (action === 'snap-left') {
      rig.rotation.y = snapTurn(rig.rotation.y, +1, snapTurnDeg);
    } else if (action === 'snap-right') {
      rig.rotation.y = snapTurn(rig.rotation.y, -1, snapTurnDeg);
    } else if (action) {
      onAction(action);
    } else {
      keys.add(key);
    }
  });
  window.addEventListener('keyup', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
    keys.delete(e.key.toLowerCase());
  });

  // --- Snap turn from thumbstick (comfort locomotion) ---------------------
  // Hysteresis trigger (gesture.js): one flick = one snap, re-arms centred.
  const snapTrigger = createSnapTrigger();
  function pollThumbstick() {
    const session = renderer.xr.getSession?.();
    if (!session) return;
    for (const source of session.inputSources) {
      const axes = source.gamepad?.axes;
      if (!axes || axes.length === 0) continue;
      // xr-standard mapping puts the thumbstick on axes[2]/[3]; some
      // runtimes expose only axes[0]/[1]. Prefer the standard pair.
      const x = axes.length >= 4 ? axes[2] : axes[0];
      const dir = snapTrigger.feed(x);
      if (dir !== 0) {
        rig.rotation.y = snapTurn(rig.rotation.y, dir, snapTurnDeg);
        return;
      }
    }
  }

  function moveDesktop(dt) {
    if (renderer.xr.isPresenting) return;
    const speed = 2.5 * dt;
    const heading = yaw + rig.rotation.y;
    const forward = new THREE.Vector3(-Math.sin(heading), 0, -Math.cos(heading));
    const right = new THREE.Vector3(Math.cos(heading), 0, -Math.sin(heading));
    if (keys.has('w') || keys.has('arrowup')) rig.position.addScaledVector(forward, speed);
    if (keys.has('s') || keys.has('arrowdown')) rig.position.addScaledVector(forward, -speed);
    if (keys.has('a') || keys.has('arrowleft')) rig.position.addScaledVector(right, -speed);
    if (keys.has('d') || keys.has('arrowright')) rig.position.addScaledVector(right, speed);
    const clamped = clampToRoom(rig.position, roomRadius);
    rig.position.x = clamped.x;
    rig.position.z = clamped.z;
    camera.rotation.set(pitch, yaw, 0, 'YXZ');
  }

  return {
    controllers,
    update(dt) {
      moveDesktop(dt);
      pollThumbstick();

      if (renderer.xr.isPresenting) {
        // Hover = nearest controller hit; rays shorten to the hit point
        // and the reticle sits on the surface being pointed at.
        let best = null;
        for (const c of controllers) {
          c.hit = castFromController(c.controller);
          c.ray.scale.z = c.hit ? c.hit.distance : RAY_LENGTH;
          c.ray.material.opacity = c.hit ? 1 : 0.55;
          if (c.hit) {
            c.reticle.visible = true;
            c.reticle.position.copy(c.hit.point);
            c.reticle.lookAt(camera.getWorldPosition(new THREE.Vector3()));
            if (!best || c.hit.distance < best.distance) best = c.hit;
          } else {
            c.reticle.visible = false;
          }
        }
        emit(machine.dispatch({ type: 'hover', id: best?.object.userData.exhibitId ?? null }));
      } else {
        for (const c of controllers) c.reticle.visible = false;
        if (!dragging) {
          const hit = castFromPointer();
          emit(machine.dispatch({ type: 'hover', id: hit?.object.userData.exhibitId ?? null }));
          dom.style.cursor = hit ? 'pointer' : 'grab';
        }
      }
    },
  };
}
