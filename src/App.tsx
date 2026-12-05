import { useState, useEffect, useCallback } from 'react';
import { SiteContent } from './types';
import { initialSiteContent } from './data/initialData';
import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MasterLoginModal from './components/MasterLoginModal';
import RegistrationModal from './components/RegistrationModal';
import PageLoader from './components/PageLoader';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ISolvePage from './pages/ISolvePage';
import JoinUsPage from './pages/JoinUsPage';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isPageLoading, setIsPageLoading] = useState(true);
  const handlePageLoadComplete = useCallback(() => setIsPageLoading(false), []);
  const [isAdmin, setIsAdmin] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [isJoinModalOpen, setIsJoinModalOpen] = useState<boolean>(false);

  const [siteContent, setSiteContent] = useState<SiteContent>(() => {
    const saved = localStorage.getItem('ase_site_content');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved site content', e);
      }
    }
    return initialSiteContent;
  });

  useEffect(() => {
    localStorage.setItem('ase_site_content', JSON.stringify(siteContent));
  }, [siteContent]);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/auth/me', { credentials: 'same-origin' })
      .then((response) => response.json())
      .then((session) => {
        if (!cancelled) setIsAdmin(session.authenticated === true);
      })
      .catch(() => {
        if (!cancelled) setIsAdmin(false);
      });
    return () => { cancelled = true; };
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetch('/api/about/team')
      .then((response) => {
        if (!response.ok) throw new Error('Team database is unavailable.');
        return response.json();
      })
      .then((team) => {
        if (!cancelled && Array.isArray(team)) {
          setSiteContent((current) => ({ ...current, team }));
        }
      })
      .catch(() => {
        // Keep the bundled team list visible if the database has not been configured yet.
      });
    return () => { cancelled = true; };
  }, []);

  const handleAdminLogout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' });
    } catch {
      // Clear the local admin view even if the server is temporarily unavailable.
    } finally {
      setIsAdmin(false);
    }
  }, []);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  // Reveal each section as it enters the viewport while scrolling.
  useEffect(() => {
    const sections = document.querySelectorAll('main section');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (reduceMotion || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('scroll-reveal', 'is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    sections.forEach((section) => {
      section.classList.add('scroll-reveal');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 relative overflow-x-hidden flex flex-col justify-between">
      {/* Interactive Mouse-Shaking Background Canvas */}
      <BackgroundCanvas />

      {isPageLoading && <PageLoader onComplete={handlePageLoadComplete} />}

      {/* Navigation Header with Master Login */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAdmin={isAdmin}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onLogout={() => { void handleAdminLogout(); }}
      />

      {/* Main Content Router */}
      <main key={activeTab} className="flex-grow z-10 page-enter">
        {activeTab === 'home' && (
          <HomePage
            content={siteContent}
            setContent={setSiteContent}
            isAdmin={isAdmin}
            setActiveTab={setActiveTab}
            onOpenJoin={() => setIsJoinModalOpen(true)}
          />
        )}
        {activeTab === 'about' && (
          <AboutPage
            content={siteContent}
            setContent={setSiteContent}
            isAdmin={isAdmin}
            onOpenJoin={() => setIsJoinModalOpen(true)}
          />
        )}
        {activeTab === 'isolve' && (
          <ISolvePage onOpenJoin={() => setIsJoinModalOpen(true)} />
        )}
        {activeTab === 'join' && (
          <JoinUsPage onOpenJoin={() => setIsJoinModalOpen(true)} />
        )}
      </main>

      {/* Footer */}
      <Footer setActiveTab={setActiveTab} />

      {/* Modals */}
      <MasterLoginModal
        isOpen={isLoginModalOpen}
        onClose={() => setIsLoginModalOpen(false)}
        onLoginSuccess={() => setIsAdmin(true)}
      />

      <RegistrationModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />
    </div>
  );
}
