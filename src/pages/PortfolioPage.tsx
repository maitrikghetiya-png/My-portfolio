import React from 'react';
import { PortfolioTopNav, PortfolioView } from '../components/portfolio/PortfolioTopNav';
import { HeroIntroSection } from '../components/portfolio/HeroIntroSection';
import { SkillsNotebookSection } from '../components/portfolio/SkillsNotebookSection';
import { HazardTapeDivider } from '../components/portfolio/HazardTapeDivider';
import { ProjectsSection } from '../components/portfolio/ProjectsSection';
import { ProjectCaseStudyView } from '../components/portfolio/ProjectCaseStudyView';
import { XpGallerySection } from '../components/portfolio/XpGallerySection';
import { AboutDeskSection } from '../components/portfolio/AboutDeskSection';
import { ContactTvSection } from '../components/portfolio/ContactTvSection';
import { PaperFooter } from '../components/portfolio/PaperFooter';
import { ProjectCategory, ProjectItem } from '../data/projects';
import { ACHIEVEMENTS_DATA } from '../data/achievements';
import { achievementToGalleryItem, GalleryItem } from '../data/gallery';
import { PARTICIPATED_ORGANIZATIONS } from '../data/portfolio';

interface PortfolioPageProps {
  activeView: PortfolioView;
  onNavigateView: (view: PortfolioView) => void;
  selectedProjectCategory: 'All' | ProjectCategory;
  onSelectProjectCategory: (category: 'All' | ProjectCategory) => void;
  caseStudyProject: ProjectItem | null;
  onSelectCaseStudy: (project: ProjectItem | null) => void;
  onSelectGalleryItem: (item: GalleryItem, visibleList?: GalleryItem[]) => void;
  onOpenContact: () => void;
  onOpenProfileModal: () => void;
}

export const PortfolioPage: React.FC<PortfolioPageProps> = ({
  activeView,
  onNavigateView,
  selectedProjectCategory,
  onSelectProjectCategory,
  caseStudyProject,
  onSelectCaseStudy,
  onSelectGalleryItem,
  onOpenContact,
  onOpenProfileModal,
}) => {
  const scrollToElement = (elementId: string) => {
    window.setTimeout(() => {
      const target = document.getElementById(elementId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);
  };

  const handleSelectOrganization = (orgId: string) => {
    const org = PARTICIPATED_ORGANIZATIONS.find((item) => item.id === orgId);
    if (!org?.achievementId) return;
    const matched = ACHIEVEMENTS_DATA.find((a) => a.id === org.achievementId);
    if (matched) {
      onSelectGalleryItem(achievementToGalleryItem(matched));
    }
  };

  const handleSkillCategorySelect = (categoryLabel: string) => {
    const normalized: 'All' | ProjectCategory =
      categoryLabel === 'AI & Agents' ||
      categoryLabel === 'Web Platforms' ||
      categoryLabel === 'Games'
        ? categoryLabel
        : 'All';
    onSelectCaseStudy(null);
    onSelectProjectCategory(normalized);
    if (activeView !== 'home' && activeView !== 'projects') {
      onNavigateView('projects');
    } else {
      scrollToElement('projects');
    }
  };

  const handleNavFromTop = (view: PortfolioView) => {
    onSelectCaseStudy(null);
    onNavigateView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-full flex flex-col bg-[#f4f0e6] text-[#171717]">
      <PortfolioTopNav
        activeView={caseStudyProject ? 'projects' : activeView}
        onNavigate={handleNavFromTop}
        onOpenContact={onOpenContact}
      />

      <div className="flex-1">
        {caseStudyProject ? (
          <>
            <ProjectCaseStudyView
              project={caseStudyProject}
              onBackToProjects={() => {
                onSelectCaseStudy(null);
                if (activeView !== 'projects') {
                  onNavigateView('projects');
                }
              }}
              onSelectProject={(project) => onSelectCaseStudy(project)}
              onFilterByCategory={(cat) => {
                onSelectCaseStudy(null);
                onSelectProjectCategory(cat);
                onNavigateView('projects');
              }}
            />
            <ContactTvSection
              onOpenContact={onOpenContact}
              onGoProjects={() => handleNavFromTop('projects')}
              onGoGallery={() => handleNavFromTop('gallery')}
            />
          </>
        ) : (
          <>
            {activeView === 'home' && (
              <>
                <HeroIntroSection
                  onExploreWork={() => scrollToElement('projects')}
                  onSelectOrganization={handleSelectOrganization}
                />

                <SkillsNotebookSection
                  onSelectSkillCategory={handleSkillCategorySelect}
                  onSelectOrganization={handleSelectOrganization}
                />

                <HazardTapeDivider onViewAllProjects={() => handleNavFromTop('projects')} />

                <ProjectsSection
                  showAll={false}
                  selectedCategory={selectedProjectCategory}
                  onSelectCategory={onSelectProjectCategory}
                  onSelectProject={(project) => onSelectCaseStudy(project)}
                  onViewAllProjects={() => {
                    onSelectProjectCategory('All');
                    handleNavFromTop('projects');
                  }}
                />

                <XpGallerySection
                  fullMode={false}
                  onSelectGalleryItem={onSelectGalleryItem}
                  onViewAllGallery={() => handleNavFromTop('gallery')}
                />

                <ContactTvSection
                  onOpenContact={onOpenContact}
                  onGoProjects={() => handleNavFromTop('projects')}
                  onGoGallery={() => handleNavFromTop('gallery')}
                />
              </>
            )}

            {activeView === 'projects' && (
              <>
                <ProjectsSection
                  showAll={true}
                  selectedCategory={selectedProjectCategory}
                  onSelectCategory={onSelectProjectCategory}
                  onSelectProject={(project) => onSelectCaseStudy(project)}
                />
                <ContactTvSection
                  onOpenContact={onOpenContact}
                  onGoProjects={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                  onGoGallery={() => handleNavFromTop('gallery')}
                />
              </>
            )}

            {activeView === 'gallery' && (
              <>
                <XpGallerySection fullMode={true} onSelectGalleryItem={onSelectGalleryItem} />
                <ContactTvSection
                  onOpenContact={onOpenContact}
                  onGoProjects={() => handleNavFromTop('projects')}
                  onGoGallery={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                />
              </>
            )}

            {activeView === 'about' && (
              <>
                <AboutDeskSection
                  onOpenContact={onOpenContact}
                  onNavigateProjects={() => handleNavFromTop('projects')}
                />
                <ContactTvSection
                  onOpenContact={onOpenContact}
                  onGoProjects={() => handleNavFromTop('projects')}
                  onGoGallery={() => handleNavFromTop('gallery')}
                />
              </>
            )}
          </>
        )}
      </div>

      <PaperFooter onOpenContact={onOpenContact} onOpenProfile={onOpenProfileModal} />
    </div>
  );
};
