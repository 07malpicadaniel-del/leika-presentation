import { useCallback, useEffect, useRef, useState } from 'react';
import { Activity, ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { type BenchmarkViewMode } from './components/BobBenchmarks';
import { CommandPalette } from './components/CommandPalette';
import { EcosystemCanvas } from './components/EcosystemCanvas';
import { LiveTelemetryDrawer } from './components/LiveTelemetryDrawer';
import { type QuironView } from './components/QuironSimulator';
import { TopBar, type ViewMode } from './components/TopBar';
import {
  INITIAL_TELEMETRY_EVENTS,
  SECTIONS,
  type AuroraLaneId,
  type CommandActionId,
  type MolexScenarioId,
  type SectionId,
  type TelemetryEvent,
  type TelemetryModule,
  type TelemetryTone,
} from './data/content';
import { AuroraSection } from './sections/AuroraSection';
import { AxisSection } from './sections/AxisSection';
import { BobSection, type BobActiveTab } from './sections/BobSection';
import { HeroSection } from './sections/HeroSection';
import { MolexSection } from './sections/MolexSection';

function formatNowTime(): string {
  const now = new Date();
  return now.toLocaleTimeString('es-MX', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

export default function App() {
  const [mode, setMode] = useState<ViewMode>('presentation');
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [navDirection, setNavDirection] = useState<'forward' | 'backward'>('forward');

  // Immersive OS Shell states
  const [commandOpen, setCommandOpen] = useState(false);
  const [telemetryOpen, setTelemetryOpen] = useState(false);
  const [pulseCount, setPulseCount] = useState(0);
  const [events, setEvents] = useState<TelemetryEvent[]>(() => {
    const t = formatNowTime();
    return INITIAL_TELEMETRY_EVENTS.map((ev, idx) => ({
      ...ev,
      id: `init-${idx}`,
      time: t,
    })).reverse();
  });

  // Controlled module states (operable directly OR via ⌘K Command Palette)
  const [bobTab, setBobTab] = useState<BobActiveTab>('benchmarks');
  const [quironView, setQuironView] = useState<QuironView>('local');
  const [bobViewMode, setBobViewMode] = useState<BenchmarkViewMode>('executive');
  const [auroraLane, setAuroraLane] = useState<AuroraLaneId>('green');
  const [molexScenario, setMolexScenario] = useState<MolexScenarioId>('android');
  const [molexHandshakeTrigger, setMolexHandshakeTrigger] = useState(0);

  const sectionRefs = useRef<Record<SectionId, HTMLElement | null>>({
    hero: null,
    axis: null,
    bob: null,
    aurora: null,
    molex: null,
  });

  const emitEvent = useCallback(
    (
      module: TelemetryModule,
      message: string,
      latency: string,
      tone: TelemetryTone = 'info'
    ) => {
      const nextEvent: TelemetryEvent = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        time: formatNowTime(),
        module,
        latency,
        message,
        tone,
      };
      setEvents((prev) => [nextEvent, ...prev].slice(0, 16));
      setPulseCount((c) => c + 1);
    },
    []
  );

  const goToIndex = useCallback(
    (nextIndex: number) => {
      const clamped = Math.max(0, Math.min(SECTIONS.length - 1, nextIndex));
      setNavDirection(clamped >= activeIndex ? 'forward' : 'backward');
      setActiveIndex(clamped);

      if (mode === 'presentation') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      } else {
        const targetId = SECTIONS[clamped].id;
        const el = sectionRefs.current[targetId];
        el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [mode, activeIndex]
  );

  const handleSelectSection = useCallback(
    (sectionId: SectionId) => {
      const idx = SECTIONS.findIndex((s) => s.id === sectionId);
      if (idx === -1) return;
      goToIndex(idx);
      const sec = SECTIONS[idx];
      const modMap: Record<SectionId, TelemetryModule> = {
        hero: 'LEIKA',
        axis: 'AXIS',
        bob: 'BOB',
        aurora: 'AURORA',
        molex: 'MOLEX',
      };
      emitEvent(
        modMap[sectionId],
        sec.fullTitle,
        `${sec.index}/0${SECTIONS.length}`,
        'info'
      );
    },
    [goToIndex, emitEvent]
  );

  const handleModeChange = useCallback(
    (nextMode: ViewMode) => {
      setMode(nextMode);
      emitEvent(
        'LEIKA',
        nextMode === 'presentation' ? 'Modo Presentación' : 'Modo Exploración',
        nextMode === 'presentation' ? 'DECK' : 'SCROLL',
        'info'
      );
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
    [activeIndex, emitEvent]
  );

  const handleStartPresentation = useCallback(() => {
    setMode('presentation');
    setNavDirection('forward');
    setActiveIndex(1);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    emitEvent('AXIS', 'Presentación iniciada · Cabina AXIS', '0.0 ms', 'success');
  }, [emitEvent]);

  const handleExploreAxis = useCallback(() => {
    setMode('explore');
    setActiveIndex(1);
    emitEvent('AXIS', 'Vista completa de AXIS', 'EXPLORE', 'info');
    window.requestAnimationFrame(() => {
      sectionRefs.current.axis?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, [emitEvent]);

  const runSystemDiagnostic = useCallback(() => {
    setTelemetryOpen(true);
    emitEvent('AXIS', '26/26 repositorios locales sincronizados', '0.0 ms', 'success');
    window.setTimeout(() => {
      emitEvent('BOB', 'Hipergrafo 4D CSR (100% recall) + Quirón OK', '1.38 μs', 'success');
    }, 240);
    window.setTimeout(() => {
      emitEvent('AURORA', 'PiiFirewall activo · LFPDPPP verificado', 'OK', 'success');
    }, 480);
    window.setTimeout(() => {
      emitEvent('MOLEX', 'Wake-on-LAN, SSH y H.264 HW listos', '60 FPS', 'success');
    }, 720);
  }, [emitEvent]);

  const handleExecuteCommand = useCallback(
    (actionId: CommandActionId) => {
      switch (actionId) {
        case 'nav-hero':
          handleSelectSection('hero');
          break;
        case 'nav-axis':
          handleSelectSection('axis');
          break;
        case 'nav-bob':
          handleSelectSection('bob');
          break;
        case 'nav-aurora':
          handleSelectSection('aurora');
          break;
        case 'nav-molex':
          handleSelectSection('molex');
          break;
        case 'bob-quiron-cloud':
          handleSelectSection('bob');
          setBobTab('quiron');
          setQuironView('cloud');
          emitEvent('BOB', 'Escudo Quirón activado · 0% PII', '2.16 μs', 'success');
          break;
        case 'bob-quiron-local':
          handleSelectSection('bob');
          setBobTab('quiron');
          setQuironView('local');
          emitEvent('BOB', 'Datos locales restaurados en Quirón', '1.38 μs', 'info');
          break;
        case 'bob-tech':
          handleSelectSection('bob');
          setBobTab('benchmarks');
          setBobViewMode('technical');
          emitEvent('BOB', 'Benchmarks: Vista Técnica (μs / KB)', '2.16 μs', 'info');
          break;
        case 'bob-exec':
          handleSelectSection('bob');
          setBobTab('benchmarks');
          setBobViewMode('executive');
          emitEvent('BOB', 'Benchmarks: Vista Ejecutiva', 'EXEC', 'info');
          break;
        case 'aurora-amber':
          handleSelectSection('aurora');
          setAuroraLane('amber');
          emitEvent('AURORA', 'Carril Ámbar · Revisión 5 min/día', 'HUMAN', 'amber');
          break;
        case 'aurora-green':
          handleSelectSection('aurora');
          setAuroraLane('green');
          emitEvent('AURORA', 'Carril Verde · Autónomo 24/7', '24/7', 'success');
          break;
        case 'molex-handshake':
          handleSelectSection('molex');
          setMolexScenario('android');
          setTelemetryOpen(false);
          window.setTimeout(() => {
            setMolexHandshakeTrigger((n) => n + 1);
          }, 120);
          break;
        case 'system-diagnostic':
          runSystemDiagnostic();
          break;
        case 'toggle-telemetry':
          setTelemetryOpen((prev) => !prev);
          break;
        case 'toggle-mode':
          handleModeChange(mode === 'presentation' ? 'explore' : 'presentation');
          break;
      }
    },
    [handleSelectSection, emitEvent, runSystemDiagnostic, handleModeChange, mode]
  );

  // Global ⌘K / Ctrl+K shortcut
  useEffect(() => {
    const onGlobalKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((open) => !open);
      }
    };
    window.addEventListener('keydown', onGlobalKey);
    return () => window.removeEventListener('keydown', onGlobalKey);
  }, []);

  // Keyboard navigation in Presentation Mode
  useEffect(() => {
    if (mode !== 'presentation' || commandOpen) return;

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
        if (activeIndex < SECTIONS.length - 1) goToIndex(activeIndex + 1);
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        if (activeIndex > 0) goToIndex(activeIndex - 1);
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
  }, [mode, commandOpen, activeIndex, goToIndex]);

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
            onOpenCommandPalette={() => setCommandOpen(true)}
          />
        );
      case 'axis':
        return (
          <AxisSection
            onNavigateSection={handleSelectSection}
            onEmitEvent={emitEvent}
          />
        );
      case 'bob':
        return (
          <BobSection
            isPresentation={mode === 'presentation'}
            activeTab={bobTab}
            onTabChange={setBobTab}
            quironView={quironView}
            onQuironViewChange={setQuironView}
            bobViewMode={bobViewMode}
            onBobViewModeChange={setBobViewMode}
            onEmitEvent={emitEvent}
          />
        );
      case 'aurora':
        return (
          <AuroraSection
            activeLane={auroraLane}
            onLaneChange={setAuroraLane}
            onEmitEvent={emitEvent}
          />
        );
      case 'molex':
        return (
          <MolexSection
            selectedScenario={molexScenario}
            onSelectScenario={setMolexScenario}
            handshakeTrigger={molexHandshakeTrigger}
            onEmitEvent={emitEvent}
          />
        );
    }
  };

  const currentSection = SECTIONS[activeIndex] ?? SECTIONS[0];
  const isLastSlide = activeIndex === SECTIONS.length - 1;
  const latestEvent = events[0];

  return (
    <div className="relative min-h-screen bg-[#0C0C0E] text-[#F5F5F7]">
      {/* Subtle architectural drafting canvas */}
      <EcosystemCanvas
        activeSection={currentSection.id}
        pulseCount={pulseCount}
      />

      <div className="relative z-10">
        <TopBar
          mode={mode}
          activeSectionIndex={activeIndex}
          onModeChange={handleModeChange}
          onSelectSection={handleSelectSection}
          onOpenCommandPalette={() => setCommandOpen(true)}
        />

        {mode === 'presentation' ? (
          <>
            <main className="flex min-h-screen flex-col justify-center pt-14 pb-16">
              <section
                key={currentSection.id}
                aria-label={currentSection.fullTitle}
                className={`w-full ${
                  navDirection === 'forward'
                    ? 'animate-spatial-forward'
                    : 'animate-spatial-backward'
                }`}
              >
                {renderSectionContent(currentSection.id)}
              </section>
            </main>

            {/* Calm Minimal Presentation Dock */}
            <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#222227] bg-[#0C0C0E]/92 backdrop-blur-md">
              <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-5 sm:px-8">
                {/* Left: Counter + Quiet Activity Pill */}
                <div className="flex min-w-0 items-center gap-3">
                  <span className="shrink-0 font-mono text-xs text-[#7A7A85]">
                    <span className="text-[#F5F5F7]">{currentSection.index}</span> / 0{SECTIONS.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => setTelemetryOpen((open) => !open)}
                    className={`flex min-w-0 items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors ${
                      telemetryOpen
                        ? 'border-[#4A4A54] bg-[#1C1C21] text-[#F5F5F7]'
                        : 'border-[#222227] bg-[#141417] text-[#8E8E98] hover:border-[#34343C] hover:text-[#D4D4D8]'
                    }`}
                  >
                    <Activity className="h-3 w-3 shrink-0 text-emerald-400" />
                    <span className="hidden max-w-[300px] truncate md:inline lg:max-w-[400px]">
                      {latestEvent.module} · {latestEvent.message}
                    </span>
                    <span className="md:hidden">Actividad</span>
                  </button>
                </div>

                {/* Center: Simple Progress Bars */}
                <div
                  className="hidden items-center gap-1.5 xl:flex"
                  role="tablist"
                  aria-label="Diapositivas"
                >
                  {SECTIONS.map((sec, idx) => (
                    <button
                      key={sec.id}
                      type="button"
                      aria-label={`Ir a ${sec.fullTitle}`}
                      onClick={() => goToIndex(idx)}
                      className={`h-1 rounded-full transition-all ${
                        idx === activeIndex
                          ? 'w-7 bg-[#F5F5F7]'
                          : 'w-2 bg-[#2C2C32] hover:bg-[#52525B]'
                      }`}
                    />
                  ))}
                </div>

                {/* Right: Prev / Next */}
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => goToIndex(activeIndex - 1)}
                    disabled={activeIndex === 0}
                    aria-label="Sección anterior"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#26262B] bg-[#141417] px-3 py-1.5 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#4A4A54] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Anterior</span>
                  </button>
                  {isLastSlide ? (
                    <button
                      type="button"
                      onClick={() => goToIndex(0)}
                      aria-label="Volver al inicio"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-semibold text-[#0C0C0E] transition-colors hover:bg-white"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Inicio</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => goToIndex(activeIndex + 1)}
                      aria-label="Siguiente sección"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F5F7] px-3.5 py-1.5 text-xs font-semibold text-[#0C0C0E] transition-colors hover:bg-white"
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
          <>
            <main className="pt-14 pb-16">
              {SECTIONS.map((sec, idx) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  data-section-id={sec.id}
                  ref={(el) => {
                    sectionRefs.current[sec.id] = el;
                  }}
                  aria-label={sec.fullTitle}
                  className={`scroll-mt-14 ${
                    idx < SECTIONS.length - 1 ? 'border-b border-[#222227]' : ''
                  }`}
                >
                  {renderSectionContent(sec.id)}
                </section>
              ))}
            </main>

            <button
              type="button"
              onClick={() => setTelemetryOpen((open) => !open)}
              className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-lg border border-[#2C2C32] bg-[#141417]/95 px-3 py-2 font-mono text-[11px] text-[#D4D4D8] shadow-lg backdrop-blur-md transition-colors hover:border-[#4A4A54] hover:text-white"
            >
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
              <span>Actividad</span>
            </button>
          </>
        )}

        <LiveTelemetryDrawer
          isOpen={telemetryOpen}
          events={events}
          onClose={() => setTelemetryOpen(false)}
          onRunDiagnostic={runSystemDiagnostic}
        />

        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          onExecute={handleExecuteCommand}
        />
      </div>
    </div>
  );
}
