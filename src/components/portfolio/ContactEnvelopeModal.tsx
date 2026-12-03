import React, { useEffect, useState } from 'react';
import { X, Copy, Check, Mail, ExternalLink } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { PORTFOLIO_OWNER } from '../../data/portfolio';

interface ContactEnvelopeModalProps {
  open: boolean;
  onClose: () => void;
}

export const ContactEnvelopeModal: React.FC<ContactEnvelopeModalProps> = ({ open, onClose }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      setCopied(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_OWNER.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="envelope-dialog-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-[460px] pt-10"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Envelope Top Open Flap */}
            <motion.div
              aria-hidden="true"
              initial={{ rotateX: 90 }}
              animate={{ rotateX: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="mx-auto w-[92%] h-14 bg-[#e7dec8] border-x border-t border-[#cbbda0] rounded-t-2xl shadow-inner origin-bottom"
            />

            {/* Sliding Letter Card */}
            <motion.div
              initial={{ y: 26, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3, delay: 0.08 }}
              className="paper-note-surface relative -mt-8 rounded-2xl p-6 sm:p-8 border border-[#d6ccb2] shadow-[0_22px_45px_rgba(0,0,0,0.35)]"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close contact dialog"
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 hover:bg-white border border-[#d6ccb2] flex items-center justify-center text-[#111111] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <span className="font-hand text-2xl font-bold text-[#075e61] inline-block -rotate-2">
                Say Hello!
              </span>

              <h2
                id="envelope-dialog-title"
                className="text-2xl font-display font-bold text-[#172e50] mt-1"
              >
                {PORTFOLIO_OWNER.displayName}
              </h2>
              <p className="text-xs text-[#57534e] mt-1">
                {PORTFOLIO_OWNER.headline} · {PORTFOLIO_OWNER.location}
              </p>

              {/* Email Copy Surface */}
              <div className="mt-5 p-3.5 rounded-xl bg-white border border-[#dfd6c1] flex items-center justify-between gap-2">
                <a
                  href={`mailto:${PORTFOLIO_OWNER.email}`}
                  className="text-sm font-mono-tabular font-medium text-[#111111] hover:text-[#075e61] truncate"
                >
                  {PORTFOLIO_OWNER.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="px-2.5 py-1 rounded-full bg-[#f4f0e6] hover:bg-[#f4d84a]/60 text-[11px] font-semibold text-[#172e50] inline-flex items-center gap-1 shrink-0 cursor-pointer transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#075e61]" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* Circular Teal Action Row (Reference 2 envelope dialog pattern) */}
              <div className="mt-6 flex items-center justify-center gap-4">
                <a
                  href={`mailto:${PORTFOLIO_OWNER.email}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#008a83] hover:bg-[#075e61] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  <span>Email App</span>
                </a>

                <a
                  href={PORTFOLIO_OWNER.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#172e50] hover:bg-[#111111] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                >
                  <span>GitHub</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
