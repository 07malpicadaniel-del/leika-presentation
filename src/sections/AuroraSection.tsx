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
    <div className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8 lg:py-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs tracking-[0.14em] text-[#8E8E98] uppercase">
          {AURORA_CONTENT.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
          {AURORA_CONTENT.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
          {AURORA_CONTENT.subtitle}
        </p>
      </div>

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
