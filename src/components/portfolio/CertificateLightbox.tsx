import React, { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Award, Calendar, Hash, Image as ImageIcon } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { GalleryItem } from '../../data/gallery';
import { SafeImage } from '../shared/SafeImage';

interface CertificateLightboxProps {
  item: GalleryItem | null;
  allItems: GalleryItem[];
  onClose: () => void;
  onSelect: (item: GalleryItem) => void;
}

export const CertificateLightbox: React.FC<CertificateLightboxProps> = ({
  item,
  allItems,
  onClose,
  onSelect,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const currentIndex = item ? allItems.findIndex((a) => a.id === item.id) : -1;

  const goPrev = () => {
    if (allItems.length === 0) return;
    if (currentIndex < 0) {
      onSelect(allItems[0]);
      return;
    }
    const prevIndex = (currentIndex - 1 + allItems.length) % allItems.length;
    onSelect(allItems[prevIndex]);
  };

  const goNext = () => {
    if (allItems.length === 0) return;
    if (currentIndex < 0) {
      onSelect(allItems[0]);
      return;
    }
    const nextIndex = (currentIndex + 1) % allItems.length;
    onSelect(allItems[nextIndex]);
  };

  useEffect(() => {
    if (!item) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-dialog-title"
          onClick={onClose}
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-3xl bg-[#faf7ef] rounded-2xl overflow-hidden shadow-2xl border border-[#dcd4c0] my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Title Bar */}
            <div className="px-5 py-3.5 bg-[#008080] text-white flex items-center justify-between gap-4">
              <div className="flex items-center gap-2 min-w-0">
                {item.kind === 'Certificates' ? (
                  <Award className="w-4 h-4 text-[#f4d84a] shrink-0" aria-hidden="true" />
                ) : (
                  <ImageIcon className="w-4 h-4 text-[#9edbd3] shrink-0" aria-hidden="true" />
                )}
                <span className="text-xs font-bold tracking-wide truncate">
                  {item.windowFilename} ({currentIndex >= 0 ? currentIndex + 1 : 1} /{' '}
                  {Math.max(allItems.length, 1)})
                </span>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Previous gallery item"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Next gallery item"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close gallery lightbox"
                  className="w-8 h-8 rounded-full bg-white/15 hover:bg-[#d9483b] flex items-center justify-center cursor-pointer ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Smooth Animated Image Frame */}
            <div className="p-4 sm:p-6 bg-[#e9e4d7]">
              <div className="rounded-lg overflow-hidden bg-white border border-[#cfc6b2] shadow-md">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={item.id}
                    initial={prefersReducedMotion ? false : { opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, x: -10 }}
                    transition={{ duration: 0.18 }}
                  >
                    <SafeImage
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full max-h-[55vh] object-contain mx-auto bg-white"
                      fallbackTitle={item.title}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Caption & Metadata */}
            <div className="px-6 py-5 bg-[#faf7ef]">
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded-full bg-[#172e50] text-white text-[11px] font-semibold">
                  {item.subCategory ? `${item.kind} · ${item.subCategory}` : item.kind}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-[#57534e]">
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  {item.date}
                </span>
                {item.credentialId && (
                  <span className="inline-flex items-center gap-1 text-xs font-mono-tabular text-[#075e61] bg-[#9edbd3]/30 px-2 py-0.5 rounded-md">
                    <Hash className="w-3 h-3" aria-hidden="true" />
                    ID: {item.credentialId}
                  </span>
                )}
              </div>

              <h2
                id="certificate-dialog-title"
                className="text-xl sm:text-2xl font-display font-bold text-[#111111]"
              >
                {item.title}
              </h2>
              <p className="text-xs font-semibold text-[#075e61] mt-1">{item.issuer}</p>
              <p className="text-sm text-[#3f3f46] leading-relaxed mt-3">{item.caption}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
