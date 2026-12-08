/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, useEffect } from 'react';
import { ExperienceProvider, useExperience } from './context/ExperienceContext';

const InfiniteChromeDimension = React.lazy(() =>
  import('./scenes/InfiniteChromeDimension').then((m) => ({
    default: m.InfiniteChromeDimension,
  }))
);
import {
  BubbleMenu,
  ChromeScrollProgress,
  FloatingActionDock,
  TargetCursor,
  TopBrandBar,
} from './components/navigation/GlobalChromeNav';
import { LineSidebar } from './components/react-bits/LineSidebar';
import { CommandPalette } from './components/ui/CommandPalette';
import { GraphicsQualityPanel } from './components/ui/GraphicsQualityPanel';
import { ToastContainer } from './components/ui/ToastContainer';
import { ProjectDetailModal } from './components/documents/ProjectDetailModal';
import { CertificateLightbox } from './components/documents/CertificateLightbox';
import { RecruiterModeView } from './components/recruiter/RecruiterModeView';
import { GenesisIntro } from './sections/GenesisIntro';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { SkillsSection } from './sections/SkillsSection';
import { ProjectsSection } from './sections/ProjectsSection';
import { EducationSection } from './sections/EducationSection';
import { InternshipsSection } from './sections/InternshipsSection';
import { CertificationsSection } from './sections/CertificationsSection';
import { AchievementsSection } from './sections/AchievementsSection';
import { ResumeSection } from './sections/ResumeSection';
import { ContactSection } from './sections/ContactSection';
import { FooterSection } from './sections/FooterSection';
import { refreshScrollChoreography } from './utils/scrollChoreography';

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) {
      return (
        <div
          className="fixed inset-0 z-0 bg-[#030303]"
          aria-hidden="true"
        />
      );
    }
    return this.props.children;
  }
}

const PortfolioShell: React.FC = () => {
  const { introCompleted, experienceMode } = useExperience();

  useEffect(() => {
    document.body.style.overflow =
      introCompleted || experienceMode === 'recruiter' ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [introCompleted, experienceMode]);

  useEffect(() => {
    if (introCompleted && experienceMode === 'immersive') {
      const id = window.setTimeout(() => refreshScrollChoreography(), 120);
      return () => window.clearTimeout(id);
    }
  }, [introCompleted, experienceMode]);

  return (
    <div className="relative min-h-screen bg-[#030303] text-[#E5E7EB]">
      {experienceMode === 'recruiter' ? (
        <RecruiterModeView />
      ) : (
        <>
          {/* Persistent 3D Liquid Chrome Dimension */}
          <WebGLErrorBoundary>
            <Suspense fallback={null}>
              <InfiniteChromeDimension />
            </Suspense>
          </WebGLErrorBoundary>

          {/* Subtle atmospheric grain overlay */}
          <div
            className="noise-overlay pointer-events-none fixed inset-0 z-[1] opacity-40"
            aria-hidden="true"
          />

          {/* Global Navigation & Overlays */}
          <ChromeScrollProgress />
          <TopBrandBar />
          <LineSidebar />
          <BubbleMenu />
          <FloatingActionDock />
          <TargetCursor />

          {/* Section 01: Genesis Introduction */}
          <GenesisIntro />

          {/* Semantic Main Content Layered Over 3D Canvas */}
          <main
            className={`relative z-10 lg:pr-20 xl:pr-28 transition-opacity duration-500 ${
              introCompleted ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <HeroSection />
            <AboutSection />
            <SkillsSection />
            <ProjectsSection />
            <EducationSection />
            <InternshipsSection />
            <CertificationsSection />
            <AchievementsSection />
            <ResumeSection />
            <ContactSection />
            <FooterSection />
          </main>
        </>
      )}

      {/* Shared Modals & Notifications */}
      <ProjectDetailModal />
      <CertificateLightbox />
      <CommandPalette />
      <GraphicsQualityPanel />
      <ToastContainer />
    </div>
  );
};

export default function App() {
  return (
    <ExperienceProvider>
      <PortfolioShell />
    </ExperienceProvider>
  );
}
