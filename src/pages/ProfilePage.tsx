import React from 'react';
import {
  MapPin,
  Mail,
  ExternalLink,
  ArrowRight,
  Award,
  FolderKanban,
  Briefcase,
  GraduationCap,
} from 'lucide-react';
import {
  PORTFOLIO_OWNER,
  FEATURED_ORGANIZATIONS,
  EXPERIENCE_TIMELINE,
  SKILLS_NOTEBOOK_GROUPS,
} from '../data/portfolio';
import { PROJECTS_DATA, ProjectItem } from '../data/projects';
import { ACHIEVEMENTS_DATA, AchievementItem } from '../data/achievements';
import { SafeImage } from '../components/shared/SafeImage';
import { MarkerCapsule } from '../components/shared/MarkerCapsule';

interface ProfilePageProps {
  onOpenContact: () => void;
  onSwitchToPortfolio: () => void;
  onOpenSkillsInPortfolio?: (category: string) => void;
  onOpenGalleryInPortfolio?: () => void;
  onSelectProject: (project: ProjectItem) => void;
  onSelectAchievement: (item: AchievementItem) => void;
}

export const ProfilePage: React.FC<ProfilePageProps> = ({
  onOpenContact,
  onSwitchToPortfolio,
  onOpenSkillsInPortfolio,
  onOpenGalleryInPortfolio,
  onSelectProject,
  onSelectAchievement,
}) => {
  return (
    <div
      className="min-h-full bg-white p-5 sm:p-8 lg:p-10"
      style={{
        backgroundImage:
          'linear-gradient(rgba(0,0,0,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.025) 1px, transparent 1px)',
        backgroundSize: '48px 48px',
      }}
    >
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Wall of Portfolios Style Header Card */}
        <section className="bg-white rounded-2xl border border-[#e7e7e9] p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="flex flex-col items-center shrink-0">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-full overflow-hidden border border-[#e7e7e9] bg-[#f4f0e6]">
                  <SafeImage
                    src={PORTFOLIO_OWNER.avatarUrl}
                    alt={PORTFOLIO_OWNER.displayName}
                    className="w-full h-full object-cover object-top"
                    fallbackTitle="MG"
                  />
                </div>
                <span className="-mt-3 bg-white px-2.5 py-0.5 rounded-full border border-[#e7e7e9] inline-flex items-center gap-1 text-[11px] font-medium text-[#256ef1] whitespace-nowrap">
                  <Briefcase className="w-3 h-3" aria-hidden="true" />
                  {PORTFOLIO_OWNER.statusLabel}
                </span>
              </div>

              <div>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#1a1a1a] tracking-tight">
                  {PORTFOLIO_OWNER.displayName}
                </h2>
                <p className="text-sm font-semibold text-[#1a1a1a] mt-0.5">
                  {PORTFOLIO_OWNER.headline}
                </p>
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6b7280] mt-1.5">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    {PORTFOLIO_OWNER.location}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="font-medium text-[#256ef1]">{PORTFOLIO_OWNER.availability}</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={onOpenContact}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a1a] hover:bg-[#272633] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Message</span>
              </button>
              <button
                type="button"
                onClick={onSwitchToPortfolio}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#d4d4d8] hover:bg-[#f4f4f5] text-xs font-medium text-[#1a1a1a] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Open Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-[#e7e7e9]">
            <h3 className="text-sm font-semibold text-[#1a1a1a] mb-2">About</h3>
            <p className="text-sm leading-relaxed text-[#3f3f46]">
              {PORTFOLIO_OWNER.aboutParagraph}
            </p>
          </div>

          <div className="mt-6 pt-6 border-t border-[#e7e7e9]">
            <h3 className="text-sm font-semibold text-[#1a1a1a] mb-2">Education</h3>
            <div className="flex items-start gap-2.5">
              <GraduationCap className="w-4 h-4 text-[#256ef1] mt-0.5 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#1a1a1a]">{PORTFOLIO_OWNER.degree}</p>
                <p className="text-xs text-[#4b5563] mt-0.5">{PORTFOLIO_OWNER.institution}</p>
                <p className="text-xs text-[#6b7280] mt-0.5">
                  First-Year Undergraduate · {PORTFOLIO_OWNER.location}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills & Communities */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-[#e7e7e9] p-6">
            <h3 className="text-base font-semibold text-[#1a1a1a] mb-4">Core Skills</h3>
            <div className="space-y-4">
              {SKILLS_NOTEBOOK_GROUPS.map((group) => (
                <div key={group.id}>
                  <p className="text-xs font-semibold text-[#6b7280] mb-2">{group.title}</p>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <MarkerCapsule
                        key={skill.id}
                        tone={skill.tone}
                        onClick={() => {
                          if (onOpenSkillsInPortfolio) {
                            onOpenSkillsInPortfolio(skill.filterCategory);
                          } else {
                            onSwitchToPortfolio();
                          }
                        }}
                        className="!text-xs !px-3 !py-1"
                      >
                        {skill.label}
                      </MarkerCapsule>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#e7e7e9] p-6">
            <h3 className="text-base font-semibold text-[#1a1a1a] mb-4">
              Hackathons &amp; Communities
            </h3>
            <div className="divide-y divide-[#ececef]">
              {FEATURED_ORGANIZATIONS.map((org) => (
                <div key={org.id} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
                  <span
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0 border border-[#e4e4e7]"
                    style={{ backgroundColor: org.accentBg, color: org.accentText }}
                  >
                    {org.badgeCode}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <p className="text-sm font-semibold text-[#1a1a1a]">{org.name}</p>
                      <span className="text-[11px] font-medium text-[#075e61]">
                        {org.participationType}
                      </span>
                    </div>
                    <p className="text-xs text-[#6b7280]">{org.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Student & Project Builder Experience */}
        <section className="bg-white rounded-2xl border border-[#e7e7e9] p-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h3 className="text-base font-semibold text-[#1a1a1a]">
              Experience (Student &amp; Project Builder)
            </h3>
            <span className="text-xs text-[#6b7280]">{PORTFOLIO_OWNER.experienceBadge}</span>
          </div>
          <div className="divide-y divide-[#ececef]">
            {EXPERIENCE_TIMELINE.map((item) => (
              <div key={item.id} className="py-3.5 first:pt-0 last:pb-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-[#1a1a1a]">{item.role}</p>
                  <span className="text-xs font-mono-tabular text-[#6b7280]">{item.period}</span>
                </div>
                <p className="text-xs font-medium text-[#256ef1] mt-0.5">{item.organization}</p>
                <p className="text-xs text-[#52525b] mt-1.5 leading-relaxed">{item.summary}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick Links to Projects & Certificates */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-[#e7e7e9] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#1a1a1a] flex items-center gap-2">
                <FolderKanban className="w-4 h-4 text-[#075e61]" aria-hidden="true" />
                <span>Projects ({PROJECTS_DATA.length})</span>
              </h3>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => onOpenSkillsInPortfolio?.('All')}
                  className="text-xs font-medium text-[#075e61] hover:underline cursor-pointer"
                >
                  Open in Portfolio
                </button>
                <a
                  href={PORTFOLIO_OWNER.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-[#256ef1] hover:underline inline-flex items-center gap-1"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>
            </div>
            <div className="divide-y divide-[#ececef]">
              {PROJECTS_DATA.map((project) => (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="w-full text-left py-2.5 first:pt-0 last:pb-0 hover:text-[#075e61] flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="text-xs font-semibold text-[#1a1a1a] truncate">
                    {project.title}
                  </span>
                  <span className="text-[11px] text-[#6b7280] shrink-0">{project.category}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#e7e7e9] p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-base font-semibold text-[#1a1a1a] flex items-center gap-2">
                <Award className="w-4 h-4 text-[#075e61]" aria-hidden="true" />
                <span>Credentials ({ACHIEVEMENTS_DATA.length})</span>
              </h3>
              {onOpenGalleryInPortfolio && (
                <button
                  type="button"
                  onClick={onOpenGalleryInPortfolio}
                  className="text-xs font-medium text-[#075e61] hover:underline cursor-pointer"
                >
                  View Gallery
                </button>
              )}
            </div>
            <div className="divide-y divide-[#ececef]">
              {ACHIEVEMENTS_DATA.slice(0, 6).map((cert) => (
                <button
                  key={cert.id}
                  type="button"
                  onClick={() => onSelectAchievement(cert)}
                  className="w-full text-left py-2.5 first:pt-0 last:pb-0 hover:text-[#075e61] flex items-center justify-between gap-2 cursor-pointer"
                >
                  <span className="text-xs font-semibold text-[#1a1a1a] truncate">
                    {cert.title}
                  </span>
                  <span className="text-[11px] font-mono-tabular text-[#6b7280] shrink-0">
                    {cert.year}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
