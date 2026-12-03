import React, { useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  LayoutTemplate,
  Sparkles,
  Terminal,
  Globe,
  Bot,
  Palette,
  Zap,
  Trophy,
  ArrowUpRight,
  Award,
} from 'lucide-react';
import {
  SKILLS_NOTEBOOK_GROUPS,
  CREATIVE_CAPABILITIES,
  PARTICIPATED_ORGANIZATIONS,
  CreativeCapability,
} from '../../data/portfolio';
import { useScrollInView } from '../../hooks/useScrollInView';
import { MarkerCapsule } from '../shared/MarkerCapsule';
import { TORN_EDGE_TOP_SVG } from '../../assets/textures';

interface SkillsNotebookSectionProps {
  onSelectSkillCategory: (category: string) => void;
  onSelectOrganization?: (orgId: string) => void;
}

const TONE_STYLES: Record<
  0 | 1 | 2 | 3,
  { iconBg: string; iconText: string; hoverBorder: string; accentText: string }
> = {
  0: {
    iconBg: '#e4f4f2',
    iconText: '#075e61',
    hoverBorder: 'hover:border-[#075e61]/55',
    accentText: 'text-[#075e61]',
  },
  1: {
    iconBg: '#efe7f6',
    iconText: '#563167',
    hoverBorder: 'hover:border-[#563167]/55',
    accentText: 'text-[#563167]',
  },
  2: {
    iconBg: '#fbf3d0',
    iconText: '#7a6310',
    hoverBorder: 'hover:border-[#857017]/55',
    accentText: 'text-[#7a6310]',
  },
  3: {
    iconBg: '#e7edfa',
    iconText: '#213e89',
    hoverBorder: 'hover:border-[#213e89]/55',
    accentText: 'text-[#213e89]',
  },
};

const renderCapabilityIcon = (iconKey: CreativeCapability['iconKey']) => {
  const iconClass = 'w-5 h-5';
  switch (iconKey) {
    case 'layout':
      return <LayoutTemplate className={iconClass} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={iconClass} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'globe':
      return <Globe className={iconClass} aria-hidden="true" />;
    case 'bot':
      return <Bot className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'zap':
      return <Zap className={iconClass} aria-hidden="true" />;
    case 'trophy':
      return <Trophy className={iconClass} aria-hidden="true" />;
  }
};

