import { AuroraLanes } from '../components/AuroraLanes';
import {
  AURORA_CONTENT,
  type AuroraLaneId,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

interface AuroraSectionProps {
  activeLane: AuroraLaneId;
  onLaneChange: (lane: AuroraLaneId) => void;
  onEmitEvent: (
    module: TelemetryModule,
    message: string,
    latency: string,
    tone?: TelemetryTone
  ) => void;
}

export function AuroraSection({
  activeLane,
  onLaneChange,
  onEmitEvent,
}: AuroraSectionProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Header */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3 py-0.5 font-mono text-[10px] tracking-[0.14em] text-emerald-300">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            {AURORA_CONTENT.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {AURORA_CONTENT.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {AURORA_CONTENT.solutionText}
          </p>
        </div>

        <div className="leika-panel rounded-xl p-3.5 lg:col-span-5">
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-emerald-300 uppercase">
            Necesidad empresarial
          </span>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {AURORA_CONTENT.needText}
          </p>
        </div>
      </div>

      {/* Cost & Compliance Strip */}
      <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        {AURORA_CONTENT.costMetrics.map((metric) => (
          <div
            key={metric.label}
            className="leika-surface flex items-center justify-between rounded-xl px-4 py-2.5"
          >
            <span className="text-xs text-slate-400">{metric.label}</span>
            <span className="font-mono text-xs font-bold text-white">
              {metric.value}
            </span>
          </div>
        ))}
      </div>

      {/* 4-Step Pipeline + Dual Lane Control */}
      <div className="mt-5">
        <AuroraLanes
          activeLane={activeLane}
          onLaneChange={onLaneChange}
          onEmitEvent={onEmitEvent}
        />
      </div>
    </div>
  );
}
