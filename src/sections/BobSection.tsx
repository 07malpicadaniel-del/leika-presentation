import { Cpu, Layers, ShieldCheck } from 'lucide-react';
import { BobBenchmarks, type BenchmarkViewMode } from '../components/BobBenchmarks';
import { QuironSimulator, type QuironView } from '../components/QuironSimulator';
import {
  BOB_CONTENT,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

const PILLAR_ICONS = [Cpu, Layers, ShieldCheck];

interface BobSectionProps {
  quironView: QuironView;
  onQuironViewChange: (view: QuironView) => void;
  bobViewMode: BenchmarkViewMode;
  onBobViewModeChange: (mode: BenchmarkViewMode) => void;
  onEmitEvent: (
    module: TelemetryModule,
    message: string,
    latency: string,
    tone?: TelemetryTone
  ) => void;
}

export function BobSection({
  quironView,
  onQuironViewChange,
  bobViewMode,
  onBobViewModeChange,
  onEmitEvent,
}: BobSectionProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Header */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/25 bg-violet-500/10 px-3 py-0.5 font-mono text-[10px] tracking-[0.14em] text-violet-300">
            <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
            {BOB_CONTENT.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {BOB_CONTENT.title}
          </h2>
        </div>

        <div className="leika-panel rounded-xl p-3.5 lg:col-span-5">
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-violet-300 uppercase">
            Necesidad empresarial
          </span>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {BOB_CONTENT.needText}
          </p>
        </div>
      </div>

      {/* 3 Executive Pillars */}
      <div className="mt-5 grid grid-cols-1 gap-3.5 md:grid-cols-3">
        {BOB_CONTENT.pillars.map((pillar, idx) => {
          const Icon = PILLAR_ICONS[idx] ?? Cpu;
          return (
            <div
              key={pillar.index}
              className="leika-surface flex flex-col justify-between rounded-2xl p-4"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-violet-400/30 bg-violet-500/12 text-violet-300">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    PILAR {pillar.index}
                  </span>
                </div>
                <h3 className="mt-3 text-sm font-bold text-white sm:text-base">
                  {pillar.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-400">
                  {pillar.description}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-400/10 pt-2.5">
                {pillar.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-violet-400/20 bg-violet-500/10 px-2 py-0.5 font-mono text-[10px] text-violet-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Micro-interaction 3A: Quiron Zero-Knowledge Simulator */}
      <div className="mt-5">
        <QuironSimulator
          view={quironView}
          onViewChange={onQuironViewChange}
          onEmitEvent={onEmitEvent}
        />
      </div>

      {/* Micro-interaction 3B: 4 Verified Benchmarks + Industry Context */}
      <div className="mt-5">
        <BobBenchmarks
          viewMode={bobViewMode}
          onViewModeChange={onBobViewModeChange}
          onEmitEvent={onEmitEvent}
        />
      </div>
    </div>
  );
}
