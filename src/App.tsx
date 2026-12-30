import { useState, useEffect, useCallback } from 'react';
import { PageRoute, SCHOOL_INFO } from './data/schoolData';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { WhatsAppFloatingButton } from './components/WhatsAppFloatingButton';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { AcademicsPage } from './pages/AcademicsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';

const PAGE_TITLES: Record<PageRoute, string> = {
  '/': `${SCHOOL_INFO.name} | Nurturing Curious Minds (RKT WEB STUDIO Demo)`,
  '/about': `About Us | ${SCHOOL_INFO.name}`,
  '/academics': `Academics & Activities | ${SCHOOL_INFO.name}`,
  '/gallery': `Photo Gallery | ${SCHOOL_INFO.name}`,
  '/contact': `Contact & Admissions | ${SCHOOL_INFO.name}`,
};

function parseHashToRoute(): PageRoute {
  const raw = window.location.hash.replace(/^#/, '');
  const path = raw.split('?')[0];
  if (path === '/about' || path === '/academics' || path === '/gallery' || path === '/contact') {
    return path;
  }
  return '/';
}

export function App() {
  const [currentRoute, setCurrentRoute] = useState<PageRoute>(() => parseHashToRoute());

  useEffect(() => {
    const onHashChange = () => {
      setCurrentRoute(parseHashToRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = PAGE_TITLES[currentRoute] || PAGE_TITLES['/'];
  }, [currentRoute]);

  const handleNavigate = useCallback((route: PageRoute, hashSection?: string) => {
    const targetHash = route === '/' ? '#/' : `#${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentRoute(route);

    if (hashSection) {
      setTimeout(() => {
        const el = document.getElementById(hashSection);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800">
      <Navbar currentRoute={currentRoute} onNavigate={handleNavigate} />

      <main className="flex-1">
        {currentRoute === '/' && <HomePage onNavigate={handleNavigate} />}
        {currentRoute === '/about' && <AboutPage onNavigate={handleNavigate} />}
        {currentRoute === '/academics' && <AcademicsPage onNavigate={handleNavigate} />}
        {currentRoute === '/gallery' && <GalleryPage onNavigate={handleNavigate} />}
        {currentRoute === '/contact' && <ContactPage onNavigate={handleNavigate} />}
      </main>

      <Footer onNavigate={handleNavigate} />
      <WhatsAppFloatingButton />
    </div>
  );
}

export default App;
