'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';

type SceneKind =
  | 'birdpath'
  | 'angel'
  | 'backdoor'
  | 'streamfetch'
  | 'ztockza'
  | 'minecraft'
  | 'skullbeat'
  | 'core';

function detectSceneKind(title: string, category: string): SceneKind {
  const s = `${title} ${category}`.toLowerCase();
  if (s.includes('birdpath') || s.includes('vision') || s.includes('drone')) return 'birdpath';
  if (s.includes('angel') || s.includes('windivert') || s.includes('tunnel') || s.includes('security')) return 'angel';
  if (s.includes('backdoor') || s.includes('remote') || s.includes('mobile')) return 'backdoor';
  if (s.includes('streamfetch') || s.includes('directx') || s.includes('c++')) return 'streamfetch';
  if (s.includes('ztockza') || s.includes('quant') || s.includes('typescript')) return 'ztockza';
  if (s.includes('minecraft') || s.includes('neuro') || s.includes('agent')) return 'minecraft';
  if (s.includes('skullbeat') || s.includes('audio') || s.includes('fastapi')) return 'skullbeat';
  return 'core';
}

function addWireEdge(mesh: THREE.Mesh, color: number, opacity = 0.65) {
  const edges = new THREE.EdgesGeometry(mesh.geometry);
  const line = new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  );
  mesh.add(line);
}

