import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { buildHomeScene } from './buildHome.js';
import { SKILLS_DATA } from '../data/skillsData.js';

const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(8.5, 6.6, 8.5);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;
container.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.06;
controls.maxPolarAngle = Math.PI / 2.05;
controls.minDistance = 2.5;
controls.maxDistance = 18;
controls.target.set(0, 1.25, 0);

// Lighting
const hemiLight = new THREE.HemisphereLight(0x94a3b8, 0x1e293b, 0.8);
scene.add(hemiLight);

const sunLight = new THREE.DirectionalLight(0x93c5fd, 1.2);
sunLight.position.set(-7, 10, -5);
sunLight.castShadow = true;
sunLight.shadow.mapSize.set(2048, 2048);
scene.add(sunLight);

const deskLampLight = new THREE.PointLight(0xffb74d, 3.0, 6.5);
deskLampLight.position.set(-1.35, 2.2, -1.75);
scene.add(deskLampLight);

const screenLight = new THREE.PointLight(0x38bdf8, 1.5, 4.2);
screenLight.position.set(-0.45, 1.9, -1.65);
scene.add(screenLight);

const {
  homeGroup,
  doorPivot,
  windowGlassMat,
  screenMesh,
  screenOnMat,
  screenOffMat,
  powerLedMat,
  lampShadeMat,
  bulbMat,
  interactiveParts
} = buildHomeScene(scene);

// State
let isDay = false;
let isMonitorOn = true;
let isLampOn = true;
let isDoorOpen = false;
let walkMode = true;
let yaw = Math.PI * 0.75;
let pitch = -0.18;
const EYE_HEIGHT = 1.62;
const ROOM_BOUND = 2.25;
const keysPressed = new Set();

const foundSkills = new Set();
let activeSkillForSearch = null;

// UI Elements
const modeToggleBtn = document.getElementById('mode-toggle-btn');
const skillsCountEl = document.getElementById('skills-count');
const skillDrawer = document.getElementById('skill-drawer');
const skillCategoryEl = document.getElementById('skill-category');
const skillTitleEl = document.getElementById('skill-title');
const skillSummaryEl = document.getElementById('skill-summary');
const skillBulletsEl = document.getElementById('skill-bullets');
const askPcSkillBtn = document.getElementById('ask-pc-skill-btn');

const pcModal = document.getElementById('pc-modal');
const pcScreenOff = document.getElementById('pc-screen-off');
const pcScreenActive = document.getElementById('pc-screen-active');
const pcPowerBtn = document.getElementById('pc-power-toggle');
const googleResultsEl = document.getElementById('google-results');
const googleInput = document.getElementById('google-query-input');

function applyWalkLook() {
  const dir = new THREE.Vector3(
    Math.sin(yaw) * Math.cos(pitch),
    Math.sin(pitch),
    Math.cos(yaw) * Math.cos(pitch)
  ).normalize();
  camera.lookAt(camera.position.clone().add(dir));
}

function setWalkMode(enabled) {
  walkMode = enabled;
  controls.enabled = !walkMode;
  modeToggleBtn.textContent = walkMode ? '🚶 Walk Mode: ON' : '🎥 Orbit Mode: ON';

  if (walkMode) {
    camera.position.set(1.2, EYE_HEIGHT, 1.8);
    yaw = Math.PI * 1.12;
    pitch = -0.05;
    applyWalkLook();
  } else {
    camera.position.set(8.5, 6.6, 8.5);
    controls.target.set(0, 1.25, 0);
    controls.update();
  }
}

modeToggleBtn.addEventListener('click', () => {
  setWalkMode(!walkMode);
});

function syncMonitorVisuals() {
  screenMesh.material = isMonitorOn ? screenOnMat : screenOffMat;
  powerLedMat.color.setHex(isMonitorOn ? 0x38bdf8 : 0xef4444);
  gsap.to(screenLight, { intensity: isMonitorOn ? 1.5 : 0, duration: 0.3 });

  pcPowerBtn.textContent = `Power: ${isMonitorOn ? 'ON' : 'OFF'}`;
  pcScreenOff.classList.toggle('hidden', isMonitorOn);
  pcScreenActive.classList.toggle('hidden', !isMonitorOn);
}

function toggleMonitorPower() {
  isMonitorOn = !isMonitorOn;
  syncMonitorVisuals();
}

function openComputerModal(prefillQuery = '') {
  if (!isMonitorOn) {
    isMonitorOn = true;
    syncMonitorVisuals();
  }
  pcModal.classList.remove('hidden');
  if (prefillQuery) {
    googleInput.value = prefillQuery;
    runGoogleSearch(prefillQuery);
  } else {
    googleInput.focus();
  }
}

