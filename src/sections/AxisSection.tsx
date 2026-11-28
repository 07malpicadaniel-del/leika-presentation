import { AxisCockpitMock } from '../components/AxisCockpitMock';
import {
  AXIS_CONTENT,
  type SectionId,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

interface AxisSectionProps {
  onNavigateSection: (sectionId: SectionId) => void;
  onEmitEvent: (
    module: TelemetryModule,
    message: string,
    latency: string,
    tone?: TelemetryTone
  ) => void;
}

export function AxisSection({ onNavigateSection, onEmitEvent }: AxisSectionProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-5 py-6 sm:px-8 lg:py-8">
      <div className="max-w-3xl">
        <p className="font-mono text-xs tracking-[0.14em] text-[#8E8E98] uppercase">
          {AXIS_CONTENT.eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#F5F5F7] sm:text-3xl">
          {AXIS_CONTENT.title}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
          {AXIS_CONTENT.subtitle}
        </p>
      </div>

      <div className="mt-6">
        <AxisCockpitMock
          onNavigateSection={onNavigateSection}
          onEmitEvent={onEmitEvent}
        />
      </div>
    </div>
  );
}
