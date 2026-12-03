import React, { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  GitBranch,
  Globe,
  Layers,
  Briefcase,
  Calendar,
  ShieldAlert,
} from 'lucide-react';
import { PROJECTS_DATA, ProjectCategory, ProjectItem } from '../../data/projects';
import { SafeImage } from '../shared/SafeImage';
import { MarkerCapsule } from '../shared/MarkerCapsule';

interface ProjectCaseStudyViewProps {
  project: ProjectItem;
  onBackToProjects: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onFilterByCategory: (category: ProjectCategory) => void;
}

export const ProjectCaseStudyView: React.FC<ProjectCaseStudyViewProps> = ({
  project,
  onBackToProjects,
  onSelectProject,
  onFilterByCategory,
}) => {
  const [showSecondary, setShowSecondary] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    setShowSecondary(false);
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [project.id, prefersReducedMotion]);

  const currentIndex = PROJECTS_DATA.findIndex((p) => p.id === project.id);
  const prevProject =
    currentIndex > 0 ? PROJECTS_DATA[currentIndex - 1] : PROJECTS_DATA[PROJECTS_DATA.length - 1];
  const nextProject =
    currentIndex < PROJECTS_DATA.length - 1 ? PROJECTS_DATA[currentIndex + 1] : PROJECTS_DATA[0];

  const activeImage =
    showSecondary && project.secondaryImageUrl ? project.secondaryImageUrl : project.imageUrl;

  const firstImageLabel = project.imageLabels?.[0] ?? 'Primary View';
  const secondImageLabel = project.imageLabels?.[1] ?? 'Secondary View';

  return (
    <article
      aria-labelledby="case-study-title"
      className="py-10 sm:py-16 px-4 sm:px-8 lg:px-12 bg-[#f4f0e6]"
    >
      <div className="max-w-[1140px] mx-auto">
        {/* Top Navigation Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 pb-4 border-b border-[#dfd6c3]">
          <button
            type="button"
            onClick={onBackToProjects}
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#172e50] hover:text-[#075e61] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Back to Projects</span>
          </button>

          <div className="flex items-center gap-3 text-xs font-mono-tabular text-[#57534e]">
            <span>
              PROJECT {project.number} / {String(PROJECTS_DATA.length).padStart(2, '0')}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-semibold text-[#075e61]">{project.status}</span>
          </div>
        </div>

        {/* Hero Title & Description */}
        <motion.header
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32 }}
          className="mb-8"
        >
          <div className="flex flex-wrap items-center gap-2.5 mb-3">
            <span className="font-mono-tabular text-xs font-extrabold px-2.5 py-1 rounded-sm bg-[#172e50] text-white">
              #{project.number}
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-[#075e61]">
              {project.shortOrg}
            </span>
          </div>

          <h1
            id="case-study-title"
            className="text-3xl sm:text-5xl font-display font-bold text-[#111111] tracking-tight leading-tight"
          >
            {project.title}
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#28231e] leading-relaxed max-w-3xl">
            {project.summary}
          </p>

          {project.statusNote && (
            <div className="mt-4 inline-flex items-start gap-2.5 rounded-xl bg-[#fef3c7]/80 border border-[#f59e0b]/40 px-4 py-2.5 text-xs sm:text-sm text-[#92400e]">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{project.statusNote}</span>
            </div>
          )}
        </motion.header>

        {/* Large Framed Cover Showcase */}
        <div className="mb-10">
          <div className="bg-white p-3 sm:p-5 rounded-2xl border border-[#dfd6c3] shadow-[0_18px_36px_rgba(23,23,23,0.12)]">
            <div className="aspect-[16/9] w-full overflow-hidden rounded-xl bg-[#0f172a] border border-black/10 group">
              {activeImage ? (
                <SafeImage
                  src={activeImage}
                  alt={`${project.title} showcase screenshot`}
                  className="w-full h-full object-contain bg-[#0f172a] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  fallbackTitle={project.title}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-[#132944] via-[#172e50] to-[#0b1b30] p-8 sm:p-12 flex flex-col justify-between text-white">
                  <span className="font-mono-tabular text-xs uppercase tracking-[0.2em] text-[#9edbd3]">
                    PROJECT {project.number} · {project.status.toUpperCase()}
                  </span>
                  <div>
                    <p className="font-hand text-3xl sm:text-4xl text-[#f4d84a] mb-2">
                      Concept Architecture Preview
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl font-bold">{project.title}</h2>
                    <p className="mt-3 text-sm sm:text-base text-white/80 max-w-2xl leading-relaxed">
                      {project.overview}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs font-mono-tabular px-2.5 py-1 rounded-sm bg-white/10 text-[#e2e8f0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {project.secondaryImageUrl && (
              <div className="flex items-center justify-center gap-2 mt-4">
                <button
                  type="button"
                  onClick={() => setShowSecondary(false)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    !showSecondary
                      ? 'bg-[#172e50] text-white'
                      : 'bg-[#ebe5d6] text-[#28231e] hover:bg-[#ddd4c0]'
                  }`}
                >
                  {firstImageLabel}
                </button>
                <button
                  type="button"
                  onClick={() => setShowSecondary(true)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
                    showSecondary
                      ? 'bg-[#172e50] text-white'
                      : 'bg-[#ebe5d6] text-[#28231e] hover:bg-[#ddd4c0]'
                  }`}
                >
                  {secondImageLabel}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Two-Column Case Study Details */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.45fr_0.95fr] gap-8 items-start">
          {/* Main Narrative & Highlights */}
          <div className="paper-note-surface rounded-2xl border border-[#dfd6c3] p-6 sm:p-8 space-y-7">
            <section aria-labelledby="cs-overview-heading">
              <h2
                id="cs-overview-heading"
                className="text-xs font-bold uppercase tracking-wider text-[#075e61] mb-2.5"
              >
                Project Overview
              </h2>
              <p className="text-[15px] text-[#28231e] leading-relaxed">{project.overview}</p>
            </section>

            <section aria-labelledby="cs-highlights-heading">
              <h2
                id="cs-highlights-heading"
                className="text-xs font-bold uppercase tracking-wider text-[#075e61] mb-3"
              >
                Implementation Highlights
              </h2>
              <ul className="space-y-3">
                {project.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-[#3f3f46] leading-relaxed"
                  >
                    <CheckCircle2
                      className="w-4 h-4 text-[#075e61] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* GitHub & Live Demo Links Panel */}
            <section
              aria-labelledby="cs-links-heading"
              className="pt-5 border-t border-[#e1d9c5] flex flex-wrap items-center gap-3"
            >
              <h2 id="cs-links-heading" className="sr-only">
                Repository and Demo Links
              </h2>

              {project.repoUrl ? (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#172e50] hover:bg-[#075e61] text-white text-xs font-semibold transition-colors"
                >
                  <GitBranch className="w-4 h-4" aria-hidden="true" />
                  <span>View GitHub Repo</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#e9e3d3] text-[#57534e] text-xs font-medium">
                  <GitBranch className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub link pending in projects.ts</span>
                </span>
              )}

              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border-2 border-[#075e61] text-[#075e61] hover:bg-[#075e61] hover:text-white text-xs font-semibold transition-colors"
                >
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>Open Live Demo</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-[#d6ceba] bg-[#faf7ef] text-[#57534e] text-xs font-medium">
                  <Globe className="w-4 h-4" aria-hidden="true" />
                  <span>Live demo not yet published</span>
                </span>
              )}
            </section>
          </div>

          {/* Right Spec Card */}
          <aside className="bg-[#fffdf8] rounded-2xl border border-[#dfd6c3] p-6 space-y-5 shadow-[0_8px_20px_rgba(23,23,23,0.06)]">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#172e50]">
              Project Specifications
            </h2>

            <dl className="space-y-3.5 text-sm">
              <div className="flex items-start gap-2.5">
                <Briefcase className="w-4 h-4 text-[#075e61] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#71717a]">Role</dt>
                  <dd className="font-semibold text-[#111111]">{project.role}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Layers className="w-4 h-4 text-[#563167] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#71717a]">Track</dt>
                  <dd className="font-semibold text-[#111111]">{project.category}</dd>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <Calendar className="w-4 h-4 text-[#213e89] shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <dt className="text-[11px] uppercase tracking-wider text-[#71717a]">
                    Timeline &amp; Status
                  </dt>
                  <dd className="font-semibold text-[#111111]">
                    {project.period} · {project.status}
                  </dd>
                </div>
              </div>
            </dl>

            <div className="pt-4 border-t border-[#e5dfd2]">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#71717a] mb-3">
                Technologies Used
              </p>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, idx) => (
                  <MarkerCapsule
                    key={tech}
                    tone={(idx % 4) as 0 | 1 | 2 | 3}
                    onClick={() => onFilterByCategory(project.category)}
                    className="!text-xs !px-3 !py-1"
                  >
                    {tech}
                  </MarkerCapsule>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* Sequential Case Study Pagination */}
        <nav
          aria-label="Browse neighboring projects"
          className="mt-12 pt-8 border-t border-[#dfd6c3] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <button
            type="button"
            onClick={() => onSelectProject(prevProject)}
            className="text-left p-5 rounded-2xl bg-[#fffdf8] border border-[#dcd3be] hover:border-[#075e61]/50 transition-colors cursor-pointer group"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#57534e]">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Previous (#{prevProject.number})</span>
            </span>
            <p className="mt-1 text-lg font-display font-bold text-[#172e50] group-hover:text-[#075e61]">
              {prevProject.title}
            </p>
          </button>

          <button
            type="button"
            onClick={() => onSelectProject(nextProject)}
            className="text-left sm:text-right p-5 rounded-2xl bg-[#fffdf8] border border-[#dcd3be] hover:border-[#075e61]/50 transition-colors cursor-pointer group"
          >
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#57534e] sm:ml-auto">
              <span>Next (#{nextProject.number})</span>
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <p className="mt-1 text-lg font-display font-bold text-[#172e50] group-hover:text-[#075e61]">
              {nextProject.title}
            </p>
          </button>
        </nav>
      </div>
    </article>
  );
};
