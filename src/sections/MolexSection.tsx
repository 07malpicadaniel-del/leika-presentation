import { MolexBridge } from '../components/MolexBridge';
import {
  MOLEX_CONTENT,
  SITE_META,
  type MolexScenarioId,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

interface MolexSectionProps {
  selectedScenario: MolexScenarioId;
  onSelectScenario: (id: MolexScenarioId) => void;
  handshakeTrigger: number;
  onEmitEvent: (
    module: TelemetryModule,
    message: string,
    latency: string,
    tone?: TelemetryTone
  ) => void;
}

export function MolexSection({
  selectedScenario,
  onSelectScenario,
  handshakeTrigger,
  onEmitEvent,
}: MolexSectionProps) {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      {/* Header */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-0.5 font-mono text-[10px] tracking-[0.14em] text-cyan-300">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            {MOLEX_CONTENT.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {MOLEX_CONTENT.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {MOLEX_CONTENT.solutionText}
          </p>
        </div>

        <div className="leika-panel rounded-xl p-3.5 lg:col-span-5">
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-cyan-300 uppercase">
            Necesidad empresarial
          </span>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {MOLEX_CONTENT.needText}
          </p>
        </div>
      </div>

      {/* Interactive Device Scenario Selector + SVG Bridge */}
      <div className="mt-5">
        <MolexBridge
          selectedId={selectedScenario}
          onSelectScenario={onSelectScenario}
          handshakeTrigger={handshakeTrigger}
          onEmitEvent={onEmitEvent}
        />
      </div>

      {/* Clean Closing Footer Line */}
      <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-slate-400/15 pt-4 font-mono text-[11px] text-slate-400">
        <span>{SITE_META.footerLine}</span>
        <span>LOCAL-FIRST · ZERO-KNOWLEDGE · HUMAN-IN-THE-LOOP</span>
      </footer>
    </div>
  );
}