function toggleLampPower() {
  isLampOn = !isLampOn;
  const target = isLampOn ? (isDay ? 0.9 : 3.0) : 0;
  gsap.to(deskLampLight, { intensity: target, duration: 0.3 });
  gsap.to(bulbMat, { emissiveIntensity: isLampOn ? 2.2 : 0, duration: 0.3 });
  gsap.to(lampShadeMat, { emissiveIntensity: isLampOn ? 0.35 : 0, duration: 0.3 });
}

function toggleFrontDoorAndInspect() {
  isDoorOpen = !isDoorOpen;
  gsap.to(doorPivot.rotation, {
    y: isDoorOpen ? -Math.PI * 0.52 : 0,
    duration: 0.75,
    ease: 'power2.inOut'
  });

  activeSkillForSearch = 'LangGraph RAG LangSmith Python AI engineer portfolio';
  skillCategoryEl.textContent = 'FRONT ENTRANCE • STUDIO 404';
  skillTitleEl.textContent = `Front Door (${isDoorOpen ? 'Open' : 'Closed'})`;
  skillSummaryEl.textContent =
    'Nameplate: "STUDIO 404 • AI LAB — PYTHON • LANGGRAPH • RAG • LANGSMITH". Click the door again to swing it shut.';
  skillBulletsEl.innerHTML = '';
  [
    `Door Status: ${isDoorOpen ? 'Swung open inward' : 'Latched closed'}`,
    'Use WASD / Arrow keys to walk around the room',
    'Inspect hidden artifacts on desk, bookshelf, nightstand & window sill'
  ].forEach((txt) => {
    const li = document.createElement('li');
    li.textContent = txt;
    skillBulletsEl.appendChild(li);
  });
  skillDrawer.classList.add('open');
}

function unlockSkill(skillId) {
  const info = SKILLS_DATA[skillId];
  if (!info) return;

  foundSkills.add(skillId);
  skillsCountEl.textContent = `${foundSkills.size} / 4`;
  activeSkillForSearch = info.searchQuery;

  skillCategoryEl.textContent = info.category;
  skillTitleEl.textContent = info.name;
  skillSummaryEl.textContent = info.summary;

  skillBulletsEl.innerHTML = '';
  info.highlights.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    skillBulletsEl.appendChild(li);
  });

  skillDrawer.classList.add('open');
}

async function runGoogleSearch(query) {
  const trimmed = query.trim();
  if (!trimmed) return;

  googleResultsEl.innerHTML = `<div class="empty-state"><p>Searching Google for "<b>${escapeHtml(trimmed)}</b>"...</p></div>`;

  const items = [];

  try {
    const ddgRes = await fetch(`https://api.duckduckgo.com/?q=${encodeURIComponent(trimmed)}&format=json&no_html=1&skip_disambig=1`);
    if (ddgRes.ok) {
      const ddgData = await ddgRes.json();
      if (ddgData.AbstractText && ddgData.AbstractURL) {
        items.push({
          title: ddgData.Heading || trimmed,
          url: ddgData.AbstractURL,
          snippet: ddgData.AbstractText
        });
      }
      if (Array.isArray(ddgData.RelatedTopics)) {
        for (const topic of ddgData.RelatedTopics) {
          if (topic.Text && topic.FirstURL) {
            items.push({
              title: topic.Text.split(' - ')[0],
              url: topic.FirstURL,
              snippet: topic.Text
            });
          }
          if (items.length >= 4) break;
        }
      }
    }
  } catch (_) {
    // Fallback below
  }

  try {
    const wikiRes = await fetch(`https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(trimmed)}&limit=4&namespace=0&format=json&origin=*`);
    if (wikiRes.ok) {
      const [, titles, descriptions, urls] = await wikiRes.json();
      titles.forEach((title, idx) => {
        if (urls[idx] && !items.some((existing) => existing.url === urls[idx])) {
          items.push({
            title,
            url: urls[idx],
            snippet: descriptions[idx] || `Reference article for ${title}.`
          });
        }
      });
    }
  } catch (_) {
    // Ignore network error
  }

  const googleDirectUrl = `https://www.google.com/search?q=${encodeURIComponent(trimmed)}`;

  if (items.length === 0) {
    googleResultsEl.innerHTML = `
      <div class="result-card">
        <a href="${googleDirectUrl}" target="_blank" rel="noopener">Open "${escapeHtml(trimmed)}" on Google.com ↗</a>
        <div class="result-url">${googleDirectUrl}</div>
        <p class="result-snippet">Direct instant cards were limited for this query; click the link above to view full Google results in a new tab.</p>
      </div>
    `;
    return;
  }

  googleResultsEl.innerHTML = `
    <div class="result-card">
      <a href="${googleDirectUrl}" target="_blank" rel="noopener">Search "${escapeHtml(trimmed)}" directly on Google.com ↗</a>
      <div class="result-url">${googleDirectUrl}</div>
    </div>
    ${items.slice(0, 5).map((r) => `
      <div class="result-card">
        <a href="${r.url}" target="_blank" rel="noopener">${escapeHtml(r.title)} ↗</a>
        <div class="result-url">${escapeHtml(r.url)}</div>
        <p class="result-snippet">${escapeHtml(r.snippet)}</p>
      </div>
    `).join('')}
  `;
}

