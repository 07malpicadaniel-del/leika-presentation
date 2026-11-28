import { Command, Presentation, ScrollText } from 'lucide-react';
import { SECTIONS, SITE_META, type SectionId } from '../data/content';

export type ViewMode = 'presentation' | 'explore';

interface TopBarProps {
  mode: ViewMode;
  activeSectionIndex: number;
  onModeChange: (mode: ViewMode) => void;
  onSelectSection: (sectionId: SectionId) => void;
  onOpenCommandPalette: () => void;
}

export function TopBar({
  mode,
  activeSectionIndex,
  onModeChange,
  onSelectSection,
  onOpenCommandPalette,
}: TopBarProps) {
  const currentSection = SECTIONS[activeSectionIndex] ?? SECTIONS[0];
  const progressPct = ((activeSectionIndex + 1) / SECTIONS.length) * 100;

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-400/12 bg-[#07080D]/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand Mark & Slide Counter */}
        <div className="flex items-center gap-3.5">
          <button
            type="button"
            onClick={() => onSelectSection('hero')}
            className="group flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="relative flex h-8 w-8 items-center justify-center rounded-lg border border-sky-400/30 bg-gradient-to-br from-sky-500/20 via-indigo-500/15 to-transparent font-mono text-xs font-bold text-white shadow-[0_0_20px_-6px_rgba(56,189,248,0.65)] transition-all group-hover:border-sky-400/60">
              L
            </span>
            <div className="flex flex-col">
              <span className="font-display text-sm font-bold tracking-[0.18em] text-white">
                {SITE_META.brand}
              </span>
              <span className="hidden font-mono text-[9px] tracking-[0.14em] text-slate-400 sm:inline">
                LOCAL-FIRST STACK
              </span>
            </div>
          </button>

          <span className="hidden h-5 w-px bg-slate-400/15 sm:inline-block" aria-hidden="true" />

          <span className="rounded-full border border-slate-400/15 bg-slate-900/70 px-2.5 py-0.5 font-mono text-[11px] text-slate-400">
            <span className="font-semibold text-white">{currentSection.index}</span>
            <span className="mx-1 text-slate-600">/</span>
            <span>0{SECTIONS.length}</span>
          </span>
        </div>

        {/* Pill Section Navigation */}
        <nav
          aria-label="Navegación del ecosistema"
          className="hidden items-center gap-1 rounded-full border border-slate-400/12 bg-[#0D0F17]/90 p-1 md:flex"
        >
          {SECTIONS.map((section, idx) => {
            const isActive = idx === activeSectionIndex;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-xs transition-all ${
                  isActive
                    ? 'bg-white/10 font-medium text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full transition-opacity ${section.accentDot} ${
                    isActive ? 'opacity-100' : 'opacity-30'
                  }`}
                />
                <span>{section.navLabel}</span>
              </button>
            );
          })}
        </nav>

        {/* Command Palette Trigger + Mode Switcher */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Abrir paleta de comandos"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-400/15 bg-[#0D0F17] px-2.5 py-1.5 text-xs text-slate-300 transition-all hover:border-sky-400/45 hover:text-white"
          >
            <Command className="h-3.5 w-3.5 text-sky-400" />
            <span className="hidden lg:inline">{SITE_META.commandButtonLabel}</span>
            <kbd className="rounded border border-slate-400/20 bg-slate-900 px-1.5 py-0.5 font-mono text-[10px] text-slate-300">
              ⌘K
            </kbd>
          </button>

          <div
            role="group"
            aria-label="Modo de navegación"
            className="flex items-center rounded-xl border border-slate-400/15 bg-[#0D0F17] p-1"
          >
            <button
              type="button"
              onClick={() => onModeChange('presentation')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                mode === 'presentation'
                  ? 'bg-gradient-to-b from-white to-slate-200 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{SITE_META.presentationModeLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange('explore')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium transition-all ${
                mode === 'explore'
                  ? 'bg-gradient-to-b from-white to-slate-200 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <ScrollText className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{SITE_META.exploreModeLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Luminous subtle progress hairline */}
      <div className="h-[2px] w-full bg-slate-900">
        <div
          className="h-full bg-gradient-to-r from-sky-400 via-violet-400 to-cyan-400 transition-all duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </header>
  );
}
