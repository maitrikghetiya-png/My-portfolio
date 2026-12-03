import React, { useEffect, useState } from 'react';
import {
  X,
  CheckCircle2,
  Layers,
  Briefcase,
  Calendar,
  GitBranch,
  Globe,
  ExternalLink,
  ShieldAlert,
  ArrowRight,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { ProjectItem } from '../../data/projects';
import { SafeImage } from '../shared/SafeImage';
import { MarkerCapsule } from '../shared/MarkerCapsule';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onFilterByCategory?: (category: ProjectItem['category']) => void;
  onOpenFullCaseStudy?: (project: ProjectItem) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
  onFilterByCategory,
  onOpenFullCaseStudy,
}) => {
  const [showSecondary, setShowSecondary] = useState(false);

  useEffect(() => {
    setShowSecondary(false);
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  const activeImage =
    project && showSecondary && project.secondaryImageUrl
      ? project.secondaryImageUrl
      : project?.imageUrl;

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-3xl bg-[#faf7ef] rounded-2xl overflow-hidden border border-[#dcd4c0] shadow-2xl my-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header Bar */}
            <div className="px-6 py-4 bg-[#f4f0e6] border-b border-[#e1d9c5] flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="font-mono-tabular px-2 py-0.5 rounded-sm bg-[#075e61] text-white text-[11px] font-bold shrink-0">
                  #{project.number}
                </span>
                <span className="px-2.5 py-0.5 rounded-sm bg-[#172e50] text-white text-[11px] font-bold uppercase tracking-wider shrink-0">
                  {project.orgBadgeText}
                </span>
                <span className="text-xs font-mono-tabular text-[#57534e] truncate">
                  {project.shortOrg}
                </span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project case study"
                className="w-9 h-9 rounded-full bg-white/80 hover:bg-white border border-[#dcd4c0] flex items-center justify-center text-[#111111] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8 max-h-[80vh] overflow-y-auto">
              {/* Screenshot Frame or Concept Cover */}
              <div className="rounded-xl overflow-hidden border border-[#d6ceba] bg-[#0f172a] shadow-md">
                {activeImage ? (
                  <SafeImage
                    src={activeImage}
                    alt={project.title}
                    className="w-full max-h-[380px] object-contain mx-auto bg-[#0f172a]"
                    fallbackTitle={project.title}
                  />
                ) : (
                  <div className="p-8 bg-gradient-to-br from-[#132944] to-[#0b1b30] text-white">
                    <span className="font-mono-tabular text-[11px] uppercase tracking-wider text-[#9edbd3]">
                      PROJECT #{project.number} · {project.status.toUpperCase()}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold">{project.title}</h3>
                    <p className="mt-2 text-sm text-white/80 leading-relaxed">{project.summary}</p>
                  </div>
                )}
              </div>

              {/* Dual-screen switcher for projects with secondary screenshot */}
              {project.secondaryImageUrl && (
                <div className="flex items-center justify-center gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => setShowSecondary(false)}
                    className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                      !showSecondary
                        ? 'bg-[#172e50] text-white'
                        : 'bg-[#e7e1d1] text-[#28231e] hover:bg-[#dcd4c0]'
                    }`}
                  >
                    {project.imageLabels?.[0] ?? 'Start Screen'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowSecondary(true)}
                    className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                      showSecondary
                        ? 'bg-[#172e50] text-white'
                        : 'bg-[#e7e1d1] text-[#28231e] hover:bg-[#dcd4c0]'
                    }`}
                  >
                    {project.imageLabels?.[1] ?? 'Live Gameplay'}
                  </button>
                </div>
              )}

              {/* Title + Metadata Strip */}
              <div className="mt-6">
                <h2
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-display font-bold text-[#111111] tracking-tight"
                >
                  {project.title}
                </h2>

                {project.statusNote && (
                  <div className="mt-3 inline-flex items-start gap-2 rounded-lg bg-[#fef3c7]/80 border border-[#f59e0b]/40 px-3 py-2 text-xs text-[#92400e]">
                    <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{project.statusNote}</span>
                  </div>
                )}

                <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 p-3.5 rounded-xl bg-white/75 border border-[#e3dcc9]">
                  <div className="flex items-center gap-2 text-xs text-[#3f3f46]">
                    <Briefcase className="w-4 h-4 text-[#075e61] shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#71717a]">
                        Role
                      </span>
                      <span className="font-semibold text-[#111111]">{project.role}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#3f3f46]">
                    <Layers className="w-4 h-4 text-[#563167] shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#71717a]">
                        Track
                      </span>
                      <span className="font-semibold text-[#111111]">{project.category}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#3f3f46]">
                    <Calendar className="w-4 h-4 text-[#213e89] shrink-0" aria-hidden="true" />
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-[#71717a]">
                        Timeline
                      </span>
                      <span className="font-semibold font-mono-tabular text-[#111111]">
                        {project.period}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Overview */}
              <p className="mt-5 text-[15px] leading-relaxed text-[#28231e]">{project.overview}</p>

              {/* Highlights */}
              <div className="mt-6">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#172e50] mb-3">
                  Architecture &amp; Highlights
                </h3>
                <ul className="space-y-2.5">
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
              </div>

              {/* Technologies */}
              <div className="mt-6 pt-5 border-t border-[#e1d9c5] flex flex-wrap items-center gap-2">
                {project.technologies.map((tech, idx) => (
                  <MarkerCapsule
                    key={tech}
                    tone={(idx % 4) as 0 | 1 | 2 | 3}
                    onClick={() => {
                      if (onFilterByCategory) {
                        onFilterByCategory(project.category);
                        onClose();
                      }
                    }}
                  >
                    {tech}
                  </MarkerCapsule>
                ))}
              </div>

              {/* Footer Actions */}
              <div className="mt-6 pt-4 border-t border-[#e1d9c5] flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#172e50] hover:text-[#075e61] underline underline-offset-4"
                    >
                      <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GitHub</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#71717a]">
                      <GitBranch className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>GitHub unlinked</span>
                    </span>
                  )}

                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#075e61] hover:text-[#172e50] underline underline-offset-4"
                    >
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#71717a]">
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Demo unpublished</span>
                    </span>
                  )}
                </div>

                {onOpenFullCaseStudy && (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenFullCaseStudy(project);
                      onClose();
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#172e50] hover:bg-[#075e61] text-white text-xs font-semibold transition-colors cursor-pointer"
                  >
                    <span>Full Case Study Page</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
