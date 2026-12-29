'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, X } from 'lucide-react';

export default function BioModal({ fullBio }: { fullBio: string }) {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/90 transition-all hover:border-white/30 hover:bg-white/10"
        title="Read Full Bio"
      >
        <User size={14} style={{ color: 'var(--primary-color)' }} />
        Read Full Bio
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              className="bento-card relative max-h-[85vh] w-full max-w-xl overflow-hidden rounded-3xl"
              style={{ backgroundColor: 'var(--bg-dark)' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                <div className="flex items-center gap-2.5">
                  <User size={18} style={{ color: 'var(--primary-color)' }} />
                  <h2 className="font-display text-lg font-bold text-white">About Me</h2>
                </div>
                <button
                  type="button"
                  aria-label="Close bio modal"
                  onClick={() => setIsOpen(false)}
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/70 transition-colors hover:bg-white/15 hover:text-white"
                >
                  <X size={16} />
                </button>
              </div>
              <div className="max-h-[68vh] overflow-y-auto px-6 py-5">
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-white/80 sm:text-base">
                  {fullBio}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
