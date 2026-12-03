import React from 'react';
import { Mail, GitBranch } from 'lucide-react';
import { TORN_EDGE_TOP_SVG } from '../../assets/textures';
import { PORTFOLIO_OWNER } from '../../data/portfolio';

interface PaperFooterProps {
  onOpenContact: () => void;
  onOpenProfile: () => void;
}

export const PaperFooter: React.FC<PaperFooterProps> = ({ onOpenContact, onOpenProfile }) => {
  return (
    <footer className="relative mt-auto select-none">
      {/* Inverted Torn Paper Top Edge */}
      <div
        aria-hidden="true"
        className="w-full h-[18px] pointer-events-none"
        style={{
          backgroundImage: TORN_EDGE_TOP_SVG,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div className="paper-grain px-4 sm:px-8 lg:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-black/5">
        <div className="text-center sm:text-left">
          <p className="text-xs sm:text-sm font-medium text-[#28231e]">
            &copy; 2026 {PORTFOLIO_OWNER.fullName}
          </p>
          <p className="text-[11px] text-[#6b7280] mt-0.5">
            {PORTFOLIO_OWNER.institution} · {PORTFOLIO_OWNER.location}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenProfile}
            className="text-xs font-semibold text-[#172e50] hover:text-[#075e61] underline underline-offset-4 cursor-pointer"
          >
            Profile Card
          </button>

          <button
            type="button"
            onClick={onOpenContact}
            aria-label="Contact Maitrik via Email"
            className="w-9 h-9 rounded-full bg-white border border-[#dcd4c0] hover:border-[#075e61] flex items-center justify-center text-[#172e50] hover:text-[#075e61] shadow-2xs transition-colors cursor-pointer"
          >
            <Mail className="w-4 h-4" />
          </button>

          <a
            href={PORTFOLIO_OWNER.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Maitrik Ghetiya on GitHub"
            className="w-9 h-9 rounded-full bg-white border border-[#dcd4c0] hover:border-[#075e61] flex items-center justify-center text-[#172e50] hover:text-[#075e61] shadow-2xs transition-colors"
          >
            <GitBranch className="w-4 h-4" />
          </a>
        </div>
      </div>
    </footer>
  );
};
