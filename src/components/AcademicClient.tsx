'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  BookOpen,
  GraduationCap,
  Users,
} from 'lucide-react';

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

type FilterTab = 'ALL' | 'EDUCATION' | 'PUBLICATION' | 'CERTIFICATION';

export default function AcademicClient({ items }: { items: AcademicEntry[] }) {
  const [tab, setTab] = useState<FilterTab>('ALL');

  const education = useMemo(
    () => items.filter((i) => i.type.toUpperCase() === 'EDUCATION'),
    [items]
  );
  const publications = useMemo(
    () => items.filter((i) => i.type.toUpperCase() === 'PUBLICATION'),
    [items]
  );
  const certifications = useMemo(
    () =>
      items.filter(
        (i) =>
          i.type.toUpperCase() !== 'EDUCATION' &&
          i.type.toUpperCase() !== 'PUBLICATION'
      ),
    [items]
  );

  const tabs: { key: FilterTab; label: string; count: number }[] = [
    { key: 'ALL', label: 'All Records', count: items.length },
    { key: 'EDUCATION', label: 'Education', count: education.length },
    { key: 'PUBLICATION', label: 'Publications', count: publications.length },
    ...(certifications.length > 0
      ? [{ key: 'CERTIFICATION' as const, label: 'Certifications', count: certifications.length }]
      : []),
  ];

  const showEducation = tab === 'ALL' || tab === 'EDUCATION';
  const showPublications = tab === 'ALL' || tab === 'PUBLICATION';
  const showCertifications =
    (tab === 'ALL' || tab === 'CERTIFICATION') && certifications.length > 0;

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bento-card anime-hud-corners anime-speedlines mb-10 rounded-3xl p-6 sm:p-10"
      >
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs text-white/80 transition-colors hover:border-white/30 hover:text-white"
        >
          <ArrowLeft size={14} />
          Back to Showcase
        </Link>

        <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span
              className="font-mono text-xs uppercase tracking-widest"
              style={{ color: 'var(--primary-color)' }}
            >
              学術記録 // Academic Curriculum
            </span>
            <h1 className="font-display mt-1 text-4xl font-extrabold text-white sm:text-5xl">
              <span className="gradient-text">Academic</span> Profile
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
              Educational timeline, published research contributions, and verified certifications.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {tabs.map((t) => {
              const active = tab === t.key;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTab(t.key)}
                  className="cursor-pointer rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm"
                  style={{
                    borderColor: active
                      ? 'var(--primary-color)'
                      : 'var(--card-border)',
                    background: active
                      ? 'var(--primary-color)'
                      : 'rgba(255,255,255,0.03)',
                    color: active ? '#090b12' : 'var(--text-main)',
                  }}
                >
                  {t.label} ({t.count})
                </button>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Education Timeline */}
      {showEducation && (
        <div className="mb-14">
          <div className="mb-6 flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5"
              style={{ color: 'var(--primary-color)' }}
            >
              <GraduationCap size={20} />
            </span>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Education
            </h2>
          </div>

          {education.length === 0 ? (
            <div className="bento-card rounded-2xl p-8 text-center text-sm text-white/60">
              No education entries yet. Add them from the Admin Studio.
            </div>
          ) : (
            <div className="relative space-y-5 pl-6 before:absolute before:top-2 before:bottom-2 before:left-2 before:w-px before:bg-white/15 sm:pl-8">
              {education.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="bento-card relative rounded-2xl p-6"
                >
                  <span
                    className="absolute top-7 -left-[25px] h-3.5 w-3.5 rounded-full border-2 sm:-left-[33px]"
                    style={{
                      backgroundColor: 'var(--bg-dark)',
                      borderColor: 'var(--primary-color)',
                    }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className="font-mono text-xs font-semibold"
                      style={{ color: 'var(--secondary-color)' }}
                    >
                      {item.date}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[11px] text-white/65">
                      {item.institution}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-white/70">
                    {item.description}
                  </p>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                      style={{ color: 'var(--primary-color)' }}
                    >
                      View Credential <ArrowUpRight size={14} />
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Publications */}
      {showPublications && (
        <div className="mb-14">
          <div className="mb-6 flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5"
              style={{ color: 'var(--secondary-color)' }}
            >
              <BookOpen size={20} />
            </span>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Highlighted Publications
            </h2>
          </div>

          {publications.length === 0 ? (
            <div className="bento-card rounded-2xl p-8 text-center text-sm text-white/60">
              No publications yet. Add them from the Admin Studio.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {publications.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                  className="bento-card flex flex-col justify-between rounded-2xl p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className="rounded-full px-3 py-0.5 font-mono text-[11px] font-semibold"
                        style={{
                          background:
                            'color-mix(in srgb, var(--secondary-color) 18%, transparent)',
                          color: 'var(--secondary-color)',
                        }}
                      >
                        {item.institution || 'Publication'}
                      </span>
                      {item.date && (
                        <span className="font-mono text-xs text-white/50">
                          {item.date}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display mt-3 text-lg font-bold text-white">
                      {item.title}
                    </h3>

                    {item.authors && (
                      <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-white/60">
                        <Users size={13} />
                        {item.authors}
                      </p>
                    )}

                    {item.description && (
                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-white/70">
                        {item.description}
                      </p>
                    )}
                  </div>

                  {item.link && (
                    <div className="mt-5 border-t border-white/10 pt-4">
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                        style={{ color: 'var(--primary-color)' }}
                      >
                        Read Paper <ArrowUpRight size={14} />
                      </a>
                    </div>
                  )}
                </motion.article>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Certifications */}
      {showCertifications && (
        <div>
          <div className="mb-6 flex items-center gap-3">
            <span
              className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/5"
              style={{ color: 'var(--accent-color)' }}
            >
              <Award size={20} />
            </span>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Certifications &amp; Honors
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {certifications.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="bento-card flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs text-white/60">
                      {item.institution}
                    </span>
                    <span className="font-mono text-xs text-white/45">
                      {item.date}
                    </span>
                  </div>
                  <h3 className="font-display mt-2 text-lg font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-white/70">
                    {item.description}
                  </p>
                </div>

                {item.link && (
                  <div className="mt-4 border-t border-white/10 pt-3">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
                      style={{ color: 'var(--primary-color)' }}
                    >
                      Verify <ArrowUpRight size={14} />
                    </a>
                  </div>
                )}
              </motion.article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
