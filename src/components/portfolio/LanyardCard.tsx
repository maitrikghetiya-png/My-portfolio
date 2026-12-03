import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { RotateCw, MapPin } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../../data/portfolio';
import { SafeImage } from '../shared/SafeImage';

export const LanyardCard: React.FC = () => {
  const [rotationDeg, setRotationDeg] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const pointerStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  const isFlipped = Math.abs(Math.round(rotationDeg / 180)) % 2 === 1;

  // Subtle spring physics for lanyard sway & 3D tilt on pointer move
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const smoothX = useSpring(rawX, { stiffness: 180, damping: 18 });
  const smoothY = useSpring(rawY, { stiffness: 180, damping: 18 });

  const tiltX = useTransform(smoothY, [-1, 1], [8, -8]);
  const tiltY = useTransform(smoothX, [-1, 1], [-12, 12]);
  const swingZ = useTransform(smoothX, [-1, 1], [3.5, -3.5]);

  const flipBy = (delta: 180 | -180 = 180) => {
    setRotationDeg((prev) => prev + delta);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    swipedRef.current = false;
    pointerStartRef.current = { x: e.clientX, y: e.clientY };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    rawX.set(Math.max(-1, Math.min(1, nx)));
    rawY.set(Math.max(-1, Math.min(1, ny)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (pointerStartRef.current) {
      const dx = e.clientX - pointerStartRef.current.x;
      const dy = e.clientY - pointerStartRef.current.y;
      if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) {
        swipedRef.current = true;
        flipBy(dx > 0 ? 180 : -180);
      }
    }
    pointerStartRef.current = null;
    rawX.set(0);
    rawY.set(0);
  };

  const handlePointerLeave = () => {
    pointerStartRef.current = null;
    rawX.set(0);
    rawY.set(0);
  };

  const handleButtonClick = () => {
    if (swipedRef.current) {
      swipedRef.current = false;
      return;
    }
    flipBy(180);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      flipBy(180);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      flipBy(-180);
    }
  };

  return (
    <div className="relative flex flex-col items-center select-none">
      {/* Hanging Lanyard Strap + Metal Clasp */}
      <div className="relative flex flex-col items-center pointer-events-none -mb-2 z-10">
        <div className="w-7 sm:w-8 h-24 sm:h-32 lanyard-strap-weave shadow-md" />
        {/* Metallic clip bracket */}
        <div className="w-9 sm:w-10 h-4 rounded-sm bg-gradient-to-b from-[#71787d] to-[#3f4448] border border-[#222] shadow-sm -mt-0.5" />
        {/* Keyring loop */}
        <div className="w-4 h-4 rounded-full border-2 border-[#a1a8ad] -mt-1 shadow-xs" />
      </div>

      {/* Interactive 3D Flippable Portrait Card */}
      <motion.div
        ref={cardRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerLeave}
        onPointerLeave={handlePointerLeave}
        style={{
          perspective: '1100px',
          touchAction: 'pan-y',
          ...(prefersReducedMotion
            ? {}
            : {
                rotateX: tiltX,
                rotateY: tiltY,
                rotateZ: swingZ,
                transformOrigin: '50% -60px',
              }),
        }}
        initial={prefersReducedMotion ? false : { y: -24, opacity: 0, rotateZ: -4 }}
        animate={{ y: 0, opacity: 1, rotateZ: 0 }}
        transition={
          prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 120, damping: 14 }
        }
        className="w-[214px] sm:w-[240px] lg:w-[264px] aspect-[1.6/2.25]"
      >
        <button
          type="button"
          onClick={handleButtonClick}
          onKeyDown={handleKeyDown}
          aria-pressed={isFlipped}
          aria-label={
            isFlipped
              ? `${PORTFOLIO_OWNER.displayName} card back showing name, role, and short introduction. Press Enter, Space, or Arrow key to flip to portrait.`
              : `${PORTFOLIO_OWNER.displayName} portrait photograph front. Press Enter, Space, or Arrow key to flip card.`
          }
          className="relative w-full h-full preserve-3d cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075e61] rounded-[14px] group"
        >
          <motion.div
            animate={{ rotateY: rotationDeg }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: 'spring', stiffness: 210, damping: 23, mass: 0.9 }
            }
            style={{ transformStyle: 'preserve-3d' }}
            className="relative w-full h-full preserve-3d rounded-[14px] shadow-[6px_14px_26px_rgba(16,45,49,0.22)]"
          >
            {/* Front Face: Maitrik's Real Profile Photograph */}
            <div
              data-face="front"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(0deg) translateZ(1px)',
              }}
              className="absolute inset-0 rounded-[14px] overflow-hidden bg-white border-[3px] border-white/95"
            >
              {/* Lanyard slot punch */}
              <div
                aria-hidden="true"
                className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-9 h-2 rounded-full bg-[#e5e7eb] border border-[#cbd5e1] shadow-inner"
              />
              <SafeImage
                src={PORTFOLIO_OWNER.avatarUrl}
                alt={`${PORTFOLIO_OWNER.displayName} portrait`}
                className="w-full h-full object-cover object-top"
                fallbackTitle={PORTFOLIO_OWNER.displayName}
              />
              {/* Measured contrast scrim & front label */}
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/45 to-transparent text-left">
                <p className="text-xs font-semibold text-white tracking-wide">
                  {PORTFOLIO_OWNER.displayName}
                </p>
                <p className="text-[10px] text-white/85 flex items-center justify-between gap-2 mt-0.5">
                  <span className="truncate">{PORTFOLIO_OWNER.headline}</span>
                  <span className="inline-flex items-center gap-1 text-[#9edbd3] font-semibold shrink-0">
                    <RotateCw className="w-2.5 h-2.5" aria-hidden="true" /> Flip
                  </span>
                </p>
              </div>
            </div>

            {/* Back Face: Name, Role & Short Introduction over Holographic Pass Backdrop */}
            <div
              data-face="back"
              style={{
                backfaceVisibility: 'hidden',
                WebkitBackfaceVisibility: 'hidden',
                transform: 'rotateY(180deg) translateZ(1px)',
              }}
              className="absolute inset-0 rounded-[14px] overflow-hidden bg-[#f4f0e6] border-[3px] border-white/95 flex flex-col"
            >
              {/* Subtle authentic pass artwork background */}
              <SafeImage
                src={PORTFOLIO_OWNER.lanyardBackUrl}
                alt=""
                className="absolute inset-0 w-full h-full object-cover opacity-35 pointer-events-none"
                fallbackTitle={PORTFOLIO_OWNER.displayName}
              />

              {/* Frosted Tactile Card Surface ensuring clear contrast */}
              <div className="relative z-10 flex-1 m-2.5 mt-6 rounded-[10px] bg-[#faf7ef]/92 backdrop-blur-[2px] border border-[#dcd4c0] p-3.5 flex flex-col justify-between text-left shadow-xs">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tabular text-[9px] uppercase tracking-wider text-[#075e61] font-semibold">
                      ID · 2026
                    </span>
                    <span className="text-[10px] font-semibold text-[#256ef1]">
                      {PORTFOLIO_OWNER.heroAvailability}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-lg sm:text-xl font-bold text-[#172e50] leading-tight">
                    {PORTFOLIO_OWNER.displayName}
                  </h2>
                  <p className="text-xs font-semibold text-[#075e61] mt-0.5">
                    {PORTFOLIO_OWNER.headline}
                  </p>
                  <p className="text-[10px] text-[#4b5563] mt-1 inline-flex items-center gap-1">
                    <MapPin className="w-2.5 h-2.5 shrink-0" aria-hidden="true" />
                    <span>{PORTFOLIO_OWNER.heroLocationShort}</span>
                  </p>

                  <p className="mt-3 text-[11px] sm:text-xs leading-[1.45] text-[#28231e]">
                    {PORTFOLIO_OWNER.aboutParagraph}
                  </p>
                </div>

                <div className="pt-2 border-t border-[#e2dac7] flex items-center justify-between text-[10px] text-[#57534e]">
                  <span className="truncate">{PORTFOLIO_OWNER.degree}</span>
                  <span className="inline-flex items-center gap-1 text-[#075e61] font-semibold shrink-0">
                    <RotateCw className="w-2.5 h-2.5" aria-hidden="true" /> Photo
                  </span>
                </div>
              </div>

              {/* Lanyard slot punch */}
              <div
                aria-hidden="true"
                className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-9 h-2 rounded-full bg-[#e5e7eb] border border-[#cbd5e1] shadow-inner"
              />
            </div>
          </motion.div>
        </button>
      </motion.div>

      {/* Screen-reader live status announcement + accessible explicit flip toggle */}
      <span className="sr-only" aria-live="polite">
        {isFlipped
          ? `Showing back of ${PORTFOLIO_OWNER.displayName} card with role and short introduction.`
          : `Showing front of ${PORTFOLIO_OWNER.displayName} card with profile photograph.`}
      </span>

      <button
        type="button"
        onClick={() => flipBy(180)}
        className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#172e50]/85 hover:text-[#075e61] transition-colors cursor-pointer py-1 px-2 rounded-md focus-visible:outline-2 focus-visible:outline-[#075e61]"
      >
        <RotateCw className="w-3 h-3" aria-hidden="true" />
        <span>{isFlipped ? 'Show portrait front' : 'Flip portrait card'}</span>
      </button>
    </div>
  );
};
