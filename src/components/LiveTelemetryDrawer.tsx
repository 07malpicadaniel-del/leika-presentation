import { Activity, Cpu, Play, X } from 'lucide-react';
import {
  SITE_META,
  type TelemetryEvent,
  type TelemetryModule,
} from '../data/content';

interface LiveTelemetryDrawerProps {
  isOpen: boolean;
  events: TelemetryEvent[];
  onClose: () => void;
  onRunDiagnostic: () => void;
}

const MODULE_COLOR: Record<TelemetryModule, string> = {
  LEIKA: 'text-sky-300 border-sky-400/30 bg-sky-500/10',
  AXIS: 'text-sky-300 border-sky-400/30 bg-sky-500/10',
  BOB: 'text-violet-300 border-violet-400/30 bg-violet-500/10',
  AURORA: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
  MOLEX: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
};

export function LiveTelemetryDrawer({
  isOpen,
  events,
  onClose,
  onRunDiagnostic,
}: LiveTelemetryDrawerProps) {
  if (!isOpen) return null;

  return (
    <aside
      aria-label="Consola de telemetría viva del ecosistema"
      className="animate-axis-in fixed right-4 bottom-20 left-4 z-50 mx-auto max-w-3xl overflow-hidden rounded-2xl border border-slate-400/20 bg-[#080B13]/95 shadow-[0_24px_80px_-16px_rgba(0,0,0,0.95)] backdrop-blur-xl sm:right-6 sm:left-6"
    >
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/15 bg-[#0C101C] px-4 py-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-md border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
            <Activity className="h-3.5 w-3.5" />
          </span>
          <div>
            <div className="font-mono text-xs font-semibold text-white">
              {SITE_META.telemetryDrawerTitle}
            </div>
            <div className="text-[11px] text-slate-400">
              {SITE_META.telemetryDrawerSubtitle}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRunDiagnostic}
            className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/35 bg-sky-500/15 px-2.5 py-1 font-mono text-[11px] font-medium text-sky-200 transition-colors hover:bg-sky-500/25"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>Diagnóstico</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar telemetría"
            className="rounded-lg border border-slate-400/15 bg-slate-900 p-1.5 text-slate-400 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Local Hardware Vitals Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-400/10 bg-[#070910] px-4 py-2 font-mono text-[10px] text-slate-400">
        <span className="inline-flex items-center gap-1.5 text-slate-300">
          <Cpu className="h-3 w-3 text-sky-400" />
          {SITE_META.hardwareBadge}
        </span>
        <span className="inline-flex items-center gap-1.5 text-emerald-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          BUS LOCAL SINCRONIZADO · {events.length} EVENTOS
        </span>
      </div>

      {/* Live Stream Entries */}
      <div className="max-h-56 divide-y divide-slate-400/10 overflow-y-auto px-4 py-1 font-mono text-[11px]">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="flex flex-wrap items-center justify-between gap-2 py-2"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="shrink-0 text-[10px] text-slate-500">
                {ev.time}
              </span>
              <span
                className={`shrink-0 rounded border px-1.5 py-0.5 text-[9px] font-semibold ${MODULE_COLOR[ev.module]}`}
              >
                {ev.module}
              </span>
              <span className="truncate text-slate-200">{ev.message}</span>
            </div>
            <span
              className={`shrink-0 text-[10px] font-semibold ${
                ev.tone === 'amber'
                  ? 'text-amber-300'
                  : ev.tone === 'success'
                    ? 'text-emerald-400'
                    : 'text-sky-300'
              }`}
            >
              {ev.latency}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}
