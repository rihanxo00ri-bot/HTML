import * as THREE from 'three';

export function createWoodFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');

  const planks = 8;
  const plankHeight = canvas.height / planks;

  for (let i = 0; i < planks; i++) {
    ctx.fillStyle = i % 2 === 0 ? '#855330' : '#734525';
    ctx.fillRect(0, i * plankHeight, canvas.width, plankHeight);

    ctx.fillStyle = '#472914';
    ctx.fillRect(0, i * plankHeight + plankHeight - 2, canvas.width, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

export function createNameplateTexture(
  title = 'STUDIO 404 • AI LAB',
  subtitle = 'PYTHON • LANGGRAPH • RAG • LANGSMITH'
) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 160;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 160);
  grad.addColorStop(0, '#1e293b');
  grad.addColorStop(1, '#0f172a');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 160);

  ctx.strokeStyle = '#f59e0b';
  ctx.lineWidth = 6;
  ctx.strokeRect(8, 8, 496, 144);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 34px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(title, 256, 72);

  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 17px monospace';
  ctx.fillText(subtitle, 256, 114);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createMonitorScreenTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 256);
  grad.addColorStop(0, '#0b132b');
  grad.addColorStop(1, '#1c2541');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 256);

  ctx.fillStyle = '#3a506b';
  ctx.fillRect(0, 0, 512, 28);
  ctx.fillStyle = '#5bc0be';
  ctx.font = 'bold 14px monospace';
  ctx.fillText('GOOGLE SEARCH & AGENT WORKSPACE — CLICK TO OPEN', 16, 19);

  ctx.fillStyle = '#0f172a';
  ctx.fillRect(48, 56, 416, 36);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(48, 56, 416, 36);

  ctx.fillStyle = '#e2e8f0';
  ctx.font = '14px sans-serif';
  ctx.fillText('🔍  Search LangGraph • RAG • LangSmith • Python...', 62, 79);

  ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
  ctx.fillRect(48, 114, 260, 14);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.fillRect(48, 136, 416, 10);
  ctx.fillRect(48, 154, 370, 10);

  ctx.fillStyle = 'rgba(245, 158, 11, 0.28)';
  ctx.fillRect(48, 184, 220, 14);
  ctx.fillStyle = 'rgba(148, 163, 184, 0.25)';
  ctx.fillRect(48, 206, 400, 10);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
