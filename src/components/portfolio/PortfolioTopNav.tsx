import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { TORN_EDGE_BOTTOM_SVG } from '../../assets/textures';

export type PortfolioView = 'home' | 'projects' | 'gallery' | 'about';

interface PortfolioTopNavProps {
  activeView: PortfolioView;
  onNavigate: (view: PortfolioView) => void;
  onOpenContact: () => void;
}

const NAV_ITEMS: Array<{ id: PortfolioView; label: string }> = [
  { id: 'projects', label: 'Projects' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'about', label: 'About Me' },
];

export const PortfolioTopNav: React.FC<PortfolioTopNavProps> = ({
  activeView,
  onNavigate,
  onOpenContact,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (view: PortfolioView) => {
    setMobileOpen(false);
    onNavigate(view);
  };

  return (
    <header className="sticky top-0 z-30 w-full select-none">
      {/* Main paper strip */}
      <div className="paper-grain relative px-4 sm:px-8 lg:px-12 h-[64px] flex items-center justify-between gap-6">
        {/* Left Handwritten Signature Brand Mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="font-hand text-[26px] sm:text-[32px] font-bold tracking-tight text-[#111111] leading-none -rotate-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075e61]"
          style={{
            textShadow: '1.5px 1.5px 0px rgba(0, 184, 176, 0.35), -1px -0.5px 0px rgba(225, 29, 72, 0.2)',
          }}
          aria-label="Maitrik Ghetiya portfolio home"
        >
          MAITRIK GHETIYA
        </button>

        {/* Desktop Nav Links */}
        <nav aria-label="Portfolio sections" className="hidden md:flex items-center gap-7 text-[15px] text-[#28231e]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="group relative py-1.5 px-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075e61]"
              >
                {/* Marker Highlight on active or hover */}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 inset-y-1 -z-10 rounded-xs transition-opacity duration-150 ${
                    isActive
                      ? 'opacity-90 bg-[#f1e85b]'
                      : 'opacity-0 group-hover:opacity-65 bg-[#00b8b0]/30'
                  }`}
                  style={{ transform: 'rotate(-1.2deg)' }}
                />
                <span className="relative z-10 font-medium">{item.label}</span>
                {/* Hand-drawn squiggle underline on hover */}
                <svg
                  className="pointer-events-none absolute left-0 right-0 -bottom-0.5 w-full h-2 opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                  viewBox="0 0 100 12"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <path
                    d="M4 8 Q 22 2, 42 7 T 82 6 T 96 7"
                    fill="none"
                    stroke="#008a83"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            );
          })}

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenContact();
            }}
            className="group relative py-1.5 px-2 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#075e61]"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-0 inset-y-1 -z-10 rounded-xs opacity-0 group-hover:opacity-65 bg-[#00b8b0]/30 transition-opacity duration-150"
              style={{ transform: 'rotate(1deg)' }}
            />
            <span className="relative z-10 font-medium">Contact</span>
          </button>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="portfolio-mobile-nav"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden w-10 h-10 flex items-center justify-center rounded-lg text-[#28231e] hover:bg-black/5 cursor-pointer"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Torn Paper Bottom Edge */}
      <div
        aria-hidden="true"
        className="w-full h-[16px] pointer-events-none drop-shadow-[0_4px_4px_rgba(37,25,14,0.18)]"
        style={{
          backgroundImage: TORN_EDGE_BOTTOM_SVG,
          backgroundSize: '100% 100%',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="portfolio-mobile-nav"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.16 }}
            aria-label="Mobile portfolio navigation"
            className="md:hidden absolute top-[64px] inset-x-0 bg-[#faf7ef] border-b border-[#d6cfc0] shadow-lg px-5 py-4 flex flex-col gap-2 z-40"
          >
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`text-left px-3 py-2.5 rounded-lg text-base font-medium cursor-pointer ${
                  activeView === item.id
                    ? 'bg-[#f1e85b]/80 text-[#111111]'
                    : 'text-[#28231e] hover:bg-black/5'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenContact();
              }}
              className="text-left px-3 py-2.5 rounded-lg text-base font-medium text-[#075e61] hover:bg-[#00b8b0]/15 cursor-pointer"
            >
              Contact
            </button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
};