function escapeHtml(str) {
  return str.replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

// Keyboard WASD / Arrow / Q / E movement in Walk Mode
window.addEventListener('keydown', (e) => {
  if (document.activeElement === googleInput) return;
  keysPressed.add(e.code);
});

window.addEventListener('keyup', (e) => {
  keysPressed.delete(e.code);
});

// Raycasting for clicking Front Door, Monitor, Lamp, or Hidden Skills
const raycaster = new THREE.Raycaster();
const pointer = new THREE.Vector2();
const clickableMeshes = [
  ...interactiveParts.doorMeshes,
  ...interactiveParts.monitorMeshes,
  ...interactiveParts.lampMeshes,
  ...interactiveParts.skillMeshes
];

function setPointer(e) {
  const rect = renderer.domElement.getBoundingClientRect();
  pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
  pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
}

let isDraggingLook = false;
let prevX = 0;
let prevY = 0;
let downX = 0;
let downY = 0;

renderer.domElement.addEventListener('pointermove', (e) => {
  if (walkMode && isDraggingLook) {
    const dx = e.clientX - prevX;
    const dy = e.clientY - prevY;
    prevX = e.clientX;
    prevY = e.clientY;
    yaw -= dx * 0.0055;
    pitch = THREE.MathUtils.clamp(pitch - dy * 0.0045, -1.1, 1.1);
    applyWalkLook();
    return;
  }

  setPointer(e);
  raycaster.setFromCamera(pointer, camera);
  const hits = raycaster.intersectObjects(clickableMeshes, false);
  renderer.domElement.style.cursor = hits.length > 0 ? 'pointer' : 'grab';
});

renderer.domElement.addEventListener('pointerdown', (e) => {
  downX = e.clientX;
  downY = e.clientY;
  prevX = e.clientX;
  prevY = e.clientY;
  if (walkMode) isDraggingLook = true;
});

window.addEventListener('pointerup', (e) => {
  const wasDragging = isDraggingLook;
  isDraggingLook = false;
  if (!wasDragging && e.target !== renderer.domElement) return;
  if (Math.hypot(e.clientX - downX, e.clientY - downY) > 5) return;

  setPointer(e);
  raycaster.setFromCamera(pointer, camera);

  const skillHits = raycaster.intersectObjects(interactiveParts.skillMeshes, false);
  if (skillHits.length > 0) {
    unlockSkill(skillHits[0].object.userData.skillId);
    return;
  }

  const doorHits = raycaster.intersectObjects(interactiveParts.doorMeshes, false);
  if (doorHits.length > 0) {
    toggleFrontDoorAndInspect();
    return;
  }

  const monitorHits = raycaster.intersectObjects(interactiveParts.monitorMeshes, false);
  if (monitorHits.length > 0) {
    openComputerModal();
    return;
  }

  const lampHits = raycaster.intersectObjects(interactiveParts.lampMeshes, false);
  if (lampHits.length > 0) {
    toggleLampPower();
  }
});

// Camera Presets
const cameraPresets = {
  overview: { pos: [8.5, 6.6, 8.5], target: [0, 1.25, 0], walkPos: [1.2, EYE_HEIGHT, 1.8], walkYaw: Math.PI * 1.12 },
  door: { pos: [2.2, 1.85, 0.3], target: [1.65, 1.25, -2.55], walkPos: [1.65, EYE_HEIGHT, -0.8], walkYaw: Math.PI },
  desk: { pos: [1.5, 2.35, 1.1], target: [-0.55, 1.45, -1.9], walkPos: [-0.4, EYE_HEIGHT, -0.35], walkYaw: Math.PI },
  bed: { pos: [2.2, 2.4, 3.6], target: [-1.65, 0.55, 1.25], walkPos: [-0.2, EYE_HEIGHT, 1.3], walkYaw: Math.PI * 1.5 },
  shelf: { pos: [0.5, 2.5, 0.9], target: [2.05, 2.0, -2.35], walkPos: [1.8, EYE_HEIGHT, -0.7], walkYaw: Math.PI }
};

document.querySelectorAll('.dock-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.dock-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const preset = cameraPresets[btn.dataset.zone];
    if (!preset) return;

    if (walkMode) {
      gsap.to(camera.position, {
        x: preset.walkPos[0],
        y: EYE_HEIGHT,
        z: preset.walkPos[2],
        duration: 0.9,
        ease: 'power2.out'
      });
      yaw = preset.walkYaw;
      pitch = -0.05;
      applyWalkLook();
    } else {
      gsap.to(camera.position, { x: preset.pos[0], y: preset.pos[1], z: preset.pos[2], duration: 1.1, ease: 'power3.inOut' });
      gsap.to(controls.target, { x: preset.target[0], y: preset.target[1], z: preset.target[2], duration: 1.1, ease: 'power3.inOut' });
    }
  });
});

