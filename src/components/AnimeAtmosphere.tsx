'use client';

import { useEffect, useRef, useState } from 'react';

type LeafParticle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  rot: number;
  vRot: number;
  paletteIndex: number;
};

export default function AnimeAtmosphere() {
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
    if (prefersReduced) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Electric cyan-blue & rose-pink neon petals/sparks matching katana + dragon theme
    const colors = ['#00d5ff', '#f472b6', '#ff2a85', '#7dd3fc'];

    const count = 34;
    const particles: LeafParticle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: -0.25 - Math.random() * 0.45,
      vy: 0.4 + Math.random() * 0.75,
      size: 2.2 + Math.random() * 3.4,
      alpha: 0.28 + Math.random() * 0.48,
      phase: Math.random() * Math.PI * 2,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.03,
      paletteIndex: Math.floor(Math.random() * colors.length),
    }));

    let animId = 0;
    let tick = 0;

    const draw = () => {
      animId = requestAnimationFrame(draw);
      tick += 0.022;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.35;
        p.y += p.vy;
        p.rot += p.vRot;

        if (p.y > height + 16) {
          p.y = -16;
          p.x = Math.random() * width;
        }
        if (p.x < -16) p.x = width + 16;
        if (p.x > width + 16) p.x = -16;

        const color = colors[p.paletteIndex];
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = color;
        ctx.shadowColor = color;
        ctx.shadowBlur = 8;

        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);

        // Stylized drifting autumn leaf / spirit petal
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 1.45);
        ctx.quadraticCurveTo(p.size * 1.1, -p.size * 0.3, 0, p.size * 1.45);
        ctx.quadraticCurveTo(-p.size * 1.1, -p.size * 0.3, 0, -p.size * 1.45);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }
    };

    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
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
