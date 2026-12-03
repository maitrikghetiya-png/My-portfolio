import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, ExternalLink, ArrowRight } from 'lucide-react';
import { PORTFOLIO_OWNER, EXPERIENCE_TIMELINE, FEATURED_ORGANIZATIONS } from '../../data/portfolio';
import { SafeImage } from '../shared/SafeImage';

interface AboutDeskSectionProps {
  onOpenContact: () => void;
  onNavigateProjects: () => void;
}

export const AboutDeskSection: React.FC<AboutDeskSectionProps> = ({
  onOpenContact,
  onNavigateProjects,
}) => {
  return (
    <section
      id="about"
      aria-labelledby="about-desk-heading"
      className="wood-desk-surface relative py-14 sm:py-20 px-4 sm:px-8 overflow-hidden"
    >
      <div className="max-w-[1120px] mx-auto">
        <h2 id="about-desk-heading" className="sr-only">
          About Maitrik Ghetiya
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 cols: Tilted Newspaper Broadsheet on the Wooden Desk */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 paper-note-surface rounded-sm p-6 sm:p-9 border border-[#d6ccb4] shadow-[0_18px_36px_rgba(20,12,6,0.38)] lg:-rotate-1"
          >
            {/* Newspaper Masthead */}
            <div className="border-b-2 border-[#111111] pb-3 mb-5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-tabular text-[11px] uppercase tracking-widest text-[#57534e]">
                Bengaluru Edition · 2026
              </span>
              <span className="font-mono-tabular text-[11px] uppercase tracking-widest text-[#075e61] font-bold">
                {PORTFOLIO_OWNER.institution}
              </span>
            </div>

            <h3 className="font-display text-3xl sm:text-4xl font-black text-[#111111] tracking-tight leading-none">
              PORTFOLIO BY MAITRIK GHETIYA
            </h3>

            <p className="mt-4 font-display italic text-lg text-[#28231e] leading-snug py-2 border-y border-[#e4dbc5]">
              {PORTFOLIO_OWNER.aboutLead}
            </p>

            <div className="mt-5 space-y-3 text-sm sm:text-[15px] leading-relaxed text-[#3f3f46]">
              <p>{PORTFOLIO_OWNER.aboutParagraph}</p>
              <p>{PORTFOLIO_OWNER.bioParagraphs[1]}</p>
            </div>

            {/* Affiliated Badges Strip */}
            <div className="mt-6 pt-5 border-t border-[#dfd6c1]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#57534e] mb-3">
                Ecosystems &amp; Build Sprints
              </p>
              <div className="flex flex-wrap gap-2.5">
                {FEATURED_ORGANIZATIONS.map((org) => (
                  <span
                    key={org.id}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold border border-[#dcd3be] bg-white"
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full shrink-0"
                      style={{ backgroundColor: org.accentBg }}
                    />
                    <span className="text-[#111111]">{org.name}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#172e50] hover:bg-[#075e61] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>Send a Note</span>
              </button>

              <button
                type="button"
                onClick={onNavigateProjects}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border border-[#172e50] text-[#172e50] hover:bg-[#172e50]/5 text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
              >
                <span>Browse Projects</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <a
                href={PORTFOLIO_OWNER.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border border-[#c8bfaa] bg-white hover:bg-[#f4f0e6] text-xs font-semibold text-[#111111]"
              >
                <span>GitHub</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </motion.article>

          {/* Right 5 cols: Holographic Sticker ID + Interactive Experience Cards */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Polaroid / Sticker Card */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: 0.08 }}
              className="bg-white p-4 pb-5 rounded-xl shadow-[0_14px_30px_rgba(20,12,6,0.34)] rotate-1 max-w-[340px] mx-auto w-full"
            >
              <div className="aspect-[4/3] w-full overflow-hidden rounded-lg bg-[#ece6d8]">
                <SafeImage
                  src={PORTFOLIO_OWNER.avatarUrl}
                  alt={PORTFOLIO_OWNER.fullName}
                  className="w-full h-full object-cover object-top"
                  fallbackTitle={PORTFOLIO_OWNER.displayName}
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2">
                <div>
                  <p className="font-hand text-2xl font-bold text-[#172e50] leading-none">
                    {PORTFOLIO_OWNER.displayName}
                  </p>
                  <p className="text-xs text-[#57534e] mt-1 inline-flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#00b8b0]" aria-hidden="true" />
                    {PORTFOLIO_OWNER.location}
                  </p>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-[#f4d84a] text-[#172e50] text-[10px] font-bold uppercase tracking-wider whitespace-nowrap">
                  {PORTFOLIO_OWNER.availability}
                </span>
              </div>
            </motion.div>

            {/* Timeline Sticky Notes */}
            <div className="space-y-3.5">
              {EXPERIENCE_TIMELINE.map((entry, idx) => (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.12 + idx * 0.06 }}
                  className="paper-note-surface rounded-xl p-4 sm:p-5 border border-[#dfd5be] shadow-md"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#075e61]">{entry.organization}</span>
                    <span className="text-[11px] font-mono-tabular text-[#57534e]">
                      {entry.period}
                    </span>
                  </div>
                  <h4 className="text-base font-bold text-[#111111] mt-1">{entry.role}</h4>
                  <p className="text-xs sm:text-[13px] text-[#3f3f46] leading-relaxed mt-1.5">
                    {entry.summary}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
