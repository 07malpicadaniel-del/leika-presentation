import { ArrowRight, Play } from 'lucide-react';
import { HERO_CONTENT, type SectionId } from '../data/content';

interface HeroSectionProps {
  onStartPresentation: () => void;
  onExploreAxis: () => void;
  onSelectSection: (sectionId: SectionId) => void;
  onOpenCommandPalette: () => void;
}

export function HeroSection({
  onStartPresentation,
  onExploreAxis,
  onSelectSection,
  onOpenCommandPalette,
}: HeroSectionProps) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col justify-center px-5 py-8 sm:px-8 lg:py-12">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
        {/* Left: Calm Editorial Headline & Actions */}
        <div className="lg:col-span-7">
          <p className="font-mono text-xs tracking-[0.14em] text-[#8E8E98] uppercase">
            {HERO_CONTENT.eyebrow}
          </p>

          <h1 className="mt-4 text-4xl font-bold tracking-tight text-[#F5F5F7] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            <span className="block">{HERO_CONTENT.titleMain}</span>
            <span className="block text-[#9A9AA3]">{HERO_CONTENT.titleSub}</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
            {HERO_CONTENT.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartPresentation}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5F5F7] px-5 py-2.5 text-sm font-semibold text-[#0C0C0E] transition-colors hover:bg-white"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>{HERO_CONTENT.primaryCta}</span>
            </button>

            <button
              type="button"
              onClick={onExploreAxis}
              className="inline-flex items-center gap-2 rounded-lg border border-[#2C2C32] bg-[#141417] px-5 py-2.5 text-sm font-medium text-[#F5F5F7] transition-colors hover:border-[#4A4A54]"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowRight className="h-4 w-4 text-[#8E8E98]" />
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenCommandPalette}
            className="mt-5 inline-flex items-center gap-2 text-xs text-[#7A7A85] transition-colors hover:text-[#D4D4D8]"
          >
            <span>Navegación rápida en vivo con</span>
            <kbd className="rounded border border-[#2C2C32] bg-[#141417] px-1.5 py-0.5 font-mono text-[10px] text-[#D4D4D8]">
              ⌘K
            </kbd>
          </button>
        </div>

        {/* Right: Simple, Self-Explanatory Architectural Graphic */}
        <div className="lg:col-span-5">
          <div className="leika-card rounded-2xl p-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-[#D4D4D8]">Cómo se conecta LEIKA</span>
              <span className="font-mono text-[11px] text-[#7A7A85]">4 módulos</span>
            </div>

            <div className="mt-5">
              <svg
                viewBox="0 0 380 220"
                className="h-auto w-full"
                role="img"
                aria-label="Diagrama simple de LEIKA: AXIS en el centro conectado con BOB, AURORA y MOLEX"
              >
                {/* Clean architectural orthogonal trunk & branches */}
                <path
                  d="M 190 78 L 190 112 M 64 112 L 316 112 M 64 112 L 64 142 M 190 112 L 190 142 M 316 112 L 316 142"
                  fill="none"
                  stroke="#3A3A42"
                  strokeWidth="1.5"
                />
                <circle cx="190" cy="112" r="3" fill="#F5F5F7" />

                {/* AXIS Hub */}
                <g
                  transform="translate(95, 12)"
                  onClick={() => onSelectSection('axis')}
                  className="cursor-pointer"
                >
                  <rect
                    x="0"
                    y="0"
                    width="190"
                    height="66"
                    rx="10"
                    fill="#F5F5F7"
                  />
                  <text
                    x="95"
                    y="30"
                    textAnchor="middle"
                    fill="#0C0C0E"
                    fontSize="14"
                    fontWeight="700"
                    fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                  >
                    AXIS
                  </text>
                  <text
                    x="95"
                    y="49"
                    textAnchor="middle"
                    fill="#52525B"
                    fontSize="11"
                    fontFamily="Inter, sans-serif"
                  >
                    Cabina local · 26 repos
                  </text>
                </g>

                {/* 3 Connected Pillars */}
                {[
                  { id: 'bob' as SectionId, x: 8, name: 'BOB', sub: 'IA · 1.38 μs' },
                  { id: 'aurora' as SectionId, x: 134, name: 'AURORA', sub: 'Comercial' },
                  { id: 'molex' as SectionId, x: 260, name: 'MOLEX', sub: 'Remoto HW' },
                ].map((node) => (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, 142)`}
                    onClick={() => onSelectSection(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x="0"
                      y="0"
                      width="112"
                      height="64"
                      rx="10"
                      fill="#0F0F12"
                      stroke="#2E2E36"
                      strokeWidth="1.25"
                    />
                    <text
                      x="56"
                      y="29"
                      textAnchor="middle"
                      fill="#F5F5F7"
                      fontSize="12.5"
                      fontWeight="600"
                      fontFamily="Plus Jakarta Sans, Inter, sans-serif"
                    >
                      {node.name}
                    </text>
                    <text
                      x="56"
                      y="48"
                      textAnchor="middle"
                      fill="#8E8E98"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.sub}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            <p className="mt-3 text-center text-[11px] text-[#6E6E78]">
              Haz clic en cualquier módulo para ir directamente
            </p>
          </div>
        </div>
      </div>

      {/* 3 Calm Executive Anchor Metrics */}
      <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#222227] pt-8 sm:grid-cols-3">
        {HERO_CONTENT.anchorMetrics.map((metric) => (
          <div key={metric.label}>
            <div className="font-mono text-3xl font-semibold tracking-tight text-[#F5F5F7]">
              {metric.value}
            </div>
            <div className="mt-1.5 text-sm font-medium text-[#E4E4E7]">
              {metric.label}
            </div>
            <p className="mt-0.5 text-xs text-[#8E8E98]">{metric.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
