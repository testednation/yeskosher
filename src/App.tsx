import { useEffect, useState } from 'react';
import { SiteFooter } from './components/SiteFooter';
import { SiteHeader } from './components/SiteHeader';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { GetInvolvedPage } from './pages/GetInvolvedPage';
import { HomePage } from './pages/HomePage';
import { LearningWorkshopsPage } from './pages/LearningWorkshopsPage';
import { MicroGrantsPage } from './pages/MicroGrantsPage';
import { NewsEventsPage } from './pages/NewsEventsPage';
import { ProjectsOpportunitiesPage } from './pages/ProjectsOpportunitiesPage';
import { ServicesPage } from './pages/ServicesPage';
import { SupportPage } from './pages/SupportPage';
import type { PageId, ServiceSlug } from './types';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'services',
  'learning',
  'projects',
  'micro-grants',
  'news',
  'get-involved',
  'support',
  'contact',
];

function getInitialPageFromHash(): PageId {
  const hash = window.location.hash.replace('#', '') as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(getInitialPageFromHash);
  const [focusedService, setFocusedService] = useState<ServiceSlug | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(getInitialPageFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = (page: PageId, serviceSlug?: ServiceSlug) => {
    setCurrentPage(page);
    setFocusedService(serviceSlug ?? null);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, '', page === 'home' ? '#home' : `#${page}`);
    }
    if (!serviceSlug) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#181A20]">
      <SiteHeader currentPage={currentPage} onNavigate={(page) => handleNavigate(page)} />

      <main id="main-content" className="flex-1">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'about' && <AboutPage onNavigate={(p) => handleNavigate(p)} />}
        {currentPage === 'services' && (
          <ServicesPage
            focusedService={focusedService}
            onNavigate={(p) => handleNavigate(p)}
          />
        )}
        {currentPage === 'learning' && (
          <LearningWorkshopsPage onNavigate={(p) => handleNavigate(p)} />
        )}
        {currentPage === 'projects' && (
          <ProjectsOpportunitiesPage onNavigate={(p) => handleNavigate(p)} />
        )}
        {currentPage === 'micro-grants' && (
          <MicroGrantsPage onNavigate={(p) => handleNavigate(p)} />
        )}
        {currentPage === 'news' && <NewsEventsPage onNavigate={(p) => handleNavigate(p)} />}
        {currentPage === 'get-involved' && (
          <GetInvolvedPage onNavigate={(p) => handleNavigate(p)} />
        )}
        {currentPage === 'support' && <SupportPage onNavigate={(p) => handleNavigate(p)} />}
        {currentPage === 'contact' && <ContactPage onNavigate={(p) => handleNavigate(p)} />}
      </main>

      <SiteFooter onNavigate={(page) => handleNavigate(page)} />
    </div>
  );
}
