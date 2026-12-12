/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';
import { TopEditorialStrip } from './components/TopEditorialStrip';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { WorkLines } from './components/WorkLines';
import { EditorialPause } from './components/EditorialPause';
import { HuellaMetrics } from './components/HuellaMetrics';
import { CartografiaSection } from './components/CartografiaSection';
import { ExperiencesCollage } from './components/ExperiencesCollage';
import { NoticiasSection } from './components/NoticiasSection';
import { ArchivoSection } from './components/ArchivoSection';
import { PremiosAndAllies } from './components/PremiosAndAllies';
import { VocesMonumental } from './components/VocesMonumental';
import { TransparencyCallout } from './components/TransparencyCallout';
import { AficheCTA } from './components/AficheCTA';
import { Footer } from './components/Footer';
import { DetailModal } from './components/DetailModal';
import { ExperienceItem, WorkLine, ActionRouteType } from './types';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SiteContentProvider } from './context/SiteContentContext';
import { AdminWorkspace } from './components/admin/AdminWorkspace';

function checkIsAdminUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  const adminParam = params.get('admin');
  const hash = window.location.hash.toLowerCase();
  return (
    params.has('admin') && adminParam !== '0' && adminParam !== 'false'
  ) || hash === '#/admin' || hash === '#admin';
}

