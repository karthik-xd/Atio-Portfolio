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
  Flame,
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
    <section className="relative mx-auto w-full max-w-6xl px-4 pt-6 pb-6 sm:px-6 sm:pt-8">
      {/* Ambient sunset/indigo glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 right-10 -z-10 rounded-full blur-3xl"
        style={{
          width: 'var(--ambient-size, 420px)',
          height: 'var(--ambient-size, 420px)',
          background:
            'radial-gradient(circle, color-mix(in srgb, var(--ambient-color, #ff7b00) calc(var(--ambient-opacity, 0.18) * 100%), transparent) 0%, transparent 70%)',
        }}
      />

      {/* Full-Width Unobstructed 16:9 Anime Dragon & Engraved Katana Hero Banner */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="bento-card anime-hud-corners relative mb-5 overflow-hidden rounded-3xl"
      >
        <div className="relative aspect-[16/9] w-full">
          <Image
            src="/images/hero-banner-dragon.jpg"
            alt="Jade-green Japanese dragon above Mount Fuji, torii gate, crossed swords, and katana engraved with KARTHIKEYAN MP"
            fill
            priority
            sizes="(max-width: 1200px) 100vw, 1152px"
            className="object-cover object-center"
          />

          {/* Subtle edge vignette without covering katana engraving or dragon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(7,9,16,0.32) 0%, transparent 24%, transparent 78%, rgba(7,9,16,0.48) 100%)',
            }}
          />

          <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
            <span
              className="inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold tracking-widest uppercase backdrop-blur-md sm:text-[11px]"
              style={{
                borderColor: 'rgba(254, 200, 124, 0.45)',
                background: 'rgba(7, 9, 16, 0.62)',
                color: '#fec87c',
              }}
            >
              <Flame size={12} className="text-orange-400" />
              龍 // RYU-ARCHIVE BANNER
            </span>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Identity & Bio Card */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="bento-card anime-hud-corners anime-speedlines relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-8 lg:col-span-8"
        >
          <div>
            <div className="mb-4 flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-2 rounded-full border px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider uppercase"
                style={{
                  borderColor: 'color-mix(in srgb, var(--primary-color) 45%, transparent)',
                  background: 'rgba(7, 9, 16, 0.55)',
                  color: 'var(--primary-color)',
                }}
              >
                <span className="h-2 w-2 animate-pulse rounded-full bg-amber-400" />
                覚醒 // SYSTEM ONLINE
              </span>
              {hasLongBio && <BioModal fullBio={rawSubtitle} />}
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              <span
                className="block text-base font-semibold tracking-wide uppercase sm:text-lg"
                style={{ color: profile.greetingColor || '#fec87c' }}
              >
                Hi, I&apos;m
              </span>
              <span className="gradient-text mt-1 block">{displayName}</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/80 sm:text-base">
              {firstLine}
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-5 border-t border-white/10 pt-5">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/academic"
                className="glow-on-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold transition-transform hover:-translate-y-0.5"
                style={{
                  background:
                    'var(--hero-primary-bg, linear-gradient(90deg, var(--primary-color), var(--secondary-color)))',
                  color: 'var(--hero-primary-text, #070910)',
                }}
              >
                <GraduationCap size={17} />
                Academic Profile
                <ArrowUpRight size={15} />
              </Link>

              {profile.resumeUrl && (
                <>
                  <a
                    href={profile.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glow-on-hover inline-flex items-center gap-2 rounded-full border px-4 py-2.5 text-sm font-semibold transition-all hover:-translate-y-0.5"
                    style={{
                      background: 'var(--hero-secondary-bg, rgba(7,9,16,0.55))',
                      color: 'var(--hero-secondary-text, var(--primary-color))',
                      borderColor: 'var(--hero-secondary-text, rgba(255,255,255,0.25))',
                    }}
                  >
                    <Eye size={15} />
                    View Resume
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/90 transition-all hover:-translate-y-0.5 hover:border-white/40 hover:text-white"
                  >
                    <Download size={15} />
                    Download CV
                  </a>
                </>
              )}

              {profile.email && (
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2.5 font-mono text-xs text-white/85 transition-all hover:border-white/40 hover:text-white"
                  title={`Copy ${profile.email}`}
                >
                  {copied ? (
                    <>
                      <Check size={14} style={{ color: 'var(--primary-color)' }} />
                      Copied email
                    </>
                  ) : (
                    <>
                      <Copy size={14} />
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
              <div className="flex flex-wrap items-center gap-3">
                {profile.linkedinUrl && (
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.05))',
                      color: 'var(--social-color, var(--text-muted))',
                    }}
                  >
                    <FaLinkedin size={18} />
                  </a>
                )}
                {profile.githubUrl && (
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.05))',
                      color: 'var(--social-color, var(--text-muted))',
                    }}
                  >
                    <FaGithub size={18} />
                  </a>
                )}
                {profile.twitterUrl && (
                  <a
                    href={profile.twitterUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="X (Twitter)"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.05))',
                      color: 'var(--social-color, var(--text-muted))',
                    }}
                  >
                    <FaXTwitter size={17} />
                  </a>
                )}
                {profile.email && (
                  <a
                    href={`mailto:${profile.email.trim()}`}
                    aria-label="Email"
                    title={`Email ${profile.email}`}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.05))',
                      color: 'var(--social-color, var(--text-muted))',
                    }}
                  >
                    <FaEnvelope size={17} />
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
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 transition-all hover:-translate-y-0.5 hover:scale-105"
                      style={{
                        background: 'var(--social-bg, rgba(255,255,255,0.05))',
                        color: 'var(--social-color, var(--text-muted))',
                      }}
                    >
                      <FaPhone size={15} />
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
          transition={{ duration: 0.45, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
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
        transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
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
