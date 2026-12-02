import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { DishId, LandmarkId } from '../data/hanoiData';

interface Hanoi3DViewerProps {
  mode: 'landmark' | 'dish';
  itemId: LandmarkId | DishId;
  title: string;
}

type CameraPreset = 'overview' | 'closeup' | 'low';
type LightPreset = 'golden' | 'daylight';

const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createLandmarkModel(id: LandmarkId): THREE.Group {
  const root = new THREE.Group();

  const stoneMat = new THREE.MeshStandardMaterial({ color: 0xc2b6a1, roughness: 0.85, metalness: 0.05 });
  const darkStoneMat = new THREE.MeshStandardMaterial({ color: 0x73695c, roughness: 0.88, metalness: 0.05 });
  const crimsonWoodMat = new THREE.MeshStandardMaterial({ color: 0x8f2424, roughness: 0.42, metalness: 0.12 });
  const darkWoodMat = new THREE.MeshStandardMaterial({ color: 0x4b2f21, roughness: 0.68, metalness: 0.06 });
  const roofTileMat = new THREE.MeshStandardMaterial({ color: 0x7c2d12, roughness: 0.72, metalness: 0.08 });
  const goldMat = new THREE.MeshStandardMaterial({ color: 0xd99b26, roughness: 0.25, metalness: 0.85 });
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x2f6f6d, roughness: 0.18, metalness: 0.25 });
  const grassMat = new THREE.MeshStandardMaterial({ color: 0x4f7341, roughness: 0.9, metalness: 0.02 });
  const steelMat = new THREE.MeshStandardMaterial({ color: 0x4c4844, roughness: 0.45, metalness: 0.78 });

  // Ground base plinth
  const baseDisc = new THREE.Mesh(new THREE.CylinderGeometry(5.2, 5.4, 0.35, 48), darkStoneMat);
  baseDisc.position.y = -0.2;
  baseDisc.receiveShadow = true;
  root.add(baseDisc);

  if (id === 'hoan-kiem') {
    // Emerald lake
    const lake = new THREE.Mesh(new THREE.CylinderGeometry(4.95, 4.95, 0.08, 48), waterMat);
    lake.position.y = 0.02;
    lake.receiveShadow = true;
    root.add(lake);

    // Grass island
    const island = new THREE.Mesh(new THREE.CylinderGeometry(1.75, 2.05, 0.28, 32), grassMat);
    island.position.y = 0.15;
    island.receiveShadow = true;
    root.add(island);

    // Turtle Tower 3 tiers
    const t1 = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.95, 1.15), stoneMat);
    t1.position.y = 0.75;
    t1.castShadow = true;
    root.add(t1);

    const t2 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.8, 0.9), stoneMat);
    t2.position.y = 1.62;
    t2.castShadow = true;
    root.add(t2);

    const t3 = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.55, 0.65), stoneMat);
    t3.position.y = 2.3;
    t3.castShadow = true;
    root.add(t3);

    const spire = new THREE.Mesh(new THREE.ConeGeometry(0.32, 0.55, 4), goldMat);
    spire.position.y = 2.84;
    spire.rotation.y = Math.PI / 4;
    spire.castShadow = true;
    root.add(spire);

    // Dark arch openings on tier 1
    [-0.36, 0, 0.36].forEach((x) => {
      const arch = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.52, 1.2), darkWoodMat);
      arch.position.set(x, 0.68, 0);
      root.add(arch);
    });

    // Red The Huc Bridge arc
    const bridgeGroup = new THREE.Group();
    for (let i = -4; i <= 4; i++) {
      const plank = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.08, 0.55), crimsonWoodMat);
      const t = i / 4;
      plank.position.set(2.3 + i * 0.36, 0.28 + (1 - t * t) * 0.36, -1.85);
      plank.rotation.z = -t * 0.22;
      plank.castShadow = true;
      bridgeGroup.add(plank);
    }
    root.add(bridgeGroup);
  } else if (id === 'van-mieu') {
    // Stone courtyard
    const courtyard = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.12, 7.2), stoneMat);
    courtyard.position.y = 0.04;
    courtyard.receiveShadow = true;
    root.add(courtyard);

    // Stepped stone platform
    const plinth = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.35, 2.8), darkStoneMat);
    plinth.position.y = 0.25;
    plinth.receiveShadow = true;
    root.add(plinth);

    // 4 square stone pillars
    const pillarOffsets = [
      [-1.05, -0.85],
      [1.05, -0.85],
      [-1.05, 0.85],
      [1.05, 0.85],
    ];
    pillarOffsets.forEach(([px, pz]) => {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.6, 0.32), stoneMat);
      p.position.set(px, 1.2, pz);
      p.castShadow = true;
      root.add(p);
    });

    // Upper crimson wooden pavilion
    const balcony = new THREE.Mesh(new THREE.BoxGeometry(2.65, 0.2, 2.25), crimsonWoodMat);
    balcony.position.y = 2.05;
    balcony.castShadow = true;
    root.add(balcony);

    const upperBody = new THREE.Mesh(new THREE.BoxGeometry(2.0, 1.1, 1.65), crimsonWoodMat);
    upperBody.position.y = 2.65;
    upperBody.castShadow = true;
    root.add(upperBody);

    // Circular sun window rings on 4 sides
    const ringGeo = new THREE.TorusGeometry(0.36, 0.055, 12, 24);
    [0, Math.PI / 2].forEach((rotY) => {
      const r1 = new THREE.Mesh(ringGeo, goldMat);
      r1.position.set(rotY === 0 ? 0 : 0.85, 2.65, rotY === 0 ? 0.85 : 0);
      r1.rotation.y = rotY;
      root.add(r1);
    });

    // Double tiered curved roofs
    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(2.05, 0.72, 4), roofTileMat);
    roof1.position.y = 3.48;
    roof1.rotation.y = Math.PI / 4;
    roof1.castShadow = true;
    root.add(roof1);

    const roof2 = new THREE.Mesh(new THREE.ConeGeometry(1.42, 0.65, 4), roofTileMat);
    roof2.position.y = 4.02;
    roof2.rotation.y = Math.PI / 4;
    roof2.castShadow = true;
    root.add(roof2);
  } else if (id === 'chua-mot-cot') {
    // Square lotus pond
    const pondBorder = new THREE.Mesh(new THREE.BoxGeometry(5.8, 0.25, 5.8), darkStoneMat);
    pondBorder.position.y = 0.08;
    root.add(pondBorder);

    const pondWater = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.27, 5.2), waterMat);
    pondWater.position.y = 0.09;
    pondWater.receiveShadow = true;
    root.add(pondWater);

    // Single carved stone pillar
    const pillar = new THREE.Mesh(new THREE.CylinderGeometry(0.44, 0.48, 2.1, 24), stoneMat);
    pillar.position.y = 1.15;
    pillar.castShadow = true;
    root.add(pillar);

    // Wooden diagonal support struts
    [0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].forEach((angle) => {
      const strut = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.05, 0.14), darkWoodMat);
      strut.position.set(Math.cos(angle) * 0.55, 1.85, Math.sin(angle) * 0.55);
      strut.rotation.z = angle === 0 ? -0.55 : angle === Math.PI ? 0.55 : 0;
      strut.rotation.x = angle === Math.PI / 2 ? 0.55 : angle === (3 * Math.PI) / 2 ? -0.55 : 0;
      strut.castShadow = true;
      root.add(strut);
    });

    // Pagoda sanctuary room
    const deck = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.16, 2.35), darkWoodMat);
    deck.position.y = 2.26;
    deck.castShadow = true;
    root.add(deck);

    const sanctuary = new THREE.Mesh(new THREE.BoxGeometry(1.75, 1.05, 1.75), crimsonWoodMat);
    sanctuary.position.y = 2.86;
    sanctuary.castShadow = true;
    root.add(sanctuary);

    const roof = new THREE.Mesh(new THREE.ConeGeometry(1.95, 0.95, 4), roofTileMat);
    roof.position.y = 3.85;
    roof.rotation.y = Math.PI / 4;
    roof.castShadow = true;
    root.add(roof);

    // Lotus pads & blossoms
    const padMat = new THREE.MeshStandardMaterial({ color: 0x3f7a44, roughness: 0.7 });
    const lotusMat = new THREE.MeshStandardMaterial({ color: 0xf472b6, roughness: 0.5 });
    [
      [-1.5, -1.4],
      [1.6, -1.2],
      [-1.4, 1.5],
      [1.5, 1.4],
      [0.3, 1.9],
      [-1.9, 0.2],
    ].forEach(([lx, lz]) => {
      const pad = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 16), padMat);
      pad.position.set(lx, 0.24, lz);
      root.add(pad);
      const bloom = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.18, 6), lotusMat);
      bloom.position.set(lx, 0.34, lz);
      bloom.rotation.x = Math.PI;
      root.add(bloom);
    });
  } else if (id === 'hoang-thanh') {
    const courtyard = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.14, 6.2), stoneMat);
    courtyard.position.y = 0.04;
    courtyard.receiveShadow = true;
    root.add(courtyard);

    // Main citadel rampart wall
    const wallMat = new THREE.MeshStandardMaterial({ color: 0xb68b59, roughness: 0.85 });
    const rampart = new THREE.Mesh(new THREE.BoxGeometry(6.2, 1.65, 1.8), wallMat);
    rampart.position.y = 0.92;
    rampart.castShadow = true;
    root.add(rampart);

    // 5 arched doorways
    [-2.0, -1.0, 0, 1.0, 2.0].forEach((x, idx) => {
      const h = idx === 2 ? 1.15 : 0.9;
      const w = idx === 2 ? 0.64 : 0.46;
      const gate = new THREE.Mesh(new THREE.BoxGeometry(w, h, 1.86), darkWoodMat);
      gate.position.set(x, 0.1 + h / 2, 0);
      root.add(gate);
    });

    // Upper watchtower
    const upperPavilion = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.95, 1.3), crimsonWoodMat);
    upperPavilion.position.y = 2.22;
    upperPavilion.castShadow = true;
    root.add(upperPavilion);

    const roof1 = new THREE.Mesh(new THREE.ConeGeometry(2.35, 0.72, 4), roofTileMat);
    roof1.position.y = 3.02;
    roof1.rotation.y = Math.PI / 4;
    roof1.scale.set(1.25, 1, 0.78);
    roof1.castShadow = true;
    root.add(roof1);

    const roof2 = new THREE.Mesh(new THREE.ConeGeometry(1.65, 0.62, 4), roofTileMat);
    roof2.position.y = 3.55;
    roof2.rotation.y = Math.PI / 4;
    roof2.scale.set(1.25, 1, 0.78);
    roof2.castShadow = true;
    root.add(roof2);
  } else if (id === 'ho-tay') {
    // Lake water
    const lake = new THREE.Mesh(new THREE.CylinderGeometry(4.95, 4.95, 0.08, 48), waterMat);
    lake.position.y = 0.02;
    lake.receiveShadow = true;
    root.add(lake);

    // Peninsula
    const peninsula = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 2.65, 0.28, 32), stoneMat);
    peninsula.position.y = 0.15;
    root.add(peninsula);

    // 7 visible tiers of Bao Thap octagonal stupa
    for (let i = 0; i < 7; i++) {
      const r = 0.92 - i * 0.09;
      const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.03, 0.42, 6), crimsonWoodMat);
      body.position.y = 0.52 + i * 0.48;
      body.castShadow = true;
      root.add(body);

      const eave = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.18, r * 1.25, 0.09, 6), roofTileMat);
      eave.position.y = 0.75 + i * 0.48;
      root.add(eave);
    }

    const finial = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.52, 6), goldMat);
    finial.position.y = 4.15;
    root.add(finial);
  } else {
    // Long Bien Bridge over Red River
    const riverMat = new THREE.MeshStandardMaterial({ color: 0xa66349, roughness: 0.32, metalness: 0.15 });
    const river = new THREE.Mesh(new THREE.CylinderGeometry(4.95, 4.95, 0.08, 48), riverMat);
    river.position.y = 0.02;
    river.receiveShadow = true;
    root.add(river);

    // 3 stone piers
    [-2.5, 0, 2.5].forEach((x) => {
      const pier = new THREE.Mesh(new THREE.BoxGeometry(0.55, 1.35, 1.2), darkStoneMat);
      pier.position.set(x, 0.65, 0);
      pier.castShadow = true;
      root.add(pier);
    });

    // Bridge deck
    const deck = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.18, 1.05), steelMat);
    deck.position.y = 1.38;
    deck.castShadow = true;
    root.add(deck);

    // Cantilever steel truss arches
    [-2.5, 0, 2.5].forEach((cx) => {
      const archPeak = new THREE.Mesh(new THREE.ConeGeometry(1.15, 1.15, 4), steelMat);
      archPeak.position.set(cx, 2.02, 0);
      archPeak.rotation.y = Math.PI / 4;
      archPeak.scale.set(1.2, 1, 0.55);
      // Wireframe look for truss silhouette
      const edges = new THREE.LineSegments(
        new THREE.EdgesGeometry(archPeak.geometry),
        new THREE.LineBasicMaterial({ color: 0x3f3a36 })
      );
      edges.position.copy(archPeak.position);
      edges.rotation.copy(archPeak.rotation);
      edges.scale.copy(archPeak.scale);
      root.add(edges);
    });

    // Heritage train on bridge
    const trainBody = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.38, 0.42), crimsonWoodMat);
    trainBody.position.set(-0.6, 1.66, 0);
    trainBody.castShadow = true;
    root.add(trainBody);
  }

  return root;
}

