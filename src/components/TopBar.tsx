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
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#222227] bg-[#0C0C0E]/92 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-5 sm:px-8">
        {/* Clean Brand Wordmark */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onSelectSection('hero')}
            className="flex items-center gap-2.5 text-left focus:outline-none"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#F5F5F7] font-mono text-xs font-bold text-[#0C0C0E]">
              L
            </span>
            <span className="font-display text-sm font-bold tracking-[0.16em] text-[#F5F5F7]">
              {SITE_META.brand}
            </span>
          </button>

          <span className="hidden h-4 w-px bg-[#26262B] sm:inline-block" aria-hidden="true" />

          <span className="font-mono text-xs text-[#7A7A85]">
            <span className="text-[#F5F5F7]">{currentSection.index}</span> / 0{SECTIONS.length}
          </span>
        </div>

        {/* Clean Minimal Section Nav */}
        <nav aria-label="Secciones" className="hidden items-center gap-1 md:flex">
          {SECTIONS.map((section, idx) => {
            const isActive = idx === activeSectionIndex;
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? 'bg-[#1C1C21] text-[#F5F5F7]'
                    : 'text-[#8E8E98] hover:text-[#F5F5F7]'
                }`}
              >
                <span className="mr-1.5 font-mono text-[10px] text-[#5C5C66]">
                  {section.index}
                </span>
                {section.navLabel}
              </button>
            );
          })}
        </nav>

        {/* Right Controls: ⌘K + Mode Switch */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCommandPalette}
            aria-label="Abrir paleta de comandos"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#26262B] bg-[#141417] px-2.5 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-[#3F3F46] hover:text-[#F5F5F7]"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden lg:inline">{SITE_META.commandButtonLabel}</span>
            <kbd className="font-mono text-[10px] text-[#7A7A85]">⌘K</kbd>
          </button>

          <div
            role="group"
            aria-label="Modo de navegación"
            className="flex items-center rounded-lg border border-[#26262B] bg-[#141417] p-0.5"
          >
            <button
              type="button"
              onClick={() => onModeChange('presentation')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                mode === 'presentation'
                  ? 'bg-[#F5F5F7] text-[#0C0C0E]'
                  : 'text-[#8E8E98] hover:text-[#F5F5F7]'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{SITE_META.presentationModeLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => onModeChange('explore')}
              className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                mode === 'explore'
                  ? 'bg-[#F5F5F7] text-[#0C0C0E]'
                  : 'text-[#8E8E98] hover:text-[#F5F5F7]'
              }`}
            >
              <ScrollText className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{SITE_META.exploreModeLabel}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Crisp monochrome hairline progress bar */}
      <div className="h-px w-full bg-[#1C1C21]">
        <div
          className="h-full bg-[#F5F5F7] transition-all duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </header>
  );
}
