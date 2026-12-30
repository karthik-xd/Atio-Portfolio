'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import { Sparkles, Search, ArrowUpRight } from 'lucide-react';

type SearchDoc = {
  id: string;
  title: string;
  category: string;
  text: string;
  link?: string | null;
};

type MatchResult = SearchDoc & {
  score: number;
  matchedTerms: string[];
};

const QUICK_PROMPTS = [
  'computer vision drone bird detection',
  'C++ DirectX video slicer',
  'networking firewall tunnel WinDivert',
  'graph theory vascular medicine',
  'Next.js AI quant NitroStack',
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9+.#/\s-]/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

export default function AskPortfolio({
  docs,
}: {
  docs: SearchDoc[];
}) {
  const [query, setQuery] = useState('computer vision drone bird detection');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const queryRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [ribbonPaths, setRibbonPaths] = useState<string[]>([]);

  const scoredDocs = useMemo<MatchResult[]>(() => {
    const qTerms = Array.from(new Set(tokenize(query)));
    return docs
      .map((doc) => {
        const corpus = `${doc.title} ${doc.category} ${doc.text}`.toLowerCase();
        const docTokens = new Set(tokenize(corpus));
        const matchedTerms: string[] = [];
        let score = 0;

        qTerms.forEach((term) => {
          if (docTokens.has(term)) {
            score += 2.0;
            matchedTerms.push(term);
          } else if (corpus.includes(term)) {
            score += 1.25;
            matchedTerms.push(term);
          }
          // Partial prefix boost
          if (!matchedTerms.includes(term)) {
            for (const dt of docTokens) {
              if (dt.startsWith(term) || term.startsWith(dt)) {
                score += 0.65;
                matchedTerms.push(term);
                break;
              }
            }
          }
        });

        // Normalize into 0..100 visual range
        const normalized =
          qTerms.length > 0 ? Math.min(99, Math.round((score / (qTerms.length * 1.9)) * 100)) : 50;

        return {
          ...doc,
          score: Math.max(8, normalized),
          matchedTerms,
        };
      })
      .sort((a, b) => b.score - a.score);
  }, [docs, query]);

  const topMatches = useMemo(() => scoredDocs.slice(0, 3), [scoredDocs]);

  // Compute SVG Bezier curves connecting query box to top 3 match cards
  useEffect(() => {
    const updateRibbons = () => {
      const container = containerRef.current;
      const qEl = queryRef.current;
      if (!container || !qEl) return;

      const cRect = container.getBoundingClientRect();
      const qRect = qEl.getBoundingClientRect();
      const startX = qRect.right - cRect.left;
      const startY = qRect.top + qRect.height / 2 - cRect.top;

      const nextPaths: string[] = [];
      topMatches.forEach((_, idx) => {
        const cardEl = cardRefs.current[idx];
        if (!cardEl) return;
        const tRect = cardEl.getBoundingClientRect();
        const endX = tRect.left - cRect.left;
        const endY = tRect.top + tRect.height / 2 - cRect.top;
        const midX = (startX + endX) / 2;
        nextPaths.push(`M ${startX} ${startY} C ${midX} ${startY}, ${midX} ${endY}, ${endX} ${endY}`);
      });

      setRibbonPaths(nextPaths);
    };

    updateRibbons();
    window.addEventListener('resize', updateRibbons);
    return () => window.removeEventListener('resize', updateRibbons);
  }, [topMatches, query]);

  const activeDoc = scoredDocs[selectedIndex] ?? scoredDocs[0];

  return (
    <section id="ask" className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span
            className="font-mono text-xs uppercase tracking-widest"
            style={{ color: 'var(--primary-color)' }}
          >
            03 // Semantic Search
          </span>
          <h2 className="font-display mt-1 text-3xl font-extrabold text-white sm:text-5xl">
            Ask my{' '}
            <span className="font-editorial gradient-text font-normal">
              portfolio
            </span>
          </h2>
        </div>
        <p className="max-w-sm text-xs leading-relaxed text-white/60 sm:text-sm">
          Client-side vector &amp; keyword similarity across {docs.length} live projects and
          academic entries with live Bezier match traces.
        </p>
      </div>

      <div className="bento-card anime-hud-corners relative overflow-hidden rounded-3xl p-6 sm:p-8">
        {/* Quick suggestion chips */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          <span className="mr-1 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/50">
            <Sparkles size={12} style={{ color: 'var(--secondary-color)' }} />
            Try:
          </span>
          {QUICK_PROMPTS.map((chip) => {
            const active = query === chip;
            return (
              <button
                key={chip}
                type="button"
                onClick={() => {
                  setQuery(chip);
                  setSelectedIndex(0);
                }}
                className={`cursor-pointer px-3 py-1 font-mono text-[11px] transition-all ${
                  active
                    ? 'chamfer-cut-sm font-bold text-[#070910]'
                    : 'rounded-full border border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white'
                }`}
                style={
                  active
                    ? {
                        background:
                          'linear-gradient(120deg, var(--primary-color), var(--secondary-color))',
                      }
                    : undefined
                }
              >
                {chip}
              </button>
            );
          })}
        </div>

        {/* Query Input -> Bezier Match Ribbons -> Top 3 Ranked Results */}
        <div ref={containerRef} className="relative grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Desktop Bezier Match Ribbons */}
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block"
          >
            {ribbonPaths.map((d, idx) => (
              <path
                key={idx}
                d={d}
                fill="none"
                stroke={idx === 0 ? 'var(--primary-color)' : 'rgba(255,255,255,0.22)'}
                strokeWidth={idx === 0 ? 2.2 : 1.3}
                strokeDasharray={idx === 0 ? undefined : '4 4'}
                opacity={idx === 0 ? 0.85 : 0.6}
              />
            ))}
          </svg>

          {/* Left: Search Box */}
          <div className="relative z-10 flex flex-col justify-center lg:col-span-5">
            <div
              ref={queryRef}
              className="rounded-2xl border border-white/15 bg-black/50 p-5 backdrop-blur-md"
            >
              <label
                htmlFor="ask-portfolio-input"
                className="font-mono text-[11px] uppercase tracking-widest text-white/50"
              >
                Query Vector
              </label>
              <div className="relative mt-2.5">
                <Search
                  size={16}
                  className="pointer-events-none absolute top-1/2 left-3.5 -translate-y-1/2"
                  style={{ color: 'var(--primary-color)' }}
                />
                <input
                  id="ask-portfolio-input"
                  type="text"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSelectedIndex(0);
                  }}
                  placeholder="Ask about C++, AI, CV, AWS, Python..."
                  className="w-full rounded-xl border border-white/15 bg-white/[0.04] py-3 pr-4 pl-10 text-sm text-white placeholder:text-white/35 focus:border-[var(--primary-color)] focus:outline-none"
                />
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {tokenize(query).map((tok) => (
                  <span
                    key={tok}
                    className="rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[10px]"
                    style={{ color: 'var(--secondary-color)' }}
                  >
                    #{tok}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Top 3 Ranked Matches */}
          <div className="relative z-10 flex flex-col gap-3 lg:col-span-7">
            {topMatches.map((match, idx) => (
              <div
                key={match.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                onClick={() => setSelectedIndex(idx)}
                className={`cursor-pointer rounded-2xl border p-4 transition-all ${
                  idx === selectedIndex
                    ? 'border-[var(--primary-color)] bg-white/[0.07]'
                    : 'border-white/10 bg-black/35 hover:border-white/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color: 'var(--primary-color)' }}
                    >
                      {match.score}% match
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] text-white/65">
                      {match.category}
                    </span>
                  </div>
                  {match.link && (
                    <a
                      href={match.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold hover:underline"
                      style={{ color: 'var(--secondary-color)' }}
                    >
                      Repo <ArrowUpRight size={12} />
                    </a>
                  )}
                </div>
                <h3 className="font-display mt-1.5 text-sm font-bold text-white sm:text-base">
                  {match.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-white/65">
                  {match.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Similarity Bar Chart Across All Indexed Works */}
        {scoredDocs.length > 0 && (
          <div className="mt-8 border-t border-white/10 pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/50">
                Similarity Distribution ({scoredDocs.length} Indexed Entries)
              </span>
              {activeDoc && (
                <span className="font-mono text-xs text-white/80">
                  Selected: <strong style={{ color: 'var(--primary-color)' }}>{activeDoc.title}</strong> ({activeDoc.score}%)
                </span>
              )}
            </div>

            <div className="flex h-16 items-end gap-1.5">
              {scoredDocs.map((doc, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={doc.id}
                    type="button"
                    title={`${doc.title} (${doc.score}%)`}
                    onClick={() => setSelectedIndex(idx)}
                    className="group relative flex-1 cursor-pointer rounded-t-md transition-all hover:opacity-100"
                    style={{
                      height: `${Math.max(16, doc.score)}%`,
                      background: isSelected
                        ? 'linear-gradient(180deg, var(--primary-color), var(--secondary-color))'
                        : 'rgba(255,255,255,0.16)',
                    }}
                  />
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
