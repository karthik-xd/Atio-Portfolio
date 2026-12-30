'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowUpRight, Award, Calendar, GraduationCap } from 'lucide-react';

type AcademicEntry = {
  id: number;
  title: string;
  institution: string;
  date: string;
  description: string;
  type: string;
  link: string | null;
  authors: string | null;
};

type DeckCard = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  date: string;
  detail: string;
  link?: string | null;
};

const FALLBACK_TIMELINE: DeckCard[] = [
  {
    id: 't1',
    badge: 'Systems & CV',
    title: 'Edge Computer Vision & Native C++ Engineering',
    subtitle: 'BirdPath · StreamFetch · Angel-X · backdoor-',
    date: '2026',
    detail:
      'Built real-time drone bird trajectory AI, DirectX 11 Dear ImGui video slicing, WinDivert packet desync networking, and encrypted Android-to-PC remote control.',
    link: 'https://github.com/karthik-xd',
  },
  {
    id: 't2',
    badge: 'AI & Agents',
    title: 'AI Copilots, MCP & Neuro-Evolution Agents',
    subtitle: 'Ztockza Copilot · Minecraft Neuro-Survival Bot · SkullBeat',
    date: '2025 — 2026',
    detail:
      'Created NitroStack MCP quant terminal with live Yahoo Finance feeds, neuro-evolution survival bot, and FastAPI zero-video audio streaming.',
    link: 'https://github.com/karthik-xd',
  },
  {
    id: 't3',
    badge: 'Portfolio CMS',
    title: 'Full-Stack Next.js 16 + Prisma Edge Architecture',
    subtitle: 'Atio-Portfolio · Turso LibSQL · Vercel Blob',
    date: '2026',
    detail:
      'Built a customizable portfolio platform with interactive 3D project representations, live theme controls, and semantic client-side search.',
    link: 'https://github.com/karthik-xd/Atio-Portfolio',
  },
];

export default function TimelineSection({
  academicItems,
}: {
  academicItems: AcademicEntry[];
}) {
  const cards: DeckCard[] =
    academicItems.length > 0
      ? academicItems.map((item) => ({
          id: String(item.id),
          badge: item.type,
          title: item.title,
          subtitle: item.institution,
          date: item.date,
          detail: item.description,
          link: item.link,
        }))
      : FALLBACK_TIMELINE;

  const [activeIndex, setActiveIndex] = useState(0);
  const activeCard = cards[activeIndex] ?? cards[0];

  return (
    <section id="timeline" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--primary-color)' }}
          >
            04 // Journey &amp; Academic
          </span>
          <h2 className="font-display mt-1 text-3xl font-extrabold text-white sm:text-5xl">
            Timeline &amp;{' '}
            <span className="font-editorial gradient-text font-normal">
              achievements
            </span>
          </h2>
        </div>

        <Link
          href="/academic"
          className="chamfer-cut-sm inline-flex items-center gap-2 border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs font-semibold text-white transition-all hover:border-[var(--primary-color)]"
        >
          <GraduationCap size={14} style={{ color: 'var(--primary-color)' }} />
          Full Academic Profile <ArrowUpRight size={13} />
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left: Interactive Chronological List */}
        <div className="flex flex-col gap-3 lg:col-span-6">
          {cards.map((card, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={card.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`group flex cursor-pointer items-start justify-between gap-4 p-5 text-left transition-all ${
                  active
                    ? 'chamfer-cut border-l-2 bg-white/[0.07]'
                    : 'bento-card rounded-2xl hover:bg-white/[0.04]'
                }`}
                style={
                  active
                    ? {
                        borderColor: 'var(--primary-color)',
                        boxShadow:
                          'inset 0 0 0 1px color-mix(in srgb, var(--primary-color) 45%, transparent)',
                      }
                    : undefined
                }
              >
                <div>
                  <div className="flex items-center gap-2.5">
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: 'var(--secondary-color)' }}
                    >
                      {card.date}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/65">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-base font-bold text-white sm:text-lg">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-white/55">{card.subtitle}</p>
                </div>
                <ArrowUpRight
                  size={16}
                  className="mt-1 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  style={{
                    color: active ? 'var(--primary-color)' : 'rgba(255,255,255,0.35)',
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Right: Fanned Stacked Preview Deck */}
        <div className="relative flex min-h-[300px] items-center justify-center lg:col-span-6">
          <div className="relative w-full">
            {cards.slice(0, 3).map((card, i) => {
              const offset = (i - activeIndex + cards.length) % cards.length;
              const isFront = card.id === activeCard.id;
              return (
                <motion.div
                  key={card.id}
                  animate={{
                    y: isFront ? 0 : offset * 10,
                    scale: isFront ? 1 : Math.max(0.92, 1 - offset * 0.03),
                    opacity: isFront ? 1 : 0.35,
                  }}
                  transition={{ duration: 0.25 }}
                  className={`bento-card anime-hud-corners rounded-3xl p-7 ${
                    isFront ? 'relative z-20' : 'pointer-events-none absolute inset-0 z-10'
                  }`}
                >
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-white/60">
                      <Award size={14} style={{ color: 'var(--primary-color)' }} />
                      {card.badge}
                    </span>
                    <span
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold"
                      style={{ color: 'var(--secondary-color)' }}
                    >
                      <Calendar size={12} />
                      {card.date}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-2xl font-bold text-white">
                    {card.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-white/60">{card.subtitle}</p>
                  <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-white/80">
                    {card.detail}
                  </p>

                  {card.link && (
                    <div className="mt-6 border-t border-white/10 pt-4">
                      <a
                        href={card.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold hover:underline"
                        style={{ color: 'var(--primary-color)' }}
                      >
                        Verify / View Source <ArrowUpRight size={14} />
                      </a>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
