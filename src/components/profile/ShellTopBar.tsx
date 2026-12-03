import React from 'react';
import { Search, Share2, Mail, Check } from 'lucide-react';

interface ShellTopBarProps {
  onOpenSearch: () => void;
  onOpenContact: () => void;
  onCopyLink: () => void;
  copiedLink: boolean;
  onResetHome: () => void;
}

export const ShellTopBar: React.FC<ShellTopBarProps> = ({
  onOpenSearch,
  onOpenContact,
  onCopyLink,
  copiedLink,
  onResetHome,
}) => {
  return (
    <header className="sticky top-0 z-40 h-[57px] bg-white border-b border-[#e7e7e9] px-4 lg:px-6 flex items-center justify-between gap-4 shrink-0">
      {/* Left Brand Mark matching Reference 1 Wall of Portfolios header */}
      <button
        type="button"
        onClick={onResetHome}
        className="flex items-center gap-2 text-left cursor-pointer group shrink-0"
        aria-label="Portfolio showcase home"
      >
        <div className="w-7 h-7 rounded-md bg-[#111111] text-white flex items-center justify-center font-bold text-xs tracking-tighter">
          MG
        </div>
        <div className="leading-none">
          <span className="block text-[11px] font-bold tracking-tight uppercase text-[#111111]">
            Wall of
          </span>
          <span className="block text-[11px] font-bold tracking-tight uppercase text-[#111111]">
            Portfolios
          </span>
        </div>
      </button>

      {/* Center Search Trigger (Desktop) */}
      <button
        type="button"
        onClick={onOpenSearch}
        className="hidden md:flex items-center gap-2.5 w-full max-w-[380px] h-9 px-3.5 rounded-xl border border-[#e2e2e6] bg-[#fafafa] hover:bg-[#f4f4f5] text-[#71717a] text-sm transition-colors cursor-pointer"
        aria-label="Search skills, projects, and certificates"
      >
        <Search className="w-4 h-4 text-[#171717] shrink-0" aria-hidden="true" />
        <span className="truncate">Search Skills, Projects, Credentials</span>
      </button>

      {/* Right Action Buttons (Real actions, no fake login/signup) */}
      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          onClick={onOpenSearch}
          className="md:hidden w-9 h-9 rounded-full flex items-center justify-center text-[#171717] hover:bg-[#f4f4f5] cursor-pointer"
          aria-label="Search portfolio"
        >
          <Search className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={onOpenContact}
          className="hidden sm:inline-flex items-center gap-1.5 h-9 px-4 rounded-full bg-[#111111] hover:bg-[#27272a] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
        >
          <Mail className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Contact Maitrik</span>
        </button>

        <button
          type="button"
          onClick={onCopyLink}
          className="inline-flex items-center gap-1.5 h-9 px-4 rounded-full border border-[#d4d4d8] bg-white hover:bg-[#f4f4f5] text-[#171717] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
        >
          {copiedLink ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#075e61]" aria-hidden="true" />
              <span>Link Copied</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Share Portfolio</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
};
