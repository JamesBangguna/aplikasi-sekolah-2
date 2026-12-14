import React from 'react';
import { SchoolProvider, useSchool } from './context/SchoolContext';
import { Navbar } from './components/landing/Navbar';
import { HeroSection } from './components/landing/HeroSection';
import { InfiniteMarquee } from './components/landing/InfiniteMarquee';
import { AboutSection } from './components/landing/AboutSection';
import { TestimonialsSection } from './components/landing/TestimonialsSection';
import { FaqSection } from './components/landing/FaqSection';
import { ContactSection } from './components/landing/ContactSection';
import { Footer } from './components/landing/Footer';
import { FloatingWhatsApp } from './components/landing/FloatingWhatsApp';
import { PortalSelectView } from './components/auth/PortalSelectView';
import { DashboardTopBar } from './components/common/DashboardTopBar';
import { ToastContainer } from './components/common/ToastContainer';
import { KepsekDashboard } from './components/dashboard/kepala-sekolah/KepsekDashboard';
import { GuruDashboard } from './components/dashboard/guru/GuruDashboard';
import { OrangTuaDashboard } from './components/dashboard/orang-tua/OrangTuaDashboard';
import { SchemaDocsView } from './components/docs/SchemaDocsView';

const SchoolAppInner: React.FC = () => {
  const { currentView, activeRole } = useSchool();

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 selection:bg-amber-400 selection:text-slate-950 font-sans transition-colors duration-200">
      {/* Real-time Triangulation Toast feedback */}
      <ToastContainer />

      {/* VIEW 1: LANDING PAGE */}
      {currentView === 'landing' && (
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-1">
            <HeroSection />
            <InfiniteMarquee />
            <AboutSection />
            <TestimonialsSection />
            <FaqSection />
            <ContactSection />
          </main>
          <Footer />
          <FloatingWhatsApp />
        </div>
      )}

      {/* VIEW 2: PORTAL SELECT / LOGIN */}
      {currentView === 'portal_select' && <PortalSelectView />}

      {/* VIEW 3: DASHBOARD ROLE VIEW */}
      {currentView === 'dashboard' && (
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
          <DashboardTopBar />
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
            {activeRole === 'KEPALA_SEKOLAH' && <KepsekDashboard />}
            {activeRole === 'GURU' && <GuruDashboard />}
            {activeRole === 'ORANG_TUA' && <OrangTuaDashboard />}
          </main>
        </div>
      )}

      {/* VIEW 4: PRISMA SCHEMA & TRIANGULATION DOCS */}
      {currentView === 'schema_docs' && <SchemaDocsView />}
    </div>
  );
};

export default function App() {
  return (
    <SchoolProvider>
      <SchoolAppInner />
    </SchoolProvider>
  );
}
