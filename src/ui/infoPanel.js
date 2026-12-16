// Spatial info panel: a physical-feeling card floating in the 3D room
// (canvas texture), so exhibit text is readable inside the headset where
// the DOM HUD does not exist. It glides (damped) to the selected exhibit,
// yaw-billboards toward the viewer, and fades/scales in on selection.
import * as THREE from 'three';
import { damp, dampAngle, panelPoseFor } from '../core/layout.js';

const W = 1024;
const H = 560;

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (const word of words) {
    const trial = line ? `${line} ${word}` : word;
    if (ctx.measureText(trial).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = word;
      cy += lineHeight;
    } else {
      line = trial;
    }
  }
  if (line) ctx.fillText(line, x, cy);
  return cy;
}

export function createInfoPanel() {
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;

  const group = new THREE.Group();
  group.name = 'info-panel';

  const frame = new THREE.Mesh(
    new THREE.BoxGeometry(1.66, 0.94, 0.035),
    new THREE.MeshPhysicalMaterial({ color: 0x0f1c33, roughness: 0.35, metalness: 0.5, clearcoat: 0.6 }),
  );
  const screen = new THREE.Mesh(
    new THREE.PlaneGeometry(1.56, 0.85),
    new THREE.MeshBasicMaterial({ map: texture, transparent: true }),
  );
  screen.position.z = 0.021;
  group.add(frame, screen);
  group.position.set(0, 1.55, -1.9);

  // Damped pose state.
  const pose = { x: 0, y: 1.55, z: -1.9, yaw: 0, scale: 0.85, opacity: 0.0 };
  const target = { ...pose };
  let currentId = null;

  function draw(exhibit) {
    ctx.clearRect(0, 0, W, H);
    // Card background with accent edge.
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, 'rgba(10, 20, 40, 0.96)');
    grad.addColorStop(1, 'rgba(6, 12, 26, 0.96)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.roundRect(6, 6, W - 12, H - 12, 36);
    ctx.fill();
    ctx.strokeStyle = exhibit ? exhibit.accent : '#38bdf8';
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.fillStyle = exhibit ? exhibit.accent : '#38bdf8';
    ctx.fillRect(56, 64, 84, 8);

    if (!exhibit) {
      ctx.fillStyle = '#f1f5f9';
      ctx.font = '700 64px system-ui, sans-serif';
      ctx.fillText('PicoSpace Gallery', 56, 168);
      ctx.fillStyle = '#94a3b8';
      ctx.font = '400 38px system-ui, sans-serif';
      wrapText(
        ctx,
        'Six sculptures in a circular room. Point at one and pull the trigger — or click it on desktop — to read its story here.',
        56, 248, W - 112, 54,
      );
    } else {
      ctx.fillStyle = '#f1f5f9';
      ctx.font = '700 68px system-ui, sans-serif';
      ctx.fillText(exhibit.title, 56, 172);
      ctx.fillStyle = exhibit.accent;
      ctx.font = '600 38px system-ui, sans-serif';
      ctx.fillText(exhibit.subtitle.toUpperCase(), 56, 232);
      ctx.fillStyle = '#cbd5e1';
      ctx.font = '400 39px system-ui, sans-serif';
      wrapText(ctx, exhibit.description, 56, 316, W - 112, 56);
      ctx.fillStyle = '#64748b';
      ctx.font = '500 30px system-ui, sans-serif';
      ctx.fillText(`Exhibit · ${exhibit.id} · ${exhibit.geometry}`, 56, H - 52);
    }
    texture.needsUpdate = true;
  }
  draw(null);
  target.opacity = 1;
  target.scale = 1;

  return {
    group,
    /** Point the panel at an exhibit (or null for the welcome card). */
    show(exhibit, exhibitWorldPos) {
      if ((exhibit?.id ?? null) === currentId && exhibit) return;
      currentId = exhibit?.id ?? null;
      draw(exhibit);
      if (exhibit && exhibitWorldPos) {
        const p = panelPoseFor(exhibitWorldPos);
        target.x = p.x;
        target.y = p.y;
        target.z = p.z;
      } else {
        target.x = 0;
        target.y = 1.55;
        target.z = -1.9;
      }
      target.opacity = 1;
      target.scale = 1;
    },
    update(dt, cameraWorldPos) {
      pose.x = damp(pose.x, target.x, 4.5, dt);
      pose.y = damp(pose.y, target.y, 4.5, dt);
      pose.z = damp(pose.z, target.z, 4.5, dt);
      pose.scale = damp(pose.scale, target.scale, 5, dt);
      pose.opacity = damp(pose.opacity, target.opacity, 6, dt);
      // Yaw-only billboard toward the viewer (no pitch — cards stay upright).
      const desiredYaw = Math.atan2(cameraWorldPos.x - pose.x, cameraWorldPos.z - pose.z);
      pose.yaw = dampAngle(pose.yaw, desiredYaw, 5, dt);
      group.position.set(pose.x, pose.y, pose.z);
      group.rotation.y = pose.yaw;
      group.scale.setScalar(pose.scale);
      screen.material.opacity = pose.opacity;
      frame.material.transparent = pose.opacity < 0.999;
      frame.material.opacity = pose.opacity;
      group.visible = pose.opacity > 0.01;
    },
  };
}
