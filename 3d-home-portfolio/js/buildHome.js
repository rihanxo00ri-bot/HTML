import * as THREE from 'three';
import {
  createWoodFloorTexture,
  createMonitorScreenTexture,
  createNameplateTexture
} from './textures.js';

export function buildHomeScene(scene) {
  const homeGroup = new THREE.Group();
  scene.add(homeGroup);

  const interactiveParts = {
    monitorMeshes: [],
    lampMeshes: [],
    doorMeshes: [],
    skillMeshes: []
  };

  function addBox(w, h, d, mat, x, y, z, parent = homeGroup, shadow = true) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    mesh.position.set(x, y, z);
    mesh.castShadow = shadow;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  // Materials
  const wallMat = new THREE.MeshStandardMaterial({ color: 0x243044, roughness: 0.85 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.7 });
  const floorMat = new THREE.MeshStandardMaterial({ map: createWoodFloorTexture(), roughness: 0.65 });
  const deskWoodMat = new THREE.MeshStandardMaterial({ color: 0xb47b49, roughness: 0.5 });
  const darkMetalMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.75, roughness: 0.28 });

  // 1. Floor, Base & Walls (with Window opening on back wall)
  addBox(5.6, 0.32, 5.6, trimMat, 0, -0.16, 0);
  addBox(5.2, 0.08, 5.2, floorMat, 0, 0.04, 0);

  // Back wall segments around window (-1.15 to 0.55 on X, 0.95 to 2.55 on Y)
  addBox(5.4, 0.9, 0.2, wallMat, 0, 0.45, -2.6);
  addBox(5.4, 0.65, 0.2, wallMat, 0, 2.88, -2.6);
  addBox(1.45, 1.65, 0.2, wallMat, -1.9, 1.72, -2.6);
  addBox(2.05, 1.65, 0.2, wallMat, 1.6, 1.72, -2.6);

  // Left wall
  addBox(0.2, 3.2, 5.4, wallMat, -2.7, 1.6, 0);

  // Window frame & glass
  const frameMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 });
  addBox(1.75, 0.08, 0.24, frameMat, -0.3, 0.95, -2.6);
  addBox(1.75, 0.08, 0.24, frameMat, -0.3, 2.55, -2.6);
  addBox(0.08, 1.65, 0.24, frameMat, -1.15, 1.75, -2.6);
  addBox(0.08, 1.65, 0.24, frameMat, 0.55, 1.75, -2.6);
  addBox(0.05, 1.6, 0.22, frameMat, -0.3, 1.75, -2.6);

  const windowGlassMat = new THREE.MeshBasicMaterial({ color: 0x1e3a8a });
  addBox(1.65, 1.55, 0.04, windowGlassMat, -0.3, 1.75, -2.62, homeGroup, false);

  // 2. Interactive Front Door & Nameplate (on the right side of the back wall)
  const doorFrameMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.6 });
  addBox(0.08, 2.15, 0.26, doorFrameMat, 1.15, 1.15, -2.6);
  addBox(0.08, 2.15, 0.26, doorFrameMat, 2.15, 1.15, -2.6);
  addBox(1.08, 0.08, 0.26, doorFrameMat, 1.65, 2.24, -2.6);

  // Pivot group at left hinge (x = 1.19, y = 1.14, z = -2.6)
  const doorPivot = new THREE.Group();
  doorPivot.position.set(1.19, 1.14, -2.6);
  homeGroup.add(doorPivot);

  const doorPanelMat = new THREE.MeshStandardMaterial({ color: 0x6b3e26, roughness: 0.55 });
  // Door panel extends +0.92 along local X from hinge
  const doorPanel = addBox(0.92, 2.04, 0.08, doorPanelMat, 0.46, 0, 0, doorPivot);

  const handleMat = new THREE.MeshStandardMaterial({ color: 0xf59e0b, metalness: 0.8, roughness: 0.25 });
  const doorHandle = addBox(0.06, 0.14, 0.14, handleMat, 0.8, -0.05, 0.04, doorPivot);

  // Nameplate mounted on front face of the door
  const nameplateMat = new THREE.MeshStandardMaterial({
    map: createNameplateTexture(),
    roughness: 0.3,
    metalness: 0.25
  });
  const nameplateMesh = addBox(0.56, 0.18, 0.02, nameplateMat, 0.46, 0.42, 0.05, doorPivot, false);

  interactiveParts.doorMeshes.push(doorPanel, doorHandle, nameplateMesh);

  // 3. Desk, Chair, Monitor & Lamp
  addBox(2.25, 0.09, 1.0, deskWoodMat, -0.5, 1.15, -1.85);
  addBox(0.08, 1.1, 0.88, darkMetalMat, -1.52, 0.58, -1.85);
  addBox(0.08, 1.1, 0.88, darkMetalMat, 0.52, 0.58, -1.85);

  // Chair
  const chairMat = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.7 });
  addBox(0.56, 0.09, 0.54, chairMat, -0.45, 0.68, -1.15);
  addBox(0.52, 0.58, 0.08, chairMat, -0.45, 1.0, -0.9);
  addBox(0.07, 0.55, 0.07, darkMetalMat, -0.45, 0.36, -1.15);

  // Monitor Group (clickable for computer / power toggle)
  const monitorGroup = new THREE.Group();
  homeGroup.add(monitorGroup);

  const bezelMesh = addBox(1.22, 0.58, 0.05, darkMetalMat, -0.45, 1.68, -2.05, monitorGroup);
  addBox(0.26, 0.03, 0.2, darkMetalMat, -0.45, 1.21, -2.07, monitorGroup);
  addBox(0.06, 0.28, 0.06, darkMetalMat, -0.45, 1.36, -2.1, monitorGroup);

  const screenTex = createMonitorScreenTexture();
  const screenOnMat = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissive: 0xffffff,
    emissiveMap: screenTex,
    emissiveIntensity: 0.85,
    roughness: 0.2
  });
  const screenOffMat = new THREE.MeshStandardMaterial({
    color: 0x05080f,
    metalness: 0.85,
    roughness: 0.12
  });

  const screenMesh = addBox(1.14, 0.51, 0.02, screenOnMat, -0.45, 1.68, -2.02, monitorGroup, false);
  const powerLedMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const powerLedMesh = addBox(0.035, 0.015, 0.01, powerLedMat, 0.08, 1.42, -2.02, monitorGroup, false);

  interactiveParts.monitorMeshes.push(bezelMesh, screenMesh, powerLedMesh);

  // Keyboard
  addBox(0.46, 0.03, 0.16, new THREE.MeshStandardMaterial({ color: 0xf1f5f9 }), -0.52, 1.215, -1.62);

  // Desk Lamp Group (clickable to toggle warm task light)
  const lampGroup = new THREE.Group();
  homeGroup.add(lampGroup);

  const lampShadeMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xff9800,
    emissiveIntensity: 0.35,
    roughness: 0.35
  });
  const lampBase = addBox(0.2, 0.03, 0.2, darkMetalMat, -1.38, 1.21, -1.98, lampGroup);
  const lampArm = addBox(0.04, 0.45, 0.04, darkMetalMat, -1.38, 1.44, -1.98, lampGroup);
  const lampShade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.22, 24), lampShadeMat);
  lampShade.position.set(-1.32, 1.66, -1.9);
  lampShade.rotation.z = -0.35;
  lampShade.castShadow = true;
  lampGroup.add(lampShade);

  const bulbMat = new THREE.MeshStandardMaterial({
    color: 0xfffbeb,
    emissive: 0xffd54f,
    emissiveIntensity: 2.2
  });
  const bulbMesh = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), bulbMat);
  bulbMesh.position.set(-1.3, 1.59, -1.88);
  lampGroup.add(bulbMesh);

  interactiveParts.lampMeshes.push(lampBase, lampArm, lampShade, bulbMesh);

  // 4. Bedroom Furniture (Bed, Nightstand & Rug)
  addBox(1.55, 0.28, 2.3, new THREE.MeshStandardMaterial({ color: 0x475569 }), -1.7, 0.22, 1.05);
  addBox(1.44, 0.22, 2.18, new THREE.MeshStandardMaterial({ color: 0xf8fafc }), -1.7, 0.46, 1.05);
  addBox(1.48, 0.24, 1.4, new THREE.MeshStandardMaterial({ color: 0x0284c7 }), -1.7, 0.47, 1.45);
  addBox(0.62, 0.14, 0.38, new THREE.MeshStandardMaterial({ color: 0xfbbf24 }), -1.7, 0.62, 0.22);

  addBox(0.55, 0.52, 0.55, deskWoodMat, -1.7, 0.34, 2.52);

  const rug = new THREE.Mesh(
    new THREE.CylinderGeometry(1.35, 1.35, 0.03, 48),
    new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.95 })
  );
  rug.position.set(0.65, 0.09, 0.6);
  rug.receiveShadow = true;
  homeGroup.add(rug);

  // 5. Bookshelf & Potted Plant
  addBox(1.1, 0.07, 0.32, deskWoodMat, 2.1, 2.48, -2.42);
  addBox(1.1, 0.07, 0.32, deskWoodMat, 2.1, 1.62, -2.42);

  const bookColors = [0xef4444, 0x38bdf8, 0xf59e0b, 0x10b981, 0xa855f7];
  bookColors.forEach((col, i) => {
    addBox(0.07, 0.3, 0.22, new THREE.MeshStandardMaterial({ color: col }), 1.78 + i * 0.09, 2.66, -2.42);
  });

  const pot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.24, 0.18, 0.38, 24),
    new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.6 })
  );
  pot.position.set(2.38, 0.27, -2.25);
  pot.castShadow = true;
  homeGroup.add(pot);

  const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 });
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 12), leafMat);
    leaf.scale.set(1.2, 0.45, 0.8);
    leaf.position.set(2.38 + Math.cos(a) * 0.16, 0.6 + (i % 2) * 0.12, -2.25 + Math.sin(a) * 0.16);
    leaf.rotation.y = a;
    homeGroup.add(leaf);
  }

  // 6. FOUR HIDDEN SKILLS IN THE ROOM (Python, LangGraph, RAG, LangSmith)
  function createSkillArtifact(skillId, colorHex, geo, pos) {
    const mat = new THREE.MeshStandardMaterial({
      color: colorHex,
      emissive: colorHex,
      emissiveIntensity: 0.45,
      roughness: 0.25,
      metalness: 0.4
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(pos);
    mesh.castShadow = true;
    mesh.userData.skillId = skillId;
    homeGroup.add(mesh);
    interactiveParts.skillMeshes.push(mesh);
    return mesh;
  }

  createSkillArtifact('python', 0x3b82f6, new THREE.OctahedronGeometry(0.11, 0), new THREE.Vector3(-0.98, 1.28, -1.52));
  createSkillArtifact('langgraph', 0xa855f7, new THREE.DodecahedronGeometry(0.11, 0), new THREE.Vector3(2.15, 1.73, -2.42));
  createSkillArtifact('rag', 0x10b981, new THREE.BoxGeometry(0.22, 0.08, 0.16), new THREE.Vector3(-1.7, 0.64, 2.52));
  createSkillArtifact('langsmith', 0xf97316, new THREE.TetrahedronGeometry(0.12, 0), new THREE.Vector3(0.22, 1.06, -2.55));

  return {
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
  };
}
