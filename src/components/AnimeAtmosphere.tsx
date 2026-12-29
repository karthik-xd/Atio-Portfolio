'use client';

import { useEffect, useRef, useState } from 'react';

type Particle = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  isGold: boolean;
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

    const styles = getComputedStyle(document.documentElement);
    const primary = styles.getPropertyValue('--primary-color').trim() || '#00d5ff';
    const gold = styles.getPropertyValue('--secondary-color').trim() || '#fec87c';
    const accent = styles.getPropertyValue('--accent-color').trim() || '#ff7b00';

    const count = 42;
    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.35 - Math.random() * 0.65,
      size: 1.5 + Math.random() * 2.8,
      alpha: 0.25 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      isGold: Math.random() > 0.45,
    }));

    let animId = 0;
    let tick = 0;

    const draw = () => {
      animId = requestAnimationFrame(draw);
      tick += 0.025;
      ctx.clearRect(0, 0, width, height);

      for (const p of particles) {
        p.x += p.vx + Math.sin(tick + p.phase) * 0.25;
        p.y += p.vy;

        if (p.y < -12) {
          p.y = height + 12;
          p.x = Math.random() * width;
        }
        if (p.x < -12) p.x = width + 12;
        if (p.x > width + 12) p.x = -12;

        const flicker = 0.6 + Math.sin(tick * 2 + p.phase) * 0.4;
        ctx.save();
        ctx.globalAlpha = p.alpha * flicker;
        ctx.fillStyle = p.isGold ? gold : primary;
        ctx.shadowColor = p.isGold ? accent : primary;
        ctx.shadowBlur = 10;

        // Diamond-shaped anime spirit ember
        ctx.translate(p.x, p.y);
        ctx.rotate(tick * 0.6 + p.phase);
        ctx.beginPath();
        ctx.moveTo(0, -p.size * 1.4);
        ctx.lineTo(p.size * 0.8, 0);
        ctx.lineTo(0, p.size * 1.4);
        ctx.lineTo(-p.size * 0.8, 0);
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
