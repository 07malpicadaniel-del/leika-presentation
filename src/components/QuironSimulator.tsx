import { Cloud, Lock, ShieldCheck } from 'lucide-react';
import {
  BOB_CONTENT,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

export type QuironView = 'local' | 'cloud';

interface QuironSimulatorProps {
  view: QuironView;
  onViewChange: (nextView: QuironView) => void;
  onEmitEvent: (
    module: TelemetryModule,
    message: string,
    latency: string,
    tone?: TelemetryTone
  ) => void;
}

export function QuironSimulator({
  view,
  onViewChange,
  onEmitEvent,
}: QuironSimulatorProps) {
  const { quiron } = BOB_CONTENT;
  const isCloud = view === 'cloud';

  const tokenMap = new Map(quiron.tokens.map((t) => [t.id, t]));

  const handleToggle = (next: QuironView) => {
    onViewChange(next);
    onEmitEvent(
      'BOB',
      next === 'cloud'
        ? 'Escudo Quirón activo · 4 entidades ofuscadas antes de salir (0% PII)'
        : 'Re-hidratación local completada dentro de AXIS · Identidades restauradas',
      next === 'cloud' ? '2.16 μs' : '1.38 μs',
      next === 'cloud' ? 'success' : 'info'
    );
  };

  return (
    <div
      className={`leika-surface overflow-hidden rounded-2xl transition-colors duration-300 ${
        isCloud ? 'ring-1 ring-emerald-400/25' : 'ring-1 ring-violet-400/15'
      }`}
    >
      {/* Header & Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-400/12 bg-[#090B12]/90 px-5 py-4">
        <div>
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-emerald-400">
            <ShieldCheck className="h-4 w-4" />
            <span>{quiron.badge}</span>
          </div>
          <h3 className="mt-1 text-base font-bold text-white">{quiron.title}</h3>
          <p className="mt-0.5 text-xs text-slate-400">{quiron.subtitle}</p>
        </div>

        {/* Interactive Toggle */}
        <div
          role="group"
          aria-label="Selector de vista Escudo Quirón"
          className="flex items-center rounded-xl border border-slate-400/15 bg-[#07080D] p-1"
        >
          <button
            type="button"
            onClick={() => handleToggle('local')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
              !isCloud
                ? 'bg-violet-500/20 text-violet-200 ring-1 ring-inset ring-violet-400/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Lock className="h-3.5 w-3.5" />
            <span>{quiron.localToggleLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => handleToggle('cloud')}
            className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
              isCloud
                ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-inset ring-emerald-400/40'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Cloud className="h-3.5 w-3.5" />
            <span>{quiron.cloudToggleLabel}</span>
          </button>
        </div>
      </div>

      {/* Body */}
      <div className="grid grid-cols-1 gap-4 p-5 lg:grid-cols-12">
        {/* Payload Preview */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-400/12 bg-[#080A10] p-4 lg:col-span-7">
          <div>
            <div className="mb-3 flex items-center justify-between gap-2 border-b border-slate-400/10 pb-2.5">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-wider text-slate-300">
                <span
                  className={`h-2 w-2 rounded-full ${
                    isCloud ? 'bg-emerald-400' : 'bg-violet-400'
                  }`}
                />
                {isCloud ? quiron.cloudStatus : quiron.localStatus}
              </span>
              <span
                className={`rounded-full border px-2 py-0.5 font-mono text-[10px] ${
                  isCloud
                    ? 'border-emerald-400/35 bg-emerald-500/15 text-emerald-300'
                    : 'border-violet-400/30 bg-violet-500/10 text-violet-300'
                }`}
              >
                {isCloud ? '0% PII / IP EXPUESTA' : 'MEMORIA INTERNA'}
              </span>
            </div>

            <p className="text-sm leading-8 text-slate-200">
              {quiron.segments.map((seg, idx) => {
                if (seg.type === 'text') {
                  return <span key={idx}>{seg.value}</span>;
                }
                const token = tokenMap.get(seg.tokenId);
                if (!token) return null;
                return (
                  <span
                    key={token.id}
                    className={`mx-0.5 inline-block rounded-md border px-2 py-0.5 font-mono text-xs font-medium transition-all duration-200 ${
                      isCloud
                        ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300 shadow-[0_0_16px_-6px_rgba(52,211,153,0.7)]'
                        : 'border-violet-400/35 bg-violet-500/15 text-violet-200'
                    }`}
                  >
                    {isCloud ? token.cloudToken : token.localValue}
                  </span>
                );
              })}
            </p>
          </div>

          <p className="mt-4 border-t border-slate-400/10 pt-3 text-xs text-slate-400">
            {quiron.rehydrationNote}
          </p>
        </div>

        {/* Token Mapping Table */}
        <div className="rounded-xl border border-slate-400/12 bg-[#080A10] p-4 lg:col-span-5">
          <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] tracking-wider text-slate-400 uppercase">
            <span>Ofuscación Determinística</span>
            <span className="text-emerald-400">4 campos protegidos</span>
          </div>
          <div className="divide-y divide-slate-400/10">
            {quiron.tokens.map((token) => (
              <div
                key={token.id}
                className="flex items-center justify-between gap-2 py-2 text-xs"
              >
                <div className="min-w-0">
                  <span className="block font-mono text-[10px] text-slate-500">
                    {token.category}
                  </span>
                  <span
                    className={`block truncate transition-colors ${
                      isCloud
                        ? 'text-slate-600 line-through'
                        : 'font-medium text-slate-200'
                    }`}
                  >
                    {token.localValue}
                  </span>
                </div>
                <span className="font-mono text-[10px] text-slate-600" aria-hidden="true">
                  →
                </span>
                <span
                  className={`shrink-0 rounded-md border px-2 py-0.5 font-mono text-[11px] transition-all ${
                    isCloud
                      ? 'border-emerald-400/45 bg-emerald-500/15 text-emerald-300'
                      : 'border-slate-400/15 bg-slate-900 text-slate-400'
                  }`}
                >
                  {token.cloudToken}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