function AppShell() {
  const [isAdminOpen, setIsAdminOpen] = useState<boolean>(() => checkIsAdminUrl());
  const [activeSection, setActiveSection] = useState<string>('inicio');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);

  // Modal para profundizar en experiencias o líneas
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'experience' | 'workLine' | 'workTogether'>('workTogether');
  const [selectedExperience, setSelectedExperience] = useState<ExperienceItem | null>(null);
  const [selectedWorkLine, setSelectedWorkLine] = useState<WorkLine | null>(null);

  useEffect(() => {
    const syncFromUrl = () => {
      setIsAdminOpen(checkIsAdminUrl());
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  const openAdmin = () => {
    setIsAdminOpen(true);
    try {
      const url = new URL(window.location.href);
      url.hash = '#/admin';
      window.history.replaceState(null, '', url.toString());
    } catch {
      window.location.hash = '#/admin';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeAdmin = () => {
    setIsAdminOpen(false);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('admin');
      if (url.hash.toLowerCase() === '#/admin' || url.hash.toLowerCase() === '#admin') {
        url.hash = '';
      }
      window.history.replaceState(null, '', url.toString());
    } catch {
      window.location.hash = '';
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Detección automática de sección y progreso al hacer scroll (Scroll First)
  useEffect(() => {
    if (isAdminOpen) return;

    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const currentScroll = window.scrollY;
      setShowBackToTop(currentScroll > 520);
      if (totalScroll > 0) {
        setScrollProgress((currentScroll / totalScroll) * 100);
      }

      const sections = ['inicio', 'somos', 'que-hacemos', 'huella', 'experiencias', 'actualidad', 'aliados', 'transparencia', 'conectemos'];
      for (const sectionId of [...sections].reverse()) {
        const el = document.getElementById(sectionId);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.4) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isAdminOpen]);

  if (isAdminOpen) {
    return <AdminWorkspace onExitAdmin={closeAdmin} />;
  }

  const scrollToSection = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenWorkTogether = () => {
    scrollToSection('conectemos');
  };

  const handleSelectLineForProposal = (line: WorkLine) => {
    setSelectedWorkLine(line);
    setModalMode('workLine');
    setIsModalOpen(true);
  };

  const handleSelectExperience = (item: ExperienceItem) => {
    setSelectedExperience(item);
    setModalMode('experience');
    setIsModalOpen(true);
  };

  const handleOpenContractExperience = (item: ExperienceItem) => {
    setSelectedExperience(item);
    scrollToSection('conectemos');
  };

  const handleNavigateToRouteFromModal = (_route: ActionRouteType) => {
    setIsModalOpen(false);
    scrollToSection('conectemos');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFEFE0] text-[#1c1a24] antialiased selection:bg-[#D8982A] selection:text-[#003909] w-full max-w-full overflow-x-clip">
      
      {/* Barra sutil de progreso de lectura (UX Indicador Discreto) */}
      <div
        className="fixed top-0 left-0 h-[2px] bg-[#D8982A] z-50 transition-all duration-150 pointer-events-none"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Franja superior fáctica */}
      <TopEditorialStrip />

      {/* Header ligero con fondo propio sólido Crema */}
      <Header
        onNavigate={scrollToSection}
        onOpenWorkTogether={handleOpenWorkTogether}
        activeSection={activeSection}
      />

      <main className="flex-1 w-full max-w-full overflow-x-clip">
        
        {/* PORTADA: Composición artística limpia tras el header */}
        <div id="inicio">
          <Hero
            onExploreLines={() => scrollToSection('que-hacemos')}
            onOpenWorkTogether={handleOpenWorkTogether}
            onExploreAbout={() => scrollToSection('somos')}
          />
        </div>

        {/* SOMOS: Doble página + 6 principios visibles sin clic */}
        <Manifesto />

        {/* QUÉ HACEMOS: Las 5 líneas continuas con anclas directas */}
        <WorkLines onSelectLineForProposal={handleSelectLineForProposal} />

        {/* PAUSA EDITORIAL: Marquee continuo */}
        <EditorialPause variant="words" />

        {/* NUESTRA HUELLA: 6+ monumental + cifras comunitarias */}
        <HuellaMetrics />

        {/* CARTOGRAFÍA CULTURAL DE CALI */}
        <CartografiaSection />

        {/* EXPERIENCIAS: Mosaico vivo comprensible en scroll */}
        <ExperiencesCollage
          onSelectExperience={handleSelectExperience}
          onOpenContractExperience={handleOpenContractExperience}
        />

        {/* ACTUALIDAD Y OPORTUNIDADES (MODULAR Y ACTUALIZABLE) */}
        <NoticiasSection
          onOpenContact={() => scrollToSection('conectemos')}
        />

        {/* ARCHIVO VIVO & MEMORIA GRÁFICA */}
        <ArchivoSection />

        {/* VOCES HUMANAS */}
        <VocesMonumental />

        {/* ALIADOS Y RECONOCIMIENTOS */}
        <PremiosAndAllies
          onOpenBecomeAlly={() => scrollToSection('conectemos')}
        />

        {/* TRANSPARENCIA INSTITUCIONAL */}
        <TransparencyCallout />

        {/* AFICHE FINAL CTA: "¿HACEMOS ALGO JUNTXS?" */}
        <AficheCTA />

      </main>

      {/* FOOTER */}
      <Footer
        onNavigate={scrollToSection}
        onOpenWorkTogether={handleOpenWorkTogether}
        onOpenAdmin={openAdmin}
      />

      {/* Ventana para profundizar con retorno fácil a la experiencia */}
      <DetailModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        experience={selectedExperience}
        workLine={selectedWorkLine}
        mode={modalMode}
        onNavigateToRoute={handleNavigateToRouteFromModal}
      />

      {/* Botón flotante discreto "Volver arriba" en móvil tras cierto recorrido */}
      <button
        type="button"
        onClick={() => scrollToSection('inicio')}
        aria-label="Volver arriba"
        title="Volver arriba"
        className={`lg:hidden fixed bottom-5 right-5 z-30 w-11 h-11 rounded-full bg-[#303069]/90 backdrop-blur-sm text-[#FFEFE0] border border-[#D8982A]/50 shadow-lg flex items-center justify-center transition-all duration-300 cursor-pointer hover:bg-[#893B68] active:scale-95 ${
          showBackToTop && !isModalOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-3 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-4 h-4 text-[#D8982A]" />
      </button>

    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SiteContentProvider>
        <AppShell />
      </SiteContentProvider>
    </ErrorBoundary>
  );
}
