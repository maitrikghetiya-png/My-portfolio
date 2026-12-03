import React from 'react';
import { ArrowRight } from 'lucide-react';

interface HazardTapeDividerProps {
  onViewAllProjects: () => void;
}

export const HazardTapeDivider: React.FC<HazardTapeDividerProps> = ({ onViewAllProjects }) => {
  const repeatedLabel = Array.from({ length: 12 }, (_, i) => (
    <span key={i} className="inline-flex items-center gap-4 px-3">
      <span>★</span>
      <span>FEATURED PROJECTS</span>
    </span>
  ));

  return (
    <div className="relative bg-[#f4f0e6] pt-10 pb-8 overflow-x-clip">
      {/* Tilted Yellow Caution Tape Banner */}
      <div className="relative -mx-6 -rotate-[2.4deg] hazard-tape-band border-y-2 border-[#171717] py-2.5 overflow-hidden">
        <div className="flex whitespace-nowrap w-max animate-tape-scroll font-condensed font-black text-2xl sm:text-3xl tracking-wide text-[#171717] uppercase select-none">
          <div className="flex">{repeatedLabel}</div>
          <div className="flex" aria-hidden="true">
            {repeatedLabel}
          </div>
        </div>
      </div>

      {/* Floating "ALL PROJECTS ->" Torn Sticker */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 flex justify-end mt-4 sm:-mt-3 relative z-10">
        <button
          type="button"
          onClick={onViewAllProjects}
          className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#d4d2cc] hover:bg-[#c8c5be] text-[#171717] font-hand font-bold text-xl rounded-md shadow-md -rotate-3 transition-transform hover:scale-105 cursor-pointer"
        >
          <span>ALL PROJECTS</span>
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
};
