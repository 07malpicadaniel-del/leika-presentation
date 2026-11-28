import { ArrowRight, Command, Play, Server, ShieldCheck, Zap } from 'lucide-react';
import { HERO_CONTENT, type SectionId } from '../data/content';

interface HeroSectionProps {
  onStartPresentation: () => void;
  onExploreAxis: () => void;
  onSelectSection: (sectionId: SectionId) => void;
  onOpenCommandPalette: () => void;
}

const METRIC_ICONS = [Server, Zap, ShieldCheck];

const NODE_COLORS = {
  sky: 'border-sky-400/25 bg-sky-500/[0.07] hover:border-sky-400/55 text-sky-300',
  violet: 'border-violet-400/25 bg-violet-500/[0.07] hover:border-violet-400/55 text-violet-300',
  emerald: 'border-emerald-400/25 bg-emerald-500/[0.07] hover:border-emerald-400/55 text-emerald-300',
  cyan: 'border-cyan-400/25 bg-cyan-500/[0.07] hover:border-cyan-400/55 text-cyan-300',
};

export function HeroSection({
  onStartPresentation,
  onExploreAxis,
  onSelectSection,
  onOpenCommandPalette,
}: HeroSectionProps) {
  return (
    <div className="mx-auto flex w-full max-w-7xl flex-col justify-center px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Executive Narrative */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3.5 py-1 font-mono text-[11px] tracking-[0.12em] text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.9)]" />
            <span>{HERO_CONTENT.eyebrow}</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            <span className="block">{HERO_CONTENT.titleMain}</span>
            <span className="mt-1 block bg-gradient-to-r from-sky-300 via-indigo-200 to-cyan-300 bg-clip-text text-transparent">
              {HERO_CONTENT.titleHighlight}
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {HERO_CONTENT.subtitle}
          </p>

          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400">
            {HERO_CONTENT.valueStatement}
          </p>

          {/* Primary & Secondary CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onStartPresentation}
              className="inline-flex items-center gap-2.5 rounded-xl bg-gradient-to-b from-white to-slate-200 px-6 py-3 text-sm font-semibold text-slate-950 shadow-[0_10px_30px_-10px_rgba(255,255,255,0.45)] transition-all hover:from-white hover:to-white"
            >
              <Play className="h-4 w-4 fill-current" />
              <span>{HERO_CONTENT.primaryCta}</span>
            </button>

            <button
              type="button"
              onClick={onExploreAxis}
              className="inline-flex items-center gap-2.5 rounded-xl border border-slate-400/20 bg-[#111522] px-6 py-3 text-sm font-semibold text-white transition-all hover:border-sky-400/45 hover:bg-[#151A2B]"
            >
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowRight className="h-4 w-4 text-sky-400" />
            </button>
          </div>

          {/* Interactive OS Command Hint */}
          <div className="mt-5">
            <button
              type="button"
              onClick={onOpenCommandPalette}
              className="group inline-flex items-center gap-2 rounded-full border border-slate-400/15 bg-[#0C0F19]/80 px-3.5 py-1.5 font-mono text-[11px] text-slate-300 transition-all hover:border-sky-400/40 hover:text-white"
            >
              <Command className="h-3 w-3 text-sky-400" />
              <span>Opera el ecosistema en vivo con</span>
              <kbd className="rounded border border-slate-400/25 bg-slate-900 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300">
                ⌘K
              </kbd>
              <span className="text-slate-500 group-hover:text-slate-300">· Ctrl+K</span>
            </button>
          </div>
        </div>

        {/* Right Interactive Ecosystem Architecture Map */}
        <div className="lg:col-span-5">
          <div className="leika-surface overflow-hidden rounded-2xl p-5">
            <div className="flex items-center justify-between border-b border-slate-400/12 pb-3.5">
              <span className="font-mono text-[11px] font-semibold tracking-[0.14em] text-slate-300 uppercase">
                Mapa del Ecosistema
              </span>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                4 MÓDULOS INTEGRADOS
              </span>
            </div>

            {/* Luminous Vector Topology */}
            <div className="my-4 rounded-xl border border-slate-400/12 bg-[#070910] p-3">
              <svg
                viewBox="0 0 400 236"
                className="h-auto w-full"
                role="img"
                aria-label="Topología del Ecosistema LEIKA: AXIS conectado con BOB, AURORA y MOLEX"
              >
                <defs>
                  <radialGradient id="hubGlow" cx="50%" cy="28%" r="55%">
                    <stop offset="0%" stopColor="rgba(56,189,248,0.22)" />
                    <stop offset="100%" stopColor="rgba(56,189,248,0)" />
                  </radialGradient>
                </defs>

                <rect x="0" y="0" width="400" height="236" fill="url(#hubGlow)" />

                {/* Curved luminous links from AXIS to BOB, AURORA, MOLEX */}
                <path
                  d="M 155 88 C 120 112, 74 118, 74 152"
                  fill="none"
                  stroke="rgba(167,139,250,0.3)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 155 88 C 120 112, 74 118, 74 152"
                  fill="none"
                  stroke="#A78BFA"
                  strokeWidth="1.75"
                  className="animate-dash-flow"
                />

                <line
                  x1="200"
                  y1="88"
                  x2="200"
                  y2="152"
                  stroke="rgba(52,211,153,0.3)"
                  strokeWidth="1.5"
                />
                <line
                  x1="200"
                  y1="88"
                  x2="200"
                  y2="152"
                  stroke="#34D399"
                  strokeWidth="1.75"
                  className="animate-dash-flow"
                />

                <path
                  d="M 245 88 C 280 112, 326 118, 326 152"
                  fill="none"
                  stroke="rgba(34,211,238,0.3)"
                  strokeWidth="1.5"
                />
                <path
                  d="M 245 88 C 280 112, 326 118, 326 152"
                  fill="none"
                  stroke="#22D3EE"
                  strokeWidth="1.75"
                  className="animate-dash-flow"
                />

                {/* AXIS Core Hub */}
                <g
                  transform="translate(96, 18)"
                  onClick={() => onSelectSection('axis')}
                  className="cursor-pointer"
                >
                  <rect
                    x="0"
                    y="0"
                    width="208"
                    height="70"
                    rx="14"
                    fill="#111626"
                    stroke="#38BDF8"
                    strokeWidth="1.4"
                  />
                  <circle cx="18" cy="24" r="3.5" fill="#38BDF8" />
                  <text
                    x="30"
                    y="28"
                    fill="#F8FAFC"
                    fontSize="13"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    AXIS · NÚCLEO
                  </text>
                  <text
                    x="18"
                    y="51"
                    fill="#94A3B8"
                    fontSize="10.5"
                    fontFamily="Inter, sans-serif"
                  >
                    Cockpit Nativo · 26 Repos Git
                  </text>
                </g>

                {/* Bottom 3 Pillars */}
                {[
                  {
                    id: 'bob' as SectionId,
                    x: 16,
                    name: 'BOB',
                    sub: 'IA · 1.38 μs',
                    stroke: '#A78BFA',
                    dot: '#A78BFA',
                  },
                  {
                    id: 'aurora' as SectionId,
                    x: 142,
                    name: 'AURORA',
                    sub: 'Doble Carril',
                    stroke: '#34D399',
                    dot: '#34D399',
                  },
                  {
                    id: 'molex' as SectionId,
                    x: 268,
                    name: 'MOLEX',
                    sub: 'H.264 · SSH',
                    stroke: '#22D3EE',
                    dot: '#22D3EE',
                  },
                ].map((node) => (
                  <g
                    key={node.id}
                    transform={`translate(${node.x}, 152)`}
                    onClick={() => onSelectSection(node.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x="0"
                      y="0"
                      width="116"
                      height="64"
                      rx="12"
                      fill="#0E121E"
                      stroke={node.stroke}
                      strokeWidth="1.2"
                      strokeOpacity="0.7"
                    />
                    <circle cx="16" cy="24" r="3" fill={node.dot} />
                    <text
                      x="26"
                      y="28"
                      fill="#F8FAFC"
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.name}
                    </text>
                    <text
                      x="16"
                      y="48"
                      fill="#94A3B8"
                      fontSize="10"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {node.sub}
                    </text>
                  </g>
                ))}
              </svg>
            </div>

            {/* Interactive Module Quick Links */}
            <div className="grid grid-cols-2 gap-2">
              {HERO_CONTENT.topologyNodes.map((node) => (
                <button
                  key={node.id}
                  type="button"
                  onClick={() => onSelectSection(node.id)}
                  className={`group flex items-center justify-between rounded-xl border px-3 py-2.5 text-left transition-all ${NODE_COLORS[node.accent]}`}
                >
                  <div>
                    <div className="font-mono text-xs font-bold text-white">
                      {node.name}
                    </div>
                    <div className="text-[11px] text-slate-400">{node.stat}</div>
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 3 Executive Anchor Metrics */}
      <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        {HERO_CONTENT.anchorMetrics.map((metric, idx) => {
          const Icon = METRIC_ICONS[idx] ?? ShieldCheck;
          return (
            <div
              key={metric.id}
              className="leika-surface rounded-2xl p-5 transition-colors hover:border-slate-300/25"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-3xl font-bold tracking-tight text-white">
                    {metric.value}
                  </span>
                  <span className="font-mono text-xs font-medium text-sky-300">
                    {metric.unit}
                  </span>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-400/15 bg-[#080A10] text-slate-300">
                  <Icon className="h-4 w-4" />
                </div>
              </div>
              <h2 className="mt-3 text-sm font-bold text-white">
                {metric.label}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                {metric.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
