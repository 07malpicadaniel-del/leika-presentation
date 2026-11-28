import { useState } from 'react';
import { BarChart3, CheckCircle2, Cpu, Gauge, Terminal } from 'lucide-react';
import {
  BOB_CONTENT,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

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
  const activeBenchmark =
    benchmarks.items.find((b) => b.id === selectedId) ?? benchmarks.items[0];

  const handleModeSwitch = (next: BenchmarkViewMode) => {
    onViewModeChange(next);
    onEmitEvent(
      'BOB',
      next === 'technical'
        ? 'Laboratorio cambiado a Vista Técnica · Cifras reales en μs, KB y drop-rate'
        : 'Laboratorio cambiado a Vista Ejecutiva · Lectura de impacto de negocio',
      '2.16 μs',
      'info'
    );
  };

  const handleSelectBenchmark = (id: string) => {
    setSelectedId(id);
    const exp = benchmarks.items.find((b) => b.id === id);
    if (exp) {
      onEmitEvent(
        'BOB',
        `EXP ${exp.number}: ${exp.execTitle} (${exp.headlineImprovement})`,
        exp.metrics[0]?.bobDisplay ?? '1.38 μs',
        'success'
      );
    }
  };

  return (
    <div className="space-y-4">
      {/* Main 4-Benchmark Dashboard */}
      <div className="leika-surface overflow-hidden rounded-2xl">
        {/* Top Bar with Executive / Technical Global Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-400/12 bg-[#090B12]/90 px-5 py-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-violet-300">
              <BarChart3 className="h-4 w-4 text-violet-400" />
              <span>{benchmarks.badge}</span>
            </div>
            <h3 className="mt-1 text-base font-bold text-white sm:text-lg">
              {benchmarks.title}
            </h3>
            <div className="mt-1 flex items-center gap-1.5 font-mono text-[11px] text-slate-400">
              <Cpu className="h-3.5 w-3.5 text-slate-500" />
              <span>{benchmarks.hardwareSpec}</span>
            </div>
          </div>

          {/* Global Toggle: Vista Ejecutiva vs Vista Técnica */}
          <div
            role="group"
            aria-label="Nivel de detalle de benchmarks"
            className="flex items-center rounded-xl border border-slate-400/15 bg-[#07080D] p-1"
          >
            <button
              type="button"
              onClick={() => handleModeSwitch('executive')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-all ${
                !isTech
                  ? 'bg-gradient-to-b from-white to-slate-200 text-slate-950 shadow-sm'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Gauge className="h-3.5 w-3.5" />
              <span>{benchmarks.execToggleLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => handleModeSwitch('technical')}
              className={`flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-mono text-xs font-medium transition-all ${
                isTech
                  ? 'bg-violet-500/25 text-violet-200 ring-1 ring-inset ring-violet-400/45'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>{benchmarks.techToggleLabel}</span>
            </button>
          </div>
        </div>

        {/* 4 Interactive Experiment Cards */}
        <div className="grid grid-cols-1 gap-2.5 border-b border-slate-400/12 bg-[#0B0D15]/80 p-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {benchmarks.items.map((item) => {
            const isSelected = item.id === activeBenchmark.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelectBenchmark(item.id)}
                className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? 'border-violet-400/55 bg-gradient-to-b from-violet-500/15 to-[#121524] shadow-[0_0_24px_-10px_rgba(167,139,250,0.6)]'
                    : 'border-slate-400/12 bg-[#10131D]/70 hover:border-slate-400/25 hover:bg-[#141826]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-wider text-slate-400">
                      BENCHMARK {item.number}
                    </span>
                    <span
                      className={`h-2 w-2 rounded-full ${
                        isSelected ? 'bg-violet-400' : 'bg-slate-600'
                      }`}
                    />
                  </div>
                  <div className="mt-2 text-sm font-semibold text-white">
                    {isTech ? item.techTitle : item.execTitle}
                  </div>
                </div>

                <div className="mt-3 border-t border-slate-400/12 pt-2.5">
                  <div className="font-mono text-sm font-bold text-emerald-400">
                    {item.headlineImprovement}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-slate-400">
                    {item.detailImprovement}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Benchmark Visual Detail */}
        <div
          key={`${activeBenchmark.id}-${viewMode}`}
          className="animate-axis-in grid grid-cols-1 gap-6 p-5 lg:grid-cols-12"
        >
          {/* Narrative & Verified Delta */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-400/30 bg-violet-500/10 px-2.5 py-0.5 font-mono text-[10px] tracking-wider text-violet-300 uppercase">
                Experimento {activeBenchmark.number} / 04 ·{' '}
                {isTech ? 'Vista Técnica' : 'Vista Ejecutiva'}
              </span>
              <h4 className="mt-3 text-lg font-bold text-white">
                {isTech ? activeBenchmark.techTitle : activeBenchmark.execTitle}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {isTech
                  ? activeBenchmark.techDescription
                  : activeBenchmark.execDescription}
              </p>
            </div>

            <div className="mt-5 rounded-xl border border-emerald-400/25 bg-gradient-to-br from-emerald-500/[0.09] to-[#080A10] p-4">
              <div className="flex items-baseline justify-between gap-2">
                <span className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                  Mejora Verificada
                </span>
                <span className="font-mono text-base font-bold text-emerald-400">
                  {activeBenchmark.headlineImprovement}
                </span>
              </div>
              <div className="mt-1 font-mono text-xs text-slate-200">
                {activeBenchmark.detailImprovement}
              </div>
              {isTech && (
                <div className="mt-3 space-y-1.5 border-t border-slate-400/15 pt-2.5 font-mono text-[11px]">
                  <div className="text-slate-400">
                    Baseline:{' '}
                    <span className="text-slate-300">
                      {activeBenchmark.baselineTechSummary}
                    </span>
                  </div>
                  <div className="text-slate-400">
                    BOB:{' '}
                    <span className="text-emerald-300">
                      {activeBenchmark.bobTechSummary}
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Animated Comparative Bars */}
          <div className="flex flex-col justify-center space-y-3.5 lg:col-span-7">
            {activeBenchmark.metrics.map((metric) => {
              const isZeroPerfect = metric.lowerIsBetter && metric.bobPct === 0;
              return (
                <div
                  key={metric.labelTech}
                  className="rounded-xl border border-slate-400/12 bg-[#080A10] p-4"
                >
                  <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">
                      {isTech ? metric.labelTech : metric.labelExec}
                    </span>
                    <span className="rounded-full border border-slate-400/15 bg-slate-900 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                      {metric.lowerIsBetter ? 'Menor es mejor' : 'Mayor es mejor'}
                    </span>
                  </div>

                  <div className="space-y-3">
                    {/* Baseline */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                        <span className="text-slate-400">Enfoque tradicional</span>
                        <span className="text-slate-300">{metric.baselineDisplay}</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                        <div
                          className="bar-transition h-full rounded-full bg-slate-500"
                          style={{
                            width: `${
                              metric.baselinePct > 0
                                ? Math.max(metric.baselinePct, 2)
                                : 0
                            }%`,
                          }}
                        />
                      </div>
                    </div>

                    {/* BOB */}
                    <div>
                      <div className="mb-1.5 flex items-center justify-between font-mono text-xs">
                        <span className="font-semibold text-white">
                          BOB (Local · Rust)
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-bold text-emerald-400">
                          {isZeroPerfect && (
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                          )}
                          {metric.bobDisplay}
                        </span>
                      </div>
                      {isZeroPerfect ? (
                        <div className="flex h-2.5 items-center rounded-full border border-emerald-400/35 bg-emerald-500/10 px-2">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        </div>
                      ) : (
                        <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                          <div
                            className="bar-transition h-full rounded-full bg-gradient-to-r from-violet-400 to-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.45)]"
                            style={{
                              width: `${Math.max(metric.bobPct, 2)}%`,
                            }}
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Industry Context Visual Bar: 50 ms - 200 ms vs 2.16 us - 62.1 us */}
      <div className="leika-surface rounded-2xl p-5">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <span className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
              {benchmarks.industryContext.badge}
            </span>
            <h4 className="mt-1 text-sm font-bold text-white sm:text-base">
              {isTech
                ? benchmarks.industryContext.titleTech
                : benchmarks.industryContext.titleExec}
            </h4>
          </div>
          <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3.5 py-1 font-mono text-xs font-semibold text-emerald-300 shadow-[0_0_20px_-6px_rgba(52,211,153,0.5)]">
            {benchmarks.industryContext.callout}
          </span>
        </div>

        <div className="mt-4 space-y-3.5">
          {benchmarks.industryContext.rows.map((row) => (
            <div key={row.id}>
              <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span
                  className={
                    row.isBob ? 'font-semibold text-white' : 'text-slate-300'
                  }
                >
                  {isTech ? row.labelTech : row.labelExec}
                </span>
                <div className="flex items-baseline gap-2 font-mono">
                  <span
                    className={
                      row.isBob
                        ? 'font-bold text-emerald-400'
                        : 'text-slate-300'
                    }
                  >
                    {row.rangeText}
                  </span>
                  {isTech && (
                    <span className="text-[10px] text-slate-500">
                      ({row.microSecondsEquivalent})
                    </span>
                  )}
                </div>
              </div>
              <div className="relative h-3 w-full overflow-hidden rounded-full border border-slate-400/12 bg-[#080A10]">
                <div
                  className={`bar-transition h-full rounded-full ${
                    row.isBob
                      ? 'bg-gradient-to-r from-violet-400 to-emerald-400'
                      : 'bg-slate-600/80'
                  }`}
                  style={{ width: `${row.linearPct}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="mt-4 border-t border-slate-400/12 pt-3 text-xs leading-relaxed text-slate-400">
          {isTech
            ? benchmarks.industryContext.footnoteTech
            : benchmarks.industryContext.footnoteExec}
        </p>
      </div>
    </div>
  );
}
