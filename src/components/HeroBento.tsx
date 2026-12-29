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
      {/* Ambient radial glow */}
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
        {/* Main Identity Bento Cell */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: 'easeOut' }}
          className="bento-card relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 sm:p-9 lg:col-span-8"
        >
          <div>
            {/* Top badge row */}
            <div className="mb-6 flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1 font-mono text-xs text-white/80">
                <span
                  className="h-2 w-2 animate-pulse rounded-full"
                  style={{ backgroundColor: 'var(--primary-color)' }}
                />
                Available for Collaboration
              </span>
              {hasLongBio && <BioModal fullBio={rawSubtitle} />}
            </div>

            {/* Headline */}
            <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              <span
                className="block text-xl font-medium tracking-normal sm:text-2xl"
                style={{ color: profile.greetingColor || 'var(--text-muted)' }}
              >
                Hi, I&apos;m
              </span>
              <span className="gradient-text mt-1 block">{displayName}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
              {firstLine}
            </p>
          </div>

          {/* Actions + Socials */}
          <div className="mt-8 flex flex-col gap-6 border-t border-white/10 pt-6">
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/academic"
                className="glow-on-hover inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-transform hover:-translate-y-0.5"
                style={{
                  background:
                    'var(--hero-primary-bg, linear-gradient(90deg, var(--primary-color), var(--secondary-color)))',
                  color: 'var(--hero-primary-text, #090b12)',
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
                      background: 'var(--hero-secondary-bg, rgba(255,255,255,0.04))',
                      color: 'var(--hero-secondary-text, var(--primary-color))',
                      borderColor: 'var(--hero-secondary-text, rgba(255,255,255,0.2))',
                    }}
                  >
                    <Eye size={15} />
                    View Resume
                  </a>
                  <a
                    href={profile.resumeUrl}
                    download
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 text-sm font-medium text-white/85 transition-all hover:-translate-y-0.5 hover:border-white/30 hover:text-white"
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
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2.5 font-mono text-xs text-white/80 transition-all hover:border-white/30 hover:text-white"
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

            {/* Social Icons */}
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
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.04))',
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
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.04))',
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
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.04))',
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
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all hover:-translate-y-0.5 hover:scale-105"
                    style={{
                      background: 'var(--social-bg, rgba(255,255,255,0.04))',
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
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-all hover:-translate-y-0.5 hover:scale-105"
                      style={{
                        background: 'var(--social-bg, rgba(255,255,255,0.04))',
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

        {/* Portrait & Live Stats Bento Cell */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08, ease: 'easeOut' }}
          className="bento-card flex flex-col items-center justify-between rounded-3xl p-6 sm:p-7 lg:col-span-4"
        >
          <div className="flex w-full items-center justify-between font-mono text-[11px] uppercase tracking-wider text-white/50">
            <span>Profile</span>
            <span style={{ color: 'var(--primary-color)' }}>Live CMS</span>
          </div>

          <div
            className="relative my-5 shrink-0 rounded-full"
            style={{
              width: 'min(var(--profile-size, 220px), 230px)',
              height: 'min(var(--profile-size, 220px), 230px)',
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
            <div className="rounded-xl bg-white/[0.03] px-2 py-2.5">
              <div className="font-display text-lg font-bold text-white">
                {stats.totalItems}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                Works
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.03] px-2 py-2.5">
              <div className="font-display text-lg font-bold text-white">
                {stats.totalAcademic}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                Academic
              </div>
            </div>
            <div className="rounded-xl bg-white/[0.03] px-2 py-2.5">
              <div className="font-display text-lg font-bold text-white">
                {stats.totalPhotos}
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-white/50">
                Gallery
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Capabilities / Highlights Strip */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.16, ease: 'easeOut' }}
        className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        <div className="bento-card flex items-start gap-4 rounded-2xl p-5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5"
            style={{ color: 'var(--primary-color)' }}
          >
            <Code2 size={20} />
          </span>
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Engineering &amp; Prototypes
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-white/60">
              Full-stack builds, hackathons, and interactive web software across{' '}
              {stats.categoriesCount || 1}{' '}
              {(stats.categoriesCount || 1) === 1 ? 'discipline' : 'disciplines'}.
            </p>
          </div>
        </div>

        <Link href="/academic" className="bento-card group flex items-start gap-4 rounded-2xl p-5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5"
            style={{ color: 'var(--secondary-color)' }}
          >
            <BookOpen size={20} />
          </span>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-white">
                Research &amp; Academic
              </h3>
              <ArrowUpRight
                size={14}
                className="text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              />
            </div>
            <p className="mt-1 text-xs leading-relaxed text-white/60">
              Education timeline, highlighted papers, and certifications.
            </p>
          </div>
        </Link>

        <a href="#work" className="bento-card group flex items-start gap-4 rounded-2xl p-5">
          <span
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/5"
            style={{ color: 'var(--accent-color)' }}
          >
            {stats.totalPhotos > 0 ? <Film size={20} /> : <Layers size={20} />}
          </span>
          <div className="flex-1">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-white">
                Interactive Media Showcase
              </h3>
              <ArrowUpRight
                size={14}
                className="text-white/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
              />
            </div>
            <p className="mt-1 text-xs leading-relaxed text-white/60">
              Multi-slide galleries, downloadable demo reels, and embedded PDFs.
            </p>
          </div>
        </a>
      </motion.div>
    </section>
  );
}
