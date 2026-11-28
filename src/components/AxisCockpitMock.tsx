import { useState } from 'react';
import {
  ArrowLeftRight,
  ArrowRight,
  Brain,
  FolderGit2,
  Megaphone,
  MonitorSmartphone,
  Terminal,
} from 'lucide-react';
import {
  AXIS_CONTENT,
  type AxisModuleId,
  type SectionId,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

interface AxisCockpitMockProps {
  onNavigateSection: (sectionId: SectionId) => void;
  onEmitEvent: (
    module: TelemetryModule,
    message: string,
    latency: string,
    tone?: TelemetryTone
  ) => void;
}

const MODULE_ICONS: Record<AxisModuleId, typeof FolderGit2> = {
  workspace: FolderGit2,
  bob: Brain,
  aurora: Megaphone,
  molex: MonitorSmartphone,
};

const ACCENT_STYLES = {
  sky: {
    activeBorder: 'border-sky-400/50 bg-sky-500/10',
    iconActive: 'border-sky-400/50 bg-sky-400/20 text-sky-300',
    badge: 'border-sky-400/35 bg-sky-500/15 text-sky-300',
    dot: 'bg-sky-400',
    solutionCard: 'border-sky-400/25 bg-gradient-to-b from-sky-500/[0.08] to-transparent',
    cta: 'bg-sky-400 text-slate-950 hover:bg-sky-300',
  },
  violet: {
    activeBorder: 'border-violet-400/50 bg-violet-500/10',
    iconActive: 'border-violet-400/50 bg-violet-400/20 text-violet-300',
    badge: 'border-violet-400/35 bg-violet-500/15 text-violet-300',
    dot: 'bg-violet-400',
    solutionCard: 'border-violet-400/25 bg-gradient-to-b from-violet-500/[0.08] to-transparent',
    cta: 'bg-violet-400 text-slate-950 hover:bg-violet-300',
  },
  emerald: {
    activeBorder: 'border-emerald-400/50 bg-emerald-500/10',
    iconActive: 'border-emerald-400/50 bg-emerald-400/20 text-emerald-300',
    badge: 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300',
    dot: 'bg-emerald-400',
    solutionCard: 'border-emerald-400/25 bg-gradient-to-b from-emerald-500/[0.08] to-transparent',
    cta: 'bg-emerald-400 text-slate-950 hover:bg-emerald-300',
  },
  cyan: {
    activeBorder: 'border-cyan-400/50 bg-cyan-500/10',
    iconActive: 'border-cyan-400/50 bg-cyan-400/20 text-cyan-300',
    badge: 'border-cyan-400/35 bg-cyan-500/15 text-cyan-300',
    dot: 'bg-cyan-400',
    solutionCard: 'border-cyan-400/25 bg-gradient-to-b from-cyan-500/[0.08] to-transparent',
    cta: 'bg-cyan-400 text-slate-950 hover:bg-cyan-300',
  },
};

export function AxisCockpitMock({
  onNavigateSection,
  onEmitEvent,
}: AxisCockpitMockProps) {
  const [selectedId, setSelectedId] = useState<AxisModuleId>('workspace');
  const activeModule =
    AXIS_CONTENT.modules.find((m) => m.id === selectedId) ?? AXIS_CONTENT.modules[0];
  const theme = ACCENT_STYLES[activeModule.accent];

  const handleSelectModule = (modId: AxisModuleId) => {
    setSelectedId(modId);
    const mod = AXIS_CONTENT.modules.find((m) => m.id === modId);
    if (mod) {
      const targetModule: TelemetryModule =
        modId === 'workspace'
          ? 'AXIS'
          : (modId.toUpperCase() as TelemetryModule);
      onEmitEvent(
        targetModule,
        `Cabina AXIS enfocada en ${mod.sidebarTitle} (${mod.statusBadge})`,
        mod.telemetry[0]?.value ?? '0.0 ms',
        'info'
      );
    }
  };

  return (
    <div className="leika-surface overflow-hidden rounded-2xl">
      {/* Native Desktop Window Chrome */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/12 bg-[#090B12] px-5 py-3">
        <div className="flex items-center gap-3.5">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-slate-600/80" />
          </div>
          <div className="flex items-center gap-2 font-mono text-xs text-slate-200">
            <Terminal className="h-3.5 w-3.5 text-sky-400" />
            <span>{AXIS_CONTENT.windowHeader.title}</span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {AXIS_CONTENT.windowHeader.badges.map((badge, index) => (
            <span
              key={badge}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-400/15 bg-slate-900/90 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-slate-300"
            >
              {index === 0 && (
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              )}
              {badge}
            </span>
          ))}
        </div>
      </div>

      {/* Cockpit Body */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Sidebar: 4 Selectable Modules */}
        <aside
          aria-label="Módulos de la cabina AXIS"
          className="border-b border-slate-400/12 bg-[#0B0D15]/90 p-3.5 lg:col-span-4 lg:border-r lg:border-b-0"
        >
          <div className="mb-3 flex items-center justify-between px-2">
            <span className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
              Módulos en Cabina (04)
            </span>
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              ACTIVOS
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            {AXIS_CONTENT.modules.map((mod) => {
              const Icon = MODULE_ICONS[mod.id];
              const isSelected = mod.id === selectedId;
              const modTheme = ACCENT_STYLES[mod.accent];
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectModule(mod.id)}
                  className={`group flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                    isSelected
                      ? `${modTheme.activeBorder} text-white shadow-sm`
                      : 'border-slate-400/10 bg-[#10131D]/60 text-slate-300 hover:border-slate-400/25 hover:bg-[#131724]'
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? modTheme.iconActive
                        : 'border-slate-400/15 bg-[#090B12] text-slate-400 group-hover:text-slate-200'
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold">{mod.sidebarTitle}</div>
                    <p className="mt-0.5 truncate text-xs text-slate-400">
                      {mod.sidebarSubtitle}
                    </p>
                    <span
                      className={`mt-2 inline-block rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                        isSelected
                          ? modTheme.badge
                          : 'border-slate-400/12 bg-[#090B12] text-slate-400'
                      }`}
                    >
                      {mod.statusBadge}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Dynamic Detail Panel */}
        <div
          key={activeModule.id}
          className="animate-axis-in flex flex-col justify-between p-4 sm:p-5 lg:col-span-8"
        >
          <div>
            {/* Module Header + Inline Telemetry Strip */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/12 pb-3">
              <div>
                <span className="font-mono text-[11px] text-slate-400">
                  {activeModule.windowPath}
                </span>
                <h3 className="mt-0.5 text-lg font-bold text-white">
                  {activeModule.sidebarTitle}
                </h3>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {activeModule.telemetry.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-lg border border-slate-400/12 bg-[#090B12] px-2.5 py-1 text-right"
                  >
                    <div className="font-mono text-[9px] tracking-wider text-slate-400 uppercase">
                      {item.label}
                    </div>
                    <div className="font-mono text-xs font-semibold text-white">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Pain vs Solution */}
            <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-2">
              <div className="rounded-xl border border-slate-400/12 bg-[#090B12]/80 p-3.5">
                <div className="font-mono text-[10px] font-medium tracking-wider text-slate-400 uppercase">
                  {activeModule.painTitle}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {activeModule.painDescription}
                </p>
              </div>

              <div className={`rounded-xl border p-3.5 ${theme.solutionCard}`}>
                <div className="font-mono text-[10px] font-semibold tracking-wider text-white uppercase">
                  {activeModule.solutionTitle}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                  {activeModule.solutionDescription}
                </p>
              </div>
            </div>

            {/* Live Cockpit Mini-Feed */}
            <div className="mt-3.5 rounded-xl border border-slate-400/12 bg-[#090B12]/90 p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  {activeModule.livePreviewTitle}
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-slate-400">
                  <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
                  TELEMETRÍA LOCAL
                </span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                {activeModule.livePreviewItems.map((entry) => (
                  <div
                    key={entry.label}
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-400/10 bg-[#10131D]/80 px-2.5 py-1.5"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-mono text-[11px] font-medium text-white">
                        {entry.label}
                      </div>
                      <div className="truncate text-[10px] text-slate-400">
                        {entry.meta}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[9px] font-medium ${theme.badge}`}
                    >
                      {entry.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Data Flow Connections */}
            <div className="mt-3.5">
              <div className="mb-1.5 flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  Conexiones con otros módulos
                </span>
                <span className="font-mono text-[10px] text-slate-500">
                  Clic para saltar al módulo
                </span>
              </div>

              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {activeModule.connections.map((conn) => (
                  <button
                    key={conn.targetId}
                    type="button"
                    onClick={() => handleSelectModule(conn.targetId)}
                    className="group flex flex-col justify-between rounded-xl border border-slate-400/12 bg-[#0B0E16] p-2.5 text-left transition-all hover:border-slate-300/30 hover:bg-[#111522]"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-semibold text-white">
                        {conn.targetName}
                      </span>
                      <ArrowLeftRight className="h-3.5 w-3.5 text-slate-500 transition-colors group-hover:text-white" />
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-slate-400">
                      {conn.flowLabel}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Action Strip */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-400/12 pt-3">
            <span className="font-mono text-[11px] text-slate-400">
              Operación centralizada en escritorio nativo · Cero dispersión SaaS
            </span>
            <button
              type="button"
              onClick={() => onNavigateSection(activeModule.deepDiveSection)}
              className={`inline-flex items-center gap-2 rounded-lg px-4 py-1.5 text-xs font-semibold transition-all ${theme.cta}`}
            >
              <span>{activeModule.deepDiveLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
