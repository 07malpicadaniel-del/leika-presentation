import { BobBenchmarks, type BenchmarkViewMode } from '../components/BobBenchmarks';
import { QuironSimulator, type QuironView } from '../components/QuironSimulator';
import {
  BOB_CONTENT,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

export type BobActiveTab = 'benchmarks' | 'quiron';

interface BobSectionProps {
  isPresentation: boolean;
  activeTab: BobActiveTab;
  onTabChange: (tab: BobActiveTab) => void;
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
  isPresentation,
  activeTab,
  onTabChange,
  quironView,
  onQuironViewChange,
  bobViewMode,
  onBobViewModeChange,
  onEmitEvent,
}: BobSectionProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8 lg:py-8">
      {/* Header + 2-Tab Stage Switcher (in Presentation Mode) */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="font-mono text-xs tracking-[0.14em] text-[#8E8E98] uppercase">
            {BOB_CONTENT.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
            {BOB_CONTENT.title}
          </h2>
          <p className="mt-1.5 text-sm text-[#A1A1AA]">{BOB_CONTENT.subtitle}</p>
        </div>

        {isPresentation && (
          <div
            role="tablist"
            aria-label="Módulos interactivos de BOB"
            className="flex items-center rounded-lg border border-[#26262B] bg-[#141417] p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'benchmarks'}
              onClick={() => onTabChange('benchmarks')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                activeTab === 'benchmarks'
                  ? 'bg-[#F5F5F7] text-[#0C0C0E]'
                  : 'text-[#8E8E98] hover:text-[#F5F5F7]'
              }`}
            >
              Benchmarks (4)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'quiron'}
              onClick={() => onTabChange('quiron')}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                activeTab === 'quiron'
                  ? 'bg-[#F5F5F7] text-[#0C0C0E]'
                  : 'text-[#8E8E98] hover:text-[#F5F5F7]'
              }`}
            >
              Escudo Quirón
            </button>
          </div>
        )}
      </div>

      {/* 3 Calm Borderless Pillar Lines */}
      <div className="mt-5 grid grid-cols-1 gap-4 border-y border-[#222227] py-4 sm:grid-cols-3">
        {BOB_CONTENT.pillars.map((pillar, i) => (
          <div key={pillar.title} className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs text-[#63636C]">0{i + 1}</span>
            <div>
              <span className="text-sm font-semibold text-[#F5F5F7]">
                {pillar.title}
              </span>
              <p className="mt-0.5 text-xs text-[#8E8E98]">
                {pillar.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Stage: Focused Tab in Presentation, Both Airy in Explore */}
      {isPresentation ? (
        <div key={activeTab} className="animate-axis-in mt-5">
          {activeTab === 'benchmarks' ? (
            <BobBenchmarks
              viewMode={bobViewMode}
              onViewModeChange={onBobViewModeChange}
              onEmitEvent={onEmitEvent}
            />
          ) : (
            <QuironSimulator
              view={quironView}
              onViewChange={onQuironViewChange}
              onEmitEvent={onEmitEvent}
            />
          )}
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <BobBenchmarks
            viewMode={bobViewMode}
            onViewModeChange={onBobViewModeChange}
            onEmitEvent={onEmitEvent}
          />
          <QuironSimulator
            view={quironView}
            onViewChange={onQuironViewChange}
            onEmitEvent={onEmitEvent}
          />
        </div>
      )}
    </div>
  );
}
