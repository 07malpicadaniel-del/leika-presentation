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
    <div className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8 lg:py-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs tracking-[0.14em] text-[#8E8E98] uppercase">
          {MOLEX_CONTENT.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
          {MOLEX_CONTENT.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
          {MOLEX_CONTENT.subtitle}
        </p>
      </div>

      <div className="mt-5">
        <MolexBridge
          selectedId={selectedScenario}
          onSelectScenario={onSelectScenario}
          handshakeTrigger={handshakeTrigger}
          onEmitEvent={onEmitEvent}
        />
      </div>

      <footer className="mt-6 flex flex-wrap items-center justify-between gap-2 border-t border-[#222227] pt-4 font-mono text-[11px] text-[#7A7A85]">
        <span>{SITE_META.footerLine}</span>
        <span>LOCAL-FIRST · PRIVACIDAD VERIFICABLE</span>
      </footer>
    </div>
  );
}