function createDishModel(id: DishId): THREE.Group {
  const root = new THREE.Group();

  const ceramicMat = new THREE.MeshStandardMaterial({ color: 0xfaf7f2, roughness: 0.2, metalness: 0.05 });
  const cobaltPatternMat = new THREE.MeshStandardMaterial({ color: 0x1e3a8a, roughness: 0.28, metalness: 0.05 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x5c3a21, roughness: 0.72, metalness: 0.05 });
  const bambooMat = new THREE.MeshStandardMaterial({ color: 0xc29b61, roughness: 0.78, metalness: 0.04 });

  // Rustic wooden table mat
  const tableDisc = new THREE.Mesh(new THREE.CylinderGeometry(3.8, 3.9, 0.22, 48), woodMat);
  tableDisc.position.y = -0.11;
  tableDisc.receiveShadow = true;
  root.add(tableDisc);

  if (id === 'pho-bo') {
    // Bat Trang bowl via LatheGeometry
    const points = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.75, 0.0),
      new THREE.Vector2(1.45, 0.65),
      new THREE.Vector2(1.62, 1.15),
      new THREE.Vector2(1.54, 1.18),
      new THREE.Vector2(1.36, 0.68),
      new THREE.Vector2(0.7, 0.14),
      new THREE.Vector2(0.0, 0.14),
    ];
    const bowlGeo = new THREE.LatheGeometry(points, 36);
    const bowl = new THREE.Mesh(bowlGeo, ceramicMat);
    bowl.castShadow = true;
    root.add(bowl);

    const rimBand = new THREE.Mesh(new THREE.TorusGeometry(1.58, 0.035, 10, 36), cobaltPatternMat);
    rimBand.rotation.x = Math.PI / 2;
    rimBand.position.y = 1.12;
    root.add(rimBand);

    const brothMat = new THREE.MeshStandardMaterial({ color: 0xc88a32, roughness: 0.12, metalness: 0.15 });
    const broth = new THREE.Mesh(new THREE.CylinderGeometry(1.42, 1.38, 0.06, 32), brothMat);
    broth.position.y = 0.92;
    root.add(broth);

    const beefMat = new THREE.MeshStandardMaterial({ color: 0x8f3a2e, roughness: 0.65 });
    [
      [-0.35, 0.1],
      [0.32, -0.2],
      [0.05, 0.38],
    ].forEach(([bx, bz]) => {
      const slice = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.07, 0.36), beefMat);
      slice.position.set(bx, 0.98, bz);
      slice.rotation.y = bx;
      root.add(slice);
    });

    const herbMat = new THREE.MeshStandardMaterial({ color: 0x3b8c3e, roughness: 0.6 });
    for (let i = 0; i < 6; i++) {
      const scallion = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.04, 12), herbMat);
      scallion.position.set(Math.cos(i) * 0.45, 1.01, Math.sin(i) * 0.45);
      root.add(scallion);
    }

    // Chopsticks
    [-0.12, 0.12].forEach((offset) => {
      const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.02, 2.7, 10), woodMat);
      stick.rotation.z = Math.PI / 2 - 0.08;
      stick.position.set(0.3, 1.28, 1.15 + offset);
      root.add(stick);
    });
  } else if (id === 'ca-phe-trung') {
    // Saucer + warm water bowl
    const saucer = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 0.9, 0.18, 32), ceramicMat);
    saucer.position.y = 0.1;
    root.add(saucer);

    const glassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.1,
      transparent: true,
      opacity: 0.45,
    });
    const glass = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.56, 1.75, 32), glassMat);
    glass.position.y = 1.05;
    root.add(glass);

    const coffeeLayer = new THREE.Mesh(
      new THREE.CylinderGeometry(0.62, 0.52, 0.72, 28),
      new THREE.MeshStandardMaterial({ color: 0x3b1e08, roughness: 0.25 })
    );
    coffeeLayer.position.y = 0.6;
    root.add(coffeeLayer);

    const eggFoam = new THREE.Mesh(
      new THREE.CylinderGeometry(0.71, 0.62, 0.85, 28),
      new THREE.MeshStandardMaterial({ color: 0xfde68a, roughness: 0.45 })
    );
    eggFoam.position.y = 1.4;
    root.add(eggFoam);

    const cocoaTop = new THREE.Mesh(
      new THREE.CylinderGeometry(0.58, 0.58, 0.03, 24),
      new THREE.MeshStandardMaterial({ color: 0x6b3510, roughness: 0.85 })
    );
    cocoaTop.position.y = 1.84;
    root.add(cocoaTop);
  } else {
    // Traditional woven tray / Bat Trang plate spread
    const tray = new THREE.Mesh(new THREE.CylinderGeometry(2.05, 1.95, 0.15, 36), bambooMat);
    tray.position.y = 0.1;
    tray.castShadow = true;
    root.add(tray);

    const innerPlate = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.3, 0.14, 32), ceramicMat);
    innerPlate.position.set(-0.35, 0.22, 0);
    root.add(innerPlate);

    const foodColor =
      id === 'cha-ca' ? 0xeab308 : id === 'com-lang-vong' ? 0xa3e635 : id === 'banh-cuon' ? 0xf5f5f4 : 0x9a3412;
    const foodMat = new THREE.MeshStandardMaterial({ color: foodColor, roughness: 0.55 });

    for (let i = 0; i < 5; i++) {
      const piece = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.2, 0.34), foodMat);
      piece.position.set(-0.35 + Math.cos(i * 1.25) * 0.55, 0.38, Math.sin(i * 1.25) * 0.55);
      piece.rotation.y = i * 0.6;
      piece.castShadow = true;
      root.add(piece);
    }

    const sauceBowl = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.38, 0.36, 24), ceramicMat);
    sauceBowl.position.set(1.15, 0.34, 0.55);
    root.add(sauceBowl);

    const sauce = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.44, 0.04, 24),
      new THREE.MeshStandardMaterial({ color: 0xd97706, roughness: 0.15 })
    );
    sauce.position.set(1.15, 0.48, 0.55);
    root.add(sauce);
  }

  return root;
}

