'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy } from 'lucide-react';

export default function Footer({
  brandName,
  email,
  githubUrl,
}: {
  brandName: string;
  email?: string | null;
  githubUrl?: string | null;
}) {
  const [copied, setCopied] = useState(false);

  const copyAddress = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <footer id="contact" className="mx-auto mt-16 w-full max-w-6xl px-4 pb-12 sm:px-6">
      <div className="bento-card anime-hud-corners anime-speedlines overflow-hidden rounded-3xl p-7 sm:p-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <span
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: 'var(--primary-color)' }}
            >
              05 // Connect
            </span>
            <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-5xl">
              Open to{' '}
              <span className="font-editorial gradient-text font-normal">
                internships &amp; builds
              </span>
            </h2>
            {email && (
              <p className="mt-3 font-mono text-sm text-white/70 sm:text-base">
                {email}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {email && (
              <button
                type="button"
                onClick={copyAddress}
                className="chamfer-cut-sm glow-on-hover inline-flex cursor-pointer items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#070910] transition-transform hover:-translate-y-0.5"
                style={{
                  background:
                    'linear-gradient(120deg, var(--primary-color), var(--secondary-color))',
                }}
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                {copied ? 'Copied address' : 'Copy the address'}
              </button>
            )}

            <a
              href={githubUrl || 'https://github.com/karthik-xd'}
              target="_blank"
              rel="noopener noreferrer"
              className="chamfer-cut-sm inline-flex items-center gap-1.5 border border-white/20 bg-white/5 px-4 py-2.5 font-mono text-xs font-semibold text-white transition-all hover:border-[var(--primary-color)]"
            >
              GitHub <ArrowUpRight size={14} />
            </a>

            <Link
              href="/academic"
              className="chamfer-cut-sm inline-flex items-center gap-1.5 border border-white/20 bg-white/5 px-4 py-2.5 font-mono text-xs font-semibold text-white transition-all hover:border-[var(--secondary-color)]"
            >
              Academic <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>

        {/* Full-Width Editorial Wordmark */}
        <div className="pt-8">
          <div className="font-display select-none text-center text-4xl font-extrabold tracking-tighter text-white/10 uppercase sm:text-6xl lg:text-7xl">
            {brandName}
          </div>

          <div className="mt-6 flex flex-col items-center justify-between gap-4 text-xs text-white/55 sm:flex-row">
            <span className="font-mono">
              {brandName} &middot; Built with Next.js, Prisma, Framer Motion &amp; Tailwind
            </span>
            <div className="flex items-center gap-5 font-mono">
              <Link href="/" className="transition-colors hover:text-white">
                Showcase
              </Link>
              <Link href="/academic" className="transition-colors hover:text-white">
                Academic
              </Link>
              <Link href="/admin" className="transition-colors hover:text-white">
                Admin
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
