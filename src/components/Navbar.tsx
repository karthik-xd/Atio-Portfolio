'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  GraduationCap,
  Briefcase,
  Sparkles,
  SlidersHorizontal,
  Flame,
} from 'lucide-react';

export default function Navbar({ brandName }: { brandName: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [auraOn, setAuraOn] = useState(true);

  const toggleAura = () => {
    setAuraOn((prev) => !prev);
    window.dispatchEvent(new CustomEvent('toggle-dragon-visual'));
  };

  const navItems = [
    { href: '/', label: 'Showcase', icon: Briefcase },
    { href: '/academic', label: 'Academic', icon: GraduationCap },
  ];

  return (
    <header className="sticky top-4 z-40 mx-auto w-full max-w-6xl px-4 sm:px-6">
      <nav className="bento-card anime-hud-corners flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 font-display text-base font-extrabold shadow-inner"
            style={{
              color: 'var(--primary-color)',
              borderColor: 'color-mix(in srgb, var(--primary-color) 40%, transparent)',
            }}
          >
            龍
          </span>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display whitespace-nowrap text-sm font-bold tracking-tight text-white sm:text-base">
                {brandName}
              </span>
              <span
                className="hidden rounded border px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-widest sm:inline-block"
                style={{
                  color: 'var(--secondary-color)',
                  borderColor: 'color-mix(in srgb, var(--secondary-color) 35%, transparent)',
                  background: 'color-mix(in srgb, var(--secondary-color) 10%, transparent)',
                }}
              >
                SYS
              </span>
            </div>
            <span className="hidden whitespace-nowrap font-mono text-[10px] uppercase tracking-widest text-white/50 lg:block">
              RYU-ARCHIVE // PORTFOLIO
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-2 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="relative flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-semibold transition-all hover:text-white"
                style={
                  active
                    ? {
                        background:
                          'linear-gradient(120deg, var(--primary-color), var(--secondary-color))',
                        color: 'var(--bg-dark)',
                      }
                    : { color: 'var(--text-muted)' }
                }
              >
                <Icon size={15} />
                <span>{item.label}</span>
              </Link>
            );
          })}

          <Link
            href="/#work"
            className="flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-medium text-white/75 transition-colors hover:bg-white/5 hover:text-white"
          >
            <Sparkles size={14} style={{ color: 'var(--primary-color)' }} />
            Work
          </Link>

          <button
            type="button"
            onClick={toggleAura}
            title="Toggle anime spirit embers"
            className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs transition-all hover:border-white/25 hover:text-white"
            style={{ color: auraOn ? 'var(--secondary-color)' : 'var(--text-muted)' }}
          >
            <Flame size={13} />
            Aura
          </button>

          <Link
            href="/admin"
            title="Admin Studio"
            className="ml-1 flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-3 py-2 font-mono text-xs text-white/75 transition-all hover:border-white/25 hover:text-white"
          >
            <SlidersHorizontal size={13} />
            Studio
          </Link>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleAura}
            title="Toggle anime spirit embers"
            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2.5 font-mono text-xs"
            style={{ color: auraOn ? 'var(--secondary-color)' : 'var(--text-muted)' }}
          >
            <Flame size={14} />
            Aura
          </button>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            className="bento-card mt-2 flex flex-col gap-1.5 rounded-2xl p-3 md:hidden"
          >
            {navItems.map((item) => {
              const active = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors"
                  style={
                    active
                      ? {
                          background:
                            'linear-gradient(120deg, var(--primary-color), var(--secondary-color))',
                          color: 'var(--bg-dark)',
                        }
                      : { color: 'var(--text-main)' }
                  }
                >
                  <Icon size={16} />
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 font-mono text-xs text-white/80"
            >
              <SlidersHorizontal size={15} />
              Admin Studio
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
