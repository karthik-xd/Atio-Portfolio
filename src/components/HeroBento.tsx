'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Eye,
  GraduationCap,
  Layers,
  Code2,
  BookOpen,
  Film,
} from 'lucide-react';
import { FaLinkedin, FaGithub, FaEnvelope, FaPhone } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import BioModal from '@/app/BioModal';

type ProfileData = {
  name: string;
  subtitle: string;
  photoUrl: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
  twitterUrl: string | null;
  email: string | null;
  phoneNumber: string | null;
  resumeUrl: string | null;
  greetingColor: string | null;
};

type HeroStats = {
  totalItems: number;
  totalPhotos: number;
  totalAcademic: number;
  categoriesCount: number;
};

export default function HeroBento({
  profile,
  stats,
}: {
  profile: ProfileData;
  stats: HeroStats;
}) {
  const [copied, setCopied] = useState(false);

  const displayName =
    profile.name && profile.name !== 'name' ? profile.name : 'Karthik';
  const rawSubtitle =
    profile.subtitle && profile.subtitle !== 'about u'
      ? profile.subtitle
      : 'Developer, Researcher & Innovator building full-stack systems, AI experiments, and interactive media.';
  const firstLine = rawSubtitle.split('\n')[0];
  const hasLongBio = rawSubtitle.includes('\n');
  const photoSrc = profile.photoUrl || '/profile.jpg';

  const copyEmail = async () => {
    if (!profile.email) return;
    try {
      await navigator.clipboard.writeText(profile.email.trim());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard is blocked
    }
  };

  return (
    <section className="relative mx-auto w-full max-w-6xl px-4 pt-8 pb-6 sm:px-6 sm:pt-12">
      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-10 -z-10 rounded-full blur-3xl"
        style={{
          width: 'var(--ambient-size, 420px)',
          height: 'var(--ambient-size, 420px)',
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--ambient-color, var(--primary-color)) calc(var(--ambient-opacity, 0.15) * 100%), transparent) 0%, transparent 70%)',
        }}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Identity & Flat Anime Katana Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="bento-card anime-hud-corners relative flex flex-col justify-between overflow-hidden rounded-3xl lg:col-span-8"
        >
          {/* Upper Visual Stage: Flat Anime Katana + Top-Left Identity Text */}
          <div className="relative aspect-[16/9] min-h-[300px] w-full overflow-hidden p-6 sm:p-8">
            <Image
              src="/images/katana-hero-flat.jpg"
              alt="Flat-style anime katana engraved with KARTHIKEYAN MP, coral flames, and maple leaves"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 760px"
              className="object-cover object-center"
            />

            {/* Subtle top-left readability scrim only, leaving sword & KARTHIKEYAN MP unobstructed */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'radial-gradient(ellipse 65% 60% at 15% 22%, rgba(7,9,16,0.72) 0%, rgba(7,9,16,0.28) 65%, transparent 100%)',
              }}
            />

            <div className="relative z-10 max-w-[260px] sm:max-w-[300px]">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-wider uppercase backdrop-blur-md sm:text-[11px]"
                  style={{
                    borderColor: 'color-mix(in srgb, var(--primary-color) 45%, transparent)',
                    background: 'rgba(7, 9, 16, 0.68)',
                    color: 'var(--primary-color)',
                  }}
                >
                  <span className="h-2 w-2 animate-pulse rounded-full bg-rose-400" />
                  覚醒 // SYSTEM ONLINE
                </span>
                {hasLongBio && <BioModal fullBio={rawSubtitle} />}
              </div>

              <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
                <span
                  className="block text-sm font-semibold tracking-wide uppercase sm:text-base"
                  style={{ color: profile.greetingColor || '#fec87c' }}
                >
                  Hi, I&apos;m
                </span>
                <span className="gradient-text mt-0.5 block drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)]">
                  {displayName}
                </span>
              </h1>

              <p className="mt-2.5 text-xs leading-relaxed text-white/85 sm:text-sm">
                {firstLine}
              </p>
            </div>
          </div>

          {/* Clean Bottom Action Dock (keeps katana blade & tip 100% uncovered) */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#070910]/85 px-6 py-4 backdrop-blur-md sm:px-8">
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href="/academic"
                className="glow-on-hover inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-transform hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-sm"
                style={{
                  background:
                    'var(--hero-primary-bg, linear-gradient(90deg, var(--primary-color), var(--secondary-color)))',
                  color: 'var(--hero-primary-text, #070910)',
                }}
              >
                <GraduationCap size={16} />
                Academic Profile
                <ArrowUpRight size={14} />
              </Link>

              {profile.resumeUrl && (
                <>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-on-hover inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-all hover:-translate-y-0.5 sm:px-4 sm:py-2.5 sm:text-sm"
                    style={{
                      background: 'var(--hero-secondary-bg, rgba(255,255,255,0.04))',
                      color: 'var(--hero-secondary-text, var(--primary-color))',
                      borderColor: 'var(--hero-secondary-text, rgba(255,255,255,0.25))',
                    }}
                  >
                    <Eye size={14} />
                    View Resume
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 text-xs font-medium text-white/90 transition-all hover:-translate-y-0.5 hover:border-white/40 hover:text-white sm:px-4 sm:py-2.5 sm:text-sm"
                  >
                    <Download size={14} />
                    Download CV
                  </a>
                </>
              )}

              {profile.email && (
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/20 bg-white/5 px-3.5 py-2 font-mono text-xs text-white/85 transition-all hover:border-white/40 hover:text-white"
                  title={`Copy ${profile.email}`}
                >
                  {copied ? (
                    <>
                      <Check size={13} style={{ color: 'var(--primary-color)' }} />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy size={13} />
                      {profile.email}
                    </>
                  )}
                </button>
              )}
            </div>

            {(profile.linkedinUrl ||
              profile.githubUrl ||
              profile.twitterUrl ||
              profile.email ||
              profile.phoneNumber) && (
              <div className="flex flex-wrap items-center gap-2.5">
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.05))',
                      color: 'var(--social-color, var(--text-muted))',
                    }}
                  >
                    <FaLinkedin size={16} />
                  </a>
                )}
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.05))',
                      color: 'var(--social-color, var(--text-muted))',
                    }}
                  >
                    <FaGithub size={16} />
                  </a>
                )}
                {profile.twitterUrl && (
                  <a
                    href={profile.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X (Twitter)"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.05))',
                      color: 'var(--social-color, var(--text-muted))',
                    }}
                  >
                    <FaXTwitter size={15} />
                  </a>
                )}
                {profile.email && (
                  <a
                    href={`mailto:${profile.email.trim()}`}
                    aria-label="Email"
                    title={`Email ${profile.email}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.05))',
                      color: 'var(--social-color, var(--text-muted))',
                    }}
                  >
                    <FaEnvelope size={15} />
                  </a>
                )}
                {profile.phoneNumber && (() => {
                  const raw = profile.phoneNumber.trim();
                  const href = raw.startsWith('http')
                    ? raw
                    : `https://wa.me/${raw.replace(/\D/g, '')}`;
                  return (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Phone / WhatsApp"
                      title={raw}
                      className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 transition-all hover:-translate-y-0.5 hover:scale-105"
                      style={{
                        background: 'var(--social-bg, rgba(255,255,255,0.05))',
                        color: 'var(--social-color, var(--text-muted))',
                      }}
                    >
                      <FaPhone size={14} />
                    </a>
                  );
                })()}
              </div>
            )}
          </div>
        </motion.div>

        {/* Anime Character Status Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="bento-card anime-hud-corners anime-speedlines flex flex-col items-center justify-between rounded-3xl p-6 sm:p-7 lg:col-span-4"
        >
          <div className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-widest">
            <span className="text-white/60">STATUS // 龍</span>
            <span style={{ color: 'var(--secondary-color)' }}>RANK S · LIVE</span>
          </div>

          <div
            className="relative my-5 shrink-0 rounded-full"
            style={{
              width: 'min(var(--profile-size, 210px), 215px)',
              height: 'min(var(--profile-size, 210px), 215px)',
              padding: 'var(--ring-padding, 5px)',
              background: 'linear-gradient(135deg, var(--primary-color), var(--accent-color))',
              boxShadow:
                '0 0 var(--glow-spread, 30px) color-mix(in srgb, var(--primary-color) calc(var(--glow-opacity, 0.3) * 100%), transparent)',
            }}
          >
            <Image
              src={photoSrc}
              alt={`${displayName} portrait`}
              width={240}
              height={240}
              priority
              unoptimized
              className="h-full w-full rounded-full border-4 object-cover"
              style={{
                borderColor: 'var(--bg-dark)',
                filter: 'contrast(var(--photo-contrast, 1))',
              }}
            />
          </div>

          <div className="grid w-full grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
            <div className="rounded-xl border border-white/10 bg-black/30 px-2 py-2.5">
              <div className="font-display text-lg font-bold text-white">
                {stats.totalItems}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                Works
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 px-2 py-2.5">
              <div className="font-display text-lg font-bold text-white">
                {stats.totalAcademic}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                Academic
              </div>
            </div>
            <div className="rounded-xl border border-white/10 bg-black/30 px-2 py-2.5">
              <div className="font-display text-lg font-bold text-white">
                {stats.totalPhotos}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/55">
                Gallery
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Anime Quest / Capability Modules Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        <div className="bento-card anime-speedlines flex items-start gap-4 rounded-2xl p-5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40"
            style={{ color: 'var(--primary-color)' }}
          >
            <Code2 size={20} />
          </span>
          <div>
            <div className="font-mono text-[10px] uppercase tracking-widest text-white/45">
              01 // Build
            </div>
            <h3 className="font-display mt-0.5 text-sm font-bold text-white">
              Engineering &amp; Prototypes
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-white/65">
              Full-stack builds, hackathons, and interactive web software across{' '}
              {stats.categoriesCount || 1}{' '}
              {(stats.categoriesCount || 1) === 1 ? 'discipline' : 'disciplines'}.
            </p>
          </div>
        </div>

        <Link href="/academic" className="bento-card anime-speedlines group flex items-start gap-4 rounded-2xl p-5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40"
            style={{ color: 'var(--secondary-color)' }}
          >
            <BookOpen size={20} />
          </span>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                02 // Research
              </span>
              <ArrowUpRight
                size={14}
                className="text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              />
            </div>
            <h3 className="font-display mt-0.5 text-sm font-bold text-white">
              Research &amp; Academic
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-white/65">
              Education timeline, highlighted papers, and certifications.
            </p>
          </div>
        </Link>

        <a href="#work" className="bento-card anime-speedlines group flex items-start gap-4 rounded-2xl p-5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-black/40"
            style={{ color: 'var(--accent-color)' }}
          >
            {stats.totalPhotos > 0 ? <Film size={20} /> : <Layers size={20} />}
          </span>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[10px] uppercase tracking-widest text-white/45">
                03 // Media
              </span>
              <ArrowUpRight
                size={14}
                className="text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              />
            </div>
            <h3 className="font-display mt-0.5 text-sm font-bold text-white">
              Interactive Media Showcase
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-white/65">
              Multi-slide galleries, downloadable demo reels, and embedded PDFs.
            </p>
          </div>
        </a>
      </motion.div>
    </section>
  );
}
