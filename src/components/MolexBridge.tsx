import { useCallback, useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Laptop,
  Radio,
  Server,
  Smartphone,
} from 'lucide-react';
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

export function MolexBridge({
  selectedId,
  onSelectScenario,
  handshakeTrigger,
  onEmitEvent,
}: MolexBridgeProps) {
  // -1 = idle, 0/1/2 = active step highlighting during live handshake, 3 = locked/connected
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
        `${target.deviceTitle}: ${target.protocolSteps[0].label} enviado al nodo local`,
        targetScenarioId === 'workstation' ? '0.0 ms' : 'WoL PKT',
        'info'
      );

      const t1 = window.setTimeout(() => {
        setHandshakeStage(1);
        onEmitEvent(
          'MOLEX',
          `${target.deviceTitle}: ${target.protocolSteps[1].label} autenticado`,
          targetScenarioId === 'workstation' ? '0.0 ms' : 'SSH OK',
          'info'
        );
      }, 550);

      const t2 = window.setTimeout(() => {
        setHandshakeStage(2);
        onEmitEvent(
          'MOLEX',
          `${target.deviceTitle}: ${target.protocolSteps[2].label} sincronizado`,
          '60 FPS HW',
          'success'
        );
      }, 1150);

      const t3 = window.setTimeout(() => {
        setHandshakeStage(3);
      }, 1750);

      timersRef.current = [t1, t2, t3];
    },
    [clearTimers, onEmitEvent]
  );

  // Trigger live handshake when invoked via ⌘K Command Palette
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
      onEmitEvent(
        'MOLEX',
        `Escenario seleccionado: ${next.label} (${next.shortTag})`,
        id === 'workstation' ? '0.0 ms' : 'H.264 HW',
        'info'
      );
    }
  };

  return (
    <div className="space-y-4">
      {/* 3 Interactive Device / Scenario Selectors */}
      <div
        role="tablist"
        aria-label="Selector de escenario remoto MOLEX"
        className="grid grid-cols-1 gap-3 md:grid-cols-3"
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
              className={`flex items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                isSelected
                  ? 'border-cyan-400/55 bg-gradient-to-b from-cyan-500/15 to-[#101420] shadow-[0_0_28px_-12px_rgba(34,211,238,0.6)]'
                  : 'border-slate-400/14 bg-[#0D0F18]/90 hover:border-slate-400/30 hover:bg-[#121624]'
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-colors ${
                  isSelected
                    ? 'border-cyan-400/50 bg-cyan-400/20 text-cyan-300'
                    : 'border-slate-400/15 bg-[#080A10] text-slate-400'
                }`}
              >
                <Icon className="h-4.5 w-4.5" />
              </div>
              <div className="min-w-0">
                <span className="block font-mono text-[10px] tracking-wider text-cyan-300/80 uppercase">
                  {item.shortTag}
                </span>
                <span className="mt-0.5 block text-sm font-bold text-white">
                  {item.label}
                </span>
                <span className="mt-1 block text-xs text-slate-400">
                  {item.deviceSubtitle}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Main SVG Connection Diagram + Scenario Details */}
      <div
        key={scenario.id}
        className="animate-axis-in leika-surface overflow-hidden rounded-2xl"
      >
        {/* Top Connection Banner + Interactive Live Handshake Button */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-400/12 bg-[#090B12] px-5 py-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-slate-200">
              {scenario.connectionType}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/35 bg-cyan-500/12 px-2.5 py-0.5 font-mono text-[10px] font-medium text-cyan-300">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              {handshakeStage === 3
                ? 'SESIÓN ACTIVA · 60 FPS'
                : handshakeStage >= 0
                  ? `VERIFICANDO PASO 0${handshakeStage + 1} / 03`
                  : isLocalDirect
                    ? 'BUS NATIVO ACTIVO'
                    : 'ENLACE CIFRADO ACTIVO'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => runHandshake(scenario.id)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-cyan-500/15 px-3 py-1 font-mono text-[11px] font-semibold text-cyan-200 transition-colors hover:bg-cyan-500/25"
          >
            <Radio className="h-3.5 w-3.5" />
            <span>
              {isLocalDirect ? 'Verificar Bus Local' : 'Simular Handshake en Vivo'}
            </span>
          </button>
        </div>

        {/* Redesigned Spacious SVG Diagram — Zero Truncation */}
        <div className="border-b border-slate-400/12 bg-[#070910] px-4 py-5 sm:px-6">
          <svg
            viewBox="0 0 940 230"
            className="h-auto w-full"
            role="img"
            aria-label={`Diagrama de conexión MOLEX: ${scenario.label}`}
          >
            <defs>
              <linearGradient id="molexCyanLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
              <linearGradient id="molexReturnLine" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#22D3EE" />
              </linearGradient>
            </defs>

            {/* Subtle horizontal axis */}
            <line
              x1="226"
              y1="115"
              x2="700"
              y2="115"
              stroke="rgba(148,163,184,0.16)"
              strokeWidth="1"
            />

            {/* Animated Signal Conduits */}
            {!isLocalDirect ? (
              <>
                <path
                  d="M 228 84 C 295 84, 305 46, 345 46 L 595 46 C 635 46, 645 84, 702 84"
                  fill="none"
                  stroke={
                    handshakeStage === 0 || handshakeStage === 3
                      ? 'rgba(56,189,248,0.55)'
                      : 'rgba(56,189,248,0.22)'
                  }
                  strokeWidth={handshakeStage === 0 ? '2.5' : '1.5'}
                />
                <path
                  d="M 228 84 C 295 84, 305 46, 345 46 L 595 46 C 635 46, 645 84, 702 84"
                  fill="none"
                  stroke="url(#molexCyanLine)"
                  strokeWidth="1.75"
                  className="animate-dash-flow"
                />

                <line
                  x1="228"
                  y1="115"
                  x2="702"
                  y2="115"
                  stroke={
                    handshakeStage === 1 || handshakeStage === 3
                      ? 'rgba(34,211,238,0.55)'
                      : 'rgba(34,211,238,0.25)'
                  }
                  strokeWidth={handshakeStage === 1 ? '3' : '2'}
                />
                <line
                  x1="228"
                  y1="115"
                  x2="702"
                  y2="115"
                  stroke="#22D3EE"
                  strokeWidth="1.75"
                  className="animate-dash-flow"
                />

                <path
                  d="M 228 146 C 295 146, 305 184, 345 184 L 595 184 C 635 184, 645 146, 702 146"
                  fill="none"
                  stroke={
                    handshakeStage === 2 || handshakeStage === 3
                      ? 'rgba(52,211,153,0.6)'
                      : 'rgba(52,211,153,0.22)'
                  }
                  strokeWidth={handshakeStage === 2 ? '2.5' : '1.5'}
                />
                <path
                  d="M 228 146 C 295 146, 305 184, 345 184 L 595 184 C 635 184, 645 146, 702 146"
                  fill="none"
                  stroke="url(#molexReturnLine)"
                  strokeWidth="1.75"
                  className="animate-dash-flow-reverse"
                />
              </>
            ) : (
              <>
                <path
                  d="M 228 96 C 285 96, 295 44, 330 44 M 610 44 C 645 44, 655 96, 702 96"
                  fill="none"
                  stroke={
                    handshakeStage === 0 || handshakeStage === 3
                      ? 'rgba(52,211,153,0.7)'
                      : 'rgba(52,211,153,0.35)'
                  }
                  strokeWidth={handshakeStage === 0 ? '2.5' : '1.5'}
                />
                <line
                  x1="228"
                  y1="115"
                  x2="702"
                  y2="115"
                  stroke="rgba(52,211,153,0.28)"
                  strokeWidth="3"
                />
                <line
                  x1="228"
                  y1="115"
                  x2="702"
                  y2="115"
                  stroke="#34D399"
                  strokeWidth="2"
                  className="animate-dash-flow"
                />
                <path
                  d="M 228 134 C 285 134, 295 186, 330 186 M 610 186 C 645 186, 655 134, 702 134"
                  fill="none"
                  stroke={
                    handshakeStage === 2 || handshakeStage === 3
                      ? 'rgba(52,211,153,0.7)'
                      : 'rgba(52,211,153,0.35)'
                  }
                  strokeWidth={handshakeStage === 2 ? '2.5' : '1.5'}
                />
              </>
            )}

            {/* Left Node: Selected Device */}
            <g transform="translate(14, 42)">
              <rect
                x="0"
                y="0"
                width="214"
                height="146"
                rx="14"
                fill="#0E121E"
                stroke="#22D3EE"
                strokeWidth="1.25"
              />
              <text
                x="18"
                y="28"
                fill="#67E8F9"
                fontSize="10"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {isLocalDirect ? 'OPERADOR DIRECTO' : 'CLIENTE LIGERO'}
              </text>
              <text
                x="18"
                y="56"
                fill="#F8FAFC"
                fontSize="15"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              >
                {scenario.deviceTitle}
              </text>
              <text
                x="18"
                y="78"
                fill="#94A3B8"
                fontSize="11"
                fontFamily="Inter, sans-serif"
              >
                {isLocalDirect ? 'Ejecución física nativa' : '0 MB sensibles en disco'}
              </text>
              <rect
                x="18"
                y="98"
                width="178"
                height="28"
                rx="7"
                fill="#070910"
                stroke="rgba(34,211,238,0.35)"
              />
              <text
                x="107"
                y="116"
                textAnchor="middle"
                fill="#34D399"
                fontSize="10.5"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {handshakeStage === 3
                  ? 'CONEXIÓN VERIFICADA'
                  : isLocalDirect
                    ? 'LATENCIA BUS: 0 ms'
                    : 'VISOR H.264 + SSH'}
              </text>
            </g>

            {/* Center 3 Protocol Cards — Interactive Highlight during Handshake */}
            {scenario.protocolSteps.map((step, index) => {
              const yPos = index === 0 ? 18 : index === 1 ? 89 : 160;
              const isHighlighted =
                handshakeStage === index || handshakeStage === 3;
              const isDone = handshakeStage > index;
              return (
                <g key={step.label} transform={`translate(330, ${yPos})`}>
                  <rect
                    x="0"
                    y="0"
                    width="280"
                    height="52"
                    rx="11"
                    fill={isHighlighted ? '#131B2E' : '#101422'}
                    stroke={
                      isHighlighted
                        ? index === 2 || isDone
                          ? '#34D399'
                          : '#22D3EE'
                        : 'rgba(148,163,184,0.28)'
                    }
                    strokeWidth={isHighlighted ? '1.6' : '1'}
                  />
                  <circle
                    cx="18"
                    cy="26"
                    r={isHighlighted ? '4.5' : '3.5'}
                    fill={index === 2 || isDone ? '#34D399' : '#22D3EE'}
                  />
                  <text
                    x="32"
                    y="22"
                    fill="#F8FAFC"
                    fontSize="11.5"
                    fontWeight="600"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {step.label}
                  </text>
                  <text
                    x="32"
                    y="39"
                    fill={isHighlighted ? '#E2E8F0' : '#94A3B8'}
                    fontSize="10.5"
                    fontFamily="Inter, sans-serif"
                  >
                    {step.shortDetail}
                  </text>
                  {isDone && (
                    <text
                      x="264"
                      y="29"
                      textAnchor="end"
                      fill="#34D399"
                      fontSize="10"
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      OK
                    </text>
                  )}
                </g>
              );
            })}

            {/* Right Node: Sovereign Host Workstation */}
            <g transform="translate(702, 26)">
              <rect
                x="0"
                y="0"
                width="224"
                height="178"
                rx="14"
                fill="#0E121E"
                stroke="#34D399"
                strokeWidth={handshakeStage === 3 ? '2' : '1.25'}
              />
              <text
                x="18"
                y="26"
                fill="#34D399"
                fontSize="10"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                HARDWARE PROPIO · $0 NUBE
              </text>
              <text
                x="18"
                y="50"
                fill="#F8FAFC"
                fontSize="15"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, Inter, sans-serif"
              >
                {MOLEX_CONTENT.hostStation.name}
              </text>
              <text
                x="18"
                y="70"
                fill="#94A3B8"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {MOLEX_CONTENT.hostStation.hardware}
              </text>

              {MOLEX_CONTENT.hostStation.hostedModules.map((mod, idx) => {
                const col = idx % 2;
                const row = Math.floor(idx / 2);
                const x = 16 + col * 98;
                const y = 90 + row * 36;
                return (
                  <g key={mod} transform={`translate(${x}, ${y})`}>
                    <rect
                      x="0"
                      y="0"
                      width="90"
                      height="28"
                      rx="7"
                      fill="#070910"
                      stroke={
                        handshakeStage === 3
                          ? 'rgba(52,211,153,0.45)'
                          : 'rgba(148,163,184,0.22)'
                      }
                    />
                    <text
                      x="45"
                      y="17.5"
                      textAnchor="middle"
                      fill="#E2E8F0"
                      fontSize="10"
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

        {/* Bottom Details Grid */}
        <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="text-base font-bold text-white">{scenario.label}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              {scenario.summary}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
              {scenario.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className="leika-panel rounded-xl px-3.5 py-2.5"
                >
                  <div className="font-mono text-[10px] tracking-wider text-slate-400 uppercase">
                    {metric.label}
                  </div>
                  <div className="mt-1 font-mono text-xs font-semibold text-white">
                    {metric.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-400/12 bg-[#080A10] p-4 lg:col-span-5">
            <div className="font-mono text-[10px] tracking-wider text-cyan-300 uppercase">
              Qué ocurre en este escenario
            </div>
            <ul className="mt-3 space-y-2.5">
              {scenario.capabilities.map((cap) => (
                <li
                  key={cap}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-200"
                >
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-cyan-400" />
                  <span>{cap}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
