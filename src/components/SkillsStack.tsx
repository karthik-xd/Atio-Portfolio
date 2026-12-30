'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Layers } from 'lucide-react';

type StackSkill = {
  name: string;
  projects: string[];
};

type StackLayer = {
  id: string;
  tier: string;
  label: string;
  summary: string;
  skills: StackSkill[];
};

const STACK_LAYERS: StackLayer[] = [
  {
    id: 'interface',
    tier: 'L1',
    label: 'Interface & Client',
    summary: 'Web UI, native desktop DirectX overlays, and Android Compose clients.',
    skills: [
      { name: 'Next.js 16 / React', projects: ['Atio-Portfolio', 'Ztockza Copilot'] },
      { name: 'TypeScript', projects: ['Atio-Portfolio', 'Ztockza Copilot'] },
      { name: 'Dear ImGui + DX11', projects: ['StreamFetch'] },
      { name: 'Kotlin Compose', projects: ['backdoor-', 'SkullBeat'] },
      { name: 'Live Web Dashboard', projects: ['Minecraft Neuro-Survival Bot'] },
    ],
  },
  {
    id: 'ai',
    tier: 'L2',
    label: 'AI, Vision & Agents',
    summary: 'Real-time deep learning tracking, neuro-evolution, and MCP quant agents.',
    skills: [
      { name: 'Edge CV / Object Tracking', projects: ['BirdPath Drone AI'] },
      { name: 'Trajectory Forecasting', projects: ['BirdPath Drone AI'] },
      { name: 'Neuro-Evolution + RL', projects: ['Minecraft Neuro-Survival Bot'] },
      { name: 'NitroStack MCP', projects: ['Ztockza Copilot'] },
    ],
  },
  {
    id: 'systems',
    tier: 'L3',
    label: 'Systems & Networking',
    summary: 'Packet-level WinDivert desync, Wintun TUN tunnels, encrypted relays, native C++.',
    skills: [
      { name: 'Native C++', projects: ['StreamFetch'] },
      { name: 'WinDivert / Wintun TUN', projects: ['Angel-X'] },
      { name: 'C# / .NET Headless Agent', projects: ['backdoor-'] },
      { name: 'Encrypted Relay', projects: ['backdoor-', 'Angel-X'] },
    ],
  },
  {
    id: 'backend',
    tier: 'L4',
    label: 'Backend & Streaming',
    summary: 'FastAPI servers, yt-dlp audio extraction, chunked 4K streaming, and ORM APIs.',
    skills: [
      { name: 'Python / FastAPI', projects: ['SkullBeat', 'BirdPath Drone AI'] },
      { name: 'yt-dlp / Chunked Streams', projects: ['SkullBeat', 'StreamFetch'] },
      { name: 'Prisma ORM', projects: ['Atio-Portfolio'] },
      { name: 'Yahoo Finance Feeds', projects: ['Ztockza Copilot'] },
    ],
  },
  {
    id: 'algorithms',
    tier: 'L5',
    label: 'Planning & Optimization',
    summary: 'Dynamic decision trees, imitation learning, and packet desynchronization.',
    skills: [
      { name: 'Imitation Learning', projects: ['Minecraft Neuro-Survival Bot'] },
      { name: 'Dynamic Decision Trees', projects: ['Minecraft Neuro-Survival Bot'] },
      { name: 'Packet Desynchronization', projects: ['Angel-X'] },
      { name: 'Dual-Point Media Slicing', projects: ['StreamFetch'] },
    ],
  },
  {
    id: 'cloud',
    tier: 'L6',
    label: 'Cloud & Storage',
    summary: 'Turso/LibSQL edge databases, Vercel Blob storage, and GitHub workflows.',
    skills: [
      { name: 'Turso / LibSQL', projects: ['Atio-Portfolio'] },
      { name: 'Vercel Blob', projects: ['Atio-Portfolio'] },
      { name: 'Git / GitHub Actions', projects: ['All Flagship Repositories'] },
    ],
  },
];

