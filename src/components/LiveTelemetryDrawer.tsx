import { Play, X } from 'lucide-react';
import { SITE_META, type TelemetryEvent } from '../data/content';

interface LiveTelemetryDrawerProps {
  isOpen: boolean;
  events: TelemetryEvent[];
  onClose: () => void;
  onRunDiagnostic: () => void;
}

export function LiveTelemetryDrawer({
  isOpen,
  events,
  onClose,
  onRunDiagnostic,
}: LiveTelemetryDrawerProps) {
  if (!isOpen) return null;

  return (
    <aside
      aria-label="Actividad del sistema"
      className="animate-axis-in fixed right-5 bottom-18 left-5 z-50 mx-auto max-w-2xl overflow-hidden rounded-xl border border-[#2C2C32] bg-[#141417]/98 shadow-2xl backdrop-blur-md"
    >
      <div className="flex items-center justify-between gap-2 border-b border-[#26262B] px-4 py-3">
        <div>
          <div className="text-xs font-semibold text-[#F5F5F7]">
            {SITE_META.telemetryDrawerTitle}
          </div>
          <div className="font-mono text-[10px] text-[#7A7A85]">
            {SITE_META.hardwareBadge}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onRunDiagnostic}
            className="inline-flex items-center gap-1.5 rounded-md border border-[#2C2C32] bg-[#1C1C21] px-2.5 py-1 text-[11px] font-medium text-[#F5F5F7] transition-colors hover:bg-[#26262C]"
          >
            <Play className="h-3 w-3 fill-current" />
            <span>Diagnóstico</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-md p-1 text-[#7A7A85] hover:bg-[#1E1E24] hover:text-[#F5F5F7]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="max-h-52 divide-y divide-[#222227] overflow-y-auto px-4 py-1 font-mono text-[11px]">
        {events.map((ev) => (
          <div
            key={ev.id}
            className="flex items-center justify-between gap-3 py-2"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="shrink-0 text-[10px] text-[#63636C]">
                {ev.time}
              </span>
              <span className="shrink-0 font-semibold text-[#D4D4D8]">
                {ev.module}
              </span>
              <span className="truncate text-[#A1A1AA]">{ev.message}</span>
            </div>
            <span
              className={`shrink-0 text-[10px] font-medium ${
                ev.tone === 'amber'
                  ? 'text-amber-400'
                  : ev.tone === 'success'
                    ? 'text-emerald-400'
                    : 'text-[#A1A1AA]'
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
