'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  GraduationCap,
  Briefcase,
  SlidersHorizontal,
  Flame,
} from 'lucide-react';

export default function Navbar({ brandName }: { brandName: string }) {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [auraOn, setAuraOn] = useState(true);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y > 140 && y > lastY + 8) {
        setHidden(true);
      } else if (y < lastY - 8 || y < 80) {
        setHidden(false);
      }
      lastY = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const toggleAura = () => {
    setAuraOn((prev) => !prev);
    window.dispatchEvent(new CustomEvent('toggle-dragon-visual'));
  };

  const navItems = [
    { href: '/', label: 'Showcase', icon: Briefcase },
    { href: '/academic', label: 'Academic', icon: GraduationCap },
  ];

  const sectionAnchors = [
    { href: '/#work', label: 'Work' },
    { href: '/#stack', label: 'Stack' },
    { href: '/#ask', label: 'Ask' },
    { href: '/#timeline', label: 'Timeline' },
    { href: '/#contact', label: 'Contact' },
  ];

  return (
    <header
      className={`sticky top-4 z-40 mx-auto w-full max-w-6xl px-4 transition-transform duration-300 sm:px-6 ${
        hidden ? '-translate-y-24' : 'translate-y-0'
      }`}
    >
      <nav className="bento-card anime-hud-corners flex items-center justify-between rounded-2xl px-4 py-3 sm:px-6">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <span
            className="chamfer-cut-sm flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-white/5 font-display text-base font-extrabold shadow-inner"
            style={{
              color: 'var(--primary-color)',
              borderColor: 'color-mix(in srgb, var(--primary-color) 40%, transparent)',
            }}
          >
            龍
          </span>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-display whitespace-nowrap text-sm font-bold tracking-tight text-white transition-all group-hover:font-editorial sm:text-base">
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
              PORTFOLIO // ARCHIVE
            </span>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1.5 md:flex">
          {navItems.map((item) => {
            const active = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold transition-all hover:text-white lg:text-sm ${
                  active ? 'chamfer-cut-sm' : 'rounded-xl'
                }`}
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
                <Icon size={14} />
                <span className="group-hover:font-editorial">{item.label}</span>
              </Link>
            );
          })}

          <div className="mx-1 hidden h-4 w-px bg-white/15 lg:block" />

          <div className="hidden items-center gap-1 lg:flex">
            {sectionAnchors.map((sec) => (
              <Link
                key={sec.href}
                href={sec.href}
                className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-white/70 transition-all hover:bg-white/5 hover:font-editorial hover:text-white"
              >
                {sec.label}
              </Link>
            ))}
          </div>

          <button
            type="button"
            onClick={toggleAura}
            title="Toggle ambient particles"
            className="ml-1 flex cursor-pointer items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 font-mono text-xs transition-all hover:border-white/25 hover:text-white"
            style={{ color: auraOn ? 'var(--secondary-color)' : 'var(--text-muted)' }}
          >
            <Flame size={13} />
            Aura
          </button>

          <Link
            href="/admin"
            title="Admin Studio"
            className="chamfer-cut-sm flex items-center gap-1.5 border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-xs text-white/75 transition-all hover:border-[var(--primary-color)] hover:text-white"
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
            title="Toggle ambient particles"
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
            <div className="grid grid-cols-2 gap-1.5 pt-1">
              {sectionAnchors.map((sec) => (
                <Link
                  key={sec.href}
                  href={sec.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs text-white/80"
                >
                  {sec.label}
                </Link>
              ))}
            </div>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="mt-1 flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 font-mono text-xs text-white/80"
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