export default function SkillsStack() {
  const [activeLayerId, setActiveLayerId] = useState<string>(STACK_LAYERS[0].id);
  const [activeSkill, setActiveSkill] = useState<StackSkill>(STACK_LAYERS[0].skills[0]);

  const activeLayer = STACK_LAYERS.find((l) => l.id === activeLayerId) ?? STACK_LAYERS[0];

  const selectLayer = (layer: StackLayer) => {
    setActiveLayerId(layer.id);
    setActiveSkill(layer.skills[0]);
  };

  return (
    <section id="stack" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--primary-color)' }}
          >
            02 // Architecture
          </span>
          <h2 className="font-display mt-1 text-3xl font-extrabold text-white sm:text-5xl">
            The stack{' '}
            <span className="font-editorial gradient-text font-normal">
              layer by layer
            </span>
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-white/60 sm:text-sm">
          Click any glass layer or tool to trace where it runs across flagship repositories.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="bento-card anime-hud-corners anime-speedlines flex flex-col justify-center rounded-3xl p-6 sm:p-8 lg:col-span-5">
          <div className="mb-5 flex items-center justify-between font-mono text-[11px] uppercase tracking-widest text-white/50">
            <span className="flex items-center gap-2">
              <Layers size={14} style={{ color: 'var(--primary-color)' }} />
              6-Tier Isometric Stack
            </span>
            <span style={{ color: 'var(--secondary-color)' }}>{activeLayer.tier}</span>
          </div>

          <div className="flex flex-col gap-2.5">
            {STACK_LAYERS.map((layer, idx) => {
              const selected = layer.id === activeLayerId;
              return (
                <button
                  key={layer.id}
                  type="button"
                  onClick={() => selectLayer(layer)}
                  className={`group relative flex cursor-pointer items-center justify-between px-4 py-3.5 text-left transition-all ${
                    selected
                      ? 'chamfer-cut -translate-y-0.5'
                      : 'rounded-xl border border-white/10 bg-white/[0.025] hover:border-white/25 hover:bg-white/[0.05]'
                  }`}
                  style={
                    selected
                      ? {
                          background:
                            'linear-gradient(110deg, color-mix(in srgb, var(--primary-color) 24%, #090b12), color-mix(in srgb, var(--accent-color) 16%, #090b12))',
                          boxShadow:
                            'inset 0 0 0 1px var(--primary-color), 0 10px 26px -12px var(--primary-color)',
                          transform: `translateX(${idx % 2 === 0 ? '4px' : '0px'})`,
                        }
                      : undefined
                  }
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="font-mono text-xs font-bold"
                      style={{
                        color: selected ? 'var(--primary-color)' : 'rgba(255,255,255,0.45)',
                      }}
                    >
                      {layer.tier}
                    </span>
                    <span className="font-display text-sm font-bold text-white">
                      {layer.label}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-white/50">
                    {layer.skills.length} tools
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeLayer.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="bento-card anime-hud-corners flex flex-col justify-between rounded-3xl p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-4">
              <div>
                <span
                  className="font-mono text-xs uppercase tracking-widest"
                  style={{ color: 'var(--secondary-color)' }}
                >
                  {activeLayer.tier} {'//'} {activeLayer.label}
                </span>
                <p className="mt-1 text-sm text-white/75">{activeLayer.summary}</p>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-3 font-mono text-[11px] uppercase tracking-widest text-white/45">
                Select Technology
              </div>
              <div className="flex flex-wrap gap-2.5">
                {activeLayer.skills.map((skill) => {
                  const isSelected = activeSkill.name === skill.name;
                  return (
                    <button
                      key={skill.name}
                      type="button"
                      onClick={() => setActiveSkill(skill)}
                      className={`cursor-pointer px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                        isSelected
                          ? 'chamfer-cut-sm text-[#070910]'
                          : 'rounded-xl border border-white/15 bg-white/[0.03] text-white/80 hover:border-white/35 hover:text-white'
                      }`}
                      style={
                        isSelected
                          ? {
                              background:
                                'linear-gradient(120deg, var(--primary-color), var(--secondary-color))',
                            }
                          : undefined
                      }
                    >
                      {skill.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-black/40 p-5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">
                Used In Flagship Projects
              </span>
              <a
                href="#work"
                className="inline-flex items-center gap-1 font-mono text-xs font-semibold hover:underline"
                style={{ color: 'var(--primary-color)' }}
              >
                Browse Showcase <ArrowUpRight size={13} />
              </a>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span
                className="font-display text-base font-bold"
                style={{ color: 'var(--secondary-color)' }}
              >
                {activeSkill.name}
              </span>
              <span className="font-mono text-xs text-white/40">&rarr;</span>
              {activeSkill.projects.map((proj) => (
                <span
                  key={proj}
                  className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs text-white/90"
                >
                  {proj}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
