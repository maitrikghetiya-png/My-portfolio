import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { FolderOpen, Award, Image as ImageIcon } from 'lucide-react';
import {
  GALLERY_ITEMS,
  ACTIVE_GALLERY_CATEGORIES,
  GalleryFilterCategory,
  GalleryItem,
} from '../../data/gallery';
import { SafeImage } from '../shared/SafeImage';
import { MarkerCapsule } from '../shared/MarkerCapsule';

interface XpGallerySectionProps {
  fullMode?: boolean;
  onSelectGalleryItem: (item: GalleryItem, visibleList?: GalleryItem[]) => void;
  onViewAllGallery?: () => void;
}

const GALLERY_LETTERS = [
  { char: 'G', bg: '#f4d84a', color: '#111111', rot: -6 },
  { char: 'A', bg: '#00b8b0', color: '#ffffff', rot: 4 },
  { char: 'L', bg: '#172e50', color: '#ffffff', rot: -3 },
  { char: 'L', bg: '#f97316', color: '#ffffff', rot: 5 },
  { char: 'E', bg: '#e11d48', color: '#ffffff', rot: -4 },
  { char: 'R', bg: '#7c3aed', color: '#ffffff', rot: 3 },
  { char: 'Y', bg: '#16a34a', color: '#ffffff', rot: -5 },
];

const XpWindowCard: React.FC<{
  item: GalleryItem;
  isFocused: boolean;
  showCaption?: boolean;
  lazy?: boolean;
  onFocus: () => void;
  onInspect: () => void;
  onMissingImage: (id: string) => void;
  className?: string;
  style?: React.CSSProperties;
}> = ({
  item,
  isFocused,
  showCaption = false,
  lazy = true,
  onFocus,
  onInspect,
  onMissingImage,
  className = '',
  style,
}) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      style={style}
      onMouseEnter={onFocus}
      whileHover={prefersReducedMotion || style?.position === 'absolute' ? undefined : { y: -4 }}
      transition={{ duration: 0.2 }}
      className={`group rounded-t-md bg-[#ece9d8] border-2 shadow-[4px_8px_18px_rgba(0,0,0,0.3)] transition-all duration-200 ${
        isFocused ? 'border-[#0054e3] shadow-[6px_12px_24px_rgba(0,0,0,0.38)]' : 'border-[#0831d9]/80'
      } ${className}`}
    >
      {/* Classic XP Teal Title Bar */}
      <div className="bg-gradient-to-r from-[#008080] via-[#0a9191] to-[#005f6b] px-2 py-1 flex items-center justify-between gap-2 select-none">
        <div className="flex items-center gap-1.5 min-w-0">
          {item.kind === 'Certificates' ? (
            <Award className="w-3 h-3 text-[#f4d84a] shrink-0" aria-hidden="true" />
          ) : (
            <ImageIcon className="w-3 h-3 text-[#9edbd3] shrink-0" aria-hidden="true" />
          )}
          <span className="text-[11px] font-bold text-white truncate tracking-tight">
            {item.windowFilename}
          </span>
        </div>

        {/* Classic Window Chrome */}
        <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
          <span className="w-3.5 h-3.5 rounded-[2px] bg-[#ece9d8] border border-black/30 text-[#111] text-[9px] font-bold flex items-center justify-center leading-none">
            _
          </span>
          <span className="w-3.5 h-3.5 rounded-[2px] bg-[#ece9d8] border border-black/30 text-[#111] text-[9px] font-bold flex items-center justify-center leading-none">
            □
          </span>
          <span className="w-3.5 h-3.5 rounded-[2px] bg-[#d9483b] border border-black/30 text-white text-[9px] font-bold flex items-center justify-center leading-none">
            ×
          </span>
        </div>
      </div>

      {/* Clickable Lazy-Loaded Image Frame + Caption */}
      <button
        type="button"
        onClick={onInspect}
        className="block w-full text-left p-2 bg-[#faf7ef] hover:bg-white transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0054e3]"
        aria-label={`Inspect ${item.title}`}
      >
        <div
          className={`w-full overflow-hidden bg-white border border-[#c8c4b4] ${
            showCaption
              ? item.aspectVariant === 'square'
                ? 'aspect-[4/3]'
                : item.aspectVariant === 'wide'
                ? 'aspect-[16/10]'
                : 'aspect-[16/11]'
              : 'aspect-[16/11]'
          }`}
        >
          <SafeImage
            src={item.imageUrl}
            alt={item.title}
            loading={lazy ? 'lazy' : 'eager'}
            decoding={lazy ? 'async' : 'sync'}
            onImageError={() => onMissingImage(item.id)}
            className="w-full h-full object-contain bg-white transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            fallbackTitle={item.title}
          />
        </div>

        <div className="pt-2 px-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-bold text-[#171717] truncate">{item.title}</span>
            <span className="text-[10px] font-mono-tabular text-[#57534e] shrink-0">
              {item.year}
            </span>
          </div>

          {showCaption && (
            <>
              <p className="text-[11px] font-semibold text-[#075e61] mt-0.5 truncate">
                {item.kind} · {item.issuer}
              </p>
              <p className="text-xs text-[#3f3f46] leading-relaxed mt-1.5 line-clamp-2">
                {item.caption}
              </p>
            </>
          )}
        </div>
      </button>
    </motion.div>
  );
};

