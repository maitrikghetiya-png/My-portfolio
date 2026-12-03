import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Plus,
  Minus,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  GitBranch,
  Globe,
  ShieldAlert,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import {
  PROJECTS_DATA,
  PROJECT_CATEGORIES,
  ProjectCategory,
  ProjectItem,
} from '../../data/projects';
import { SafeImage } from '../shared/SafeImage';
import { MarkerCapsule } from '../shared/MarkerCapsule';

interface ProjectsSectionProps {
  showAll?: boolean;
  selectedCategory: 'All' | ProjectCategory;
  onSelectCategory: (cat: 'All' | ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
  onViewAllProjects?: () => void;
}

const ArtifactStage: React.FC<{
  project: ProjectItem;
  onOpen: () => void;
}> = ({ project, onOpen }) => {
  const variant = project.artifactVariant;
  const prefersReducedMotion = useReducedMotion();
  const frameRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50 });
  const [hovered, setHovered] = useState(false);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== 'mouse' || !frameRef.current) return;
    const rect = frameRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 9,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const resetTilt = () => {
    setHovered(false);
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50 });
  };

  const restRotate = prefersReducedMotion ? 0 : project.tiltDeg;

  return (
    <div
      className="relative px-2 sm:px-4 pt-3 pb-2 flex items-center justify-center select-none"
      style={{ perspective: '1100px' }}
    >
      <div
        ref={frameRef}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        onClick={onOpen}
        role="button"
        tabIndex={0}
        aria-label={`Open ${project.title} case study`}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onOpen();
          }
        }}
        className={`relative w-full cursor-pointer transition-transform duration-300 ease-out focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075e61] ${
          variant === 'foil-pack'
            ? 'bg-gradient-to-br from-[#d9dfe6] via-[#f1f3f5] to-[#b9c3ce] p-3 sm:p-4 rounded-xl border-y-[6px] border-dashed border-[#8a94a0] shadow-[0_18px_32px_rgba(23,23,23,0.2)]'
            : variant === 'hardcover-book'
            ? 'bg-[#172e50] p-3 sm:p-4 pl-5 sm:pl-6 rounded-r-xl rounded-l-sm border-l-[10px] border-[#0c1a30] shadow-[0_20px_34px_rgba(23,23,23,0.24)]'
            : 'bg-white p-3 sm:p-3.5 rounded-2xl border border-[#dfd7c5] shadow-[0_16px_30px_rgba(23,23,23,0.16)]'
        }`}
        style={{
          transform: hovered
            ? `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(-6px) scale(1.015)`
            : `rotate(${restRotate}deg)`,
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Top Physical Artifact Header Bar */}
        <div className="flex items-center justify-between gap-3 mb-2.5 px-1">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className={`font-mono-tabular text-xs font-extrabold px-2 py-0.5 rounded-sm shrink-0 ${
                variant === 'hardcover-book'
                  ? 'bg-[#f4d84a] text-[#172e50]'
                  : variant === 'foil-pack'
                  ? 'bg-[#172e50] text-white'
                  : 'bg-[#075e61] text-white'
              }`}
            >
              {project.number}
            </span>
            <span
              className={`text-[11px] font-bold uppercase tracking-wider truncate ${
                variant === 'hardcover-book' ? 'text-white/95' : 'text-[#172e50]'
              }`}
            >
              {project.orgBadgeText}
            </span>
          </div>

          <span
            className={`text-[11px] font-mono-tabular shrink-0 ${
              variant === 'hardcover-book' ? 'text-white/75' : 'text-[#57534e]'
            }`}
          >
            {project.category}
          </span>
        </div>

        {/* Large Project Cover Image or Concept Blueprint Cover */}
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#0f172a] border border-black/10">
          {project.imageUrl ? (
            <SafeImage
              src={project.imageUrl}
              alt={`${project.title} project cover`}
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
              fallbackTitle={project.title}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#132944] via-[#172e50] to-[#0b1b30] p-6 sm:p-8 flex flex-col justify-between text-white">
              <div className="flex items-center justify-between gap-3">
                <span className="font-mono-tabular text-[11px] uppercase tracking-[0.18em] text-[#9edbd3]">
                  PROJECT {project.number} · {project.status.toUpperCase()}
                </span>
                <ShieldAlert className="w-5 h-5 text-[#f4d84a] shrink-0" aria-hidden="true" />
              </div>

              <div>
                <p className="font-hand text-2xl sm:text-3xl text-[#f4d84a] leading-none mb-2">
                  Concept Blueprint
                </p>
                <h4 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                  {project.title}
                </h4>
                <p className="mt-2 text-xs sm:text-sm text-white/80 max-w-md leading-relaxed">
                  {project.summary}
                </p>
              </div>

              <div className="flex flex-wrap gap-2 pt-2 border-t border-white/15">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-[11px] font-mono-tabular px-2 py-0.5 rounded-sm bg-white/10 text-[#e2e8f0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Subtle Mouse Glare Overlay on Hover */}
          {!prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 transition-opacity duration-200"
              style={{
                opacity: hovered ? 0.16 : 0,
                background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,255,255,0.85), transparent 55%)`,
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  showAll = false,
  selectedCategory,
  onSelectCategory,
  onSelectProject,
  onViewAllProjects,
}) => {
  const [filterExpanded, setFilterExpanded] = useState(showAll);
  const [expandedCardIds, setExpandedCardIds] = useState<Record<string, boolean>>({});
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (selectedCategory !== 'All') {
      setFilterExpanded(true);
    }
  }, [selectedCategory]);

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (selectedCategory !== 'All') {
      return project.category === selectedCategory;
    }
    return showAll ? true : project.featuredOnHome;
  });

  const toggleDetails = (id: string) => {
    setExpandedCardIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative py-16 sm:py-22 px-4 sm:px-8 lg:px-10 bg-[#f4f0e6] scroll-mt-[132px]"
    >
      <div className="max-w-[1260px] mx-auto">
        {/* Section Heading Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2.5 mb-2">
              <span className="font-hand text-3xl sm:text-4xl font-bold text-[#172e50] -rotate-1 inline-block">
                {showAll ? 'All Projects' : 'Featured Projects'}
              </span>
              <span className="text-xs font-mono-tabular px-2.5 py-0.5 rounded-full bg-[#e9e3d3] text-[#28231e] font-semibold">
                {filteredProjects.length} {filteredProjects.length === 1 ? 'project' : 'projects'}
              </span>
            </div>
            <h2
              id="projects-heading"
              className="text-2xl sm:text-3xl font-display font-bold text-[#111111] tracking-tight"
            >
              AI agents, cross-platform tools, concept builds &amp; browser games
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setFilterExpanded((prev) => !prev)}
            aria-expanded={filterExpanded}
            className="self-start sm:self-auto inline-flex items-center gap-2 px-4 py-2 rounded-full border-2 border-[#172e50] bg-[#faf7ef] hover:bg-[#f4d84a]/45 text-xs sm:text-sm font-semibold text-[#172e50] transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Filter projects</span>
            {filterExpanded ? (
              <Minus className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Plus className="w-3.5 h-3.5" aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Expandable Skill-Tree Filter Bar */}
        {filterExpanded && (
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12 p-4 rounded-2xl bg-[#faf7ef] border border-[#dcd4c0] flex flex-wrap items-center gap-2.5 shadow-xs"
          >
            <span className="text-xs font-semibold uppercase tracking-wider text-[#28231e]/70 mr-1">
              Track:
            </span>
            {PROJECT_CATEGORIES.map((category, idx) => (
              <MarkerCapsule
                key={category}
                tone={(idx % 4) as 0 | 1 | 2 | 3}
                active={selectedCategory === category}
                onClick={() => onSelectCategory(category)}
              >
                {category}
              </MarkerCapsule>
            ))}
            {selectedCategory !== 'All' && (
              <button
                type="button"
                onClick={() => onSelectCategory('All')}
                className="ml-auto text-xs font-medium text-[#075e61] hover:underline cursor-pointer"
              >
                Reset filter
              </button>
            )}
          </motion.div>
        )}

        {/* Reference 2 Large Tactile Artifact + Torn-Paper Note Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12">
          {filteredProjects.map((project, index) => {
            const isExpanded = Boolean(expandedCardIds[project.id]);
            return (
              <motion.article
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.2) }}
                className="group flex flex-col"
              >
                {/* Top Large 3D Physical Artifact + Cover Image */}
                <ArtifactStage
                  project={project}
                  onOpen={() => onSelectProject(project)}
                />

                {/* Bottom Jagged Torn Crumpled Paper Note */}
                <div className="paper-note-surface torn-note-clip -mt-4 pt-9 pb-7 px-6 sm:px-8 flex-1 flex flex-col justify-between transition-transform duration-200 group-hover:-translate-y-0.5">
                  <div>
                    {/* Number + Org + Status Row */}
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs mb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="font-mono-tabular font-extrabold text-sm text-[#075e61]">
                          #{project.number}
                        </span>
                        <span className="text-[#a89f8d]" aria-hidden="true">
                          /
                        </span>
                        <span className="font-semibold text-[#172e50]">{project.shortOrg}</span>
                      </div>

                      <span
                        className={`text-[11px] font-semibold ${
                          project.status === 'Verify Status Before Publishing'
                            ? 'text-[#9a3412]'
                            : 'text-[#57534e]'
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    {/* Title */}
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left cursor-pointer group/title w-full"
                    >
                      <h3 className="text-2xl sm:text-[26px] font-display font-bold text-[#111111] group-hover/title:text-[#075e61] transition-colors leading-snug">
                        {project.title}
                      </h3>
                    </button>

                    {/* Description */}
                    <p className="text-[15px] text-[#33302c] leading-relaxed mt-2.5">
                      {project.summary}
                    </p>

                    {/* Technology Tags */}
                    <div className="flex flex-wrap gap-2 mt-4">
                      {project.technologies.map((tech, techIdx) => (
                        <MarkerCapsule
                          key={tech}
                          tone={(techIdx % 4) as 0 | 1 | 2 | 3}
                          onClick={() => {
                            setFilterExpanded(true);
                            onSelectCategory(project.category);
                          }}
                          className="!text-[11px] !px-3 !py-1 font-medium"
                        >
                          {tech}
                        </MarkerCapsule>
                      ))}
                    </div>

                    {/* Expandable Inline Case-Study Details */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={prefersReducedMotion ? undefined : { opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="mt-5 pt-4 border-t border-dashed border-[#d4cab4] space-y-3">
                            <p className="text-xs sm:text-sm text-[#3f3f46] leading-relaxed">
                              {project.overview}
                            </p>

                            {project.statusNote && (
                              <p className="text-xs font-medium text-[#9a3412] bg-[#fef3c7]/70 px-3 py-2 rounded-lg border border-[#f59e0b]/35">
                                Status Note: {project.statusNote}
                              </p>
                            )}

                            <ul className="space-y-1.5">
                              {project.highlights.map((item, idx) => (
                                <li
                                  key={idx}
                                  className="flex items-start gap-2 text-xs text-[#3f3f46] leading-relaxed"
                                >
                                  <CheckCircle2
                                    className="w-3.5 h-3.5 text-[#075e61] shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Bottom Interactive Controls: Expand Details, GitHub, Live Demo, Case Study */}
                  <div className="mt-6 pt-4 border-t border-[#e5dfd2] flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => toggleDetails(project.id)}
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172e50] hover:text-[#075e61] transition-colors cursor-pointer"
                      >
                        {isExpanded ? (
                          <ChevronUp className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                        <span>{isExpanded ? 'Hide Details' : 'Project Details'}</span>
                      </button>

                      {project.repoUrl ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#172e50] hover:text-[#075e61] underline underline-offset-4"
                        >
                          <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>GitHub</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 text-xs text-[#71717a]"
                          title="Repository URL not yet linked in projects.ts"
                        >
                          <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>GitHub unlinked</span>
                        </span>
                      )}

                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#075e61] hover:text-[#172e50] underline underline-offset-4"
                        >
                          <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Live Demo</span>
                          <ExternalLink className="w-3 h-3" aria-hidden="true" />
                        </a>
                      ) : (
                        <span
                          className="inline-flex items-center gap-1 text-xs text-[#71717a]"
                          title="Live demo URL not yet published in projects.ts"
                        >
                          <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Demo unpublished</span>
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#075e61] hover:text-[#172e50] transition-colors cursor-pointer"
                    >
                      <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Case Study</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA when showing subset */}
        {!showAll && onViewAllProjects && (
          <div className="mt-14 flex justify-center">
            <button
              type="button"
              onClick={onViewAllProjects}
              className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full bg-[#172e50] hover:bg-[#075e61] text-white text-sm font-semibold shadow-md transition-colors cursor-pointer"
            >
              <span>Explore Dedicated Projects Index ({PROJECTS_DATA.length})</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