function populateSceneGroup(
  group: THREE.Group,
  kind: SceneKind,
  primaryHex: string,
  secondaryHex: string,
  accentHex: string
): ((t: number) => void) | null {
  const c1 = new THREE.Color(primaryHex);
  const c2 = new THREE.Color(secondaryHex);
  const c3 = new THREE.Color(accentHex);

  const metalDark = new THREE.MeshStandardMaterial({
    color: 0x111726,
    metalness: 0.78,
    roughness: 0.28,
  });

  const glassPrimary = new THREE.MeshPhysicalMaterial({
    color: c1,
    emissive: c1,
    emissiveIntensity: 0.28,
    metalness: 0.2,
    roughness: 0.15,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    transparent: true,
    opacity: 0.85,
  });

  const glowSecondary = new THREE.MeshStandardMaterial({
    color: c2,
    emissive: c2,
    emissiveIntensity: 0.55,
    metalness: 0.35,
    roughness: 0.22,
  });

  const glowAccent = new THREE.MeshStandardMaterial({
    color: c3,
    emissive: c3,
    emissiveIntensity: 0.55,
    metalness: 0.35,
    roughness: 0.22,
  });

  if (kind === 'birdpath') {
    // Sleek 3D drone chassis + spinning rotors + glowing flight trajectory TubeGeometry
    const hull = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), metalDark);
    hull.scale.set(1.4, 0.35, 0.95);
    addWireEdge(hull, c1.getHex(), 0.9);
    group.add(hull);

    const rotors: THREE.Mesh[] = [];
    const offsets: [number, number][] = [
      [-0.72, -0.58],
      [0.72, -0.58],
      [-0.72, 0.58],
      [0.72, 0.58],
    ];
    for (const [ox, oz] of offsets) {
      const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.92, 8), metalDark);
      arm.position.set(ox * 0.5, 0, oz * 0.5);
      arm.rotation.z = Math.PI / 2;
      arm.rotation.y = Math.atan2(oz, ox);
      group.add(arm);

      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.025, 10, 24), glowSecondary);
      ring.rotation.x = Math.PI / 2;
      ring.position.set(ox, 0.06, oz);
      group.add(ring);
      rotors.push(ring);
    }

    const curvePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const p = i / 24;
      const a = p * Math.PI * 2.5 - Math.PI;
      curvePts.push(new THREE.Vector3(Math.cos(a) * 1.15, (p - 0.5) * 1.2, Math.sin(a) * 1.15));
    }
    const curve = new THREE.CatmullRomCurve3(curvePts);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 48, 0.03, 8, false), glassPrimary);
    group.add(tube);

    const target = new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), glowAccent);
    target.position.copy(curvePts[20]);
    group.add(target);

    return (t: number) => {
      rotors.forEach((r, idx) => {
        r.rotation.z = t * (idx % 2 === 0 ? 6 : -6);
      });
      hull.position.y = Math.sin(t * 2.2) * 0.08;
    };
  }

  if (kind === 'angel') {
    // 3D WinDivert packet desync rings + Wintun glass tunnel + animated packets
    const tunnel = new THREE.Mesh(
      new THREE.CylinderGeometry(0.55, 0.55, 2.0, 24, 1, true),
      new THREE.MeshPhysicalMaterial({
        color: c1,
        emissive: c1,
        emissiveIntensity: 0.12,
        transparent: true,
        opacity: 0.22,
        side: THREE.DoubleSide,
        roughness: 0.1,
      })
    );
    tunnel.rotation.z = Math.PI / 2;
    group.add(tunnel);

    const shields: THREE.Mesh[] = [];
    for (let i = -2; i <= 2; i++) {
      const torus = new THREE.Mesh(
        new THREE.TorusGeometry(0.68 + Math.abs(i) * 0.08, 0.035, 12, 32),
        i === 0 ? glowAccent : i % 2 === 0 ? glassPrimary : glowSecondary
      );
      torus.rotation.y = Math.PI / 2;
      torus.position.x = i * 0.42;
      group.add(torus);
      shields.push(torus);
    }

    const packet = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 0), glowSecondary);
    group.add(packet);

    return (t: number) => {
      packet.position.x = Math.sin(t * 2.4) * 1.05;
      packet.rotation.x = t * 2.5;
      packet.rotation.y = t * 3;
      shields.forEach((s, i) => {
        s.rotation.x = t * (0.6 + i * 0.15);
      });
    };
  }

  if (kind === 'backdoor') {
    // Desktop display mesh + Android phone mesh + glowing encrypted relay arc
    const monitor = new THREE.Mesh(new THREE.BoxGeometry(1.05, 0.72, 0.08), metalDark);
    monitor.position.set(-0.62, 0.12, -0.15);
    addWireEdge(monitor, c1.getHex(), 0.9);
    const screen = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.58), glassPrimary);
    screen.position.z = 0.045;
    monitor.add(screen);
    group.add(monitor);

    const phone = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.82, 0.07), metalDark);
    phone.position.set(0.76, -0.12, 0.25);
    phone.rotation.y = -0.35;
    addWireEdge(phone, c2.getHex(), 0.95);
    const pScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.7), glowSecondary);
    pScreen.position.z = 0.04;
    phone.add(pScreen);
    group.add(phone);

    const relayCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.45, 0.15, -0.05),
      new THREE.Vector3(0.1, 0.65, 0.35),
      new THREE.Vector3(0.68, -0.05, 0.28),
    ]);
    const relayTube = new THREE.Mesh(new THREE.TubeGeometry(relayCurve, 32, 0.028, 8, false), glowAccent);
    group.add(relayTube);

    const pulse = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 14), glowSecondary);
    group.add(pulse);

    return (t: number) => {
      const pt = relayCurve.getPoint((t * 0.55) % 1);
      pulse.position.copy(pt);
    };
  }

  if (kind === 'streamfetch') {
    // 3D DirectX 11 shaded core cube + dual glass slice planes + 4K orbit ring
    const core = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.74, 0.74), metalDark);
    addWireEdge(core, c1.getHex(), 0.95);
    group.add(core);

    const sliceGeo = new THREE.BoxGeometry(0.04, 1.18, 1.18);
    const sliceL = new THREE.Mesh(sliceGeo, glassPrimary);
    sliceL.position.x = -0.32;
    const sliceR = new THREE.Mesh(sliceGeo, glowAccent);
    sliceR.position.x = 0.32;
    group.add(sliceL, sliceR);

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.03, 12, 40), glowSecondary);
    ring.rotation.x = Math.PI / 2.4;
    group.add(ring);

    return (t: number) => {
      sliceL.position.x = -0.28 - Math.sin(t * 2) * 0.12;
      sliceR.position.x = 0.28 + Math.sin(t * 2) * 0.12;
      ring.rotation.z = t * 0.8;
    };
  }

  if (kind === 'ztockza') {
    // 3D volumetric quant candlestick bars + base grid + MCP ring
    const heights = [0.65, 1.05, 0.82, 1.38, 1.62];
    const bars: THREE.Mesh[] = [];
    heights.forEach((h, i) => {
      const mat = i % 2 === 0 ? glassPrimary : i === 4 ? glowAccent : glowSecondary;
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.24, h, 0.24), mat);
      bar.position.set((i - 2) * 0.42, h / 2 - 0.65, Math.sin(i) * 0.15);
      addWireEdge(bar, 0xffffff, 0.35);
      group.add(bar);
      bars.push(bar);
    });

    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.22, 0.028, 12, 42), glowSecondary);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.68;
    group.add(ring);

    return (t: number) => {
      bars.forEach((b, i) => {
        b.scale.y = 1 + Math.sin(t * 2.5 + i * 0.9) * 0.12;
      });
    };
  }

  if (kind === 'minecraft') {
    // Isometric shaded voxel shell + glowing inner neural core + synapse nodes
    const outer = new THREE.Mesh(
      new THREE.BoxGeometry(1.22, 1.22, 1.22),
      new THREE.MeshPhysicalMaterial({
        color: c1,
        transparent: true,
        opacity: 0.18,
        roughness: 0.1,
        clearcoat: 1.0,
      })
    );
    addWireEdge(outer, c1.getHex(), 0.95);
    group.add(outer);

    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.45, 1), glowAccent);
    addWireEdge(core, c2.getHex(), 0.7);
    group.add(core);

    return (t: number) => {
      core.rotation.y = -t * 1.4;
      core.rotation.x = t * 0.9;
      const s = 1 + Math.sin(t * 3) * 0.07;
      core.scale.set(s, s, s);
    };
  }

  if (kind === 'skullbeat') {
    // Pulsing 3D bass octahedron + 3 tilted frequency torus rings
    const bass = new THREE.Mesh(new THREE.OctahedronGeometry(0.55, 1), glowAccent);
    addWireEdge(bass, 0xffffff, 0.5);
    group.add(bass);

    const r1 = new THREE.Mesh(new THREE.TorusGeometry(0.92, 0.032, 14, 48), glassPrimary);
    const r2 = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.028, 14, 48), glowSecondary);
    const r3 = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.022, 14, 48), glassPrimary);
    r1.rotation.x = 0.8;
    r2.rotation.y = 0.9;
    r3.rotation.x = -0.7;
    group.add(r1, r2, r3);

    return (t: number) => {
      const beat = 1 + Math.abs(Math.sin(t * 3.8)) * 0.14;
      bass.scale.set(beat, beat, beat);
      r1.rotation.y = t * 1.1;
      r2.rotation.x = t * 0.85;
      r3.rotation.z = -t * 0.7;
    };
  }

  // Default: Faceted TorusKnot PBR sculpture
  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.65, 0.2, 80, 14), glassPrimary);
  addWireEdge(knot, c2.getHex(), 0.45);
  group.add(knot);
  return null;
}

