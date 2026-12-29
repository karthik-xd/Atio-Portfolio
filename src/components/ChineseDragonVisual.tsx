'use client';

import { useEffect, useRef, useState } from 'react';

type Segment = {
  x: number;
  y: number;
  angle: number;
};

type Ember = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  gold: boolean;
};

const SEGMENT_COUNT = 56;
const SEGMENT_SPACING = 9.5;

export default function ChineseDragonVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const onToggle = () => setEnabled((prev) => !prev);
    window.addEventListener('toggle-dragon-visual', onToggle);
    return () => window.removeEventListener('toggle-dragon-visual', onToggle);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    // Read theme colors dynamically from CSS variables
    const styles = getComputedStyle(document.documentElement);
    const primaryColor = styles.getPropertyValue('--primary-color').trim() || '#00d5ff';
    const secondaryColor = styles.getPropertyValue('--secondary-color').trim() || '#fec87c';
    const accentColor = styles.getPropertyValue('--accent-color').trim() || '#ff7b00';

    // Initialize spine segments in a graceful curve
    const segments: Segment[] = Array.from({ length: SEGMENT_COUNT }, (_, i) => ({
      x: width * 0.65 - i * SEGMENT_SPACING,
      y: height * 0.35 + Math.sin(i * 0.25) * 35,
      angle: 0,
    }));

    const embers: Ember[] = [];
    let pointerActive = false;
    let pointerX = width * 0.68;
    let pointerY = height * 0.34;
    let lastPointerMove = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      pointerActive = true;
      lastPointerMove = performance.now();
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let time = 0;
    let headAngle = -0.2;
    let animId = 0;

    const spawnEmber = (x: number, y: number, gold: boolean) => {
      if (embers.length > 70) return;
      embers.push({
        x: x + (Math.random() - 0.5) * 14,
        y: y + (Math.random() - 0.5) * 14,
        vx: (Math.random() - 0.5) * 0.9,
        vy: -0.4 - Math.random() * 0.9,
        life: 0,
        maxLife: 45 + Math.random() * 45,
        size: 1.4 + Math.random() * 2.4,
        gold,
      });
    };

    const drawLeg = (
      seg: Segment,
      side: -1 | 1,
      bodyRadius: number,
      phase: number
    ) => {
      const perp = seg.angle + (Math.PI / 2) * side;
      const stride = Math.sin(phase) * 0.35;
      const hipX = seg.x + Math.cos(perp) * (bodyRadius * 0.7);
      const hipY = seg.y + Math.sin(perp) * (bodyRadius * 0.7);
      const kneeAngle = perp + stride * side - 0.4 * side;
      const kneeX = hipX + Math.cos(kneeAngle) * 18;
      const kneeY = hipY + Math.sin(kneeAngle) * 18;
      const footAngle = kneeAngle + 0.55 * side;
      const footX = kneeX + Math.cos(footAngle) * 15;
      const footY = kneeY + Math.sin(footAngle) * 15;

      ctx.save();
      ctx.strokeStyle = secondaryColor;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(hipX, hipY);
      ctx.lineTo(kneeX, kneeY);
      ctx.lineTo(footX, footY);
      ctx.stroke();

      // 4 Imperial Dragon Claws
      ctx.strokeStyle = primaryColor;
      ctx.lineWidth = 1.4;
      for (let c = -1.5; c <= 1.5; c += 1) {
        const clawAngle = footAngle + c * 0.32;
        ctx.beginPath();
        ctx.moveTo(footX, footY);
        ctx.lineTo(footX + Math.cos(clawAngle) * 7, footY + Math.sin(clawAngle) * 7);
        ctx.stroke();
      }
      ctx.restore();
    };

    const drawHead = (head: Segment, t: number) => {
      ctx.save();
      ctx.translate(head.x, head.y);
      ctx.rotate(head.angle);

      // Head aura
      const aura = ctx.createRadialGradient(4, 0, 4, 4, 0, 46);
      aura.addColorStop(0, `${primaryColor}55`);
      aura.addColorStop(0.55, `${accentColor}22`);
      aura.addColorStop(1, 'transparent');
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(4, 0, 46, 0, Math.PI * 2);
      ctx.fill();

      // Flowing twin whiskers (barbels)
      for (const side of [-1, 1] as const) {
        ctx.strokeStyle = secondaryColor;
        ctx.lineWidth = 1.7;
        ctx.beginPath();
        ctx.moveTo(18, side * 5);
        const wave1 = Math.sin(t * 3 + side) * 12;
        const wave2 = Math.cos(t * 2.4 + side) * 16;
        ctx.bezierCurveTo(
          28,
          side * 22 + wave1,
          -14,
          side * 38 + wave2,
          -44,
          side * 26 + wave1
        );
        ctx.stroke();
      }

      // Swept-back mane & antlers (Signature Chinese Loong horns)
      for (const side of [-1, 1] as const) {
        // Antler stem
        ctx.strokeStyle = secondaryColor;
        ctx.lineWidth = 2.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(-4, side * 8);
        ctx.quadraticCurveTo(-18, side * 24, -36, side * 28);
        ctx.stroke();

        // Antler fork 1
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(-16, side * 18);
        ctx.lineTo(-22, side * 30);
        ctx.stroke();

        // Antler fork 2
        ctx.beginPath();
        ctx.moveTo(-26, side * 24);
        ctx.lineTo(-33, side * 36);
        ctx.stroke();

        // Fiery mane tufts
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(-6, side * 11);
        ctx.quadraticCurveTo(-18, side * 16, -26, side * 10);
        ctx.stroke();
      }

      // Dragon skull & snout
      const headGrad = ctx.createLinearGradient(-12, 0, 26, 0);
      headGrad.addColorStop(0, primaryColor);
      headGrad.addColorStop(0.65, secondaryColor);
      headGrad.addColorStop(1, accentColor);

      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.moveTo(-14, -12);
      ctx.quadraticCurveTo(4, -14, 16, -8);
      ctx.lineTo(25, -4);
      ctx.quadraticCurveTo(28, 0, 25, 4);
      ctx.lineTo(16, 8);
      ctx.quadraticCurveTo(4, 14, -14, 12);
      ctx.quadraticCurveTo(-19, 0, -14, -12);
      ctx.closePath();
      ctx.fill();

      // Glowing eyes
      ctx.fillStyle = '#ffffff';
      ctx.shadowColor = primaryColor;
      ctx.shadowBlur = 10;
      for (const side of [-1, 1] as const) {
        ctx.beginPath();
        ctx.ellipse(5, side * 6.5, 3.2, 1.8, side * 0.25, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;

      ctx.restore();
    };

    const drawTailPlume = (tail: Segment, t: number) => {
      ctx.save();
      ctx.translate(tail.x, tail.y);
      ctx.rotate(tail.angle);

      const wag = Math.sin(t * 4) * 5;
      const tailGrad = ctx.createLinearGradient(0, 0, -34, wag);
      tailGrad.addColorStop(0, primaryColor);
      tailGrad.addColorStop(0.5, accentColor);
      tailGrad.addColorStop(1, 'transparent');

      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.quadraticCurveTo(-18, -14 + wag, -36, wag);
      ctx.quadraticCurveTo(-18, 14 + wag, 0, 4);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const render = () => {
      animId = requestAnimationFrame(render);
      time += prefersReduced ? 0.008 : 0.022;

      ctx.clearRect(0, 0, width, height);

      // Determine target flight coordinate
      const now = performance.now();
      const followPointer = pointerActive && now - lastPointerMove < 3500;
      const orbitX =
        width * 0.52 +
        Math.sin(time * 0.55) * (width * 0.32) +
        Math.cos(time * 0.27) * 60;
      const orbitY =
        height * 0.42 +
        Math.sin(time * 0.9) * (height * 0.22) +
        Math.cos(time * 0.4) * 40;

      const targetX = followPointer ? pointerX : orbitX;
      const targetY = followPointer ? pointerY : orbitY;

      const head = segments[0];
      const desiredAngle = Math.atan2(targetY - head.y, targetX - head.x);
      let diff = desiredAngle - headAngle;
      while (diff > Math.PI) diff -= Math.PI * 2;
      while (diff < -Math.PI) diff += Math.PI * 2;

      headAngle += diff * 0.055;
      const speed = prefersReduced ? 1.5 : 3.2;
      head.x += Math.cos(headAngle) * speed;
      head.y += Math.sin(headAngle) * speed;
      head.angle = headAngle;

      // Update articulated spine segments with sinuous wave
      for (let i = 1; i < segments.length; i++) {
        const prev = segments[i - 1];
        const curr = segments[i];
        const dx = prev.x - curr.x;
        const dy = prev.y - curr.y;
        const angle = Math.atan2(dy, dx);
        const wave = Math.sin(time * 4.5 - i * 0.38) * 1.35;
        const perp = angle + Math.PI / 2;

        curr.x = prev.x - Math.cos(angle) * SEGMENT_SPACING + Math.cos(perp) * wave * 0.22;
        curr.y = prev.y - Math.sin(angle) * SEGMENT_SPACING + Math.sin(perp) * wave * 0.22;
        curr.angle = angle;
      }

      if (Math.random() < 0.38) {
        const sample = segments[Math.floor(Math.random() * 16)];
        spawnEmber(sample.x, sample.y, Math.random() > 0.45);
      }

      // Draw glowing embers
      for (let i = embers.length - 1; i >= 0; i--) {
        const e = embers[i];
        e.x += e.vx;
        e.y += e.vy;
        e.life += 1;
        if (e.life >= e.maxLife) {
          embers.splice(i, 1);
          continue;
        }
        const alpha = 1 - e.life / e.maxLife;
        ctx.fillStyle = e.gold ? secondaryColor : primaryColor;
        ctx.globalAlpha = alpha * 0.55;
        ctx.beginPath();
        ctx.arc(e.x, e.y, e.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 0.58;

      // Draw tail plume first
      drawTailPlume(segments[segments.length - 1], time);

      // Draw clawed legs at front & rear torso
      drawLeg(segments[15], -1, 14, time * 4);
      drawLeg(segments[15], 1, 14, time * 4 + Math.PI);
      drawLeg(segments[36], -1, 10, time * 4 + Math.PI);
      drawLeg(segments[36], 1, 10, time * 4);

      // Draw continuous glowing body aura under segments
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = `${primaryColor}33`;
      ctx.lineWidth = 24;
      ctx.beginPath();
      ctx.moveTo(segments[0].x, segments[0].y);
      for (let i = 1; i < segments.length; i++) {
        ctx.lineTo(segments[i].x, segments[i].y);
      }
      ctx.stroke();
      ctx.restore();

      // Draw dragon spine from tail to neck
      for (let i = segments.length - 1; i >= 1; i--) {
        const seg = segments[i];
        const ratio = 1 - i / segments.length;
        const radius = 3 + Math.sin(ratio * Math.PI * 0.88) * 12.5;

        // Dorsal fin spine
        if (i % 3 === 0 && i < segments.length - 4) {
          const finAngle = seg.angle - Math.PI / 2;
          ctx.strokeStyle = i % 6 === 0 ? accentColor : secondaryColor;
          ctx.lineWidth = 2.2;
          ctx.beginPath();
          ctx.moveTo(seg.x, seg.y);
          ctx.lineTo(
            seg.x + Math.cos(finAngle) * (radius + 8),
            seg.y + Math.sin(finAngle) * (radius + 8)
          );
          ctx.stroke();
        }

        // Overlapping scale segment
        const segGrad = ctx.createRadialGradient(seg.x, seg.y, 1, seg.x, seg.y, radius);
        segGrad.addColorStop(0, i % 4 === 0 ? secondaryColor : primaryColor);
        segGrad.addColorStop(0.7, primaryColor);
        segGrad.addColorStop(1, `${accentColor}55`);

        ctx.fillStyle = segGrad;
        ctx.beginPath();
        ctx.ellipse(seg.x, seg.y, radius * 1.15, radius * 0.92, seg.angle, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw head last so it sits cleanly on top
      ctx.globalAlpha = 0.78;
      drawHead(segments[0], time);
      ctx.globalAlpha = 1;
    };

    animId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
