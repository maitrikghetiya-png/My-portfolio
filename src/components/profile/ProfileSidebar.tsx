import React, { useRef } from 'react';
import { Briefcase, MapPin, Mail, Bookmark, User, FolderKanban } from 'lucide-react';
import { PORTFOLIO_OWNER, FEATURED_ORGANIZATIONS } from '../../data/portfolio';
import { SafeImage } from '../shared/SafeImage';

export type ShellTab = 'profile' | 'portfolio';

interface ProfileSidebarProps {
  activeTab: ShellTab;
  onSelectTab: (tab: ShellTab) => void;
  onMessageClick: () => void;
  bookmarked: boolean;
  onToggleBookmark: () => void;
}

export const ProfileSidebar: React.FC<ProfileSidebarProps> = ({
  activeTab,
  onSelectTab,
  onMessageClick,
  bookmarked,
  onToggleBookmark,
}) => {
  const profileTabRef = useRef<HTMLButtonElement>(null);
  const portfolioTabRef = useRef<HTMLButtonElement>(null);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, current: ShellTab) => {
    if (
      e.key === 'ArrowRight' ||
      e.key === 'ArrowDown' ||
      e.key === 'ArrowLeft' ||
      e.key === 'ArrowUp'
    ) {
      e.preventDefault();
      const next: ShellTab = current === 'profile' ? 'portfolio' : 'profile';
      onSelectTab(next);
      if (next === 'profile') {
        profileTabRef.current?.focus();
      } else {
        portfolioTabRef.current?.focus();
      }
    }
  };

  return (
    <aside
      aria-label="Profile sidebar"
      className="w-full lg:w-[244px] xl:w-[260px] shrink-0 bg-white lg:border-r border-[#e7e7e9] flex flex-col items-center pt-5 lg:pt-6 px-4 pb-0 lg:pb-6 lg:h-[calc(100vh-57px)] lg:sticky lg:top-[57px] overflow-y-auto"
    >
      {/* Profile Photograph + Open to Work Status */}
      <div className="flex flex-col items-center">
        <div className="w-[104px] h-[104px] lg:w-[120px] lg:h-[120px] rounded-full overflow-hidden border border-[#e7e7e9] bg-[#f4f0e6] shadow-xs">
          <SafeImage
            src={PORTFOLIO_OWNER.avatarUrl}
            alt={PORTFOLIO_OWNER.displayName}
            className="w-full h-full object-cover object-top"
            fallbackTitle="MG"
          />
        </div>
        <div className="-mt-3.5 bg-white px-2.5 py-0.5 rounded-full border border-[#e7e7e9] flex items-center gap-1.5 shadow-2xs">
          <Briefcase className="w-3.5 h-3.5 text-[#256ef1]" aria-hidden="true" />
          <span className="text-xs font-medium text-[#256ef1] whitespace-nowrap">
            {PORTFOLIO_OWNER.statusLabel}
          </span>
        </div>
      </div>

      {/* Name, Role, Degree & Location */}
      <div className="text-center mt-3 w-full">
        <h1 className="text-[22px] leading-tight font-semibold text-[#1a1a1a] tracking-tight">
          {PORTFOLIO_OWNER.displayName}
        </h1>
        <p className="text-sm font-medium text-[#1a1a1a] mt-1">{PORTFOLIO_OWNER.headline}</p>
        <p className="text-[11px] font-medium text-[#4b5563] mt-1 leading-snug">
          {PORTFOLIO_OWNER.degree} · {PORTFOLIO_OWNER.availability}
        </p>
        <div className="flex items-center justify-center gap-1 text-xs text-[#6b7280] mt-1.5">
          <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>{PORTFOLIO_OWNER.location}</span>
        </div>
      </div>

      {/* Experience Summary & Marks (Student & Project Builder) */}
      <div className="w-full text-center mt-4 pb-4">
        <p className="text-[11px] font-medium text-[#4b5563] leading-snug">
          {PORTFOLIO_OWNER.experienceHeading}
        </p>
        <p className="text-[11px] text-[#6b7280] leading-snug mt-0.5 mb-2.5">
          {PORTFOLIO_OWNER.experienceBadge}
        </p>
        <div className="flex items-center justify-center gap-2">
          {FEATURED_ORGANIZATIONS.map((org) => (
            <span
              key={org.id}
              title={`${org.name} — ${org.subtitle}`}
              className="w-[34px] h-[34px] rounded-full border border-[#e7e7e9] flex items-center justify-center text-[9px] font-bold tracking-tight select-none shadow-2xs"
              style={{ backgroundColor: org.accentBg, color: org.accentText }}
            >
              {org.badgeCode}
            </span>
          ))}
        </div>
      </div>

      {/* Message & Bookmark CTA Row */}
      <div className="w-full flex items-center gap-2.5 pb-4 lg:border-b border-[#e7e7e9]/80">
        <button
          type="button"
          onClick={onMessageClick}
          className="flex-1 h-10 rounded-full bg-[#1a1a1a] hover:bg-[#272633] text-white text-sm font-medium flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1a1a]"
        >
          <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Message</span>
        </button>

        <button
          type="button"
          onClick={onToggleBookmark}
          aria-label={bookmarked ? 'Remove bookmark' : 'Save to bookmarks'}
          aria-pressed={bookmarked}
          className="w-10 h-10 rounded-full bg-white hover:bg-[#f4f4f5] border border-[#e2e2e6] flex items-center justify-center shadow-xs transition-colors cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1a1a]"
        >
          <Bookmark
            className={`w-4 h-4 transition-colors ${
              bookmarked ? 'fill-[#1a1a1a] text-[#1a1a1a]' : 'text-[#52525b]'
            }`}
          />
        </button>
      </div>

      {/* Profile / Portfolio WAI-ARIA Tablist — Horizontal on Mobile, Vertical on Desktop */}
      <div
        role="tablist"
        aria-label="Profile and portfolio tabs"
        className="w-full grid grid-cols-2 lg:flex lg:flex-col gap-1.5 mt-1 lg:mt-3.5 border-b lg:border-b-0 border-[#e7e7e9]"
      >
        <button
          ref={profileTabRef}
          id="tab-profile"
          type="button"
          role="tab"
          aria-selected={activeTab === 'profile'}
          aria-controls="tabpanel-profile"
          tabIndex={activeTab === 'profile' ? 0 : -1}
          onClick={() => onSelectTab('profile')}
          onKeyDown={(e) => handleTabKeyDown(e, 'profile')}
          className={`flex items-center justify-center lg:justify-start gap-2.5 px-4 py-2.5 text-sm transition-all duration-200 cursor-pointer whitespace-nowrap border-b-2 lg:border lg:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1a1a] ${
            activeTab === 'profile'
              ? 'border-[#1a1a1a] lg:border-[#e4e4e7] text-[#1a1a1a] bg-[#fafafa] lg:bg-[#f4f4f5] font-semibold lg:shadow-2xs'
              : 'border-transparent text-[#6b7280] font-medium hover:text-[#1a1a1a] lg:hover:bg-[#f8f8fa]'
          }`}
        >
          <User
            className={`w-4 h-4 hidden lg:block shrink-0 transition-colors ${
              activeTab === 'profile' ? 'text-[#1a1a1a]' : 'text-[#71717a]'
            }`}
            aria-hidden="true"
          />
          <span>Profile</span>
        </button>

        <button
          ref={portfolioTabRef}
          id="tab-portfolio"
          type="button"
          role="tab"
          aria-selected={activeTab === 'portfolio'}
          aria-controls="tabpanel-portfolio"
          tabIndex={activeTab === 'portfolio' ? 0 : -1}
          onClick={() => onSelectTab('portfolio')}
          onKeyDown={(e) => handleTabKeyDown(e, 'portfolio')}
          className={`flex items-center justify-center lg:justify-start gap-2.5 px-4 py-2.5 text-sm transition-all duration-200 cursor-pointer whitespace-nowrap border-b-2 lg:border lg:rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1a1a1a] ${
            activeTab === 'portfolio'
              ? 'border-[#1a1a1a] lg:border-[#e4e4e7] text-[#1a1a1a] bg-[#fafafa] lg:bg-[#f4f4f5] font-semibold lg:shadow-2xs'
              : 'border-transparent text-[#6b7280] font-medium hover:text-[#1a1a1a] lg:hover:bg-[#f8f8fa]'
          }`}
        >
          <FolderKanban
            className={`w-4 h-4 hidden lg:block shrink-0 transition-colors ${
              activeTab === 'portfolio' ? 'text-[#1a1a1a]' : 'text-[#71717a]'
            }`}
            aria-hidden="true"
          />
          <span>Portfolio</span>
        </button>
      </div>
    </aside>
  );
};
