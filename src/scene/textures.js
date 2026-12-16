// Procedural canvas textures (no external assets to load or license).
// Anisotropic filtering matters most on the floor, seen at grazing angles.
import * as THREE from 'three';
import { seededRandom } from '../core/layout.js';

function canvasTexture(size, draw, maxAnisotropy) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  draw(canvas.getContext('2d'), size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  return texture;
}

/** Polished dark stone with concentric guide rings + speckle. */
export function makeFloorTexture(maxAnisotropy) {
  const rand = seededRandom(1337);
  return canvasTexture(1024, (ctx, s) => {
    const grad = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    grad.addColorStop(0, '#2e3f5e');
    grad.addColorStop(0.65, '#1d2b45');
    grad.addColorStop(1, '#121d31');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.16)';
    for (let r = 60; r < s / 2; r += 64) {
      ctx.lineWidth = r % 192 === 60 ? 2 : 1;
      ctx.beginPath();
      ctx.arc(s / 2, s / 2, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Radial seams, like cut stone slabs.
    ctx.strokeStyle = 'rgba(148, 197, 255, 0.07)';
    for (let i = 0; i < 12; i += 1) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(s / 2, s / 2);
      ctx.lineTo(s / 2 + Math.cos(a) * s / 2, s / 2 + Math.sin(a) * s / 2);
      ctx.stroke();
    }
    for (let i = 0; i < 9000; i += 1) {
      ctx.fillStyle = `rgba(255,255,255,${rand() * 0.05})`;
      ctx.fillRect(rand() * s, rand() * s, 1.4, 1.4);
    }
  }, maxAnisotropy);
}

/** Vertical brushed metal for pedestals and columns. */
export function makeBrushedMetalTexture(maxAnisotropy) {
  const rand = seededRandom(4242);
  const tex = canvasTexture(512, (ctx, s) => {
    ctx.fillStyle = '#4b5a72';
    ctx.fillRect(0, 0, s, s);
    for (let x = 0; x < s; x += 2) {
      ctx.fillStyle = `rgba(${rand() > 0.5 ? '255,255,255' : '0,0,0'},${rand() * 0.09})`;
      ctx.fillRect(x, 0, 1, s);
    }
  }, maxAnisotropy);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 1);
  return tex;
}

/** Soft radial sprite for dust particles and glow discs. */
export function makeGlowSprite() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.35, 'rgba(255,255,255,0.45)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
