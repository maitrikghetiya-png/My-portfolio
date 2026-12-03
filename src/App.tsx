import { useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { ShellTopBar } from './components/profile/ShellTopBar';
import { ProfileSidebar, ShellTab } from './components/profile/ProfileSidebar';
import { ProfileCardModal } from './components/profile/ProfileCardModal';
import { SearchModal } from './components/shared/SearchModal';
import { PortfolioView } from './components/portfolio/PortfolioTopNav';
import { ProjectDetailModal } from './components/portfolio/ProjectDetailModal';
import { CertificateLightbox } from './components/portfolio/CertificateLightbox';
import { ContactEnvelopeModal } from './components/portfolio/ContactEnvelopeModal';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProfilePage } from './pages/ProfilePage';
import { useLocalStorage } from './hooks/useLocalStorage';
import { ProjectCategory, ProjectItem } from './data/projects';
import { achievementToGalleryItem, GALLERY_ITEMS, GalleryItem } from './data/gallery';

export function App() {
  const [activeShellTab, setActiveShellTab] = useState<ShellTab>('portfolio');
  const [portfolioView, setPortfolioView] = useState<PortfolioView>('home');
  const [selectedProjectCategory, setSelectedProjectCategory] = useState<'All' | ProjectCategory>(
    'All'
  );
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [caseStudyProject, setCaseStudyProject] = useState<ProjectItem | null>(null);
  const [activeGalleryItem, setActiveGalleryItem] = useState<GalleryItem | null>(null);
  const [activeGalleryList, setActiveGalleryList] = useState<GalleryItem[]>(GALLERY_ITEMS);
  const [bookmarked, setBookmarked] = useLocalStorage<boolean>('mg_portfolio_bookmarked', false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Preserve scroll position of Portfolio tab when switching to Profile and back
  const portfolioScrollYRef = useRef(0);
  const prevTabRef = useRef<ShellTab>('portfolio');

  useEffect(() => {
    const prevTab = prevTabRef.current;
    if (prevTab !== activeShellTab) {
      if (activeShellTab === 'profile') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else if (activeShellTab === 'portfolio') {
        const targetY = portfolioScrollYRef.current;
        window.requestAnimationFrame(() => {
          window.scrollTo({ top: targetY, behavior: 'auto' });
        });
      }
      prevTabRef.current = activeShellTab;
    }
  }, [activeShellTab]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const handleToggleBookmark = () => {
    const next = !bookmarked;
    setBookmarked(next);
    showToast(next ? 'Saved Maitrik Ghetiya to bookmarks' : 'Removed from bookmarks');
  };

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      showToast('Portfolio link copied to clipboard');
      window.setTimeout(() => setCopiedLink(false), 2200);
    } catch {
      showToast('Share URL ready in your address bar');
    }
  };

  const switchShellTab = (nextTab: ShellTab) => {
    if (nextTab === activeShellTab) return;
    if (activeShellTab === 'portfolio' && nextTab === 'profile') {
      portfolioScrollYRef.current = window.scrollY;
    }
    setProfileModalOpen(false);
    setActiveShellTab(nextTab);
  };

  const handleResetHome = () => {
    setProfileModalOpen(false);
    setCaseStudyProject(null);
    setActiveShellTab('portfolio');
    setPortfolioView('home');
    setSelectedProjectCategory('All');
    portfolioScrollYRef.current = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSkillFilter = (category: string) => {
    const normalized: 'All' | ProjectCategory =
      category === 'AI & Agents' || category === 'Web Platforms' || category === 'Games'
        ? category
        : 'All';
    setProfileModalOpen(false);
    setCaseStudyProject(null);
    setActiveShellTab('portfolio');
    setPortfolioView('projects');
    setSelectedProjectCategory(normalized);
    portfolioScrollYRef.current = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#e7e8e9] text-[#171717]">
      {/* Reference 1 Top Directory Header */}
      <ShellTopBar
        onOpenSearch={() => setSearchOpen(true)}
        onOpenContact={() => setContactOpen(true)}
        onCopyLink={handleCopyShareLink}
        copiedLink={copiedLink}
        onResetHome={handleResetHome}
      />

      {/* Split Workspace: Sticky Left Profile Rail + Right Persistent Tab Panels */}
      <div className="flex-1 flex flex-col lg:flex-row">
        <ProfileSidebar
          activeTab={activeShellTab}
          onSelectTab={switchShellTab}
          onMessageClick={() => setContactOpen(true)}
          bookmarked={bookmarked}
          onToggleBookmark={handleToggleBookmark}
        />

        {/* Embedded Portfolio & Profile Tab Stage (keeps Portfolio mounted to preserve all component state) */}
        <main
          aria-label="Profile and embedded portfolio workspace"
          className="flex-1 min-w-0 bg-[#f4f0e6] lg:border-l border-[#e7e7e9] relative"
        >
          {/* PROFILE TAB PANEL */}
          <motion.section
            id="tabpanel-profile"
            role="tabpanel"
            aria-labelledby="tab-profile"
            hidden={activeShellTab !== 'profile'}
            initial={false}
            animate={
              activeShellTab === 'profile' ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-full"
          >
            <ProfilePage
              onOpenContact={() => setContactOpen(true)}
              onSwitchToPortfolio={() => switchShellTab('portfolio')}
              onOpenSkillsInPortfolio={(category) => handleSelectSkillFilter(category)}
              onOpenGalleryInPortfolio={() => {
                setActiveShellTab('portfolio');
                setPortfolioView('gallery');
                portfolioScrollYRef.current = 0;
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onSelectProject={(project) => setActiveProject(project)}
              onSelectAchievement={(item) => {
                setActiveGalleryList(GALLERY_ITEMS);
                setActiveGalleryItem(achievementToGalleryItem(item));
              }}
            />
          </motion.section>

          {/* PORTFOLIO TAB PANEL (Stays mounted so lanyard flip, skills notebook, and filters are preserved) */}
          <motion.section
            id="tabpanel-portfolio"
            role="tabpanel"
            aria-labelledby="tab-portfolio"
            hidden={activeShellTab !== 'portfolio'}
            initial={false}
            animate={
              activeShellTab === 'portfolio' ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }
            }
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="min-h-full"
          >
            <PortfolioPage
              activeView={portfolioView}
              onNavigateView={(view) => {
                setActiveShellTab('portfolio');
                setPortfolioView(view);
              }}
              selectedProjectCategory={selectedProjectCategory}
              onSelectProjectCategory={setSelectedProjectCategory}
              caseStudyProject={caseStudyProject}
              onSelectCaseStudy={(project) => setCaseStudyProject(project)}
              onSelectGalleryItem={(item, visibleList) => {
                setActiveGalleryList(
                  visibleList && visibleList.length > 0 ? visibleList : GALLERY_ITEMS
                );
                setActiveGalleryItem(item);
              }}
              onOpenContact={() => setContactOpen(true)}
              onOpenProfileModal={() => setProfileModalOpen(true)}
            />
          </motion.section>
        </main>
      </div>

      {/* Footer Quick Profile Card Modal */}
      <ProfileCardModal
        open={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        onOpenContact={() => setContactOpen(true)}
        onSwitchToPortfolio={() => {
          setProfileModalOpen(false);
          switchShellTab('portfolio');
        }}
      />

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectProject={(project) => setActiveProject(project)}
        onSelectAchievement={(item) => {
          setActiveGalleryList(GALLERY_ITEMS);
          setActiveGalleryItem(achievementToGalleryItem(item));
        }}
        onSelectSkillFilter={handleSelectSkillFilter}
      />

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onFilterByCategory={(cat) => {
          setCaseStudyProject(null);
          setActiveShellTab('portfolio');
          setPortfolioView('projects');
          setSelectedProjectCategory(cat);
        }}
        onOpenFullCaseStudy={(project) => {
          setActiveShellTab('portfolio');
          setPortfolioView('projects');
          setCaseStudyProject(project);
        }}
      />

      <CertificateLightbox
        item={activeGalleryItem}
        allItems={activeGalleryList}
        onClose={() => setActiveGalleryItem(null)}
        onSelect={(item) => setActiveGalleryItem(item)}
      />

      <ContactEnvelopeModal open={contactOpen} onClose={() => setContactOpen(false)} />

      {/* Subtle Bottom Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 px-4 py-2.5 rounded-full bg-[#172e50] text-white text-xs font-medium shadow-lg flex items-center gap-2"
        >
          <Check className="w-3.5 h-3.5 text-[#00b8b0]" aria-hidden="true" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default App;
