import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Laptop, Play, Server, Smartphone } from 'lucide-react';
import {
  MOLEX_CONTENT,
  type MolexScenarioId,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

const SCENARIO_ICONS: Record<MolexScenarioId, typeof Smartphone> = {
  android: Smartphone,
  laptop: Laptop,
  workstation: Server,
};

interface MolexBridgeProps {
  selectedId: MolexScenarioId;
  onSelectScenario: (id: MolexScenarioId) => void;
  handshakeTrigger: number;
  onEmitEvent: (
    module: TelemetryModule,
    message: string,
    latency: string,
    tone?: TelemetryTone
  ) => void;
}

function ClientDeviceGlyph({ id }: { id: MolexScenarioId }) {
  if (id === 'android') {
    return (
      <g transform="translate(88, 34)">
        <rect x="0" y="0" width="32" height="54" rx="6" fill="none" stroke="#F5F5F7" strokeWidth="1.5" />
        <line x1="12" y1="47" x2="20" y2="47" stroke="#7A7A85" strokeWidth="1.5" strokeLinecap="round" />
      </g>
    );
  }
  if (id === 'laptop') {
    return (
      <g transform="translate(72, 40)">
        <rect x="6" y="0" width="52" height="34" rx="4" fill="none" stroke="#F5F5F7" strokeWidth="1.5" />
        <line x1="0" y1="39" x2="64" y2="39" stroke="#F5F5F7" strokeWidth="2" strokeLinecap="round" />
      </g>
    );
  }
  return (
    <g transform="translate(82, 34)">
      <rect x="0" y="0" width="44" height="52" rx="5" fill="none" stroke="#F5F5F7" strokeWidth="1.5" />
      <line x1="9" y1="14" x2="35" y2="14" stroke="#7A7A85" strokeWidth="1.5" />
      <line x1="9" y1="24" x2="35" y2="24" stroke="#7A7A85" strokeWidth="1.5" />
      <circle cx="32" cy="40" r="2.5" fill="#22C55E" />
    </g>
  );
}

export function MolexBridge({
  selectedId,
  onSelectScenario,
  handshakeTrigger,
  onEmitEvent,
}: MolexBridgeProps) {
  const [handshakeStage, setHandshakeStage] = useState<number>(-1);
  const timersRef = useRef<number[]>([]);

  const scenario =
    MOLEX_CONTENT.scenarios.find((s) => s.id === selectedId) ??
    MOLEX_CONTENT.scenarios[0];

  const isLocalDirect = scenario.id === 'workstation';

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
  }, []);

  const runHandshake = useCallback(
    (targetScenarioId: MolexScenarioId) => {
      clearTimers();
      const target =
        MOLEX_CONTENT.scenarios.find((s) => s.id === targetScenarioId) ??
        MOLEX_CONTENT.scenarios[0];

      setHandshakeStage(0);
      onEmitEvent(
        'MOLEX',
        `${target.deviceTitle}: ${target.protocolSteps[0].label}`,
        targetScenarioId === 'workstation' ? '0 ms' : 'WoL',
        'info'
      );

      const t1 = window.setTimeout(() => {
        setHandshakeStage(1);
        onEmitEvent(
          'MOLEX',
          `${target.deviceTitle}: ${target.protocolSteps[1].label} OK`,
          targetScenarioId === 'workstation' ? '0 ms' : 'SSH',
          'info'
        );
      }, 500);

      const t2 = window.setTimeout(() => {
        setHandshakeStage(2);
        onEmitEvent(
          'MOLEX',
          `${target.deviceTitle}: ${target.protocolSteps[2].label}`,
          '60 FPS',
          'success'
        );
      }, 1050);

      const t3 = window.setTimeout(() => {
        setHandshakeStage(3);
      }, 1600);

      timersRef.current = [t1, t2, t3];
    },
    [clearTimers, onEmitEvent]
  );

  const lastTriggerRef = useRef(handshakeTrigger);
  useEffect(() => {
    if (handshakeTrigger > lastTriggerRef.current) {
      lastTriggerRef.current = handshakeTrigger;
      runHandshake(selectedId);
    }
  }, [handshakeTrigger, selectedId, runHandshake]);

  useEffect(() => clearTimers, [clearTimers]);

  const handleSelect = (id: MolexScenarioId) => {
    clearTimers();
    setHandshakeStage(-1);
    onSelectScenario(id);
    const next = MOLEX_CONTENT.scenarios.find((s) => s.id === id);
    if (next) {
      onEmitEvent('MOLEX', `Escenario: ${next.label}`, id === 'workstation' ? '0 ms' : 'H.264', 'info');
    }
  };

  return (
    <div className="space-y-4">
      {/* Top Controls: 3 Simple Tabs + Test Connection Button */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Escenario MOLEX"
          className="flex flex-wrap items-center gap-1 rounded-lg border border-[#26262B] bg-[#141417] p-1"
        >
          {MOLEX_CONTENT.scenarios.map((item) => {
            const Icon = SCENARIO_ICONS[item.id];
            const isSelected = item.id === selectedId;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleSelect(item.id)}
                className={`inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  isSelected
                    ? 'bg-[#F5F5F7] text-[#0C0C0E]'
                    : 'text-[#8E8E98] hover:text-[#F5F5F7]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => runHandshake(scenario.id)}
          className="inline-flex items-center gap-2 rounded-lg border border-[#2C2C32] bg-[#141417] px-3.5 py-2 text-xs font-medium text-[#F5F5F7] transition-colors hover:border-[#4A4A54]"
        >
          {handshakeStage === 3 ? (
            <Check className="h-3.5 w-3.5 text-emerald-400" />
          ) : (
            <Play className="h-3 w-3 fill-current" />
          )}
          <span>
            {handshakeStage === 3
              ? 'Conexión verificada'
              : isLocalDirect
                ? 'Verificar bus local'
                : 'Probar conexión'}
          </span>
        </button>
      </div>

      {/* Main Clean Visual Diagram Card */}
      <div key={scenario.id} className="animate-axis-in leika-card overflow-hidden rounded-2xl">
        {/* Clean Minimal SVG Schematic */}
        <div className="border-b border-[#222227] bg-[#0F0F12] px-5 py-6">
          <svg
            viewBox="0 0 900 206"
            className="h-auto w-full"
            role="img"
            aria-label={`Diagrama de conexión MOLEX para ${scenario.label}`}
          >
            {/* Clean orthogonal connection conduits */}
            <path
              d="M 222 103 L 280 103 M 280 42 L 280 164 M 280 42 L 320 42 M 280 103 L 320 103 M 280 164 L 320 164"
              fill="none"
              stroke="#34343C"
              strokeWidth="1.5"
            />
            <path
              d="M 580 42 L 620 42 M 580 103 L 620 103 M 580 164 L 620 164 M 620 42 L 620 164 M 620 103 L 678 103"
              fill="none"
              stroke="#34343C"
              strokeWidth="1.5"
            />
            <line
              x1="222"
              y1="103"
              x2="320"
              y2="103"
              stroke={handshakeStage >= 0 ? '#22C55E' : '#F5F5F7'}
              strokeWidth="1.5"
              className="animate-dash-flow"
            />
            <line
              x1="580"
              y1="103"
              x2="678"
              y2="103"
              stroke={handshakeStage >= 2 ? '#22C55E' : '#F5F5F7'}
              strokeWidth="1.5"
              className={isLocalDirect ? 'animate-dash-flow' : 'animate-dash-flow-reverse'}
            />

            {/* Left Node: Minimal Device Icon + Label */}
            <g transform="translate(14, 18)">
              <rect
                x="0"
                y="0"
                width="208"
                height="170"
                rx="14"
                fill="#141417"
                stroke="#2E2E36"
                strokeWidth="1.25"
              />
              <ClientDeviceGlyph id={scenario.id} />
              <text
                x="104"
                y="124"
                textAnchor="middle"
                fill="#F5F5F7"
                fontSize="14"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {scenario.deviceTitle}
              </text>
              <text
                x="104"
                y="146"
                textAnchor="middle"
                fill={handshakeStage === 3 ? '#22C55E' : '#8E8E98'}
                fontSize="11"
                fontFamily="JetBrains Mono, monospace"
              >
                {handshakeStage === 3
                  ? 'CONECTADO · 60 FPS'
                  : isLocalDirect
                    ? '0 ms · Bus nativo'
                    : '0 MB en disco local'}
              </text>
            </g>

            {/* Center 3 Clean Steps */}
            {scenario.protocolSteps.map((step, index) => {
              const yPos = index === 0 ? 18 : index === 1 ? 79 : 140;
              const isHighlighted = handshakeStage === index || handshakeStage === 3;
              const isDone = handshakeStage > index;
              return (
                <g key={step.label} transform={`translate(320, ${yPos})`}>
                  <rect
                    x="0"
                    y="0"
                    width="260"
                    height="48"
                    rx="10"
                    fill="#141417"
                    stroke={isHighlighted ? '#22C55E' : '#2C2C32'}
                    strokeWidth={isHighlighted ? '1.5' : '1'}
                  />
                  <text
                    x="18"
                    y="21"
                    fill="#F5F5F7"
                    fontSize="12"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, sans-serif"
                  >
                    {step.label}
                  </text>
                  <text
                    x="18"
                    y="37"
                    fill="#8E8E98"
                    fontSize="10.5"
                    fontFamily="Inter, sans-serif"
                  >
                    {step.shortDetail}
                  </text>
                  {isDone && (
                    <text
                      x="244"
                      y="28"
                      textAnchor="end"
                      fill="#22C55E"
                      fontSize="11"
                      fontWeight="600"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      OK
                    </text>
                  )}
                </g>
              );
            })}

            {/* Right Node: Local Host Station */}
            <g transform="translate(678, 18)">
              <rect
                x="0"
                y="0"
                width="208"
                height="170"
                rx="14"
                fill="#141417"
                stroke={handshakeStage === 3 ? '#22C55E' : '#F5F5F7'}
                strokeWidth="1.25"
              />
              <text
                x="104"
                y="34"
                textAnchor="middle"
                fill="#F5F5F7"
                fontSize="14"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                {MOLEX_CONTENT.hostStation.name}
              </text>
              <text
                x="104"
                y="54"
                textAnchor="middle"
                fill="#8E8E98"
                fontSize="10.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {MOLEX_CONTENT.hostStation.hardware}
              </text>

              {MOLEX_CONTENT.hostStation.hostedModules.map((mod, idx) => {
                const col = idx % 2;
                const row = Math.floor(idx / 2);
                const x = 18 + col * 90;
                const y = 76 + row * 38;
                return (
                  <g key={mod} transform={`translate(${x}, ${y})`}>
                    <rect
                      x="0"
                      y="0"
                      width="82"
                      height="28"
                      rx="6"
                      fill="#0F0F12"
                      stroke="#2C2C32"
                    />
                    <text
                      x="41"
                      y="18"
                      textAnchor="middle"
                      fill="#D4D4D8"
                      fontSize="10.5"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {mod}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Clean Summary + 3 Concise Bullets */}
        <div className="grid grid-cols-1 gap-6 p-6 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="text-sm leading-relaxed text-[#D4D4D8]">
              {scenario.summary}
            </p>
            <p className="mt-3 font-mono text-xs text-[#7A7A85]">
              {scenario.connectionType}
            </p>
          </div>

          <ul className="space-y-2 lg:col-span-6">
            {scenario.capabilities.map((cap) => (
              <li
                key={cap}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-[#A1A1AA]"
              >
                <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                <span>{cap}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