export const SkillsNotebookSection: React.FC<SkillsNotebookSectionProps> = ({
  onSelectSkillCategory,
  onSelectOrganization,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useScrollInView(sectionRef, 0.15);
  const [manualToggle, setManualToggle] = useState<boolean | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isOpen = manualToggle !== null ? manualToggle : inView;

  return (
    <section
      id="skills"
      ref={sectionRef}
      aria-labelledby="skills-title"
      className="relative py-20 sm:py-24 px-4 sm:px-8 overflow-hidden scroll-mt-[132px]"
      style={{
        background:
          'radial-gradient(circle at 20% 25%, rgba(158, 219, 211, 0.28), transparent 45%), radial-gradient(circle at 80% 55%, rgba(216, 193, 230, 0.28), transparent 45%), linear-gradient(180deg, #ede9df 0%, #f5f2ea 55%, #eae5d9 100%)',
      }}
    >
      {/* Torn-paper top overlap transition from Hero */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-[18px] -translate-y-1/2 pointer-events-none"
        style={{
          backgroundImage: TORN_EDGE_TOP_SVG,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <h2 id="skills-title" className="sr-only">
        Skills, Creative Capabilities, and Organization Participation
      </h2>

      <div className="max-w-[1160px] mx-auto relative flex flex-col items-center">
        {/* Sticky Yellow Post-it Note ("Skills" + curved arrow) */}
        <div className="self-start sm:ml-6 lg:ml-10 mb-6 sm:mb-0 sm:absolute sm:-top-6 sm:left-2 z-20 flex items-center gap-3 pointer-events-none select-none">
          <div className="w-28 h-24 sm:w-32 sm:h-28 bg-[#f7e774] shadow-[3px_6px_14px_rgba(23,23,23,0.16)] -rotate-6 flex items-center justify-center border-t border-white/60">
            <span className="font-hand text-3xl sm:text-4xl font-bold text-[#075e61] tracking-wide">
              Skills
            </span>
          </div>
          <svg
            className="hidden sm:block w-24 h-12 text-[#111111]/75 mt-8"
            viewBox="0 0 180 85"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 18 C45 46 91 22 151 57 M132 35 L153 58 L123 63"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* Toggle Control (for manual open/close inspection) */}
        <div className="mb-4 sm:self-end z-20">
          <button
            type="button"
            onClick={() => setManualToggle((prev) => (prev === null ? !inView : !prev))}
            className="text-xs font-medium text-[#28231e]/75 hover:text-[#075e61] underline underline-offset-4 cursor-pointer"
          >
            {isOpen ? 'Close notebook cover' : 'Open skills notebook'}
          </button>
        </div>

        {/* Notebook Container */}
        <div className="w-full max-w-[940px] perspective-1000">
          {!isOpen ? (
            /* Closed Dark Navy Notebook Cover */
            <motion.button
              type="button"
              onClick={() => setManualToggle(true)}
              initial={prefersReducedMotion ? false : { scale: 0.96, opacity: 0.85 }}
              animate={{ scale: 1, opacity: 1 }}
              whileHover={prefersReducedMotion ? undefined : { rotate: -1, scale: 1.01 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto w-full max-w-[420px] aspect-[4/4.3] rounded-r-2xl rounded-l-md bg-gradient-to-br from-[#133353] via-[#102944] to-[#0a1c30] shadow-[10px_18px_36px_rgba(10,28,48,0.34)] flex flex-col items-center justify-center p-8 cursor-pointer border-l-[10px] border-[#0a1a2b]"
              aria-label="Open Maitrik's skills notebook"
            >
              <span className="font-hand text-6xl sm:text-7xl font-bold text-white tracking-wider -rotate-6">
                SKILLS
              </span>
              <svg
                className="w-28 h-8 mt-2 text-white/75"
                viewBox="0 0 100 45"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 25Q40 6 95 20M12 35Q56 19 86 31"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="mt-8 text-xs text-white/75 font-medium tracking-wide">
                Click or scroll to open spread
              </span>
            </motion.button>
          ) : (
            /* Open Two-Page Ruled Notebook Spread */
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, scaleX: 0.92 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="relative grid grid-cols-1 md:grid-cols-2 rounded-2xl overflow-hidden shadow-[0_18px_40px_rgba(23,23,23,0.18)] border border-[#d9d0bd]"
            >
              {/* Center Notebook Gutter Shadow */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 z-10 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(90deg, rgba(0,0,0,0) 0%, rgba(70,55,35,0.16) 50%, rgba(0,0,0,0) 100%)',
                }}
              />

              {/* Left Page: AI & Agents + Games */}
              <div className="notebook-spread-page p-7 sm:p-10 min-h-[320px] flex flex-col justify-between gap-8 border-b md:border-b-0 md:border-r border-[#dfd6c3]">
                <div>
                  <div className="inline-block relative mb-5">
                    <h3 className="font-hand text-3xl sm:text-4xl font-bold text-[#075e61] leading-none">
                      {SKILLS_NOTEBOOK_GROUPS[0].title}
                    </h3>
                    <svg
                      className="w-full h-3 text-[#075e61]/70 mt-1"
                      viewBox="0 0 200 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 9 C50 3, 140 3, 196 10"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {SKILLS_NOTEBOOK_GROUPS[0].skills.map((skill) => (
                      <MarkerCapsule
                        key={skill.id}
                        tone={skill.tone}
                        onClick={() => onSelectSkillCategory(skill.filterCategory)}
                      >
                        {skill.label}
                      </MarkerCapsule>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="inline-block relative mb-4">
                    <h3 className="font-hand text-3xl sm:text-4xl font-bold text-[#213e89] leading-none">
                      {SKILLS_NOTEBOOK_GROUPS[2].title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {SKILLS_NOTEBOOK_GROUPS[2].skills.map((skill) => (
                      <MarkerCapsule
                        key={skill.id}
                        tone={skill.tone}
                        onClick={() => onSelectSkillCategory(skill.filterCategory)}
                      >
                        {skill.label}
                      </MarkerCapsule>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Page: Frontend & Web */}
              <div className="notebook-spread-page p-7 sm:p-10 min-h-[320px] flex flex-col justify-center gap-6">
                <div>
                  <div className="inline-block relative mb-5">
                    <h3 className="font-hand text-3xl sm:text-4xl font-bold text-[#563167] leading-none">
                      {SKILLS_NOTEBOOK_GROUPS[1].title}
                    </h3>
                    <svg
                      className="w-full h-3 text-[#563167]/70 mt-1"
                      viewBox="0 0 200 14"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M4 9 C60 4, 150 2, 196 9"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />
                    </svg>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {SKILLS_NOTEBOOK_GROUPS[1].skills.map((skill) => (
                      <MarkerCapsule
                        key={skill.id}
                        tone={skill.tone}
                        onClick={() => onSelectSkillCategory(skill.filterCategory)}
                      >
                        {skill.label}
                      </MarkerCapsule>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-[#28231e]/75 font-medium">
                  Click any skill capsule to filter matching projects below.
                </p>
              </div>
            </motion.div>
          )}
        </div>

        {/* Creative Capabilities Interactive Grid (8 items) */}
        <div
          id="capabilities"
          aria-labelledby="capabilities-heading"
          className="w-full mt-16 sm:mt-20"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
            <div>
              <p className="font-hand text-2xl sm:text-3xl font-bold text-[#008a83] leading-none mb-1">
                Hands-on learning stack
              </p>
              <h3
                id="capabilities-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172e50]"
              >
                Creative Capabilities
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#3c3834] max-w-md leading-relaxed">
              Practical areas I actively practice as a first-year AI &amp; ML student through course
              builds, hackathons, and personal experiments. Select any card to view related builds.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {CREATIVE_CAPABILITIES.map((cap, idx) => {
              const toneStyle = TONE_STYLES[cap.tone];
              return (
                <motion.button
                  key={cap.id}
                  type="button"
                  onClick={() => onSelectSkillCategory(cap.filterCategory)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.32, delay: Math.min(idx * 0.04, 0.24) }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  className={`group text-left bg-[#fffdf8] rounded-2xl border border-[#dcd3be] ${toneStyle.hoverBorder} p-5 shadow-[0_6px_18px_rgba(23,23,23,0.06)] hover:shadow-[0_12px_26px_rgba(23,46,80,0.11)] transition-all duration-200 flex flex-col justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075e61]`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3.5">
                      <span
                        className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                        style={{
                          backgroundColor: toneStyle.iconBg,
                          color: toneStyle.iconText,
                        }}
                      >
                        {renderCapabilityIcon(cap.iconKey)}
                      </span>
                      <ArrowUpRight
                        className="w-4 h-4 text-[#172e50]/35 group-hover:text-[#075e61] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                        aria-hidden="true"
                      />
                    </div>

                    <h4 className="text-[15px] font-bold text-[#172e50] leading-snug">
                      {cap.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#433e38]">
                      {cap.description}
                    </p>
                  </div>

                  <span
                    className={`text-[11px] font-semibold tracking-tight ${toneStyle.accentText}`}
                  >
                    Filter: {cap.filterCategory}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Genuine Organizations & Event Participation Showcase */}
        <div
          id="organizations"
          aria-labelledby="organizations-heading"
          className="w-full mt-16 pt-12 border-t border-[#d8ceb8]"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-7">
            <div>
              <p className="font-hand text-2xl sm:text-3xl font-bold text-[#563167] leading-none mb-1">
                Enrolled college &amp; event participation
              </p>
              <h3
                id="organizations-heading"
                className="text-2xl sm:text-3xl font-bold tracking-tight text-[#172e50]"
              >
                Organizations &amp; Events Participated In
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#3c3834] max-w-lg leading-relaxed">
              Verified academic enrollment, hackathons, build sprints, and student product trials
              — clearly distinct from employment or corporate partnerships. Click any card to view
              its certificate.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {PARTICIPATED_ORGANIZATIONS.map((org, idx) => (
              <motion.button
                key={org.id}
                type="button"
                onClick={() => onSelectOrganization?.(org.id)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.3, delay: Math.min(idx * 0.03, 0.22) }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="group text-left bg-[#fffdf8] rounded-2xl border border-[#dcd3be] hover:border-[#172e50]/45 p-5 shadow-[0_6px_16px_rgba(23,23,23,0.05)] hover:shadow-[0_12px_24px_rgba(23,46,80,0.1)] transition-all duration-200 flex flex-col justify-between gap-3.5 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#075e61]"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-3">
                    <span
                      className="px-2.5 py-1 rounded-lg text-[11px] font-extrabold tracking-wide border border-black/10 transition-transform duration-200 group-hover:scale-105"
                      style={{
                        backgroundColor: org.accentBg,
                        color: org.accentText,
                      }}
                    >
                      {org.badgeCode}
                    </span>

                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#075e61]">
                      {org.participationType}
                    </span>
                  </div>

                  <h4 className="text-[15px] font-bold text-[#172e50] leading-snug group-hover:text-[#075e61] transition-colors">
                    {org.name}
                  </h4>
                  <p className="mt-1 text-xs leading-relaxed text-[#433e38]">{org.subtitle}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-[#efe9da] text-[11px] font-medium text-[#28231e]/75 group-hover:text-[#075e61]">
                  <span className="inline-flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>View certificate</span>
                  </span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
