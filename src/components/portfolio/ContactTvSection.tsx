import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Mail, GitBranch, FolderKanban, Award } from 'lucide-react';
import { PORTFOLIO_OWNER } from '../../data/portfolio';

interface ContactTvSectionProps {
  onOpenContact: () => void;
  onGoProjects: () => void;
  onGoGallery: () => void;
}

export const ContactTvSection: React.FC<ContactTvSectionProps> = ({
  onOpenContact,
  onGoProjects,
  onGoGallery,
}) => {
  const words = PORTFOLIO_OWNER.rotatingContactWords;
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % words.length);
    }, 2400);
    return () => window.clearInterval(timer);
  }, [words.length]);

  const tvChannels = [
    {
      id: 'email',
      label: 'Email',
      sublabel: 'Open envelope',
      accent: '#00b8b0',
      screenBg: '#0c272b',
      icon: Mail,
      onClick: onOpenContact,
    },
    {
      id: 'github',
      label: 'GitHub',
      sublabel: '@maitrikghetiya-png',
      accent: '#f4d84a',
      screenBg: '#1c1f2b',
      icon: GitBranch,
      href: PORTFOLIO_OWNER.githubUrl,
    },
    {
      id: 'projects',
      label: 'Projects',
      sublabel: '6 case studies',
      accent: '#a78bfa',
      screenBg: '#231936',
      icon: FolderKanban,
      onClick: onGoProjects,
    },
    {
      id: 'gallery',
      label: 'Credentials',
      sublabel: '9 certificates',
      accent: '#fb923c',
      screenBg: '#2e1d12',
      icon: Award,
      onClick: onGoGallery,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-tv-heading"
      className="relative py-20 sm:py-28 px-4 sm:px-8 bg-[#f4f0e6] overflow-hidden"
    >
      <div className="max-w-[1040px] mx-auto flex flex-col items-center text-center">
        {/* Rotating Headline ("Let's [Chat / Build Together / Brainstorm / Connect]") */}
        <h2
          id="contact-tv-heading"
          className="text-3xl sm:text-5xl font-display font-bold text-[#172e50] tracking-tight flex flex-wrap items-center justify-center gap-x-3 gap-y-1"
        >
          <span>Let&apos;s</span>
          <span className="relative inline-flex items-center justify-center min-w-[210px] sm:min-w-[310px] px-3 py-0.5 rounded-lg bg-[#f4d84a]/70 text-[#111111] overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.span
                key={words[wordIndex]}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.25 }}
                className="font-hand text-4xl sm:text-6xl font-bold leading-none"
              >
                {words[wordIndex]}
              </motion.span>
            </AnimatePresence>
          </span>
        </h2>

        <p className="mt-4 text-sm sm:text-base text-[#3f3f46] max-w-lg">
          Tune any CRT channel below to reach out directly, inspect source builds, or browse verified credentials.
        </p>

        {/* Retro CRT TV Cluster */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-6 w-full max-w-[900px]">
          {tvChannels.map((tv, idx) => {
            const Icon = tv.icon;
            const tilt = idx % 2 === 0 ? -1.5 : 1.5;

            const content = (
              <div
                className="group relative bg-[#3a332e] rounded-2xl p-3 pt-4 border-2 border-[#241f1b] shadow-[0_14px_24px_rgba(23,23,23,0.22)] transition-transform duration-200 hover:-translate-y-1.5 hover:scale-[1.03]"
                style={{ transform: `rotate(${tilt}deg)` }}
              >
                {/* Rabbit-ear Antennae */}
                <div
                  aria-hidden="true"
                  className="absolute -top-3.5 left-1/2 -translate-x-1/2 flex items-end gap-4 pointer-events-none"
                >
                  <span className="w-0.5 h-4 bg-[#241f1b] -rotate-25 origin-bottom block" />
                  <span className="w-0.5 h-4 bg-[#241f1b] rotate-25 origin-bottom block" />
                </div>

                {/* CRT Glass Screen */}
                <div
                  className="aspect-[4/3] rounded-xl border-2 border-[#1b1815] flex flex-col items-center justify-center p-3 relative overflow-hidden"
                  style={{ backgroundColor: tv.screenBg }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 opacity-20 pointer-events-none"
                    style={{
                      backgroundImage:
                        'repeating-linear-gradient(0deg, transparent 0 2px, rgba(255,255,255,0.28) 2px 3px)',
                    }}
                  />
                  <Icon
                    className="w-7 h-7 sm:w-8 sm:h-8 mb-1.5 transition-transform duration-200 group-hover:scale-110"
                    style={{ color: tv.accent }}
                    aria-hidden="true"
                  />
                  <span className="font-hand text-xl sm:text-2xl font-bold text-white leading-none">
                    {tv.label}
                  </span>
                  <span className="text-[10px] font-mono-tabular text-white/75 mt-1 truncate max-w-full">
                    {tv.sublabel}
                  </span>
                </div>

                {/* TV Control Dials */}
                <div className="mt-2.5 flex items-center justify-between px-1" aria-hidden="true">
                  <span className="text-[9px] font-mono-tabular uppercase tracking-widest text-[#d6cebe]">
                    CH-0{idx + 1}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#6c6258] border border-black/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#6c6258] border border-black/40" />
                  </div>
                </div>
              </div>
            );

            if (tv.href) {
              return (
                <a
                  key={tv.id}
                  href={tv.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075e61]"
                >
                  {content}
                </a>
              );
            }

            return (
              <button
                key={tv.id}
                type="button"
                onClick={tv.onClick}
                className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075e61]"
              >
                {content}
              </button>
            );
          })}
        </div>

        {/* Clean Attribution Line */}
        <p className="mt-10 text-xs font-medium text-[#57534e]">
          Featured Portfolio · {PORTFOLIO_OWNER.fullName} · {PORTFOLIO_OWNER.availability}
        </p>
      </div>
    </section>
  );
};