export const Hanoi3DViewer: React.FC<Hanoi3DViewerProps> = ({ mode, itemId, title }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [cameraPreset, setCameraPreset] = useState<CameraPreset>('overview');
  const [lightPreset, setLightPreset] = useState<LightPreset>('golden');
  const [webglError, setWebglError] = useState(false);

  const controlsRef = useRef<OrbitControls | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const keyLightRef = useRef<THREE.DirectionalLight | null>(null);
  const hemiLightRef = useRef<THREE.HemisphereLight | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const transitionActiveRef = useRef(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 360;
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf4ede1);
    scene.fog = new THREE.Fog(0xf4ede1, 14, 34);
    sceneRef.current = scene;

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    scene.environment = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(6.8, 4.6, 7.2);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.minDistance = 3.2;
    controls.maxDistance = 15;
    controls.maxPolarAngle = Math.PI / 2 - 0.04;
    controls.target.set(0, 1.1, 0);
    controlsRef.current = controls;

    // 3-point warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x8c765c, 0.75);
    scene.add(hemiLight);
    hemiLightRef.current = hemiLight;

    const keyLight = new THREE.DirectionalLight(0xffedd5, 2.2);
    keyLight.position.set(7, 9, 6);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -6;
    keyLight.shadow.camera.right = 6;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -6;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);
    keyLightRef.current = keyLight;

    const rimLight = new THREE.DirectionalLight(0xfef3c7, 0.7);
    rimLight.position.set(-6, 4, -7);
    scene.add(rimLight);

    const modelGroup =
      mode === 'landmark'
        ? createLandmarkModel(itemId as LandmarkId)
        : createDishModel(itemId as DishId);
    scene.add(modelGroup);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;

    const afterDraw = (cb: () => void) => {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      gl.flush();
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    };

    const requestRender = () => {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;

        if (transitionActiveRef.current) {
          camera.position.lerp(_targetPos, 0.14);
          controls.target.lerp(_targetLook, 0.14);
          if (
            camera.position.distanceTo(_targetPos) < 0.04 &&
            controls.target.distanceTo(_targetLook) < 0.04
          ) {
            camera.position.copy(_targetPos);
            controls.target.copy(_targetLook);
            transitionActiveRef.current = false;
          } else {
            renderDirty = true;
          }
        }

        controls.update();
        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty && !disposed) requestRender();
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    };

    requestRenderRef.current = requestRender;

    controls.addEventListener('change', requestRender);
    controls.addEventListener('start', () => {
      transitionActiveRef.current = false;
    });

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      requestRender();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    requestRender();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) obj.material.forEach((m) => m.dispose());
          else obj.material.dispose();
        }
      });
      renderer.dispose();
    };
  }, [mode, itemId]);

  const applyCameraPreset = (preset: CameraPreset) => {
    setCameraPreset(preset);
    if (!cameraRef.current || !controlsRef.current || !requestRenderRef.current) return;
    if (preset === 'overview') {
      _targetPos.set(6.8, 4.6, 7.2);
      _targetLook.set(0, 1.1, 0);
    } else if (preset === 'closeup') {
      _targetPos.set(3.2, 2.4, 3.8);
      _targetLook.set(0, 1.4, 0);
    } else {
      _targetPos.set(5.4, 1.15, 5.4);
      _targetLook.set(0, 1.75, 0);
    }
    transitionActiveRef.current = true;
    requestRenderRef.current();
  };

  const toggleLighting = () => {
    const next: LightPreset = lightPreset === 'golden' ? 'daylight' : 'golden';
    setLightPreset(next);
    if (!keyLightRef.current || !hemiLightRef.current || !sceneRef.current || !requestRenderRef.current) return;

    if (next === 'golden') {
      keyLightRef.current.color.setHex(0xffedd5);
      keyLightRef.current.intensity = 2.2;
      keyLightRef.current.position.set(7, 9, 6);
      hemiLightRef.current.intensity = 0.75;
      sceneRef.current.background = new THREE.Color(0xf4ede1);
      sceneRef.current.fog = new THREE.Fog(0xf4ede1, 14, 34);
    } else {
      keyLightRef.current.color.setHex(0xffffff);
      keyLightRef.current.intensity = 1.9;
      keyLightRef.current.position.set(3, 12, 5);
      hemiLightRef.current.intensity = 1.05;
      sceneRef.current.background = new THREE.Color(0xeef4f8);
      sceneRef.current.fog = new THREE.Fog(0xeef4f8, 14, 34);
    }
    requestRenderRef.current();
  };

  if (webglError) {
    return (
      <div className="w-full h-72 sm:h-80 rounded-xl bg-[#EFE8DA] border border-[#DFD5C3] flex flex-col items-center justify-center p-6 text-center">
        <p className="font-serif text-lg font-semibold text-[#1C1917]">{title}</p>
        <p className="text-sm text-[#57534E] mt-1">
          Trình duyệt hiện chưa hỗ trợ WebGL để hiển thị mô hình 3D tương tác.
        </p>
      </div>
    );
  }

  return (
    <div className="relative w-full h-72 sm:h-96 rounded-xl overflow-hidden border border-[#DFD5C3] bg-[#F4EDE1] select-none">
      {/* Dedicated WebGL Mount */}
      <div
        ref={mountRef}
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label={`Mô hình 3D tương tác của ${title}`}
      />

      {/* Minimal Top-Left Hint */}
      <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#FAF7F2]/92 border border-[#DFD5C3] text-xs font-medium text-[#44403C]">
        Kéo để xoay 360° · Cuộn để thu phóng
      </div>

      {/* Compact Bottom Control Dock (solid surface, zero backdrop-blur over WebGL) */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-2 py-1.5 rounded-lg bg-[#FAF7F2]/95 border border-[#D6CCBA] shadow-sm max-w-[95%] overflow-x-auto">
        <button
          type="button"
          onClick={() => applyCameraPreset('overview')}
          className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
            cameraPreset === 'overview'
              ? 'bg-[#9E2A2B] text-white'
              : 'text-[#44403C] hover:bg-[#EFE8DA]'
          }`}
        >
          Toàn cảnh
        </button>
        <button
          type="button"
          onClick={() => applyCameraPreset('closeup')}
          className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
            cameraPreset === 'closeup'
              ? 'bg-[#9E2A2B] text-white'
              : 'text-[#44403C] hover:bg-[#EFE8DA]'
          }`}
        >
          Cận cảnh
        </button>
        <button
          type="button"
          onClick={() => applyCameraPreset('low')}
          className={`px-2.5 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
            cameraPreset === 'low'
              ? 'bg-[#9E2A2B] text-white'
              : 'text-[#44403C] hover:bg-[#EFE8DA]'
          }`}
        >
          Góc thấp
        </button>
        <span className="h-4 w-px bg-[#D6CCBA] mx-0.5 shrink-0" aria-hidden="true" />
        <button
          type="button"
          onClick={toggleLighting}
          className="px-2.5 py-1 text-xs font-medium rounded text-[#44403C] hover:bg-[#EFE8DA] transition-colors whitespace-nowrap shrink-0"
        >
          {lightPreset === 'golden' ? 'Ánh sáng: Bình minh' : 'Ánh sáng: Ban ngày'}
        </button>
        <button
          type="button"
          onClick={() => applyCameraPreset('overview')}
          className="px-2.5 py-1 text-xs font-medium rounded text-[#9E2A2B] hover:bg-[#9E2A2B]/10 transition-colors whitespace-nowrap shrink-0"
        >
          Đặt lại
        </button>
      </div>
    </div>
  );
};
