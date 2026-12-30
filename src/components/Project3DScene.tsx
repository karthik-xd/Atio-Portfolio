'use client';

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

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

function addWireEdge(mesh: THREE.Mesh, color: number, opacity = 0.55) {
  const edges = new THREE.EdgesGeometry(mesh.geometry, 28);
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

  const anodizedMetal = new THREE.MeshStandardMaterial({
    color: 0x131926,
    metalness: 0.85,
    roughness: 0.32,
  });

  const brushedSteel = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.9,
    roughness: 0.25,
  });

  const glassPrimary = new THREE.MeshPhysicalMaterial({
    color: c1,
    emissive: c1,
    emissiveIntensity: 0.26,
    metalness: 0.15,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    transparent: true,
    opacity: 0.84,
  });

  const glowSecondary = new THREE.MeshStandardMaterial({
    color: c2,
    emissive: c2,
    emissiveIntensity: 0.55,
    metalness: 0.4,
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
    // 1. Aerodynamic Wind Tunnel Chamber (flared intake -> test section -> flared exhaust along X)
    const tunnelProfile = [
      new THREE.Vector2(0.86, -1.35),
      new THREE.Vector2(0.68, -0.75),
      new THREE.Vector2(0.66, 0.75),
      new THREE.Vector2(0.86, 1.35),
    ];
    const tunnelGeo = new THREE.LatheGeometry(tunnelProfile, 32);
    const tunnelMat = new THREE.MeshPhysicalMaterial({
      color: c1,
      emissive: c1,
      emissiveIntensity: 0.08,
      transparent: true,
      opacity: 0.14,
      roughness: 0.08,
      clearcoat: 1,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    const tunnelShell = new THREE.Mesh(tunnelGeo, tunnelMat);
    tunnelShell.rotation.z = Math.PI / 2;
    group.add(tunnelShell);

    // Intake & exhaust structural tunnel rings
    const ringOffsets: [number, number][] = [
      [-1.32, 0.86],
      [-0.74, 0.68],
      [0.74, 0.68],
      [1.32, 0.86],
    ];
    for (const [rx, rad] of ringOffsets) {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(rad, 0.022, 10, 36),
        Math.abs(rx) > 1 ? glassPrimary : brushedSteel
      );
      ring.rotation.y = Math.PI / 2;
      ring.position.x = rx;
      group.add(ring);
    }

    // Animated wind-tunnel airflow streaks passing around the bird
    const windStreaks: { mesh: THREE.Mesh; baseX: number; speed: number; y: number; z: number }[] = [];
    for (let i = 0; i < 10; i++) {
      const angle = (i / 10) * Math.PI * 2;
      const rad = 0.42 + (i % 3) * 0.11;
      const y = Math.sin(angle) * rad;
      const z = Math.cos(angle) * rad;
      const streak = new THREE.Mesh(
        new RoundedBoxGeometry(0.36, 0.014, 0.014, 1, 0.005),
        i % 2 === 0 ? glassPrimary : glowSecondary
      );
      streak.position.set(-1.1 + (i * 0.25), y, z);
      group.add(streak);
      windStreaks.push({ mesh: streak, baseX: -1.2 + i * 0.24, speed: 1.6 + (i % 3) * 0.45, y, z });
    }

    // 2. Sculpted 3D Bird inside the Wind Tunnel facing +X
    const bird = new THREE.Group();
    bird.position.set(-0.22, 0.02, 0);

    // Streamlined Lathe bird torso along X
    const torsoPts = [
      new THREE.Vector2(0.01, -0.34),
      new THREE.Vector2(0.07, -0.22),
      new THREE.Vector2(0.145, -0.04),
      new THREE.Vector2(0.155, 0.14),
      new THREE.Vector2(0.11, 0.28),
      new THREE.Vector2(0.02, 0.34),
    ];
    const torso = new THREE.Mesh(new THREE.LatheGeometry(torsoPts, 20), anodizedMetal);
    torso.rotation.z = -Math.PI / 2;
    addWireEdge(torso, c1.getHex(), 0.75);
    bird.add(torso);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.1, 16, 14), anodizedMetal);
    head.position.set(0.33, 0.08, 0);
    addWireEdge(head, c1.getHex(), 0.6);
    bird.add(head);

    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.042, 0.16, 12), glowSecondary);
    beak.rotation.z = -Math.PI / 2;
    beak.position.set(0.47, 0.075, 0);
    bird.add(beak);

    // Fanned tail feathers (ExtrudeGeometry)
    const tailShape = new THREE.Shape();
    tailShape.moveTo(0, -0.04);
    tailShape.lineTo(-0.28, -0.15);
    tailShape.lineTo(-0.32, 0);
    tailShape.lineTo(-0.28, 0.15);
    tailShape.lineTo(0, 0.04);
    tailShape.closePath();
    const tailGeo = new THREE.ExtrudeGeometry(tailShape, {
      depth: 0.018,
      bevelEnabled: true,
      bevelThickness: 0.006,
      bevelSize: 0.006,
      bevelSegments: 1,
    });
    tailGeo.center();
    const tail = new THREE.Mesh(tailGeo, glassPrimary);
    tail.rotation.x = Math.PI / 2;
    tail.rotation.y = 0.16;
    tail.position.set(-0.42, 0.03, 0);
    bird.add(tail);

    // Articulated swept airfoil wings (ExtrudeGeometry)
    const wingShape = new THREE.Shape();
    wingShape.moveTo(-0.12, 0);
    wingShape.lineTo(0.14, 0.02);
    wingShape.quadraticCurveTo(0.08, 0.42, -0.16, 0.64);
    wingShape.quadraticCurveTo(-0.26, 0.36, -0.12, 0);
    const wingGeo = new THREE.ExtrudeGeometry(wingShape, {
      depth: 0.022,
      bevelEnabled: true,
      bevelThickness: 0.007,
      bevelSize: 0.007,
      bevelSegments: 2,
    });

    const leftWingPivot = new THREE.Group();
    leftWingPivot.position.set(0.04, 0.06, -0.12);
    const leftWing = new THREE.Mesh(wingGeo, glassPrimary);
    leftWing.rotation.x = -Math.PI / 2;
    addWireEdge(leftWing, 0xffffff, 0.4);
    leftWingPivot.add(leftWing);
    bird.add(leftWingPivot);

    const rightWingPivot = new THREE.Group();
    rightWingPivot.position.set(0.04, 0.06, 0.12);
    const rightWing = new THREE.Mesh(wingGeo, glassPrimary);
    rightWing.rotation.x = Math.PI / 2;
    addWireEdge(rightWing, 0xffffff, 0.4);
    rightWingPivot.add(rightWing);
    bird.add(rightWingPivot);

    // Detection bounding box reticle around the bird
    const detectBox = new THREE.LineSegments(
      new THREE.EdgesGeometry(new THREE.BoxGeometry(0.95, 0.56, 0.95)),
      new THREE.LineBasicMaterial({ color: c2.getHex(), transparent: true, opacity: 0.55 })
    );
    bird.add(detectBox);
    group.add(bird);

    // 3. Real-Time Predicted Trajectory Line extending forward out of the wind tunnel
    const predCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.28, 0.08, 0),
      new THREE.Vector3(0.68, 0.2, 0.12),
      new THREE.Vector3(1.12, 0.42, 0.05),
      new THREE.Vector3(1.52, 0.72, -0.18),
    ]);
    const predLine = new THREE.Mesh(
      new THREE.TubeGeometry(predCurve, 44, 0.022, 8, false),
      glowAccent
    );
    group.add(predLine);

    // Predicted waypoint nodes & moving forecast pulse along the prediction curve
    [0.33, 0.66, 1.0].forEach((u, idx) => {
      const node = new THREE.Mesh(
        new THREE.SphereGeometry(idx === 2 ? 0.095 : 0.052, 14, 14),
        idx === 2 ? glowSecondary : glowAccent
      );
      node.position.copy(predCurve.getPoint(u));
      group.add(node);
    });

    const forecastPulse = new THREE.Mesh(new THREE.SphereGeometry(0.065, 14, 14), glassPrimary);
    group.add(forecastPulse);

    return (t: number) => {
      const flap = Math.sin(t * 7.2) * 0.52;
      leftWingPivot.rotation.x = flap;
      rightWingPivot.rotation.x = -flap;
      bird.position.y = 0.02 + Math.sin(t * 3.6) * 0.05;
      bird.rotation.z = Math.sin(t * 2.0) * 0.05;

      // Streamlines rushing right-to-left (-X) inside the wind tunnel
      for (const s of windStreaks) {
        const travel = ((s.baseX - t * s.speed + 1.35) % 2.7 + 2.7) % 2.7 - 1.35;
        s.mesh.position.x = -travel;
      }

      forecastPulse.position.copy(predCurve.getPoint((t * 0.65) % 1));
    };
  }

  if (kind === 'angel') {
    // Lathe stepped cyber-tunnel nozzle + hexagonal firewall rings + animated packet stream
    const lathePts = [
      new THREE.Vector2(0.45, -1.05),
      new THREE.Vector2(0.62, -1.05),
      new THREE.Vector2(0.54, -0.45),
      new THREE.Vector2(0.5, 0.45),
      new THREE.Vector2(0.62, 1.05),
      new THREE.Vector2(0.45, 1.05),
      new THREE.Vector2(0.42, 0.45),
      new THREE.Vector2(0.42, -0.45),
    ];
    const tunnelMesh = new THREE.Mesh(
      new THREE.LatheGeometry(lathePts, 28),
      new THREE.MeshPhysicalMaterial({
        color: c1,
        emissive: c1,
        emissiveIntensity: 0.14,
        transparent: true,
        opacity: 0.25,
        roughness: 0.1,
        clearcoat: 1,
        side: THREE.DoubleSide,
      })
    );
    tunnelMesh.rotation.z = Math.PI / 2;
    group.add(tunnelMesh);

    const shields: THREE.Mesh[] = [];
    for (let i = -2; i <= 2; i++) {
      const hexRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.72 + Math.abs(i) * 0.07, 0.038, 8, 6),
        i === 0 ? glowAccent : i % 2 === 0 ? glassPrimary : glowSecondary
      );
      hexRing.rotation.y = Math.PI / 2;
      hexRing.position.x = i * 0.42;
      group.add(hexRing);
      shields.push(hexRing);
    }

    const packets = [-0.6, 0, 0.6].map((_, idx) => {
      const p = new THREE.Mesh(
        new RoundedBoxGeometry(0.24, 0.12, 0.12, 2, 0.03),
        idx === 1 ? glowAccent : glowSecondary
      );
      group.add(p);
      return p;
    });

    return (t: number) => {
      packets.forEach((p, idx) => {
        const phase = ((t * 0.75 + idx * 0.33) % 1) * 2.2 - 1.1;
        p.position.x = phase;
        p.rotation.x = t * 2 + idx;
      });
      shields.forEach((s, i) => {
        s.rotation.x = t * (0.45 + i * 0.12);
      });
    };
  }

  if (kind === 'backdoor') {
    // Machined beveled workstation display + stand + beveled Android phone + relay beam
    const monitorGroup = new THREE.Group();
    monitorGroup.position.set(-0.62, 0.16, -0.15);
    const frame = new THREE.Mesh(new RoundedBoxGeometry(1.12, 0.74, 0.08, 3, 0.025), anodizedMetal);
    addWireEdge(frame, c1.getHex(), 0.8);
    const display = new THREE.Mesh(new RoundedBoxGeometry(0.98, 0.6, 0.02, 2, 0.01), glassPrimary);
    display.position.z = 0.04;
    const neck = new THREE.Mesh(new RoundedBoxGeometry(0.12, 0.34, 0.08, 2, 0.02), brushedSteel);
    neck.position.set(0, -0.48, -0.02);
    const base = new THREE.Mesh(new RoundedBoxGeometry(0.56, 0.04, 0.32, 2, 0.015), anodizedMetal);
    base.position.set(0, -0.65, 0.04);
    monitorGroup.add(frame, display, neck, base);
    group.add(monitorGroup);

    const phoneGroup = new THREE.Group();
    phoneGroup.position.set(0.76, -0.1, 0.25);
    phoneGroup.rotation.y = -0.38;
    const phoneBody = new THREE.Mesh(new RoundedBoxGeometry(0.44, 0.86, 0.06, 3, 0.03), anodizedMetal);
    addWireEdge(phoneBody, c2.getHex(), 0.85);
    const phoneScreen = new THREE.Mesh(new RoundedBoxGeometry(0.37, 0.76, 0.015, 2, 0.02), glowSecondary);
    phoneScreen.position.z = 0.03;
    phoneGroup.add(phoneBody, phoneScreen);
    group.add(phoneGroup);

    const relayCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.35, 0.18, -0.05),
      new THREE.Vector3(0.12, 0.72, 0.35),
      new THREE.Vector3(0.68, -0.02, 0.28),
    ]);
    const relayTube = new THREE.Mesh(new THREE.TubeGeometry(relayCurve, 36, 0.026, 8, false), glowAccent);
    group.add(relayTube);

    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.085, 16, 16), glowSecondary);
    group.add(orb);

    return (t: number) => {
      orb.position.copy(relayCurve.getPoint((t * 0.55) % 1));
    };
  }

  if (kind === 'streamfetch') {
    // Beveled media block + dual Extrude wedge slicer blades + glowing waveform ribbon
    const mediaCore = new THREE.Mesh(new RoundedBoxGeometry(1.18, 0.68, 0.68, 4, 0.06), anodizedMetal);
    addWireEdge(mediaCore, c1.getHex(), 0.85);
    group.add(mediaCore);

    const wedgeShape = new THREE.Shape();
    wedgeShape.moveTo(-0.55, -0.58);
    wedgeShape.lineTo(0.55, -0.58);
    wedgeShape.lineTo(0.55, 0.58);
    wedgeShape.lineTo(-0.55, 0.58);
    wedgeShape.closePath();

    const sliceGeo = new THREE.ExtrudeGeometry(wedgeShape, {
      depth: 0.035,
      bevelEnabled: true,
      bevelThickness: 0.015,
      bevelSize: 0.015,
      bevelSegments: 2,
    });
    sliceGeo.center();

    const sliceL = new THREE.Mesh(sliceGeo, glassPrimary);
    sliceL.rotation.y = Math.PI / 2;
    sliceL.position.x = -0.34;
    const sliceR = new THREE.Mesh(sliceGeo, glowAccent);
    sliceR.rotation.y = Math.PI / 2;
    sliceR.position.x = 0.34;
    group.add(sliceL, sliceR);

    const wavePts: THREE.Vector3[] = [];
    for (let i = 0; i <= 24; i++) {
      const p = i / 24;
      const a = p * Math.PI * 2;
      wavePts.push(new THREE.Vector3(Math.cos(a) * 1.15, Math.sin(a * 3) * 0.16, Math.sin(a) * 1.15));
    }
    const waveTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(wavePts, true), 64, 0.025, 8, true),
      glowSecondary
    );
    group.add(waveTube);

    return (t: number) => {
      sliceL.position.x = -0.3 - Math.sin(t * 2.1) * 0.14;
      sliceR.position.x = 0.3 + Math.sin(t * 2.1) * 0.14;
      waveTube.rotation.y = t * 0.6;
    };
  }

  if (kind === 'ztockza') {
    // Machined terminal plinth + 5 beveled RoundedBox candlesticks + smooth trend spline
    const plinth = new THREE.Mesh(new RoundedBoxGeometry(2.35, 0.09, 1.05, 3, 0.03), anodizedMetal);
    plinth.position.y = -0.72;
    addWireEdge(plinth, c1.getHex(), 0.65);
    group.add(plinth);

    const heights = [0.58, 0.92, 0.72, 1.24, 1.48];
    const bars: THREE.Mesh[] = [];
    const trendPts: THREE.Vector3[] = [];
    heights.forEach((h, i) => {
      const x = (i - 2) * 0.44;
      const z = Math.sin(i * 0.9) * 0.12;
      const mat = i === 4 ? glowAccent : i % 2 === 0 ? glassPrimary : glowSecondary;
      const bar = new THREE.Mesh(new RoundedBoxGeometry(0.24, h, 0.24, 3, 0.03), mat);
      bar.position.set(x, h / 2 - 0.68, z);
      group.add(bar);
      bars.push(bar);

      const wick = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, h + 0.32, 8), brushedSteel);
      wick.position.set(x, h / 2 - 0.64, z);
      group.add(wick);

      trendPts.push(new THREE.Vector3(x, h - 0.56, z + 0.24));
    });

    const trendTube = new THREE.Mesh(
      new THREE.TubeGeometry(new THREE.CatmullRomCurve3(trendPts), 32, 0.025, 8, false),
      glowSecondary
    );
    group.add(trendTube);

    return (t: number) => {
      bars.forEach((b, i) => {
        b.scale.y = 1 + Math.sin(t * 2.4 + i * 0.8) * 0.1;
      });
    };
  }

  if (kind === 'minecraft') {
    // Beveled glass voxel shell + inner rotating icosahedron brain + orbiting neuron spheres
    const outer = new THREE.Mesh(
      new RoundedBoxGeometry(1.24, 1.24, 1.24, 4, 0.08),
      new THREE.MeshPhysicalMaterial({
        color: c1,
        transparent: true,
        opacity: 0.2,
        roughness: 0.08,
        clearcoat: 1,
      })
    );
    addWireEdge(outer, c1.getHex(), 0.9);
    group.add(outer);

    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.42, 1), glowAccent);
    addWireEdge(core, c2.getHex(), 0.65);
    group.add(core);

    const neurons: THREE.Mesh[] = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      const n = new THREE.Mesh(new THREE.SphereGeometry(0.075, 14, 14), glowSecondary);
      n.position.set(Math.cos(a) * 0.95, Math.sin(a * 2) * 0.35, Math.sin(a) * 0.95);
      group.add(n);
      neurons.push(n);
    }

    return (t: number) => {
      core.rotation.y = -t * 1.4;
      core.rotation.x = t * 0.9;
      neurons.forEach((n, i) => {
        const a = t * 0.9 + (i / 6) * Math.PI * 2;
        n.position.set(Math.cos(a) * 0.95, Math.sin(a * 2 + t) * 0.35, Math.sin(a) * 0.95);
      });
    };
  }

  if (kind === 'skullbeat') {
    // Turned Lathe speaker cone + machined bezel + pulsing bass dome + 12 radial equalizer bars
    const conePts = [
      new THREE.Vector2(0.01, -0.18),
      new THREE.Vector2(0.24, -0.18),
      new THREE.Vector2(0.68, 0.22),
      new THREE.Vector2(0.76, 0.22),
      new THREE.Vector2(0.76, 0.14),
      new THREE.Vector2(0.28, -0.24),
    ];
    const speakerCone = new THREE.Mesh(new THREE.LatheGeometry(conePts, 32), anodizedMetal);
    addWireEdge(speakerCone, c1.getHex(), 0.45);
    group.add(speakerCone);

    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.28, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), glowAccent);
    dome.position.y = -0.12;
    group.add(dome);

    const eqBars: THREE.Mesh[] = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const bar = new THREE.Mesh(
        new RoundedBoxGeometry(0.11, 0.45, 0.11, 2, 0.02),
        i % 2 === 0 ? glassPrimary : glowSecondary
      );
      bar.position.set(Math.cos(a) * 1.08, 0, Math.sin(a) * 1.08);
      bar.lookAt(0, 0, 0);
      group.add(bar);
      eqBars.push(bar);
    }

    return (t: number) => {
      const beat = 1 + Math.abs(Math.sin(t * 3.8)) * 0.22;
      dome.scale.set(beat, beat, beat);
      eqBars.forEach((b, i) => {
        b.scale.y = 0.45 + Math.abs(Math.sin(t * 4.2 + i * 0.55)) * 1.25;
      });
    };
  }

  const knot = new THREE.Mesh(new THREE.TorusKnotGeometry(0.65, 0.2, 84, 16), glassPrimary);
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
    renderer.toneMappingExposure = 1.18;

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
    camera.position.set(0, 0.55, 3.9);
    camera.lookAt(0, 0, 0);
    renderer.setSize(width, height, false);

    scene.add(new THREE.HemisphereLight(0xdbeafe, 0x090b12, 1.2));
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.5);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(new THREE.Color(primaryHex), 38, 14);
    rimLight.position.set(-2.5, 1.8, -2);
    scene.add(rimLight);

    const warmFill = new THREE.PointLight(new THREE.Color(accentHex), 30, 14);
    warmFill.position.set(2.4, -1.5, 2.2);
    scene.add(warmFill);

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