export default function Project3DScene({
  title,
  category,
  tall = false,
}: {
  title: string;
  category: string;
  tall?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const styles = getComputedStyle(document.documentElement);
    const primaryHex = styles.getPropertyValue('--primary-color').trim() || '#00d5ff';
    const secondaryHex = styles.getPropertyValue('--secondary-color').trim() || '#fec87c';
    const accentHex = styles.getPropertyValue('--accent-color').trim() || '#ff7b00';

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const dom = renderer.domElement;
    dom.style.position = 'absolute';
    dom.style.inset = '0';
    dom.style.width = '100%';
    dom.style.height = '100%';
    dom.style.display = 'block';
    dom.style.touchAction = 'none';
    container.appendChild(dom);

    const scene = new THREE.Scene();

    const width = Math.max(1, container.clientWidth);
    const height = Math.max(1, container.clientHeight);
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.45, 3.85);
    camera.lookAt(0, 0, 0);
    renderer.setSize(width, height, false);

    // Three-point + hemisphere PBR lighting per threejs-lighting skill
    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x090b12, 1.1));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.4);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(new THREE.Color(primaryHex), 35, 12);
    rimLight.position.set(-2.5, 1.8, -2);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(new THREE.Color(accentHex), 28, 12);
    warmFill.position.set(2.4, -1.5, 2.2);
    scene.add(warmFill);

    // Ambient floating starfield
    const starCount = 48;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 6;
      starPos[i * 3 + 1] = (Math.random() - 0.5) * 4;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 4 - 0.6;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    const starMat = new THREE.PointsMaterial({
      color: new THREE.Color(primaryHex),
      size: 0.045,
      transparent: true,
      opacity: 0.7,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    const modelGroup = new THREE.Group();
    const kind = detectSceneKind(title, category);
    const tickModel = populateSceneGroup(modelGroup, kind, primaryHex, secondaryHex, accentHex);
    scene.add(modelGroup);

    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let hovered = false;
    let visible = true;

    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
      dom.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      modelGroup.rotation.y += (e.clientX - lastX) * 0.012;
      modelGroup.rotation.x += (e.clientY - lastY) * 0.012;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      dragging = false;
    };
    const onEnter = () => {
      hovered = true;
    };
    const onLeave = () => {
      hovered = false;
      dragging = false;
    };

    dom.addEventListener('pointerdown', onDown);
    dom.addEventListener('pointermove', onMove);
    dom.addEventListener('pointerup', onUp);
    dom.addEventListener('pointerenter', onEnter);
    dom.addEventListener('pointerleave', onLeave);

    const ro = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, Math.floor(entry.contentRect.width));
      const h = Math.max(1, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    });
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    const timer = new THREE.Timer();
    timer.connect(document);

    renderer.setAnimationLoop(() => {
      if (!visible) return;
      timer.update();
      const dt = Math.min(timer.getDelta(), 0.05);
      const elapsed = timer.getElapsed();

      if (!dragging) {
        modelGroup.rotation.y += dt * (hovered ? 1.15 : 0.45);
        modelGroup.rotation.x = 0.24 + Math.sin(elapsed * 0.7) * 0.1;
      }
      if (tickModel) tickModel(elapsed);

      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      timer.dispose();
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener('pointerdown', onDown);
      dom.removeEventListener('pointermove', onMove);
      dom.removeEventListener('pointerup', onUp);
      dom.removeEventListener('pointerenter', onEnter);
      dom.removeEventListener('pointerleave', onLeave);

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.LineSegments || obj instanceof THREE.Points) {
          obj.geometry?.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m) => m.dispose());
          } else {
            obj.material?.dispose();
          }
        }
      });

      renderer.dispose();
      renderer.forceContextLoss();
      if (dom.parentNode === container) {
        container.removeChild(dom);
      }
    };
  }, [title, category]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden border-b border-white/10 bg-[#05070e] cursor-grab active:cursor-grabbing ${
        tall ? 'h-64 md:h-full md:min-h-[320px] md:border-r md:border-b-0' : 'h-56'
      }`}
      aria-label={`Three.js interactive 3D model for ${title}`}
    >
      <div className="pointer-events-none absolute top-3 left-3 z-10 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-white/75 backdrop-blur-md">
        <span
          className="h-1.5 w-1.5 rounded-full"
          style={{ backgroundColor: 'var(--primary-color)' }}
        />
        Three.js 3D · Drag
      </div>
    </div>
  );
}
