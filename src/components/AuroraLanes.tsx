import { useState } from 'react';
import { Check, RotateCcw, Trash2 } from 'lucide-react';
import {
  AURORA_CONTENT,
  type AuroraLaneId,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

type QueueDecision = 'pending' | 'approved' | 'purged';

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
        ? 'Carril Verde activo · Operación autónoma 24/7'
        : 'Carril Ámbar abierto · Revisión humana (5 min/día)',
      lane === 'green' ? '24/7' : '5 MIN',
      lane === 'green' ? 'success' : 'amber'
    );
  };

  const handleDecision = (id: string, decision: QueueDecision) => {
    setDecisions((prev) => ({ ...prev, [id]: decision }));
    const item = lanes.amber.queue.find((q) => q.id === id);
    if (!item) return;

    if (decision === 'approved') {
      onEmitEvent('AURORA', `Aprobado: ${item.type}`, 'OK', 'success');
    } else if (id === 'a3') {
      onEmitEvent('AURORA', 'LFPDPPP: Purga física completada', '0 BYTES', 'amber');
    } else {
      onEmitEvent('AURORA', `Descartado: ${item.type}`, 'SKIP', 'amber');
    }
  };

  const pendingCount = lanes.amber.queue.filter(
    (item) => (decisions[item.id] ?? 'pending') === 'pending'
  ).length;
  const hasDecisions = Object.keys(decisions).length > 0;

  return (
    <div className="space-y-6">
      {/* Simple Horizontal 4-Step Visual Process */}
      <div className="grid grid-cols-2 gap-4 border-y border-[#222227] py-4 lg:grid-cols-4">
        {steps.map((item) => (
          <div key={item.step} className="flex items-start gap-3">
            <span className="mt-0.5 font-mono text-xs font-semibold text-[#6E6E78]">
              {item.step}
            </span>
            <div>
              <div className="text-sm font-semibold text-[#F5F5F7]">
                {item.title}
              </div>
              <p className="mt-0.5 text-xs leading-relaxed text-[#8E8E98]">
                {item.detail}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Clean Dual Lane Card */}
      <div className="leika-card overflow-hidden rounded-2xl">
        {/* Header + Lane Toggle */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#222227] px-6 py-4">
          <div className="flex items-center gap-3">
            <span
              className={`h-2.5 w-2.5 rounded-full ${
                isGreen ? 'bg-emerald-500' : 'bg-amber-400'
              }`}
            />
            <div>
              <h3 className="text-base font-semibold text-[#F5F5F7]">
                {isGreen ? lanes.green.title : lanes.amber.title}
              </h3>
              <p className="text-xs text-[#8E8E98]">
                {isGreen ? lanes.green.description : lanes.amber.description}
              </p>
            </div>
          </div>

          <div
            role="tablist"
            aria-label="Carriles de AURORA"
            className="flex items-center rounded-lg border border-[#26262B] bg-[#0F0F12] p-0.5"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isGreen}
              onClick={() => handleLaneSwitch('green')}
              className={`flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                isGreen
                  ? 'bg-emerald-500/15 text-emerald-300'
                  : 'text-[#8E8E98] hover:text-[#F5F5F7]'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>{lanes.green.tabLabel}</span>
              <span className="hidden font-mono text-[10px] opacity-75 sm:inline">
                24/7
              </span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={!isGreen}
              onClick={() => handleLaneSwitch('amber')}
              className={`flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                !isGreen
                  ? 'bg-amber-500/15 text-amber-300'
                  : 'text-[#8E8E98] hover:text-[#F5F5F7]'
              }`}
            >
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              <span>{lanes.amber.tabLabel}</span>
              <span className="font-mono text-[10px] opacity-80">
                ({pendingCount})
              </span>
            </button>
          </div>
        </div>

        {/* Lane Body */}
        {isGreen ? (
          <div key="green" className="animate-axis-in divide-y divide-[#222227] px-6 py-2">
            {lanes.green.tasks.map((task) => (
              <div
                key={task.id}
                className="flex flex-wrap items-center justify-between gap-3 py-4"
              >
                <div>
                  <div className="text-sm font-medium text-[#F5F5F7]">
                    {task.name}
                  </div>
                  <p className="mt-0.5 text-xs text-[#8E8E98]">{task.detail}</p>
                </div>
                <span className="font-mono text-[11px] text-emerald-400">
                  Autónomo 24/7
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div key="amber" className="animate-axis-in px-6 py-2">
            <div className="divide-y divide-[#222227]">
              {lanes.amber.queue.map((item) => {
                const state = decisions[item.id] ?? 'pending';
                const isOptOut = item.id === 'a3';
                return (
                  <div
                    key={item.id}
                    className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-[11px] font-medium text-amber-400">
                          {item.type}
                        </span>
                        <span className="text-[#3F3F46]">·</span>
                        <span className="truncate text-sm font-medium text-[#F5F5F7]">
                          {item.target}
                        </span>
                      </div>
                      <p className="mt-0.5 text-xs text-[#8E8E98]">
                        {state === 'purged'
                          ? 'Eliminado físicamente de disco y memoria conforme a LFPDPPP.'
                          : state === 'approved'
                            ? 'Autorizado por operador humano y registrado en bitácora.'
                            : item.summary}
                      </p>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      {state === 'pending' ? (
                        isOptOut ? (
                          <button
                            type="button"
                            onClick={() => handleDecision(item.id, 'purged')}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3 py-1.5 text-xs font-medium text-amber-300 transition-colors hover:bg-amber-500/20"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            <span>Purga LFPDPPP</span>
                          </button>
                        ) : (
                          <>
                            <button
                              type="button"
                              onClick={() => handleDecision(item.id, 'approved')}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F5F5F7] px-3 py-1.5 text-xs font-semibold text-[#0C0C0E] transition-colors hover:bg-white"
                            >
                              <Check className="h-3.5 w-3.5" />
                              <span>Autorizar</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDecision(item.id, 'purged')}
                              className="rounded-lg border border-[#2C2C32] px-2.5 py-1.5 text-xs text-[#8E8E98] transition-colors hover:text-[#F5F5F7]"
                            >
                              Descartar
                            </button>
                          </>
                        )
                      ) : (
                        <span
                          className={`font-mono text-xs font-medium ${
                            state === 'approved'
                              ? 'text-emerald-400'
                              : 'text-[#7A7A85]'
                          }`}
                        >
                          {state === 'approved' ? 'Autorizado' : 'Purgado'}
                        </span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {hasDecisions && (
              <div className="flex justify-end border-t border-[#222227] py-3">
                <button
                  type="button"
                  onClick={() => setDecisions({})}
                  className="inline-flex items-center gap-1.5 text-xs text-[#8E8E98] hover:text-[#F5F5F7]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reiniciar ejemplo</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
