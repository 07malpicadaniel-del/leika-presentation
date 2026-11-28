import { Cloud, Lock } from 'lucide-react';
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
        ? 'Escudo Quirón activo · 4 datos ofuscados (0% PII)'
        : 'Datos restaurados localmente dentro de AXIS',
      next === 'cloud' ? '2.16 μs' : '1.38 μs',
      next === 'cloud' ? 'success' : 'info'
    );
  };

  return (
    <div className="leika-card rounded-2xl p-6">
      {/* Header + Clean Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#222227] pb-5">
        <div>
          <h3 className="text-base font-semibold text-[#F5F5F7]">
            {quiron.title}
          </h3>
          <p className="mt-0.5 text-xs text-[#8E8E98]">{quiron.subtitle}</p>
        </div>

        <div
          role="group"
          aria-label="Selector de vista Quirón"
          className="flex items-center rounded-lg border border-[#26262B] bg-[#0F0F12] p-0.5"
        >
          <button
            type="button"
            onClick={() => handleToggle('local')}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              !isCloud
                ? 'bg-[#F5F5F7] text-[#0C0C0E]'
                : 'text-[#8E8E98] hover:text-[#F5F5F7]'
            }`}
          >
            <Lock className="h-3.5 w-3.5" />
            <span>{quiron.localToggleLabel}</span>
          </button>
          <button
            type="button"
            onClick={() => handleToggle('cloud')}
            className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
              isCloud
                ? 'bg-emerald-500 text-[#090D0A] font-semibold'
                : 'text-[#8E8E98] hover:text-[#F5F5F7]'
            }`}
          >
            <Cloud className="h-3.5 w-3.5" />
            <span>{quiron.cloudToggleLabel}</span>
          </button>
        </div>
      </div>

      {/* Simple Visual Flow Diagram */}
      <div className="leika-inset mt-5 rounded-xl px-4 py-4">
        <svg
          viewBox="0 0 760 76"
          className="h-auto w-full"
          role="img"
          aria-label="Flujo visual del Escudo Quirón: Dato local pasa por ofuscación y sale como tokens anónimos"
        >
          {/* Node 1: Local Data */}
          <rect
            x="8"
            y="10"
            width="200"
            height="56"
            rx="10"
            fill="#141417"
            stroke={!isCloud ? '#F5F5F7' : '#2C2C32'}
            strokeWidth={!isCloud ? '1.4' : '1'}
          />
          <text x="108" y="34" textAnchor="middle" fill="#F5F5F7" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Tu Equipo (Local)
          </text>
          <text x="108" y="52" textAnchor="middle" fill="#8E8E98" fontSize="10.5" fontFamily="Inter, sans-serif">
            Nombres, tarifas y rutas reales
          </text>

          <line x1="208" y1="38" x2="274" y2="38" stroke="#3F3F46" strokeWidth="1.5" />
          <polygon points="274,33 282,38 274,43" fill="#71717A" />

          {/* Node 2: Quiron Shield */}
          <rect
            x="284"
            y="10"
            width="192"
            height="56"
            rx="10"
            fill={isCloud ? '#112218' : '#18181D'}
            stroke={isCloud ? '#22C55E' : '#3F3F46'}
            strokeWidth="1.4"
          />
          <text x="380" y="34" textAnchor="middle" fill={isCloud ? '#86EFAC' : '#F5F5F7'} fontSize="12" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            Escudo Quirón
          </text>
          <text x="380" y="52" textAnchor="middle" fill="#A1A1AA" fontSize="10.5" fontFamily="Inter, sans-serif">
            {isCloud ? 'Ofuscación activa · 0% PII' : 'Listo antes de salir'}
          </text>

          <line
            x1="476"
            y1="38"
            x2="542"
            y2="38"
            stroke={isCloud ? '#22C55E' : '#3F3F46'}
            strokeWidth="1.5"
            className={isCloud ? 'animate-dash-flow' : undefined}
          />
          <polygon points="542,33 550,38 542,43" fill={isCloud ? '#22C55E' : '#71717A'} />

          {/* Node 3: External Cloud */}
          <rect
            x="552"
            y="10"
            width="200"
            height="56"
            rx="10"
            fill="#141417"
            stroke={isCloud ? '#22C55E' : '#2C2C32'}
            strokeWidth={isCloud ? '1.4' : '1'}
          />
          <text x="652" y="34" textAnchor="middle" fill="#F5F5F7" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            Lo que ve la Nube
          </text>
          <text x="652" y="52" textAnchor="middle" fill={isCloud ? '#86EFAC' : '#8E8E98'} fontSize="10.5" fontFamily="JetBrains Mono, monospace">
            Entity_Alpha · Metric_Val_04
          </text>
        </svg>
      </div>

      {/* Live Sentence Example */}
      <div className="mt-5 rounded-xl border border-[#222227] bg-[#0F0F12] p-5">
        <p className="text-sm leading-8 text-[#D4D4D8] sm:text-base sm:leading-9">
          {quiron.segments.map((seg, idx) => {
            if (seg.type === 'text') {
              return <span key={idx}>{seg.value}</span>;
            }
            const token = tokenMap.get(seg.tokenId);
            if (!token) return null;
            return (
              <span
                key={token.id}
                className={`mx-1 inline-block rounded-md px-2 py-0.5 font-mono text-xs font-medium transition-colors sm:text-sm ${
                  isCloud
                    ? 'border border-emerald-500/40 bg-emerald-500/12 text-emerald-300'
                    : 'border border-[#383842] bg-[#1C1C22] text-[#F5F5F7]'
                }`}
              >
                {isCloud ? token.cloudToken : token.localValue}
              </span>
            );
          })}
        </p>

        {/* Clean 4-item mapping strip */}
        <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[#222227] pt-4 sm:grid-cols-4">
          {quiron.tokens.map((token) => (
            <div key={token.id} className="min-w-0">
              <div className="text-[11px] text-[#7A7A85]">{token.category}</div>
              <div
                className={`mt-0.5 truncate font-mono text-xs ${
                  isCloud ? 'text-emerald-400' : 'text-[#F5F5F7]'
                }`}
              >
                {isCloud ? token.cloudToken : token.localValue}
              </div>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-4 text-xs text-[#7A7A85]">{quiron.rehydrationNote}</p>
    </div>
  );
}