export const XpGallerySection: React.FC<XpGallerySectionProps> = ({
  fullMode = false,
  onSelectGalleryItem,
  onViewAllGallery,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryFilterCategory>('All');
  const [focusedId, setFocusedId] = useState<string>(GALLERY_ITEMS[0]?.id ?? '');
  const [missingIds, setMissingIds] = useState<Record<string, boolean>>({});

  const markImageMissing = (id: string) => {
    setMissingIds((prev) => (prev[id] ? prev : { ...prev, [id]: true }));
  };

  // Strictly omit any item whose image failed to load or is absent
  const availableItems = useMemo(
    () => GALLERY_ITEMS.filter((item) => Boolean(item.imageUrl) && !missingIds[item.id]),
    [missingIds]
  );

  const visibleItems = useMemo(() => {
    if (fullMode) {
      if (selectedCategory === 'All') return availableItems;
      return availableItems.filter(
        (item) => item.kind === selectedCategory || item.subCategory === selectedCategory
      );
    }
    return availableItems.filter((item) => item.featuredInXpDesktop);
  }, [availableItems, fullMode, selectedCategory]);

  const activeWindowItem =
    availableItems.find((item) => item.id === focusedId) ?? availableItems[0];

  const timeString = '10:42 PM';

  if (availableItems.length === 0) {
    return null;
  }

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="xp-bliss-backdrop relative pt-16 sm:pt-24 pb-0 overflow-hidden scroll-mt-[132px]"
    >
      <div className="max-w-[1220px] mx-auto px-4 sm:px-8 pb-12">
        {/* Ransom-Note Magazine-Cutout GALLERY Header */}
        <div className="flex flex-col items-center text-center mb-10">
          <h2 id="gallery-heading" className="sr-only">
            Gallery — Project Screenshots &amp; Verified Certificates
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2.5 select-none">
            {GALLERY_LETTERS.map((tile, idx) => (
              <span
                key={idx}
                className="w-10 h-12 sm:w-12 sm:h-14 flex items-center justify-center font-condensed font-black text-2xl sm:text-3xl shadow-[3px_5px_12px_rgba(0,0,0,0.28)] border border-white/60"
                style={{
                  backgroundColor: tile.bg,
                  color: tile.color,
                  transform: `rotate(${tile.rot}deg)`,
                }}
              >
                {tile.char}
              </span>
            ))}
          </div>
          <p className="mt-4 px-4 py-1.5 rounded-full bg-white/88 backdrop-blur-xs text-xs sm:text-sm font-medium text-[#172e50] shadow-xs">
            Verified Certificates &amp; Real Project Screenshots ({availableItems.length} Items)
          </p>
        </div>

        {/* Category Filter Bar in Full Gallery Mode */}
        {fullMode && (
          <div className="mb-8 p-3.5 rounded-xl bg-white/92 backdrop-blur-xs border border-white shadow-md flex flex-wrap items-center justify-center gap-2.5">
            {ACTIVE_GALLERY_CATEGORIES.map((category, idx) => (
              <MarkerCapsule
                key={category}
                tone={(idx % 4) as 0 | 1 | 2 | 3}
                active={selectedCategory === category}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </MarkerCapsule>
            ))}
          </div>
        )}

        {/* Home Mode: Overlapping XP Desktop Canvas on Desktop + Responsive Grid on Mobile */}
        {!fullMode ? (
          <>
            {/* Desktop Overlapping Windows Canvas */}
            <div className="hidden lg:block relative w-full h-[710px] rounded-xl">
              {visibleItems.map((item) => {
                const isFocused = focusedId === item.id;
                if (!item.desktopPos) return null;
                return (
                  <XpWindowCard
                    key={item.id}
                    item={item}
                    lazy={false}
                    isFocused={isFocused}
                    onFocus={() => setFocusedId(item.id)}
                    onInspect={() => onSelectGalleryItem(item, availableItems)}
                    onMissingImage={markImageMissing}
                    className="absolute"
                    style={{
                      top: item.desktopPos.top,
                      left: item.desktopPos.left,
                      width: item.desktopPos.width,
                      zIndex: isFocused ? 20 : item.desktopPos.zIndex,
                      transform: `rotate(${item.desktopPos.rotate}deg)`,
                    }}
                  />
                );
              })}

              {/* Desktop Shortcut Icon — View All Items */}
              {onViewAllGallery && (
                <button
                  type="button"
                  onClick={onViewAllGallery}
                  className="absolute bottom-6 right-5 z-25 flex flex-col items-center gap-1.5 p-2.5 rounded-lg hover:bg-white/25 transition-colors cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-lg bg-[#f4d84a] border-2 border-[#172e50] shadow-md flex items-center justify-center group-hover:scale-105 transition-transform">
                    <FolderOpen className="w-6 h-6 text-[#172e50]" aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.85)] bg-black/35 px-2 py-0.5 rounded-sm">
                    View All ({availableItems.length})
                  </span>
                </button>
              )}
            </div>

            {/* Mobile / Tablet Clean Grid */}
            <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-5">
              {visibleItems.map((item) => (
                <XpWindowCard
                  key={item.id}
                  item={item}
                  showCaption={true}
                  isFocused={focusedId === item.id}
                  onFocus={() => setFocusedId(item.id)}
                  onInspect={() => onSelectGalleryItem(item, availableItems)}
                  onMissingImage={markImageMissing}
                />
              ))}
            </div>

            {onViewAllGallery && (
              <div className="mt-7 flex justify-center lg:hidden">
                <button
                  type="button"
                  onClick={onViewAllGallery}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#172e50] text-sm font-semibold shadow-md cursor-pointer"
                >
                  <FolderOpen className="w-4 h-4" aria-hidden="true" />
                  <span>View All {availableItems.length} Gallery Items</span>
                </button>
              </div>
            )}
          </>
        ) : (
          /* Full Gallery Mode: Responsive Masonry Columns */
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
            {visibleItems.map((item) => (
              <div key={item.id} className="break-inside-avoid">
                <XpWindowCard
                  item={item}
                  showCaption={true}
                  isFocused={focusedId === item.id}
                  onFocus={() => setFocusedId(item.id)}
                  onInspect={() => onSelectGalleryItem(item, visibleItems)}
                  onMissingImage={markImageMissing}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Windows XP Taskbar Strip */}
      {activeWindowItem && (
        <div className="xp-taskbar-bar h-9 px-2 flex items-center justify-between text-white text-xs select-none border-t border-white/30">
          <div className="flex items-center gap-2 min-w-0">
            <button
              type="button"
              onClick={() => {
                if (!fullMode && onViewAllGallery) {
                  onViewAllGallery();
                } else {
                  onSelectGalleryItem(activeWindowItem, visibleItems);
                }
              }}
              className="xp-start-btn h-7 px-3 rounded-r-full rounded-l-xs flex items-center gap-1.5 font-bold italic tracking-tight text-white cursor-pointer shrink-0"
            >
              <span className="w-3.5 h-3.5 rounded-xs bg-white/90 text-[#308220] text-[9px] font-black not-italic flex items-center justify-center">
                XP
              </span>
              <span>start</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectGalleryItem(activeWindowItem, availableItems)}
              className="h-6 px-3 rounded-xs bg-[#1e52c8] border border-white/25 hover:bg-[#2d66e3] text-[11px] font-medium truncate max-w-[230px] sm:max-w-[320px] cursor-pointer"
            >
              {activeWindowItem.windowFilename}
            </button>
          </div>

          <div className="h-full px-3 bg-[#0f8fe6]/60 border-l border-white/25 flex items-center font-mono-tabular text-[11px] shrink-0">
            {timeString}
          </div>
        </div>
      )}
    </section>
  );
};
