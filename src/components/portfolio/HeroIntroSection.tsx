import React from 'react';
import { motion } from 'framer-motion';
import { PORTFOLIO_OWNER, FEATURED_ORGANIZATIONS } from '../../data/portfolio';
import { LanyardCard } from './LanyardCard';
import { MarkerCapsule } from '../shared/MarkerCapsule';

interface HeroIntroSectionProps {
  onExploreWork: () => void;
  onSelectOrganization?: (orgId: string) => void;
}

export const HeroIntroSection: React.FC<HeroIntroSectionProps> = ({
  onExploreWork,
  onSelectOrganization,
}) => {
  return (
    <section
      aria-labelledby="intro-title"
      className="relative overflow-hidden pb-16 sm:pb-20"
      style={{
        background: 'linear-gradient(180deg, #f4f0e6 0% 56%, #e1e2e4 56% 100%)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12">
        {/* Reference 2 asymmetric 3-column creative hero grid */}
        <div className="grid grid-cols-1 md:grid-cols-[34%_32%_34%] lg:grid-cols-[34%_33%_33%] items-start gap-y-8 md:gap-y-0">
          {/* Column 1: Handwritten Greeting, Large Expressive Typography, Description, Location & Availability */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="pt-8 sm:pt-12 lg:pt-16 md:pr-4 z-10"
          >
            <p className="font-hand text-[28px] sm:text-[34px] font-bold text-[#008a83] -rotate-2 leading-none mb-2 select-none">
              {PORTFOLIO_OWNER.heroGreeting}
            </p>

            <h1 id="intro-title" className="text-[#172e50] leading-none select-none">
              <span className="sr-only">{PORTFOLIO_OWNER.heroHeadline}</span>
              {/* Multi-font editorial typography lockup mirroring Reference 2 */}
              <span aria-hidden="true" className="block">
                <span className="flex items-baseline flex-wrap gap-x-1.5">
                  <span className="font-display italic font-semibold text-[58px] sm:text-[70px] lg:text-[82px] leading-[0.82] text-[#172e50]">
                    I
                  </span>
                  <span className="font-condensed font-black uppercase tracking-tight text-[30px] sm:text-[36px] lg:text-[42px] text-[#172e50]">
                    build ideas
                  </span>
                </span>

                <span className="flex items-baseline gap-2 -mt-1 pl-4 sm:pl-8">
                  <span className="font-condensed font-black uppercase tracking-tight text-[24px] sm:text-[30px] lg:text-[34px] text-[#172e50]">
                    into
                  </span>
                  <span className="font-hand font-bold text-[56px] sm:text-[68px] lg:text-[78px] leading-[0.78] text-[#008a83]">
                    reality.
                  </span>
                </span>
              </span>
            </h1>

            {/* Description, Location & Availability in lower cool-slate paper band */}
            <div className="mt-8 sm:mt-12 lg:mt-14 max-w-[440px] space-y-3.5 text-[15px] leading-[1.6] text-[#172e50]">
              <p className="font-medium text-[#172e50]">{PORTFOLIO_OWNER.heroDescription}</p>
              <p className="text-[#28384f]">{PORTFOLIO_OWNER.bioParagraphs[1]}</p>

              <p className="pt-1 text-[13px] font-medium text-[#172e50]/85 flex flex-wrap items-center gap-x-2 gap-y-1">
                <span>{PORTFOLIO_OWNER.heroLocation}</span>
                <span aria-hidden="true">·</span>
                <span className="text-[#075e61] font-semibold">
                  {PORTFOLIO_OWNER.heroAvailability}.
                </span>
              </p>
            </div>
          </motion.div>

          {/* Column 2: Hanging 3D Interactive Portrait Lanyard + Explore My Work CTA */}
          <div className="flex flex-col items-center justify-start pt-0 z-20">
            <LanyardCard />

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.14 }}
              className="mt-6 flex flex-col items-center gap-2"
            >
              <MarkerCapsule
                tone={0}
                onClick={onExploreWork}
                className="px-5 py-2.5 text-sm font-semibold !text-[#075e61] !border-[#008a83] bg-[#00b8b0]/12 hover:bg-[#00b8b0]/24"
              >
                Explore My Work
              </MarkerCapsule>
              <svg
                className="w-7 h-9 text-[#008a83]"
                viewBox="0 0 32 40"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M14 2 C24 19 8 14 14 28 Q16 34 17 37 M11 31 Q16 35 17 37 Q18 33 21 29"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.div>
          </div>

          {/* Column 3: Tilted Lined-Paper Programs & Hackathons Sticker Sheet */}
          <div className="flex justify-center md:justify-end pt-4 md:pt-20 lg:pt-24 z-10">
            <motion.div
              initial={{ opacity: 0, y: 18, rotate: 10 }}
              animate={{ opacity: 1, y: 0, rotate: 12 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lined-notebook-sheet w-full max-w-[330px] md:max-w-[300px] lg:max-w-[335px] pt-7 pb-8 px-6 pl-14 rounded-[2px] md:rotate-[13deg] rotate-[3deg]"
            >
              <h2 className="text-[18px] sm:text-[20px] font-semibold text-[#172e50] leading-snug mb-1">
                Events &amp; Programs
              </h2>
              <p className="text-[11px] text-[#4b5563] mb-5">
                Student enrollment &amp; hackathon participation
              </p>

              <ul className="grid grid-cols-2 gap-x-4 gap-y-6 items-center justify-items-center">
                {FEATURED_ORGANIZATIONS.map((org) => (
                  <li key={org.id} className="w-full flex justify-center">
                    <button
                      type="button"
                      onClick={() => onSelectOrganization?.(org.id)}
                      title={`${org.name} (${org.participationType}) — ${org.subtitle}`}
                      style={{ transform: `rotate(${org.tiltDeg}deg)` }}
                      className="group relative px-3.5 py-2 rounded-xl border-[3px] border-white shadow-[1px_4px_10px_rgba(16,45,49,0.22)] hover:scale-105 transition-transform duration-150 cursor-pointer"
                    >
                      <span
                        className="block rounded-md px-2.5 py-1.5 text-xs sm:text-[13px] font-extrabold tracking-tight whitespace-nowrap"
                        style={{
                          backgroundColor: org.accentBg,
                          color: org.accentText,
                        }}
                      >
                        {org.shortLabel}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
