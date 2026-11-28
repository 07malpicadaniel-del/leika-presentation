import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { TopBar, type ViewMode } from './components/TopBar';
import { SECTIONS, type SectionId } from './data/content';
import { AuroraSection } from './sections/AuroraSection';
import { AxisSection } from './sections/AxisSection';
import { BobSection } from './sections/BobSection';
import { HeroSection } from './sections/HeroSection';
import { MolexSection } from './sections/MolexSection';

export default function App() {
  const [mode, setMode] = useState<ViewMode>('presentation');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const sectionRefs = useRef<Record<SectionId, HTMLElement | null>>({
    hero: null,
    axis: null,
    bob: null,
    aurora: null,
    molex: null,
  });

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(SECTIONS.length - 1, nextIndex));
      setActiveIndex(clamped);

      if (mode === 'presentation') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      } else {
        const targetId = SECTIONS[clamped].id;
        const el = sectionRefs.current[targetId];
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [mode]
  );

  const handleSelectSection = useCallback(
    (sectionId: SectionId) => {
      const idx = SECTIONS.findIndex((s) => s.id === sectionId);
      if (idx === -1) return;
      goToIndex(idx);
    },
    [goToIndex]
  );

  const handleModeChange = useCallback(
    (nextMode: ViewMode) => {
      setMode(nextMode);
      if (nextMode === 'explore') {
        const targetId = SECTIONS[activeIndex].id;
        window.requestAnimationFrame(() => {
          sectionRefs.current[targetId]?.scrollIntoView({
            behavior: 'instant' as ScrollBehavior,
            block: 'start',
          });
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    [activeIndex]
  );

  const handleStartPresentation = useCallback(() => {
    setMode('presentation');
    setActiveIndex(1);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  const handleExploreAxis = useCallback(() => {
    setMode('explore');
    setActiveIndex(1);
    window.requestAnimationFrame(() => {
      sectionRefs.current.axis?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, []);

  // Keyboard navigation in Presentation Mode
  useEffect(() => {
    if (mode !== 'presentation') return;

    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        goToIndex(activeIndex + 1);
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        goToIndex(activeIndex - 1);
      } else if (event.key === 'ArrowDown') {
        const nearBottom =
          window.innerHeight + window.scrollY >=
          document.documentElement.scrollHeight - 24;
        if (nearBottom && activeIndex < SECTIONS.length - 1) {
          event.preventDefault();
          goToIndex(activeIndex + 1);
        }
      } else if (event.key === 'ArrowUp') {
        const nearTop = window.scrollY <= 24;
        if (nearTop && activeIndex > 0) {
          event.preventDefault();
          goToIndex(activeIndex - 1);
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, activeIndex, goToIndex]);

  // Track visible section in Explore Mode
  useEffect(() => {
    if (mode !== 'explore') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.getAttribute('data-section-id') as SectionId | null;
          if (id) {
            const idx = SECTIONS.findIndex((s) => s.id === id);
            if (idx !== -1) setActiveIndex(idx);
          }
        }
      },
      {
        rootMargin: '-20% 0px -45% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    SECTIONS.forEach((sec) => {
      const el = sectionRefs.current[sec.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [mode]);

  const renderSectionContent = (id: SectionId) => {
    switch (id) {
      case 'hero':
        return (
          <HeroSection
            onStartPresentation={handleStartPresentation}
            onExploreAxis={handleExploreAxis}
            onSelectSection={handleSelectSection}
          />
        );
      case 'axis':
        return <AxisSection onNavigateSection={handleSelectSection} />;
      case 'bob':
        return <BobSection />;
      case 'aurora':
        return <AuroraSection />;
      case 'molex':
        return <MolexSection />;
    }
  };

  const currentSection = SECTIONS[activeIndex] ?? SECTIONS[0];
  const isLastSlide = activeIndex === SECTIONS.length - 1;

  return (
    <div className="leika-canvas min-h-screen text-[#F8FAFC]">
      <TopBar
        mode={mode}
        activeSectionIndex={activeIndex}
        onModeChange={handleModeChange}
        onSelectSection={handleSelectSection}
      />

      {mode === 'presentation' ? (
        <>
          <main className="flex min-h-screen flex-col justify-center pt-16 pb-20">
            <section
              key={currentSection.id}
              aria-label={currentSection.fullTitle}
              className="animate-axis-in w-full"
            >
              {renderSectionContent(currentSection.id)}
            </section>
          </main>

          {/* Discreet Presentation Control Dock */}
          <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-400/12 bg-[#07080D]/85 backdrop-blur-xl">
            <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              <div className="flex items-center gap-3">
                <span className="rounded-full border border-slate-400/15 bg-slate-900/90 px-2.5 py-0.5 font-mono text-xs text-white">
                  {currentSection.index} / 0{SECTIONS.length}
                </span>
                <span className="hidden text-xs font-medium text-slate-300 sm:inline">
                  {currentSection.fullTitle}
                </span>
              </div>

              {/* Slide Progress Pills */}
              <div
                className="hidden items-center gap-2 md:flex"
                role="tablist"
                aria-label="Diapositivas"
              >
                {SECTIONS.map((sec, idx) => (
                  <button
                    key={sec.id}
                    type="button"
                    aria-label={`Ir a ${sec.fullTitle}`}
                    onClick={() => goToIndex(idx)}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === activeIndex
                        ? `w-8 ${sec.accentDot}`
                        : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>

              {/* Prev / Next Controls */}
              <div className="flex items-center gap-2">
                <span className="mr-2 hidden items-center gap-1.5 font-mono text-[11px] text-slate-400 lg:inline-flex">
                  <kbd className="rounded border border-slate-400/25 bg-slate-900 px-1.5 py-0.5 text-[10px] font-semibold text-slate-200">
                    ←
                  </kbd>
                  <kbd className="rounded border border-slate-400/25 bg-slate-900 px-1.5 py-0.5 text-[10px] font-semibold text-slate-200">
                    →
                  </kbd>
                  <span>navegar</span>
                </span>
                <button
                  type="button"
                  onClick={() => goToIndex(activeIndex - 1)}
                  disabled={activeIndex === 0}
                  aria-label="Sección anterior"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 bg-[#0F121C] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-slate-300/35 disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>
                {isLastSlide ? (
                  <button
                    type="button"
                    onClick={() => goToIndex(0)}
                    aria-label="Volver al inicio"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-white to-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-all hover:to-white"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Inicio</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => goToIndex(activeIndex + 1)}
                    aria-label="Siguiente sección"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-white to-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-950 transition-all hover:to-white"
                  >
                    <span className="hidden sm:inline">Siguiente</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Explore Mode: Free Vertical Scroll Across All 5 Sections */
        <main className="pt-16">
          {SECTIONS.map((sec, idx) => (
            <section
              key={sec.id}
              id={sec.id}
              data-section-id={sec.id}
              ref={(el) => {
                sectionRefs.current[sec.id] = el;
              }}
              aria-label={sec.fullTitle}
              className={`scroll-mt-16 ${
                idx < SECTIONS.length - 1 ? 'border-b border-slate-400/10' : ''
              }`}
            >
              {renderSectionContent(sec.id)}
            </section>
          ))}
        </main>
      )}
    </div>
  );
}
