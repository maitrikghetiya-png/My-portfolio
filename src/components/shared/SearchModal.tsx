import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PROJECTS_DATA, ProjectItem } from '../../data/projects';
import { ACHIEVEMENTS_DATA, AchievementItem } from '../../data/achievements';
import { SKILLS_NOTEBOOK_GROUPS } from '../../data/portfolio';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectAchievement: (item: AchievementItem) => void;
  onSelectSkillFilter: (category: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onSelectProject,
  onSelectAchievement,
  onSelectSkillFilter,
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchedProjects = useMemo(() => {
    if (!normalized) return PROJECTS_DATA.slice(0, 3);
    return PROJECTS_DATA.filter(
      (p) =>
        p.title.toLowerCase().includes(normalized) ||
        p.number.includes(normalized) ||
        p.summary.toLowerCase().includes(normalized) ||
        p.category.toLowerCase().includes(normalized) ||
        p.technologies.some((t) => t.toLowerCase().includes(normalized)) ||
        p.skills.some((s) => s.label.toLowerCase().includes(normalized))
    );
  }, [normalized]);

  const matchedCerts = useMemo(() => {
    if (!normalized) return ACHIEVEMENTS_DATA.slice(0, 3);
    return ACHIEVEMENTS_DATA.filter(
      (a) =>
        a.title.toLowerCase().includes(normalized) ||
        a.issuer.toLowerCase().includes(normalized) ||
        a.category.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  const allSkills = useMemo(() => SKILLS_NOTEBOOK_GROUPS.flatMap((g) => g.skills), []);
  const matchedSkills = useMemo(() => {
    if (!normalized) return allSkills.slice(0, 6);
    return allSkills.filter((s) => s.label.toLowerCase().includes(normalized));
  }, [allSkills, normalized]);

  const hasResults = matchedProjects.length > 0 || matchedCerts.length > 0 || matchedSkills.length > 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-[2px] flex items-start justify-center p-4 sm:pt-16 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-label="Search Maitrik Ghetiya portfolio"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-[#e7e7e9]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-6 pt-5 pb-3 border-b border-[#e7e7e9]">
              <h2 className="text-lg font-semibold text-[#1a1a1a]">Search Portfolio</h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#555] hover:bg-[#f4f4f5] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="px-6 py-4 border-b border-[#f0f0f2]">
              <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl border border-[#e2e2e6] bg-[#fafafa] focus-within:border-[#171717] transition-colors">
                <Search className="w-4 h-4 text-[#71717a] shrink-0" aria-hidden="true" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Projects, Skills, Certificates (e.g. Bedrock, Neo4j, Chess)..."
                  className="w-full bg-transparent text-sm text-[#171717] placeholder:text-[#71717a] focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="text-xs text-[#71717a] hover:text-[#171717] cursor-pointer"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>

            <div className="p-6 max-h-[65vh] overflow-y-auto space-y-6">
              {!hasResults ? (
                <div className="text-center py-10">
                  <p className="text-sm font-medium text-[#27272a]">No matching items found.</p>
                  <p className="text-xs text-[#71717a] mt-1">
                    Try searching for KiranaAI, Castora, Neo4j, Manus, or Chess.
                  </p>
                </div>
              ) : (
                <>
                  {matchedSkills.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold text-[#71717a] mb-2.5">
                        {normalized ? 'Matching Skills' : 'Core Skills'}
                      </h3>
                      <div className="flex flex-wrap gap-2">
                        {matchedSkills.map((skill) => (
                          <button
                            key={skill.id}
                            type="button"
                            onClick={() => {
                              onSelectSkillFilter(skill.filterCategory);
                              onClose();
                            }}
                            className="px-3.5 py-1.5 text-xs font-medium text-[#3f3f46] bg-[#f8f8f9] hover:bg-[#ececef] border border-[#e4e4e7] rounded-full transition-colors cursor-pointer whitespace-nowrap"
                          >
                            {skill.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchedProjects.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold text-[#71717a] mb-2.5">
                        {normalized ? 'Matching Projects' : 'Featured Projects'}
                      </h3>
                      <div className="space-y-2">
                        {matchedProjects.map((project) => (
                          <button
                            key={project.id}
                            type="button"
                            onClick={() => {
                              onSelectProject(project);
                              onClose();
                            }}
                            className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-[#ececef] hover:border-[#d4d4d8] hover:bg-[#fafafa] text-left transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              {project.imageUrl ? (
                                <img
                                  src={project.imageUrl}
                                  alt=""
                                  className="w-12 h-9 rounded-md object-cover border border-[#e4e4e7] shrink-0"
                                />
                              ) : (
                                <span className="w-12 h-9 rounded-md bg-[#172e50] text-[#f4d84a] font-mono-tabular text-xs font-bold flex items-center justify-center border border-[#e4e4e7] shrink-0">
                                  #{project.number}
                                </span>
                              )}
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#171717] truncate">{project.title}</p>
                                <p className="text-xs text-[#71717a] truncate">
                                  {project.category} · {project.shortOrg}
                                </p>
                              </div>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#71717a] shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {matchedCerts.length > 0 && (
                    <div>
                      <h3 className="text-xs font-semibold text-[#71717a] mb-2.5">
                        {normalized ? 'Matching Credentials' : 'Verified Credentials'}
                      </h3>
                      <div className="space-y-2">
                        {matchedCerts.map((cert) => (
                          <button
                            key={cert.id}
                            type="button"
                            onClick={() => {
                              onSelectAchievement(cert);
                              onClose();
                            }}
                            className="w-full flex items-center justify-between gap-3 p-3 rounded-xl border border-[#ececef] hover:border-[#d4d4d8] hover:bg-[#fafafa] text-left transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <img
                                src={cert.imageUrl}
                                alt=""
                                className="w-12 h-9 rounded-md object-cover border border-[#e4e4e7] shrink-0"
                              />
                              <div className="min-w-0">
                                <p className="text-sm font-medium text-[#171717] truncate">{cert.title}</p>
                                <p className="text-xs text-[#71717a] truncate">
                                  {cert.issuer} · {cert.date}
                                </p>
                              </div>
                            </div>
                            <ArrowUpRight className="w-4 h-4 text-[#71717a] shrink-0" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