// Theme Toggle
const themeBtn = document.getElementById('theme-toggle');
themeBtn.addEventListener('click', () => {
  isDay = !isDay;
  document.body.classList.toggle('day-mode', isDay);
  themeBtn.textContent = isDay ? '🌙 Night Mode' : '☀️ Day Mode';
  gsap.to(sunLight, { intensity: isDay ? 2.5 : 1.2, duration: 0.7 });
  gsap.to(hemiLight, { intensity: isDay ? 1.35 : 0.8, duration: 0.7 });
  gsap.to(deskLampLight, { intensity: isLampOn ? (isDay ? 0.9 : 3.0) : 0, duration: 0.7 });
  windowGlassMat.color.setHex(isDay ? 0xbae6fd : 0x1e3a8a);
});

// Drawers & Computer Modal Listeners
document.getElementById('close-skill-drawer').addEventListener('click', () => {
  skillDrawer.classList.remove('open');
});

document.getElementById('skills-counter-btn').addEventListener('click', () => {
  const firstId = foundSkills.size > 0 ? [...foundSkills][foundSkills.size - 1] : 'python';
  unlockSkill(firstId);
});

askPcSkillBtn.addEventListener('click', () => {
  openComputerModal(activeSkillForSearch || 'LangGraph RAG LangSmith Python');
});

document.getElementById('open-pc-btn').addEventListener('click', () => openComputerModal());
document.getElementById('pc-close-btn').addEventListener('click', () => pcModal.classList.add('hidden'));
document.getElementById('pc-turn-on-btn').addEventListener('click', () => {
  isMonitorOn = true;
  syncMonitorVisuals();
});
pcPowerBtn.addEventListener('click', toggleMonitorPower);

document.getElementById('google-search-form').addEventListener('submit', (e) => {
  e.preventDefault();
  runGoogleSearch(googleInput.value);
});

document.querySelectorAll('.chip').forEach((chip) => {
  chip.addEventListener('click', () => {
    googleInput.value = chip.dataset.q;
    runGoogleSearch(chip.dataset.q);
  });
});

// Start in Walk Mode
setWalkMode(true);

const clock = new THREE.Clock();
function animate() {
  requestAnimationFrame(animate);
  const delta = Math.min(clock.getDelta(), 0.05);
  const t = clock.getElapsedTime();

  interactiveParts.skillMeshes.forEach((mesh, i) => {
    mesh.rotation.y = t * 0.9 + i;
    mesh.position.y += Math.sin(t * 2.4 + i) * 0.0007;
  });

  if (walkMode && pcModal.classList.contains('hidden')) {
    const speed = (keysPressed.has('ShiftLeft') || keysPressed.has('ShiftRight') ? 5.2 : 3.0) * delta;
    const turnSpeed = 1.8 * delta;

    if (keysPressed.has('KeyQ')) yaw += turnSpeed;
    if (keysPressed.has('KeyE')) yaw -= turnSpeed;

    const forward = new THREE.Vector3(Math.sin(yaw), 0, Math.cos(yaw)).normalize();
    const right = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), forward).normalize();

    const move = new THREE.Vector3();
    if (keysPressed.has('KeyW') || keysPressed.has('ArrowUp')) move.add(forward);
    if (keysPressed.has('KeyS') || keysPressed.has('ArrowDown')) move.sub(forward);
    if (keysPressed.has('KeyD') || keysPressed.has('ArrowRight')) move.add(right);
    if (keysPressed.has('KeyA') || keysPressed.has('ArrowLeft')) move.sub(right);

    if (move.lengthSq() > 0) {
      move.normalize().multiplyScalar(speed);
      camera.position.add(move);
      camera.position.x = THREE.MathUtils.clamp(camera.position.x, -ROOM_BOUND, ROOM_BOUND);
      camera.position.z = THREE.MathUtils.clamp(camera.position.z, -ROOM_BOUND, ROOM_BOUND);
      camera.position.y = EYE_HEIGHT;
    }

    applyWalkLook();
  } else if (!walkMode) {
    controls.update();
  }

  renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
