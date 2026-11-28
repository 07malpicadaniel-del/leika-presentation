import { useState } from 'react';
import { BOB_CONTENT, type TelemetryModule, type TelemetryTone } from '../data/content';

export type BenchmarkViewMode = 'executive' | 'technical';

interface BobBenchmarksProps {
  viewMode: BenchmarkViewMode;
  onViewModeChange: (nextMode: BenchmarkViewMode) => void;
  onEmitEvent: (
    module: TelemetryModule,
    message: string,
    latency: string,
    tone?: TelemetryTone
  ) => void;
}

export function BobBenchmarks({
  viewMode,
  onViewModeChange,
  onEmitEvent,
}: BobBenchmarksProps) {
  const [selectedId, setSelectedId] = useState<string>(BOB_CONTENT.benchmarks.items[0].id);

  const isTech = viewMode === 'technical';
  const { benchmarks } = BOB_CONTENT;
  const active =
    benchmarks.items.find((b) => b.id === selectedId) ?? benchmarks.items[0];

  const handleModeSwitch = (next: BenchmarkViewMode) => {
    onViewModeChange(next);
    onEmitEvent(
      'BOB',
      next === 'technical'
        ? 'Benchmarks en Vista Técnica (μs, KB y drop-rate)'
        : 'Benchmarks en Vista Ejecutiva',
      '2.16 μs',
      'info'
    );
  };

  const handleSelect = (id: string) => {
    setSelectedId(id);
    const exp = benchmarks.items.find((b) => b.id === id);
    if (exp) {
      onEmitEvent(
        'BOB',
        `${exp.execTitle}: ${exp.headlineImprovement}`,
        exp.metrics[0]?.bobDisplay ?? '1.38 μs',
        'success'
      );
    }
  };

  return (
    <div className="space-y-4">
      {/* Main Clean 2-Column Benchmark Card */}
      <div className="leika-card overflow-hidden rounded-2xl">
        {/* Clean Header + Executive/Technical Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222227] px-6 py-4">
          <span className="font-mono text-xs text-[#8E8E98]">
            {benchmarks.hardwareSpec}
          </span>

          <div
            role="group"
            aria-label="Vista de benchmarks"
            className="flex items-center rounded-lg border border-[#26262B] bg-[#0F0F12] p-0.5"
          >
            <button
              type="button"
              onClick={() => handleModeSwitch('executive')}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors ${
                !isTech
                  ? 'bg-[#F5F5F7] text-[#0C0C0E]'
                  : 'text-[#8E8E98] hover:text-[#F5F5F7]'
              }`}
            >
              {benchmarks.execToggleLabel}
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('technical')}
              className={`rounded-md px-3 py-1 font-mono text-xs font-medium transition-colors ${
                isTech
                  ? 'bg-[#F5F5F7] text-[#0C0C0E]'
                  : 'text-[#8E8E98] hover:text-[#F5F5F7]'
              }`}
            >
              {benchmarks.techToggleLabel}
            </button>
          </div>
        </div>

        {/* Body: 4 Clean Rows Left + Clear Metric Visualization Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Selector List */}
          <div className="border-b border-[#222227] bg-[#101013] p-3 lg:col-span-4 lg:border-r lg:border-b-0">
            <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
              {benchmarks.items.map((item) => {
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-3 text-left transition-colors ${
                      isSelected
                        ? 'bg-[#1D1D22] text-[#F5F5F7]'
                        : 'text-[#8E8E98] hover:bg-[#16161B] hover:text-[#E4E4E7]'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] text-[#6E6E78]">
                        {item.number}
                      </span>
                      <div className="truncate text-sm font-semibold">
                        {item.shortLabel}
                      </div>
                    </div>
                    <span
                      className={`shrink-0 font-mono text-xs font-semibold ${
                        isSelected ? 'text-emerald-400' : 'text-[#7A7A85]'
                      }`}
                    >
                      {item.shortStat}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Clear Visual Comparison */}
          <div
            key={`${active.id}-${viewMode}`}
            className="animate-axis-in flex flex-col justify-between p-6 lg:col-span-8"
          >
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-3">
                <h3 className="text-lg font-bold text-[#F5F5F7]">
                  {isTech ? active.techTitle : active.execTitle}
                </h3>
                <span className="font-mono text-xl font-bold text-emerald-400">
                  {active.headlineImprovement}
                </span>
              </div>

              <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                {isTech ? active.techDescription : active.execDescription}
              </p>

              {/* Simple, High-Readability Horizontal Bars */}
              <div className="mt-6 space-y-5">
                {active.metrics.map((metric) => {
                  const isZeroPerfect = metric.lowerIsBetter && metric.bobPct === 0;
                  return (
                    <div key={metric.labelTech}>
                      <div className="mb-2 flex items-center justify-between text-xs">
                        <span className="font-medium text-[#D4D4D8]">
                          {isTech ? metric.labelTech : metric.labelExec}
                        </span>
                        <span className="font-mono text-[11px] text-[#6E6E78]">
                          {metric.lowerIsBetter ? 'Menor es mejor' : 'Mayor es mejor'}
                        </span>
                      </div>

                      <div className="space-y-2.5">
                        {/* Traditional Baseline */}
                        <div className="grid grid-cols-12 items-center gap-3">
                          <span className="col-span-3 text-xs text-[#8E8E98]">
                            Tradicional
                          </span>
                          <div className="col-span-6 h-2.5 overflow-hidden rounded-full bg-[#222227]">
                            <div
                              className="bar-transition h-full rounded-full bg-[#52525B]"
                              style={{
                                width: `${metric.baselinePct > 0 ? Math.max(metric.baselinePct, 2) : 0}%`,
                              }}
                            />
                          </div>
                          <span className="col-span-3 text-right font-mono text-xs text-[#A1A1AA]">
                            {metric.baselineDisplay}
                          </span>
                        </div>

                        {/* BOB Local */}
                        <div className="grid grid-cols-12 items-center gap-3">
                          <span className="col-span-3 text-xs font-semibold text-[#F5F5F7]">
                            BOB Local
                          </span>
                          <div className="col-span-6 h-2.5 overflow-hidden rounded-full bg-[#222227]">
                            {isZeroPerfect ? (
                              <div className="flex h-full items-center pl-1">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                              </div>
                            ) : (
                              <div
                                className="bar-transition h-full rounded-full bg-emerald-400"
                                style={{ width: `${Math.max(metric.bobPct, 2.5)}%` }}
                              />
                            )}
                          </div>
                          <span className="col-span-3 text-right font-mono text-xs font-bold text-emerald-400">
                            {metric.bobDisplay}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {isTech && (
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#222227] pt-3 font-mono text-[11px] text-[#7A7A85]">
                <span>{active.baselineTechSummary}</span>
                <span className="text-emerald-400">{active.bobTechSummary}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Simple Industry Context Bar: 50-200 ms vs 2.16-62.1 us */}
      <div className="leika-card rounded-2xl px-6 py-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium text-[#D4D4D8]">
            Frente al estándar actual de la industria
          </span>
          <span className="font-mono text-xs font-semibold text-emerald-400">
            {benchmarks.industryContext.callout}
          </span>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {/* Industry */}
          <div className="grid grid-cols-12 items-center gap-3">
            <span className="col-span-5 truncate text-xs text-[#8E8E98] sm:col-span-4">
              {isTech
                ? benchmarks.industryContext.industryLabelTech
                : benchmarks.industryContext.industryLabelExec}
            </span>
            <div className="col-span-4 h-2 overflow-hidden rounded-full bg-[#222227] sm:col-span-5">
              <div className="h-full w-full rounded-full bg-[#52525B]" />
            </div>
            <span className="col-span-3 text-right font-mono text-xs text-[#A1A1AA]">
              {benchmarks.industryContext.industryRange}
            </span>
          </div>

          {/* BOB Hippocampus */}
          <div className="grid grid-cols-12 items-center gap-3">
            <span className="col-span-5 truncate text-xs font-medium text-[#F5F5F7] sm:col-span-4">
              {benchmarks.industryContext.bobHippocampusLabel}
            </span>
            <div className="col-span-4 h-2 overflow-hidden rounded-full bg-[#222227] sm:col-span-5">
              <div className="h-full w-[2.5%] rounded-full bg-emerald-400" />
            </div>
            <span className="col-span-3 text-right font-mono text-xs font-bold text-emerald-400">
              {benchmarks.industryContext.bobHippocampusRange}
            </span>
          </div>

          {/* BOB Router */}
          <div className="grid grid-cols-12 items-center gap-3">
            <span className="col-span-5 truncate text-xs text-[#D4D4D8] sm:col-span-4">
              {benchmarks.industryContext.bobRouterLabel}
            </span>
            <div className="col-span-4 h-2 overflow-hidden rounded-full bg-[#222227] sm:col-span-5">
              <div className="h-full w-[1.5%] rounded-full bg-emerald-400" />
            </div>
            <span className="col-span-3 text-right font-mono text-xs font-semibold text-emerald-400">
              {benchmarks.industryContext.bobRouterRange}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
