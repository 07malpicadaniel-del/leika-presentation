import { useState } from 'react';
import {
  Activity,
  Brain,
  Check,
  FileVideo,
  Globe,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserCheck,
} from 'lucide-react';
import {
  AURORA_CONTENT,
  type AuroraLaneId,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

type QueueDecision = 'pending' | 'approved' | 'purged';

const STEP_ICONS = [Globe, Brain, FileVideo, ShieldCheck];

interface AuroraLanesProps {
  activeLane: AuroraLaneId;
  onLaneChange: (lane: AuroraLaneId) => void;
  onEmitEvent: (
    module: TelemetryModule,
    message: string,
    latency: string,
    tone?: TelemetryTone
  ) => void;
}

export function AuroraLanes({
  activeLane,
  onLaneChange,
  onEmitEvent,
}: AuroraLanesProps) {
  const [decisions, setDecisions] = useState<Record<string, QueueDecision>>({});

  const { steps, lanes } = AURORA_CONTENT;
  const isGreen = activeLane === 'green';

  const handleLaneSwitch = (lane: AuroraLaneId) => {
    onLaneChange(lane);
    onEmitEvent(
      'AURORA',
      lane === 'green'
        ? 'Carril Verde activo · Manufactura y perfilado 24/7 en segundo plano'
        : 'Carril Ámbar abierto · Cola de revisión humana (5 min/día + LFPDPPP)',
      lane === 'green' ? '24/7 AUTO' : 'HUMAN GATE',
      lane === 'green' ? 'success' : 'amber'
    );
  };

  const handleDecision = (id: string, decision: QueueDecision) => {
    setDecisions((prev) => ({ ...prev, [id]: decision }));
    const item = lanes.amber.queue.find((q) => q.id === id);
    if (!item) return;

    if (decision === 'approved') {
      onEmitEvent(
        'AURORA',
        `Aprobación humana 1-clic: ${item.type} (${item.target})`,
        'AUDITED',
        'success'
      );
    } else if (id === 'a3') {
      onEmitEvent(
        'AURORA',
        'LFPDPPP Opt-Out ejecutado · Purga física irreversible completada',
        '0 BYTES',
        'amber'
      );
    } else {
      onEmitEvent(
        'AURORA',
        `Elemento descartado en Carril Ámbar: ${item.type}`,
        'BLOCKED',
        'amber'
      );
    }
  };

  const pendingCount = lanes.amber.queue.filter(
    (item) => (decisions[item.id] ?? 'pending') === 'pending'
  ).length;
  const hasDecisions = Object.keys(decisions).length > 0;

  return (
    <div className="space-y-6">
      {/* 4-Step Connected Pipeline */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((item, idx) => {
          const StepIcon = STEP_ICONS[idx] ?? ShieldCheck;
          const isComplianceStep = idx === 3;
          return (
            <div
              key={item.step}
              className="leika-surface relative flex flex-col justify-between rounded-2xl p-4.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-lg border ${
                      isComplianceStep
                        ? 'border-amber-400/35 bg-amber-500/15 text-amber-300'
                        : 'border-emerald-400/30 bg-emerald-500/10 text-emerald-300'
                    }`}
                  >
                    <StepIcon className="h-4 w-4" />
                  </div>
                  <span className="rounded-full border border-slate-400/15 bg-[#080A10] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                    PASO {item.step}
                  </span>
                </div>

                <h3 className="mt-3.5 text-sm font-bold text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {item.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-400/10">
                <span
                  className={`inline-block rounded-md border px-2 py-0.5 font-mono text-[10px] ${
                    isComplianceStep
                      ? 'border-amber-400/30 bg-amber-500/10 text-amber-300'
                      : 'border-emerald-400/25 bg-emerald-500/10 text-emerald-300'
                  }`}
                >
                  {item.tag}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Dual Lane Interactive Control Center */}
      <div
        className={`leika-surface overflow-hidden rounded-2xl transition-all duration-300 ${
          isGreen
            ? 'ring-1 ring-emerald-400/25'
            : 'ring-1 ring-amber-400/30'
        }`}
      >
        {/* Header & Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-400/12 bg-[#090B12]/90 px-5 py-4">
          <div>
            <h3 className="text-base font-bold text-white">{lanes.heading}</h3>
            <p className="mt-0.5 text-xs text-slate-400">{lanes.subheading}</p>
          </div>

          <div
            role="tablist"
            aria-label="Selector de Carril AURORA"
            className="grid grid-cols-2 gap-1 rounded-xl border border-slate-400/15 bg-[#07080D] p-1"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isGreen}
              onClick={() => handleLaneSwitch('green')}
              className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2 text-left transition-all ${
                isGreen
                  ? 'bg-emerald-500/20 text-emerald-200 ring-1 ring-inset ring-emerald-400/45'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              <div>
                <div className="text-xs font-bold leading-none">
                  {lanes.green.tabLabel}
                </div>
                <div className="mt-1 font-mono text-[10px] opacity-80">
                  {lanes.green.tabMeta}
                </div>
              </div>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={!isGreen}
              onClick={() => handleLaneSwitch('amber')}
              className={`flex items-center gap-2.5 rounded-lg px-3.5 py-2 text-left transition-all ${
                !isGreen
                  ? 'bg-amber-500/20 text-amber-200 ring-1 ring-inset ring-amber-400/45'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.8)]" />
              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold leading-none">
                  <span>{lanes.amber.tabLabel}</span>
                  <span className="rounded-full bg-amber-400/20 px-1.5 py-0.5 font-mono text-[9px] text-amber-200">
                    {pendingCount}
                  </span>
                </div>
                <div className="mt-1 font-mono text-[10px] opacity-80">
                  {lanes.amber.tabMeta}
                </div>
              </div>
            </button>
          </div>
        </div>

        {/* Active Lane Content */}
        {isGreen ? (
          <div key="green" className="animate-axis-in p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-400/12 pb-4">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-emerald-400">
                  <Activity className="h-3.5 w-3.5" />
                  <span>{lanes.green.cadenceBadge}</span>
                </div>
                <h4 className="mt-1.5 text-base font-bold text-white">
                  {lanes.green.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {lanes.green.description}
                </p>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3.5 py-1.5 font-mono text-[11px] text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                <span>{lanes.green.guardrailNote}</span>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
              {lanes.green.tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-slate-400/12 bg-[#080A10] p-4"
                >
                  <div>
                    <div className="text-sm font-semibold text-white">
                      {task.name}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-slate-400">
                      {task.detail}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-emerald-300">
                    {task.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div key="amber" className="animate-axis-in p-5">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-400/12 pb-4">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold text-amber-400">
                  <UserCheck className="h-3.5 w-3.5" />
                  <span>{lanes.amber.cadenceBadge}</span>
                </div>
                <h4 className="mt-1.5 text-base font-bold text-white">
                  {lanes.amber.title}
                </h4>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {lanes.amber.description}
                </p>
              </div>

              <div className="flex flex-col items-end gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-amber-400/35 bg-amber-500/12 px-3.5 py-1.5 font-mono text-[11px] text-amber-300">
                  <ShieldAlert className="h-3.5 w-3.5" />
                  <span>{lanes.amber.guardrailNote}</span>
                </div>
                {hasDecisions && (
                  <button
                    type="button"
                    onClick={() => setDecisions({})}
                    className="inline-flex items-center gap-1.5 font-mono text-[11px] text-slate-400 hover:text-white"
                  >
                    <RotateCcw className="h-3 w-3" />
                    <span>Reiniciar simulación</span>
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-2.5">
              {lanes.amber.queue.map((item) => {
                const state = decisions[item.id] ?? 'pending';
                const isOptOut = item.id === 'a3';
                return (
                  <div
                    key={item.id}
                    className={`flex flex-col justify-between gap-4 rounded-xl border p-4 transition-all sm:flex-row sm:items-center ${
                      state === 'approved'
                        ? 'border-emerald-400/35 bg-emerald-500/[0.07]'
                        : state === 'purged'
                          ? 'border-slate-400/15 bg-[#080A10]/60 opacity-75'
                          : 'border-slate-400/12 bg-[#080A10]'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-amber-400/35 bg-amber-500/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-amber-300">
                          {item.type}
                        </span>
                        <span className="rounded-full border border-slate-400/15 bg-slate-900 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                          {item.complianceTag}
                        </span>
                      </div>
                      <div className="mt-2 text-sm font-semibold text-white">
                        {item.target}
                      </div>
                      <p className="mt-0.5 text-xs text-slate-400">
                        {state === 'purged'
                          ? 'Registro purgado físicamente de disco y memoria conforme a LFPDPPP.'
                          : state === 'approved'
                            ? 'Autorizado por operador humano y registrado en bitácora auditable.'
                            : item.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {state === 'pending' ? (
                        isOptOut ? (
                          <button
                            type="button"
                            onClick={() => handleDecision(item.id, 'purged')}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/45 bg-amber-500/15 px-3.5 py-2 text-xs font-semibold text-amber-200 transition-colors hover:bg-amber-500/25"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Ejecutar Purga LFPDPPP</span>
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDecision(item.id, 'approved')}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-emerald-300"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>Autorizar</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDecision(item.id, 'purged')}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-400/15 bg-slate-900 px-3 py-2 text-xs text-slate-300 transition-colors hover:border-slate-400/35 hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              <span>Descartar</span>
                            </button>
                          </>
                        )
                      ) : (
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                            state === 'approved'
                              ? 'border-emerald-400/40 bg-emerald-500/15 text-emerald-300'
                              : 'border-slate-400/20 bg-slate-900 text-slate-300'
                          }`}
                        >
                          {state === 'approved' ? (
                            <>
                              <Check className="h-3 w-3" />
                              AUTORIZADO
                            </>
                          ) : (
                            <>
                              <Trash2 className="h-3 w-3" />
                              PURGADO
                            </>
                          )}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
