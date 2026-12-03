import React, { useEffect } from 'react';
import { X, MapPin, Mail, ExternalLink, Briefcase, GraduationCap, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_OWNER, FEATURED_ORGANIZATIONS, EXPERIENCE_TIMELINE } from '../../data/portfolio';
import { SafeImage } from '../shared/SafeImage';

interface ProfileCardModalProps {
  open: boolean;
  onClose: () => void;
  onOpenContact: () => void;
  onSwitchToPortfolio: () => void;
}

export const ProfileCardModal: React.FC<ProfileCardModalProps> = ({
  open,
  onClose,
  onOpenContact,
  onSwitchToPortfolio,
}) => {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
          aria-labelledby="profile-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="relative w-full max-w-2xl bg-white rounded-2xl p-6 sm:p-8 shadow-2xl border border-[#e7e7e9] my-8"
            style={{
              backgroundImage:
                'linear-gradient(rgba(0,0,0,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.025) 1px, transparent 1px)',
              backgroundSize: '48px 48px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close profile modal"
              className="absolute top-5 right-5 w-9 h-9 rounded-full bg-[#f4f4f5] hover:bg-[#e4e4e7] flex items-center justify-center text-[#1a1a1a] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Header: Circular Photo + Name + Role + Location + Availability */}
            <div className="flex flex-col sm:flex-row sm:items-center gap-5 pr-8">
              <div className="flex flex-col items-center shrink-0">
                <div className="w-24 h-24 sm:w-[116px] sm:h-[116px] rounded-full overflow-hidden border border-[#e7e7e9] bg-[#f4f0e6]">
                  <SafeImage
                    src={PORTFOLIO_OWNER.avatarUrl}
                    alt={PORTFOLIO_OWNER.displayName}
                    className="w-full h-full object-cover object-top"
                    fallbackTitle="MG"
                  />
                </div>
                <span className="-mt-3 bg-white px-2.5 py-0.5 rounded-full border border-[#e7e7e9] inline-flex items-center gap-1 text-[11px] font-medium text-[#256ef1] shadow-2xs whitespace-nowrap">
                  <Briefcase className="w-3 h-3" aria-hidden="true" />
                  {PORTFOLIO_OWNER.statusLabel}
                </span>
              </div>

              <div>
                <h2
                  id="profile-modal-title"
                  className="text-2xl sm:text-[28px] font-bold text-[#1a1a1a] tracking-tight leading-tight"
                >
                  {PORTFOLIO_OWNER.displayName}
                </h2>
                <p className="text-sm font-semibold text-[#1a1a1a] mt-1">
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
                <p className="text-xs text-[#4b5563] mt-1.5 inline-flex items-center gap-1.5">
                  <GraduationCap className="w-3.5 h-3.5 text-[#52525b] shrink-0" aria-hidden="true" />
                  <span>
                    {PORTFOLIO_OWNER.degree} — {PORTFOLIO_OWNER.institution}
                  </span>
                </p>
              </div>
            </div>

            {/* About */}
            <div className="mt-7 pt-6 border-t border-[#e7e7e9]">
              <h3 className="text-sm font-semibold text-[#1a1a1a] mb-2">About</h3>
              <p className="text-sm leading-relaxed text-[#3f3f46]">
                {PORTFOLIO_OWNER.aboutParagraph}
              </p>
            </div>

            {/* Experience Summary & Hackathons (Student & Project Builder) */}
            <div className="mt-6 pt-6 border-t border-[#e7e7e9]">
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                <h3 className="text-sm font-semibold text-[#1a1a1a]">
                  Experience (Student &amp; Project Builder)
                </h3>
                <span className="text-xs text-[#6b7280]">{PORTFOLIO_OWNER.experienceBadge}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                {FEATURED_ORGANIZATIONS.map((org) => (
                  <div
                    key={org.id}
                    className="flex items-center gap-2 py-1 pr-2"
                    title={`${org.name} — ${org.subtitle}`}
                  >
                    <span
                      className="w-7 h-7 rounded-full flex items-center justify-center text-[9px] font-bold shrink-0 border border-[#e4e4e7]"
                      style={{ backgroundColor: org.accentBg, color: org.accentText }}
                    >
                      {org.badgeCode}
                    </span>
                    <span className="text-xs font-medium text-[#3f3f46]">{org.shortLabel}</span>
                  </div>
                ))}
              </div>

              <div className="divide-y divide-[#ececef]">
                {EXPERIENCE_TIMELINE.map((item) => (
                  <div key={item.id} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="text-sm font-semibold text-[#1a1a1a]">{item.role}</p>
                      <span className="text-xs font-mono-tabular text-[#6b7280]">{item.period}</span>
                    </div>
                    <p className="text-xs text-[#256ef1] font-medium mt-0.5">{item.organization}</p>
                    <p className="text-xs text-[#52525b] mt-1 leading-relaxed">{item.summary}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer CTAs */}
            <div className="mt-7 pt-5 border-t border-[#e7e7e9] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenContact();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#1a1a1a] hover:bg-[#272633] text-white text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Message</span>
                </button>
                <a
                  href={PORTFOLIO_OWNER.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-[#d4d4d8] hover:bg-[#f4f4f5] text-xs font-medium text-[#1a1a1a] transition-colors whitespace-nowrap"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3" aria-hidden="true" />
                </a>
              </div>

              <button
                type="button"
                onClick={onSwitchToPortfolio}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#075e61] hover:underline cursor-pointer whitespace-nowrap"
              >
                <span>View Portfolio</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
