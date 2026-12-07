import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function createSpineTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 1536;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#13151d';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = 'rgba(244,242,237,0.03)';
  for (let x = 0; x < canvas.width; x += 6) {
    ctx.fillRect(x, 0, 2, canvas.height);
  }

  ctx.fillStyle = '#d8b473';
  ctx.fillRect(0, 96, canvas.width, 8);
  ctx.fillRect(0, 114, canvas.width, 3);
  ctx.fillRect(0, canvas.height - 118, canvas.width, 3);
  ctx.fillRect(0, canvas.height - 104, canvas.width, 8);

  ctx.save();
  ctx.translate(canvas.width / 2, canvas.height / 2);
  ctx.rotate(Math.PI / 2);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  ctx.fillStyle = '#f4f2ed';
  ctx.font = '600 42px sans-serif';
  ctx.fillText('GET OFF THE HAMSTER-WHEEL', -80, -4);

  ctx.fillStyle = '#d8b473';
  ctx.font = '500 24px sans-serif';
  ctx.fillText('CHARLES W. GRAGG', 430, -4);
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createBackCoverTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1536;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#13151d';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = 'rgba(216, 180, 115, 0.34)';
  ctx.lineWidth = 3;
  ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

  ctx.fillStyle = '#d8b473';
  ctx.font = '500 24px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('3x Amazon Bestseller · Healthcare & Benefits', 110, 165);
  ctx.fillRect(110, 195, 140, 3);

  ctx.fillStyle = '#f4f2ed';
  ctx.font = '500 50px sans-serif';
  const quoteLines = [
    '“Stop renting your',
    'health insurance.',
    'Buy it, own it, and',
    'run it like any other',
    'segment of your',
    'business.”'
  ];
  quoteLines.forEach((line, idx) => {
    ctx.fillText(line, 110, 320 + idx * 72);
  });

  ctx.fillStyle = '#b4b8c8';
  ctx.font = '400 28px sans-serif';
  const bodyLines = [
    'Drawing on 45+ years across self-funded',
    'plans, third-party administration, and',
    'stop-loss strategy, Charles W. Gragg',
    'gives CEOs, CFOs, and HR leaders a',
    'clear blueprint to cut healthcare spend',
    'without cutting employee benefits.'
  ];
  bodyLines.forEach((line, idx) => {
    ctx.fillText(line, 110, 825 + idx * 46);
  });

  ctx.fillStyle = '#d8b473';
  ctx.font = '500 24px sans-serif';
  ctx.fillText('Charles W. Gragg, CEBS, REBC, RHU', 110, 1230);

  ctx.fillStyle = '#9ea4b8';
  ctx.font = '400 22px sans-serif';
  ctx.fillText('Health Insurance · Risk Management · HR', 110, 1272);

  ctx.fillStyle = '#f4f2ed';
  ctx.fillRect(720, 1320, 190, 105);
  ctx.fillStyle = '#13151d';
  for (let i = 0; i < 28; i++) {
    const w = i % 3 === 0 ? 4 : 2;
    ctx.fillRect(738 + i * 5.6, 1336, w, 64);
  }
  ctx.font = '500 14px monospace';
  ctx.fillText('ISBN  B0F1FB3XGQ', 742, 1414);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createPagesTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.fillStyle = '#efeae0';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  for (let x = 0; x < canvas.width; x += 6) {
    ctx.fillStyle = x % 12 === 0 ? 'rgba(20, 22, 32, 0.08)' : 'rgba(20, 22, 32, 0.03)';
    ctx.fillRect(x, 0, 2, canvas.height);
  }

  const grad = ctx.createLinearGradient(0, 0, canvas.width, 0);
  grad.addColorStop(0, 'rgba(14, 16, 24, 0.24)');
  grad.addColorStop(0.14, 'rgba(14, 16, 24, 0.02)');
  grad.addColorStop(0.86, 'rgba(14, 16, 24, 0.02)');
  grad.addColorStop(1, 'rgba(14, 16, 24, 0.24)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function initBookDiorama() {
  const section = document.getElementById('book-diorama');
  const portal = document.getElementById('book-portal');
  const stage = document.getElementById('book-stage');
  const fallback = document.getElementById('book-fallback');
  const beats = Array.from(document.querySelectorAll('[data-book-beat]'));

  if (!section || !stage) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    section.classList.add('is-static');
    if (fallback) fallback.hidden = false;
    return;
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
      depth: true
    });
  } catch {
    section.classList.add('is-static');
    if (fallback) fallback.hidden = false;
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  stage.appendChild(renderer.domElement);

  const scene = new THREE.Scene();

  // Tight frustum eliminates depth-buffer precision flicker
  const camera = new THREE.PerspectiveCamera(34, 1, 2.0, 26.0);
  camera.position.set(0, 0.05, 10.6);

  const ambientLight = new THREE.AmbientLight(0xdce2f4, 0.94);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xfff9f0, 1.55);
  keyLight.position.set(4.5, 5.5, 7.0);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xd8b473, 1.42);
  rimLight.position.set(-5.5, 2.5, -4.5);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0x88b4d0, 0.65);
  fillLight.position.set(-4.5, -2.5, 4.5);
  scene.add(fillLight);

  const dioramaGroup = new THREE.Group();
  scene.add(dioramaGroup);

  const ringGeo = new THREE.TorusGeometry(2.35, 0.011, 16, 120);
  const ringMat = new THREE.MeshStandardMaterial({
    color: 0xd8b473,
    metalness: 0.72,
    roughness: 0.26,
    transparent: true,
    opacity: 0.48,
    depthWrite: false
  });
  const orbitRing = new THREE.Mesh(ringGeo, ringMat);
  orbitRing.rotation.x = Math.PI / 2.15;
  orbitRing.position.y = -2.1;
  dioramaGroup.add(orbitRing);

  const outerRingGeo = new THREE.TorusGeometry(2.8, 0.006, 12, 120);
  const outerRingMat = new THREE.MeshBasicMaterial({
    color: 0xa4acc0,
    transparent: true,
    opacity: 0.18,
    depthWrite: false
  });
  const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
  outerRing.rotation.x = Math.PI / 2.15;
  outerRing.position.y = -2.14;
  dioramaGroup.add(outerRing);

  const bookGroup = new THREE.Group();
  dioramaGroup.add(bookGroup);

  // Non-overlapping hardcover geometry (zero coplanar faces -> zero Z-fighting flicker)
  const boardW = 2.46;
  const boardH = 3.7;
  const boardT = 0.056;
  const pageW = 2.34;
  const pageH = 3.54;
  const pageD = 0.34;
  const gap = 0.008;
  const spineT = 0.064;

  let needsImmediateRender = true;
  const loader = new THREE.TextureLoader();
  const frontTex = loader.load('/assets/book-cover.jpg', () => {
    needsImmediateRender = true;
  });
  frontTex.colorSpace = THREE.SRGBColorSpace;
  frontTex.anisotropy = 8;
  frontTex.generateMipmaps = true;
  frontTex.minFilter = THREE.LinearMipmapLinearFilter;

  const spineTex = createSpineTexture();
  const backTex = createBackCoverTexture();
  const pagesTex = createPagesTexture();

  const boardMat = new THREE.MeshStandardMaterial({
    color: 0x13151d,
    roughness: 0.56,
    metalness: 0.08
  });

  const frontCoverMat = new THREE.MeshStandardMaterial({
    map: frontTex,
    roughness: 0.34,
    metalness: 0.04,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });

  const backCoverMat = new THREE.MeshStandardMaterial({
    map: backTex,
    roughness: 0.44,
    metalness: 0.08,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1
  });

  const spineMat = new THREE.MeshStandardMaterial({
    map: spineTex,
    roughness: 0.46,
    metalness: 0.1,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2
  });

  const pagesMat = new THREE.MeshStandardMaterial({
    map: pagesTex,
    roughness: 0.88,
    metalness: 0.0
  });

  const frontBoard = new THREE.Mesh(new THREE.BoxGeometry(boardW, boardH, boardT), [
    boardMat,
    boardMat,
    boardMat,
    boardMat,
    frontCoverMat,
    boardMat
  ]);
  frontBoard.position.z = pageD / 2 + gap + boardT / 2;
  bookGroup.add(frontBoard);

  const backBoard = new THREE.Mesh(new THREE.BoxGeometry(boardW, boardH, boardT), [
    boardMat,
    boardMat,
    boardMat,
    boardMat,
    boardMat,
    backCoverMat
  ]);
  backBoard.position.z = -(pageD / 2 + gap + boardT / 2);
  bookGroup.add(backBoard);

  const spineDepth = pageD + (gap + boardT) * 2 + 0.004;
  const spineMesh = new THREE.Mesh(new THREE.BoxGeometry(spineT, boardH - 0.004, spineDepth), [
    boardMat,
    spineMat,
    boardMat,
    boardMat,
    boardMat,
    boardMat
  ]);
  spineMesh.position.x = -boardW / 2 - spineT / 2;
  bookGroup.add(spineMesh);

  const pageBlock = new THREE.Mesh(new THREE.BoxGeometry(pageW, pageH, pageD), [
    pagesMat,
    boardMat,
    pagesMat,
    pagesMat,
    boardMat,
    boardMat
  ]);
  pageBlock.position.x = -0.02;
  bookGroup.add(pageBlock);

  const target = {
    posX: -1.15,
    posY: -0.65,
    scale: 0.88,
    rotY: -0.95,
    rotX: 0.22,
    rotZ: -0.07,
    camZ: 10.6,
    ringRot: 0,
    ringScale: 0.78
  };

  const current = { ...target };

  const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
  section.addEventListener('pointermove', (e) => {
    const rect = section.getBoundingClientRect();
    pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  });

  section.addEventListener('pointerleave', () => {
    pointer.targetX = 0;
    pointer.targetY = 0;
  });

  function resize() {
    const w = stage.clientWidth || window.innerWidth;
    const h = stage.clientHeight || window.innerHeight;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.fov = w < 640 ? 48 : w < 900 ? 40 : 34;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    needsImmediateRender = true;
  }
  resize();
  window.addEventListener('resize', resize);

  let activeBeat = -1;
  function setActiveBeat(p) {
    const idx = p < 0.56 ? 0 : p < 0.8 ? 1 : 2;
    if (idx === activeBeat) return;
    activeBeat = idx;
    beats.forEach((b, i) => {
      b.classList.toggle('is-active', i === idx);
    });
  }
  setActiveBeat(0);

  // Non-conflicting expanding portal (exit uses immediateRender: false)
  if (portal) {
    gsap.fromTo(
      portal,
      {
        clipPath: 'inset(6% 7% 0% 7% round 32px)',
        y: 28
      },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        y: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top 95%',
          end: 'top 14%',
          scrub: true
        }
      }
    );

    gsap.to(portal, {
      clipPath: 'inset(0% 7% 6% 7% round 32px)',
      ease: 'none',
      immediateRender: false,
      scrollTrigger: {
        trigger: section,
        start: 'bottom 95%',
        end: 'bottom 15%',
        scrub: true
      }
    });
  }

  // Fluid 3-Act choreography
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: section,
      start: 'top 82%',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        setActiveBeat(self.progress);
      }
    }
  });

  tl.to(
    target,
    {
      posX: 0,
      posY: 0.02,
      scale: 1.0,
      rotY: -0.14,
      rotX: 0.04,
      rotZ: 0,
      camZ: 7.25,
      ringScale: 1.0,
      ringRot: Math.PI * 0.32,
      duration: 0.3,
      ease: 'power2.out'
    },
    0
  )
    .to(
      target,
      {
        rotY: 0.08,
        camZ: 7.1,
        duration: 0.14,
        ease: 'none'
      },
      0.3
    )
    .to(
      target,
      {
        rotY: Math.PI * 0.98,
        rotX: -0.05,
        rotZ: 0.05,
        camZ: 7.5,
        ringRot: Math.PI * 1.02,
        duration: 0.32,
        ease: 'power1.inOut'
      },
      0.44
    )
    .to(
      target,
      {
        posX: 0.22,
        posY: 0.08,
        rotY: Math.PI * 2 - 0.22,
        rotX: 0.06,
        rotZ: -0.02,
        camZ: 8.4,
        ringScale: 0.9,
        ringRot: Math.PI * 1.6,
        duration: 0.24,
        ease: 'power1.inOut'
      },
      0.76
    );

  let lastTime = performance.now();
  let elapsed = 0;
  let isVisible = true;

  if ('IntersectionObserver' in window) {
    const visObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          isVisible = entry.isIntersecting;
        });
      },
      { rootMargin: '400px 0px' }
    );
    visObs.observe(section);
  }

  function tick(now) {
    window.requestAnimationFrame(tick);

    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    if (!isVisible && !needsImmediateRender) return;
    needsImmediateRender = false;
    elapsed += dt;

    const k = 1 - Math.exp(-7.5 * dt);
    const kp = 1 - Math.exp(-5.0 * dt);

    current.posX += (target.posX - current.posX) * k;
    current.posY += (target.posY - current.posY) * k;
    current.scale += (target.scale - current.scale) * k;
    current.rotY += (target.rotY - current.rotY) * k;
    current.rotX += (target.rotX - current.rotX) * k;
    current.rotZ += (target.rotZ - current.rotZ) * k;
    current.camZ += (target.camZ - current.camZ) * k;
    current.ringRot += (target.ringRot - current.ringRot) * k;
    current.ringScale += (target.ringScale - current.ringScale) * k;

    pointer.x += (pointer.targetX - pointer.x) * kp;
    pointer.y += (pointer.targetY - pointer.y) * kp;

    const floatY = Math.sin(elapsed * 1.15) * 0.06;
    const floatTilt = Math.cos(elapsed * 0.85) * 0.014;

    dioramaGroup.scale.setScalar(current.scale);
    bookGroup.position.x = current.posX;
    bookGroup.position.y = current.posY + floatY;
    bookGroup.rotation.y = current.rotY + pointer.x * 0.12;
    bookGroup.rotation.x = current.rotX + pointer.y * 0.08 + floatTilt;
    bookGroup.rotation.z = current.rotZ;

    orbitRing.scale.setScalar(current.ringScale);
    outerRing.scale.setScalar(current.ringScale);
    orbitRing.rotation.z = current.ringRot + elapsed * 0.06;
    outerRing.rotation.z = -current.ringRot * 0.6 - elapsed * 0.035;

    camera.position.z = current.camZ;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
  }

  window.requestAnimationFrame(tick);
}
