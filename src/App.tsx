import { useState, useEffect } from 'react';
import { SiteContent } from './types';
import { initialSiteContent } from './data/initialData';
import BackgroundCanvas from './components/BackgroundCanvas';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MasterLoginModal from './components/MasterLoginModal';
import RegistrationModal from './components/RegistrationModal';

import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import ISolvePage from './pages/ISolvePage';
import JoinUsPage from './pages/JoinUsPage';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [isAdmin, setIsAdmin] = useState<boolean>(() => {
    return localStorage.getItem('ase_is_admin') === 'true';
  });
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
    localStorage.setItem('ase_is_admin', isAdmin ? 'true' : 'false');
  }, [isAdmin]);

  // Scroll to top on tab change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 relative overflow-x-hidden flex flex-col justify-between">
      {/* Interactive Mouse-Shaking Background Canvas */}
      <BackgroundCanvas />

      {/* Navigation Header with Master Login */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAdmin={isAdmin}
        onOpenLogin={() => setIsLoginModalOpen(true)}
        onLogout={() => setIsAdmin(false)}
      />

      {/* Main Content Router */}
      <main className="flex-grow z-10">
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
