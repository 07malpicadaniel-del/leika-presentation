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
import { BobSection } from './sections/BobSection';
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
      setEvents((prev) => [nextEvent, ...prev].slice(0, 18));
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
        `Cámara espacial enfocada en ${sec.fullTitle}`,
        `${sec.index} / 0${SECTIONS.length}`,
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
        nextMode === 'presentation'
          ? 'Modo Presentación inmersiva activado (teclado ← → + ⌘K)'
          : 'Modo Exploración libre activado (scroll vertical completo)',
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
    emitEvent(
      'AXIS',
      'Sesión de presentación iniciada · Cabina AXIS abierta',
      '0.0 ms',
      'success'
    );
  }, [emitEvent]);

  const handleExploreAxis = useCallback(() => {
    setMode('explore');
    setActiveIndex(1);
    emitEvent('AXIS', 'Salto directo al mapa interactivo de AXIS', 'EXPLORE', 'info');
    window.requestAnimationFrame(() => {
      sectionRefs.current.axis?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    });
  }, [emitEvent]);

  const runSystemDiagnostic = useCallback(() => {
    setTelemetryOpen(true);
    emitEvent('AXIS', 'Diagnóstico: 26/26 repositorios locales verificados', '0.0 ms', 'success');
    window.setTimeout(() => {
      emitEvent('BOB', 'Diagnóstico: Hipergrafo 4D CSR (100% recall) + Quirón OK', '1.38 μs', 'success');
    }, 260);
    window.setTimeout(() => {
      emitEvent('AURORA', 'Diagnóstico: PiiFirewall activo · 0 fugas · LFPDPPP OK', 'VERIFIED', 'success');
    }, 520);
    window.setTimeout(() => {
      emitEvent('MOLEX', 'Diagnóstico: Wake-on-LAN, SSH y H.264 HW listos', '60 FPS', 'success');
    }, 780);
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
          setQuironView('cloud');
          emitEvent(
            'BOB',
            'Comando ⌘K: Escudo Quirón activado (Vista Nube · 0% PII)',
            '2.16 μs',
            'success'
          );
          break;
        case 'bob-quiron-local':
          handleSelectSection('bob');
          setQuironView('local');
          emitEvent(
            'BOB',
            'Comando ⌘K: Vista Local re-hidratada en Quirón',
            '1.38 μs',
            'info'
          );
          break;
        case 'bob-tech':
          handleSelectSection('bob');
          setBobViewMode('technical');
          emitEvent(
            'BOB',
            'Comando ⌘K: Benchmarks cambiados a Vista Técnica (μs / KB)',
            '2.16 μs',
            'info'
          );
          break;
        case 'bob-exec':
          handleSelectSection('bob');
          setBobViewMode('executive');
          emitEvent(
            'BOB',
            'Comando ⌘K: Benchmarks cambiados a Vista Ejecutiva',
            'EXEC',
            'info'
          );
          break;
        case 'aurora-amber':
          handleSelectSection('aurora');
          setAuroraLane('amber');
          emitEvent(
            'AURORA',
            'Comando ⌘K: Cola de revisión humana (Carril Ámbar) abierta',
            '5 MIN/DÍA',
            'amber'
          );
          break;
        case 'aurora-green':
          handleSelectSection('aurora');
          setAuroraLane('green');
          emitEvent(
            'AURORA',
            'Comando ⌘K: Carril Verde 24/7 en foco',
            '24/7 AUTO',
            'success'
          );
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

  // Global ⌘K / Ctrl+K shortcut for Command Palette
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

  // Keyboard slide navigation in Presentation Mode (paused while CommandPalette is open)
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
        if (activeIndex < SECTIONS.length - 1) {
          goToIndex(activeIndex + 1);
        }
      } else if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        if (activeIndex > 0) {
          goToIndex(activeIndex - 1);
        }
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
    <div className="leika-canvas relative min-h-screen text-[#F8FAFC]">
      {/* Living 2.5D Canvas Spatial Telemetry Field */}
      <EcosystemCanvas
        activeSection={currentSection.id}
        pulseCount={pulseCount}
      />

      {/* Foreground Interactive OS Shell */}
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
            <main className="flex min-h-screen flex-col justify-center pt-16 pb-20">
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

            {/* Discreet Presentation Dock with Integrated Live Telemetry Ticker */}
            <div className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-400/12 bg-[#07080D]/88 backdrop-blur-xl">
              <div className="mx-auto flex h-15 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
                {/* Left: Slide Counter + Live Telemetry Ticker Trigger */}
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="shrink-0 rounded-full border border-slate-400/15 bg-slate-900/90 px-2.5 py-0.5 font-mono text-xs text-white">
                    {currentSection.index} / 0{SECTIONS.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => setTelemetryOpen((open) => !open)}
                    className={`group flex min-w-0 items-center gap-2 rounded-full border px-2.5 py-1 font-mono text-[11px] transition-all ${
                      telemetryOpen
                        ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-200'
                        : 'border-slate-400/15 bg-[#0D101A] text-slate-300 hover:border-slate-300/35 hover:text-white'
                    }`}
                  >
                    <Activity className="h-3 w-3 shrink-0 text-emerald-400" />
                    <span className="hidden max-w-[280px] truncate md:inline lg:max-w-[440px]">
                      [{latestEvent.module}] {latestEvent.message}
                    </span>
                    <span className="md:hidden">HUD</span>
                    <span className="hidden shrink-0 text-[10px] text-emerald-400 sm:inline">
                      {latestEvent.latency}
                    </span>
                  </button>
                </div>

                {/* Center: Slide Progress Pills */}
                <div
                  className="hidden items-center gap-2 xl:flex"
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

                {/* Right: Crisp Keyboard Keycaps + Prev / Next Controls */}
                <div className="flex shrink-0 items-center gap-2">
                  <span className="mr-1.5 hidden items-center gap-1 lg:inline-flex" aria-hidden="true">
                    <kbd className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-400/30 bg-slate-900 text-slate-200">
                      <ArrowLeft className="h-3 w-3" />
                    </kbd>
                    <kbd className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-slate-400/30 bg-slate-900 text-slate-200">
                      <ArrowRight className="h-3 w-3" />
                    </kbd>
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
          <>
            <main className="pt-16 pb-16">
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

            {/* Compact Floating HUD Telemetry Pill in Explore Mode */}
            <button
              type="button"
              onClick={() => setTelemetryOpen((open) => !open)}
              className="fixed right-5 bottom-5 z-40 inline-flex items-center gap-2 rounded-full border border-slate-400/20 bg-[#0A0D16]/90 px-3.5 py-2 font-mono text-[11px] text-slate-200 shadow-lg backdrop-blur-xl transition-all hover:border-emerald-400/45 hover:text-white"
            >
              <Activity className="h-3.5 w-3.5 text-emerald-400" />
              <span>HUD Vivo</span>
              <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] text-emerald-300">
                {latestEvent.latency}
              </span>
            </button>
          </>
        )}

        {/* Collapsible Live Telemetry Console Drawer */}
        <LiveTelemetryDrawer
          isOpen={telemetryOpen}
          events={events}
          onClose={() => setTelemetryOpen(false)}
          onRunDiagnostic={runSystemDiagnostic}
        />

        {/* Raycast/Linear-style Command Palette (⌘K / Ctrl+K) */}
        <CommandPalette
          isOpen={commandOpen}
          onClose={() => setCommandOpen(false)}
          onExecute={handleExecuteCommand}
        />
      </div>
    </div>
  );
}
