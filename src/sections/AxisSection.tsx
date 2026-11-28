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
    <div className="mx-auto w-full max-w-7xl px-4 py-5 sm:px-6 lg:px-8 lg:py-6">
      {/* Section Header */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-500/10 px-3 py-0.5 font-mono text-[10px] tracking-[0.14em] text-sky-300">
            <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
            {AXIS_CONTENT.eyebrow}
          </span>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
            {AXIS_CONTENT.title}
          </h2>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {AXIS_CONTENT.summaryText}
          </p>
        </div>

        <div className="leika-panel rounded-xl p-3.5 lg:col-span-5">
          <span className="font-mono text-[10px] font-semibold tracking-[0.16em] text-sky-300 uppercase">
            {AXIS_CONTENT.needLabel}
          </span>
          <p className="mt-1 text-xs leading-relaxed text-slate-300">
            {AXIS_CONTENT.needText}
          </p>
        </div>
      </div>

      {/* Interactive AXIS Cockpit Simulator */}
      <div className="mt-4">
        <AxisCockpitMock
          onNavigateSection={onNavigateSection}
          onEmitEvent={onEmitEvent}
        />
      </div>
    </div>
  );
}
