import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createCardFrontTexture() {
  const width = 1024;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Deep emerald metallic lacquer base
  const baseGrad = ctx.createLinearGradient(0, 0, width, height);
  baseGrad.addColorStop(0, '#0C5C4E');
  baseGrad.addColorStop(0.42, '#063C32');
  baseGrad.addColorStop(1, '#021A15');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Diagonal luxury glow
  const glow = ctx.createRadialGradient(width * 0.82, height * 0.16, 20, width * 0.82, height * 0.16, 520);
  glow.addColorStop(0, 'rgba(214, 180, 106, 0.34)');
  glow.addColorStop(0.45, 'rgba(214, 180, 106, 0.08)');
  glow.addColorStop(1, 'rgba(214, 180, 106, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const glowLeft = ctx.createRadialGradient(width * 0.12, height * 0.88, 20, width * 0.12, height * 0.88, 420);
  glowLeft.addColorStop(0, 'rgba(22, 138, 114, 0.35)');
  glowLeft.addColorStop(1, 'rgba(6, 60, 50, 0)');
  ctx.fillStyle = glowLeft;
  ctx.fillRect(0, 0, width, height);

  // Fine guilloche arcs (luxury bank/fintech feel)
  ctx.strokeStyle = 'rgba(214, 180, 106, 0.09)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.arc(width * 0.86, height * 0.5, 110 + i * 24, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Brushed horizontal micro-grain
  ctx.fillStyle = 'rgba(255, 255, 255, 0.014)';
  for (let y = 0; y < height; y += 3) {
    ctx.fillRect(0, y, width, 1);
  }

  // Inset gold hairline border
  const r = 34;
  const pad = 28;
  ctx.strokeStyle = 'rgba(214, 180, 106, 0.55)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.roundRect(pad, pad, width - pad * 2, height - pad * 2, r);
  ctx.stroke();

  // Brand emblem square
  const bx = 68;
  const by = 66;
  const bGrad = ctx.createLinearGradient(bx, by, bx + 64, by + 64);
  bGrad.addColorStop(0, '#F3E3B6');
  bGrad.addColorStop(0.5, '#D6B46A');
  bGrad.addColorStop(1, '#9E7B34');
  ctx.fillStyle = bGrad;
  ctx.beginPath();
  ctx.roundRect(bx, by, 68, 68, 16);
  ctx.fill();

  // Cup icon inside emblem
  ctx.fillStyle = '#031F1A';
  ctx.beginPath();
  ctx.roundRect(bx + 15, by + 25, 30, 22, [4, 4, 12, 12]);
  ctx.fill();
  ctx.strokeStyle = '#031F1A';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(bx + 45, by + 36, 7, -Math.PI / 2, Math.PI / 2);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bx + 24, by + 18);
  ctx.quadraticCurveTo(bx + 27, by + 13, bx + 24, by + 9);
  ctx.moveTo(bx + 35, by + 18);
  ctx.quadraticCurveTo(bx + 38, by + 13, bx + 35, by + 9);
  ctx.stroke();

  // TeaPass Wordmark
  const textGold = ctx.createLinearGradient(160, 0, 520, 0);
  textGold.addColorStop(0, '#F5E7BF');
  textGold.addColorStop(0.5, '#D6B46A');
  textGold.addColorStop(1, '#F1DFAD');
  ctx.fillStyle = textGold;
  ctx.font = '700 56px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('TeaPass', 158, 108);

  ctx.fillStyle = 'rgba(245, 240, 230, 0.72)';
  ctx.font = '600 18px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('SIGNATURE MEMBERSHIP', 160, 136);

  // Top right badge
  ctx.fillStyle = 'rgba(214, 180, 106, 0.14)';
  ctx.strokeStyle = 'rgba(214, 180, 106, 0.48)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(width - 246, 72, 178, 46, 23);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#F0DFB0';
  ctx.font = '700 18px "JetBrains Mono", monospace';
  ctx.fillText('● ACTIVE PASS', width - 224, 102);

  // Metallic EMV Chip
  const cx = 74;
  const cy = 228;
  const chipGrad = ctx.createLinearGradient(cx, cy, cx + 104, cy + 78);
  chipGrad.addColorStop(0, '#F5E8C3');
  chipGrad.addColorStop(0.45, '#D6B46A');
  chipGrad.addColorStop(1, '#8C6C2D');
  ctx.fillStyle = chipGrad;
  ctx.beginPath();
  ctx.roundRect(cx, cy, 104, 78, 14);
  ctx.fill();
  ctx.strokeStyle = 'rgba(3, 31, 26, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx + 34, cy);
  ctx.lineTo(cx + 34, cy + 78);
  ctx.moveTo(cx + 70, cy);
  ctx.lineTo(cx + 70, cy + 78);
  ctx.moveTo(cx, cy + 28);
  ctx.lineTo(cx + 104, cy + 28);
  ctx.moveTo(cx, cy + 52);
  ctx.lineTo(cx + 104, cy + 52);
  ctx.stroke();

  // Contactless wave arcs next to chip
  ctx.strokeStyle = 'rgba(240, 223, 176, 0.65)';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(cx + 128, cy + 39, 14 + i * 11, -0.65, 0.65);
    ctx.stroke();
  }

  // Stylized Crisp QR Tile on right
  const qx = width - 246;
  const qy = 200;
  const qs = 178;
  ctx.fillStyle = '#FAF7F0';
  ctx.beginPath();
  ctx.roundRect(qx, qy, qs, qs, 22);
  ctx.fill();
  ctx.strokeStyle = '#D6B46A';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Deterministic pseudo-QR matrix inside tile
  const grid = 9;
  const cell = 14;
  const ox = qx + (qs - grid * cell) / 2;
  const oy = qy + (qs - grid * cell) / 2;
  ctx.fillStyle = '#063C32';
  for (let rIdx = 0; rIdx < grid; rIdx++) {
    for (let cIdx = 0; cIdx < grid; cIdx++) {
      const isCorner =
        (rIdx < 3 && cIdx < 3) ||
        (rIdx < 3 && cIdx >= grid - 3) ||
        (rIdx >= grid - 3 && cIdx < 3);
      const isCornerCenter =
        (rIdx === 1 && cIdx === 1) ||
        (rIdx === 1 && cIdx === grid - 2) ||
        (rIdx === grid - 2 && cIdx === 1);
      const hash = ((rIdx * 7 + cIdx * 13 + rIdx * cIdx) % 3) === 0;
      if (isCornerCenter || (isCorner && (rIdx === 0 || rIdx === 2 || rIdx === grid - 1 || rIdx === grid - 3 || cIdx === 0 || cIdx === 2 || cIdx === grid - 1 || cIdx === grid - 3)) || (!isCorner && hash)) {
        ctx.beginPath();
        ctx.roundRect(ox + cIdx * cell + 1, oy + rIdx * cell + 1, cell - 2, cell - 2, 2.5);
        ctx.fill();
      }
    }
  }

  // Pass number
  ctx.fillStyle = '#F5F0E6';
  ctx.font = '600 42px "JetBrains Mono", monospace';
  ctx.fillText('TP • 4892 • MUMB • 2026', 74, 412);

  // Subtle divider
  ctx.strokeStyle = 'rgba(214, 180, 106, 0.22)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(74, 456);
  ctx.lineTo(width - 74, 456);
  ctx.stroke();

  // Bottom metadata row
  ctx.fillStyle = 'rgba(245, 240, 230, 0.56)';
  ctx.font = '600 17px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('MEMBER TIER', 74, 504);
  ctx.fillText('DAILY QUOTA', 390, 504);
  ctx.fillText('CREDITS LEFT', 690, 504);

  ctx.fillStyle = '#F2E2B6';
  ctx.font = '700 30px "Plus Jakarta Sans", system-ui, sans-serif';
  ctx.fillText('Office Regular', 74, 548);
  ctx.fillText('2 Cups / Day', 390, 548);
  ctx.fillText('46 / 60 Cups', 690, 548);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function createCardBackTexture() {
  const width = 1024;
  const height = 640;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, width, height);
  grad.addColorStop(0, '#042A23');
  grad.addColorStop(1, '#021612');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, width, height);

  // Magnetic gold-tinted band
  const bandGrad = ctx.createLinearGradient(0, 96, width, 186);
  bandGrad.addColorStop(0, '#102A24');
  bandGrad.addColorStop(0.5, '#1D3E36');
  bandGrad.addColorStop(1, '#0B1F1A');
  ctx.fillStyle = bandGrad;
  ctx.fillRect(0, 96, width, 96);

  ctx.strokeStyle = 'rgba(214, 180, 106, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(28, 28, width - 56, height - 56, 34);
  ctx.stroke();

  ctx.fillStyle = '#D6B46A';
  ctx.font = '700 40px "Playfair Display", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('Your Daily Chai. One Pass.', width / 2, 340);

  ctx.fillStyle = 'rgba(245, 240, 230, 0.58)';
  ctx.font = '500 20px "JetBrains Mono", monospace';
  ctx.fillText('CRYPTOGRAPHIC QR • INSTANT REDEMPTION', width / 2, 396);

  ctx.textAlign = 'left';
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function createSoftParticleTexture(color = '255, 244, 214') {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 2, size / 2, size / 2, size / 2);
  g.addColorStop(0, `rgba(${color}, 0.9)`);
  g.addColorStop(0.35, `rgba(${color}, 0.38)`);
  g.addColorStop(1, `rgba(${color}, 0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(canvas);
}

function createEnvironmentMap(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#04211C');

  const panelGeo = new THREE.PlaneGeometry(12, 8);
  const warmMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#FFF1CF').multiplyScalar(1.8), side: THREE.DoubleSide });
  const warmPanel = new THREE.Mesh(panelGeo, warmMat);
  warmPanel.position.set(6, 5, 6);
  warmPanel.lookAt(0, 0, 0);
  envScene.add(warmPanel);

  const goldMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#D6B46A').multiplyScalar(1.6), side: THREE.DoubleSide });
  const goldPanel = new THREE.Mesh(panelGeo, goldMat);
  goldPanel.position.set(-7, 2, 4);
  goldPanel.lookAt(0, 0, 0);
  envScene.add(goldPanel);

  const tealMat = new THREE.MeshBasicMaterial({ color: new THREE.Color('#27A389').multiplyScalar(1.2), side: THREE.DoubleSide });
  const tealPanel = new THREE.Mesh(panelGeo, tealMat);
  tealPanel.position.set(0, -5, 5);
  tealPanel.lookAt(0, 0, 0);
  envScene.add(tealPanel);

  const envRT = pmrem.fromScene(envScene, 0.04);
  pmrem.dispose();
  panelGeo.dispose();
  warmMat.dispose();
  goldMat.dispose();
  tealMat.dispose();
  return envRT;
}

export const TeaPassHeroScene = ({ className = '' }) => {
  const mountRef = useRef(null);
  const [fallback, setFallback] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  });

  useEffect(() => {
    const container = mountRef.current;
    if (!container || fallback) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setFallback(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const envRT = createEnvironmentMap(renderer);
    scene.environment = envRT.texture;

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 9.2);

    // Lighting — soft volumetric luxury setup
    const ambient = new THREE.AmbientLight('#F5F0E6', 0.48);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight('#FFF3D6', 2.4);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const goldRim = new THREE.PointLight('#D6B46A', 3.4, 24);
    goldRim.position.set(-4.8, 2.2, 4.2);
    scene.add(goldRim);

    const emeraldFill = new THREE.PointLight('#1FB293', 2.1, 20);
    emeraldFill.position.set(4.5, -2.5, 2.5);
    scene.add(emeraldFill);

    // Master parallax group
    const worldGroup = new THREE.Group();
    scene.add(worldGroup);

    // 1. Soft Volumetric Halo Behind Card
    const haloTexture = createSoftParticleTexture('214, 180, 106');
    const haloMat = new THREE.SpriteMaterial({
      map: haloTexture,
      transparent: true,
      opacity: 0.36,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const halo = new THREE.Sprite(haloMat);
    halo.scale.set(9.5, 7.2, 1);
    halo.position.set(-0.2, 0.1, -2.2);
    worldGroup.add(halo);

    // 2. 3D METALLIC TEAPASS MEMBERSHIP CARD
    const cardGroup = new THREE.Group();
    const cardW = 4.55;
    const cardH = 2.86;
    const cardR = 0.24;
    const cardDepth = 0.085;

    const shape = new THREE.Shape();
    shape.moveTo(-cardW / 2 + cardR, -cardH / 2);
    shape.lineTo(cardW / 2 - cardR, -cardH / 2);
    shape.quadraticCurveTo(cardW / 2, -cardH / 2, cardW / 2, -cardH / 2 + cardR);
    shape.lineTo(cardW / 2, cardH / 2 - cardR);
    shape.quadraticCurveTo(cardW / 2, cardH / 2, cardW / 2 - cardR, cardH / 2);
    shape.lineTo(-cardW / 2 + cardR, cardH / 2);
    shape.quadraticCurveTo(-cardW / 2, cardH / 2, -cardW / 2, cardH / 2 - cardR);
    shape.lineTo(-cardW / 2, -cardH / 2 + cardR);
    shape.quadraticCurveTo(-cardW / 2, -cardH / 2, -cardW / 2 + cardR, -cardH / 2);

    const cardBodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: cardDepth,
      bevelEnabled: true,
      bevelThickness: 0.025,
      bevelSize: 0.022,
      bevelSegments: 4,
      curveSegments: 24,
    });
    cardBodyGeo.center();

    const goldEdgeMat = new THREE.MeshStandardMaterial({
      color: '#D6B46A',
      metalness: 0.96,
      roughness: 0.2,
      envMapIntensity: 1.4,
    });
    const cardBody = new THREE.Mesh(cardBodyGeo, goldEdgeMat);
    cardGroup.add(cardBody);

    // Front & back rounded faceplanes
    const faceGeo = new THREE.ShapeGeometry(shape, 24);
    // Normalize UVs to [0, 1]
    const posAttr = faceGeo.attributes.position;
    const uvs = [];
    for (let i = 0; i < posAttr.count; i++) {
      uvs.push((posAttr.getX(i) + cardW / 2) / cardW, (posAttr.getY(i) + cardH / 2) / cardH);
    }
    faceGeo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));

    const frontTex = createCardFrontTexture();
    const backTex = createCardBackTexture();

    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      metalness: 0.62,
      roughness: 0.24,
      envMapIntensity: 1.15,
    });
    const frontMesh = new THREE.Mesh(faceGeo, frontMat);
    frontMesh.position.z = cardDepth / 2 + 0.027;
    cardGroup.add(frontMesh);

    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      metalness: 0.6,
      roughness: 0.28,
    });
    const backMesh = new THREE.Mesh(faceGeo, backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.z = -(cardDepth / 2 + 0.027);
    cardGroup.add(backMesh);

    cardGroup.position.set(-0.35, 0.35, 0.45);
    cardGroup.rotation.set(-0.14, -0.32, 0.07);
    worldGroup.add(cardGroup);

    // 3. REALISTIC 3D TEA CUP + SAUCER + CHAI + STEAM
    const cupGroup = new THREE.Group();
    const porcelainMat = new THREE.MeshStandardMaterial({
      color: '#F5F0E6',
      roughness: 0.18,
      metalness: 0.06,
      envMapIntensity: 1.1,
    });
    const rimGoldMat = new THREE.MeshStandardMaterial({
      color: '#D6B46A',
      roughness: 0.22,
      metalness: 0.94,
    });

    // Cup profile
    const cupPoints = [
      new THREE.Vector2(0.0, 0.0),
      new THREE.Vector2(0.46, 0.0),
      new THREE.Vector2(0.56, 0.18),
      new THREE.Vector2(0.72, 0.68),
      new THREE.Vector2(0.78, 1.04),
      new THREE.Vector2(0.74, 1.06),
      new THREE.Vector2(0.66, 0.72),
      new THREE.Vector2(0.46, 0.12),
      new THREE.Vector2(0.0, 0.12),
    ];
    const cupGeo = new THREE.LatheGeometry(cupPoints, 48);
    const cupMesh = new THREE.Mesh(cupGeo, porcelainMat);
    cupGroup.add(cupMesh);

    // Gold lip rim on cup
    const rimGeo = new THREE.TorusGeometry(0.76, 0.022, 12, 48);
    const rimMesh = new THREE.Mesh(rimGeo, rimGoldMat);
    rimMesh.rotation.x = Math.PI / 2;
    rimMesh.position.y = 1.04;
    cupGroup.add(rimMesh);

    // Cup Handle
    const handleCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.69, 0.86, 0),
      new THREE.Vector3(1.06, 0.82, 0),
      new THREE.Vector3(1.08, 0.42, 0),
      new THREE.Vector3(0.62, 0.26, 0),
    ]);
    const handleGeo = new THREE.TubeGeometry(handleCurve, 24, 0.068, 12, false);
    const handleMesh = new THREE.Mesh(handleGeo, porcelainMat);
    cupGroup.add(handleMesh);

    // Chai Liquid surface
    const teaGeo = new THREE.CircleGeometry(0.69, 36);
    const teaMat = new THREE.MeshStandardMaterial({
      color: '#B86E34',
      roughness: 0.14,
      metalness: 0.08,
      emissive: '#3D1E08',
      emissiveIntensity: 0.35,
    });
    const teaMesh = new THREE.Mesh(teaGeo, teaMat);
    teaMesh.rotation.x = -Math.PI / 2;
    teaMesh.position.y = 0.91;
    cupGroup.add(teaMesh);

    // Saucer
    const saucerPoints = [
      new THREE.Vector2(0.0, -0.06),
      new THREE.Vector2(0.55, -0.06),
      new THREE.Vector2(1.12, 0.09),
      new THREE.Vector2(1.18, 0.13),
      new THREE.Vector2(1.14, 0.15),
      new THREE.Vector2(0.52, 0.01),
      new THREE.Vector2(0.0, 0.01),
    ];
    const saucerGeo = new THREE.LatheGeometry(saucerPoints, 48);
    const saucerMesh = new THREE.Mesh(saucerGeo, porcelainMat);
    saucerMesh.position.y = -0.01;
    cupGroup.add(saucerMesh);

    const saucerRimGeo = new THREE.TorusGeometry(1.16, 0.014, 10, 48);
    const saucerRim = new THREE.Mesh(saucerRimGeo, rimGoldMat);
    saucerRim.rotation.x = Math.PI / 2;
    saucerRim.position.y = 0.13;
    cupGroup.add(saucerRim);

    cupGroup.position.set(2.25, -1.65, 0.85);
    cupGroup.rotation.set(0.18, -0.5, -0.04);
    cupGroup.scale.setScalar(0.95);
    worldGroup.add(cupGroup);

    // Rising Steam Wisps
    const steamTex = createSoftParticleTexture('245, 240, 230');
    const steamSprites = [];
    for (let i = 0; i < 16; i++) {
      const mat = new THREE.SpriteMaterial({
        map: steamTex,
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      const sprite = new THREE.Sprite(mat);
      const life = i / 16;
      sprite.userData = {
        life,
        speed: 0.16 + Math.random() * 0.1,
        driftX: (Math.random() - 0.5) * 0.45,
        driftZ: (Math.random() - 0.5) * 0.35,
        phase: Math.random() * Math.PI * 2,
      };
      cupGroup.add(sprite);
      steamSprites.push(sprite);
    }

    // 4. FLOATING 3D TEA LEAVES
    const leafShape = new THREE.Shape();
    leafShape.moveTo(0, 0);
    leafShape.quadraticCurveTo(0.28, 0.32, 0.02, 0.88);
    leafShape.quadraticCurveTo(-0.26, 0.34, 0, 0);
    const leafGeo = new THREE.ShapeGeometry(leafShape, 12);
    // Curve the leaf organically
    const lp = leafGeo.attributes.position;
    for (let i = 0; i < lp.count; i++) {
      const lx = lp.getX(i);
      const ly = lp.getY(i);
      lp.setZ(i, Math.sin(ly * 3.1) * 0.1 - Math.abs(lx) * 0.25);
    }
    leafGeo.computeVertexNormals();

    const leafMatDark = new THREE.MeshStandardMaterial({
      color: '#1A7A5F',
      roughness: 0.38,
      metalness: 0.25,
      side: THREE.DoubleSide,
    });
    const leafMatGold = new THREE.MeshStandardMaterial({
      color: '#C7A455',
      roughness: 0.3,
      metalness: 0.72,
      side: THREE.DoubleSide,
    });

    const leaves = [];
    const leafConfigs = [
      { pos: [-2.8, 1.8, -0.6], s: 0.85, rot: [0.4, 0.6, 0.9], gold: false },
      { pos: [2.8, 1.9, -0.8], s: 0.7, rot: [0.9, -0.5, -0.7], gold: true },
      { pos: [-3.1, -1.2, 0.3], s: 0.65, rot: [0.2, 1.1, 1.4], gold: true },
      { pos: [0.4, 2.35, -1.2], s: 0.58, rot: [1.1, 0.3, -0.5], gold: false },
      { pos: [-1.4, -2.05, 0.6], s: 0.72, rot: [-0.5, 0.7, 0.4], gold: false },
      { pos: [3.3, 0.1, -1.4], s: 0.6, rot: [0.3, -0.9, 1.2], gold: false },
      { pos: [-2.3, 0.4, -2.0], s: 0.55, rot: [0.7, 0.2, -1.0], gold: true },
    ];
    leafConfigs.forEach((cfg, idx) => {
      const mesh = new THREE.Mesh(leafGeo, cfg.gold ? leafMatGold : leafMatDark);
      mesh.position.set(...cfg.pos);
      mesh.scale.setScalar(cfg.s);
      mesh.rotation.set(...cfg.rot);
      mesh.userData = { basePos: [...cfg.pos], phase: idx * 1.1, speed: 0.6 + (idx % 3) * 0.25 };
      worldGroup.add(mesh);
      leaves.push(mesh);
    });

    // 5. GOLDEN DUST PARTICLES
    const particleCount = 180;
    const pPositions = new Float32Array(particleCount * 3);
    const pSpeeds = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (Math.random() - 0.5) * 14;
      pPositions[i * 3 + 1] = (Math.random() - 0.5) * 9;
      pPositions[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
      pSpeeds[i] = 0.08 + Math.random() * 0.22;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const goldDotTex = createSoftParticleTexture('234, 211, 154');
    const particleMat = new THREE.PointsMaterial({
      map: goldDotTex,
      size: 0.14,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    worldGroup.add(particles);

    // Subtle metallic orbital ring around card
    const orbitRingGeo = new THREE.TorusGeometry(3.25, 0.012, 8, 96);
    const orbitRingMat = new THREE.MeshBasicMaterial({
      color: '#D6B46A',
      transparent: true,
      opacity: 0.22,
    });
    const orbitRing = new THREE.Mesh(orbitRingGeo, orbitRingMat);
    orbitRing.position.set(-0.2, 0.1, -0.5);
    orbitRing.rotation.set(1.22, 0.24, -0.15);
    worldGroup.add(orbitRing);

    // Mouse / Pointer tracking
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handlePointerMove = (e) => {
      targetMouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      targetMouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Resize observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 560;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    // Pause rendering when hero is scrolled out of view
    let isVisible = true;
    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    // Animation loop
    let rafId = null;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = clock.getElapsedTime();
      const dt = 0.016;

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.055;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.055;

      // Floating metallic card with mouse parallax
      cardGroup.position.y = 0.35 + Math.sin(t * 0.9) * 0.14;
      cardGroup.rotation.y = -0.3 + Math.sin(t * 0.45) * 0.12 + currentMouse.x * 0.32;
      cardGroup.rotation.x = -0.1 + Math.cos(t * 0.55) * 0.05 - currentMouse.y * 0.22;
      cardGroup.rotation.z = 0.06 + Math.sin(t * 0.4) * 0.025;

      // Subtle cup hover
      cupGroup.position.y = -1.65 + Math.sin(t * 0.8 + 1.2) * 0.07;
      cupGroup.rotation.y = -0.5 + currentMouse.x * 0.14;

      // Subtle ring drift
      orbitRing.rotation.z = -0.15 + t * 0.08;
      goldRim.position.x = -4.2 + Math.sin(t * 0.6) * 1.4;

      // Rising steam simulation
      steamSprites.forEach((sprite) => {
        const d = sprite.userData;
        d.life += d.speed * dt;
        if (d.life > 1) d.life -= 1;
        const l = d.life;
        sprite.position.set(
          Math.sin(t * 1.4 + d.phase) * 0.12 + d.driftX * l,
          1.05 + l * 1.95,
          Math.cos(t * 1.1 + d.phase) * 0.1 + d.driftZ * l
        );
        const s = 0.42 + l * 1.1;
        sprite.scale.set(s, s * 1.2, 1);
        sprite.material.opacity = Math.sin(l * Math.PI) * 0.3;
      });

      // Floating tea leaves
      leaves.forEach((leaf) => {
        const { basePos, phase, speed } = leaf.userData;
        leaf.position.y = basePos[1] + Math.sin(t * speed + phase) * 0.22;
        leaf.position.x = basePos[0] + Math.cos(t * speed * 0.7 + phase) * 0.14;
        leaf.rotation.x += 0.0025 * speed;
        leaf.rotation.y += 0.003 * speed;
      });

      // Golden dust drift
      const posArr = particleGeo.attributes.position.array;
      for (let i = 0; i < particleCount; i++) {
        posArr[i * 3 + 1] += pSpeeds[i] * dt * 0.9;
        if (posArr[i * 3 + 1] > 4.6) posArr[i * 3 + 1] = -4.6;
      }
      particleGeo.attributes.position.needsUpdate = true;

      // Whole scene subtle tilt
      worldGroup.rotation.y = currentMouse.x * 0.06;
      worldGroup.rotation.x = -currentMouse.y * 0.04;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      ro.disconnect();
      io.disconnect();
      frontTex.dispose();
      backTex.dispose();
      haloTexture.dispose();
      steamTex.dispose();
      goldDotTex.dispose();
      envRT.dispose();
      cardBodyGeo.dispose();
      faceGeo.dispose();
      cupGeo.dispose();
      rimGeo.dispose();
      handleGeo.dispose();
      teaGeo.dispose();
      saucerGeo.dispose();
      saucerRimGeo.dispose();
      leafGeo.dispose();
      particleGeo.dispose();
      orbitRingGeo.dispose();
      goldEdgeMat.dispose();
      frontMat.dispose();
      backMat.dispose();
      porcelainMat.dispose();
      rimGoldMat.dispose();
      teaMat.dispose();
      leafMatDark.dispose();
      leafMatGold.dispose();
      haloMat.dispose();
      particleMat.dispose();
      orbitRingMat.dispose();
      steamSprites.forEach((s) => s.material.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [fallback]);

  if (fallback) {
    return (
      <div className={`relative flex items-center justify-center ${className}`}>
        <div className="teapass-card-gradient w-full max-w-[420px] aspect-[1.58/1] rounded-3xl p-7 border border-[#D6B46A]/45 text-[#F5F0E6] flex flex-col justify-between shadow-2xl">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[11px] font-bold tracking-[0.22em] text-[#D6B46A] uppercase">Signature Membership</p>
              <h3 className="text-2xl font-extrabold gold-foil mt-1">TeaPass</h3>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#D6B46A]/15 border border-[#D6B46A]/40 text-[10px] font-mono text-[#F0DFB0]">
              ACTIVE
            </span>
          </div>
          <div>
            <p className="font-mono text-lg tracking-widest text-[#F5F0E6]/90">TP • 4892 • MUMB • 2026</p>
            <div className="flex justify-between text-xs mt-3 text-[#F5F0E6]/70">
              <span>Office Regular • 2 Cups/Day</span>
              <span className="text-[#D6B46A] font-bold">46 / 60 Left</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className={`relative w-full h-full select-none ${className}`}
      aria-label="Interactive 3D metallic TeaPass membership card with rising chai steam"
      role="img"
    />
  );
};
