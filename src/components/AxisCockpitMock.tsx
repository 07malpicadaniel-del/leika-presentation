import { useState } from 'react';
import {
  ArrowRight,
  Brain,
  FolderGit2,
  Megaphone,
  MonitorSmartphone,
} from 'lucide-react';
import {
  AXIS_CONTENT,
  type AxisModuleId,
  type SectionId,
  type TelemetryModule,
  type TelemetryTone,
} from '../data/content';

interface AxisCockpitMockProps {
  onNavigateSection: (sectionId: SectionId) => void;
  onEmitEvent: (
    module: TelemetryModule,
    message: string,
    latency: string,
    tone?: TelemetryTone
  ) => void;
}

const MODULE_ICONS: Record<AxisModuleId, typeof FolderGit2> = {
  workspace: FolderGit2,
  bob: Brain,
  aurora: Megaphone,
  molex: MonitorSmartphone,
};

function ModuleVisualSchematic({ moduleId }: { moduleId: AxisModuleId }) {
  if (moduleId === 'workspace') {
    return (
      <svg
        viewBox="0 0 560 112"
        className="h-auto w-full"
        role="img"
        aria-label="Comparación visual: antes múltiples pestañas dispersas versus una sola cabina AXIS con 26 repositorios"
      >
        {/* Before: scattered tabs */}
        <text x="16" y="18" fill="#7A7A85" fontSize="10" fontFamily="JetBrains Mono, monospace">
          ANTES · HERRAMIENTAS DISPERSAS
        </text>
        {[
          { x: 16, y: 30, w: 62, label: 'Git Web' },
          { x: 86, y: 30, w: 62, label: 'Chat IA' },
          { x: 156, y: 30, w: 62, label: 'CRM' },
          { x: 16, y: 66, w: 62, label: 'Métricas' },
          { x: 86, y: 66, w: 62, label: 'SSH' },
          { x: 156, y: 66, w: 62, label: 'Docs' },
        ].map((box) => (
          <g key={box.label} transform={`translate(${box.x}, ${box.y})`}>
            <rect width={box.w} height="28" rx="6" fill="#141417" stroke="#2C2C32" strokeDasharray="3 3" />
            <text x={box.w / 2} y="18" textAnchor="middle" fill="#7A7A85" fontSize="10" fontFamily="Inter, sans-serif">
              {box.label}
            </text>
          </g>
        ))}

        {/* Arrow */}
        <line x1="240" y1="62" x2="288" y2="62" stroke="#52525B" strokeWidth="1.5" />
        <polygon points="288,57 297,62 288,67" fill="#A1A1AA" />

        {/* After: unified AXIS */}
        <text x="316" y="18" fill="#F5F5F7" fontSize="10" fontFamily="JetBrains Mono, monospace">
          CON AXIS · 1 SOLA CABINA LOCAL
        </text>
        <rect x="316" y="28" width="228" height="68" rx="10" fill="#18181D" stroke="#F5F5F7" strokeWidth="1.25" />
        <text x="334" y="54" fill="#F5F5F7" fontSize="13" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
          26 repositorios sincronizados
        </text>
        <text x="334" y="75" fill="#A1A1AA" fontSize="11" fontFamily="Inter, sans-serif">
          Git + BOB + AURORA + MOLEX en vivo
        </text>
      </svg>
    );
  }

  if (moduleId === 'bob') {
    return (
      <svg
        viewBox="0 0 560 112"
        className="h-auto w-full"
        role="img"
        aria-label="Diagrama de 3 islas corticales aisladas en BOB: Código, Ventas y Reglas Base"
      >
        <text x="16" y="18" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
          ISLAS DE CONOCIMIENTO AISLADAS EN HARDWARE PROPIO
        </text>
        {[
          { x: 16, title: 'Isla: Código', sub: '26 repos · arquitectura' },
          { x: 198, title: 'Isla: Ventas', sub: 'Oferta · clientes' },
          { x: 380, title: 'Isla: Reglas Base', sub: 'Políticas · límites' },
        ].map((island) => (
          <g key={island.title} transform={`translate(${island.x}, 32)`}>
            <rect width="164" height="64" rx="10" fill="#18181D" stroke="#3A3A44" strokeWidth="1.25" />
            <text x="16" y="28" fill="#F5F5F7" fontSize="12.5" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
              {island.title}
            </text>
            <text x="16" y="47" fill="#8E8E98" fontSize="10.5" fontFamily="Inter, sans-serif">
              {island.sub}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  if (moduleId === 'aurora') {
    return (
      <svg
        viewBox="0 0 560 112"
        className="h-auto w-full"
        role="img"
        aria-label="Flujo de doble carril de AURORA: Carril Verde 24/7 pasa por filtro humano Carril Ámbar antes de salir"
      >
        <text x="16" y="18" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
          FLUJO COMERCIAL CON CONTROL HUMANO OBLIGATORIO
        </text>
        <rect x="16" y="34" width="168" height="58" rx="10" fill="#141E18" stroke="#22C55E" strokeWidth="1.2" />
        <text x="32" y="58" fill="#F5F5F7" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Carril Verde (24/7)
        </text>
        <text x="32" y="76" fill="#86EFAC" fontSize="10.5" fontFamily="Inter, sans-serif">
          Investiga y crea borradores
        </text>

        <line x1="184" y1="63" x2="216" y2="63" stroke="#52525B" strokeWidth="1.5" />
        <polygon points="216,58 224,63 216,68" fill="#A1A1AA" />

        <rect x="226" y="34" width="168" height="58" rx="10" fill="#1F1A10" stroke="#F59E0B" strokeWidth="1.2" />
        <text x="242" y="58" fill="#F5F5F7" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Carril Ámbar (5 min)
        </text>
        <text x="242" y="76" fill="#FDE68A" fontSize="10.5" fontFamily="Inter, sans-serif">
          Tú apruebas con 1 clic
        </text>

        <line x1="394" y1="63" x2="426" y2="63" stroke="#52525B" strokeWidth="1.5" />
        <polygon points="426,58 434,63 426,68" fill="#A1A1AA" />

        <rect x="436" y="34" width="108" height="58" rx="10" fill="#18181D" stroke="#3A3A44" strokeWidth="1.2" />
        <text x="490" y="58" textAnchor="middle" fill="#F5F5F7" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
          Exterior
        </text>
        <text x="490" y="76" textAnchor="middle" fill="#8E8E98" fontSize="10.5" fontFamily="Inter, sans-serif">
          LFPDPPP OK
        </text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 560 112"
      className="h-auto w-full"
      role="img"
      aria-label="Esquema simple de MOLEX conectando móvil o laptop ligera con tu estación base local"
    >
      <text x="16" y="18" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
        CONEXIÓN DIRECTA CON TU EQUIPO SIN RENTAR SERVIDORES
      </text>
      <rect x="16" y="34" width="166" height="58" rx="10" fill="#18181D" stroke="#3A3A44" strokeWidth="1.2" />
      <text x="99" y="58" textAnchor="middle" fill="#F5F5F7" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Móvil / Laptop
      </text>
      <text x="99" y="76" textAnchor="middle" fill="#8E8E98" fontSize="10.5" fontFamily="Inter, sans-serif">
        0 MB sensibles en disco
      </text>

      <line x1="184" y1="63" x2="366" y2="63" stroke="#F5F5F7" strokeWidth="1.5" className="animate-dash-flow" />
      <rect x="214" y="48" width="124" height="30" rx="6" fill="#0F0F12" stroke="#2C2C32" />
      <text x="276" y="67" textAnchor="middle" fill="#D4D4D8" fontSize="10" fontFamily="JetBrains Mono, monospace">
        WoL · SSH · H.264
      </text>

      <rect x="368" y="34" width="176" height="58" rx="10" fill="#18181D" stroke="#F5F5F7" strokeWidth="1.2" />
      <text x="456" y="58" textAnchor="middle" fill="#F5F5F7" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
        Estación Base Local
      </text>
      <text x="456" y="76" textAnchor="middle" fill="#A1A1AA" fontSize="10.5" fontFamily="Inter, sans-serif">
        AXIS + BOB + AURORA
      </text>
    </svg>
  );
}

export function AxisCockpitMock({
  onNavigateSection,
  onEmitEvent,
}: AxisCockpitMockProps) {
  const [selectedId, setSelectedId] = useState<AxisModuleId>('workspace');
  const activeModule =
    AXIS_CONTENT.modules.find((m) => m.id === selectedId) ?? AXIS_CONTENT.modules[0];

  const handleSelectModule = (modId: AxisModuleId) => {
    setSelectedId(modId);
    const mod = AXIS_CONTENT.modules.find((m) => m.id === modId);
    if (mod) {
      const targetModule: TelemetryModule =
        modId === 'workspace' ? 'AXIS' : (modId.toUpperCase() as TelemetryModule);
      onEmitEvent(
        targetModule,
        `AXIS enfocado en ${mod.sidebarTitle}`,
        mod.sidebarSubtitle,
        'info'
      );
    }
  };

  return (
    <div className="leika-card overflow-hidden rounded-2xl">
      {/* Minimal Desktop Window Title Bar */}
      <div className="flex items-center justify-between border-b border-[#222227] bg-[#0F0F12] px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#2C2C32]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2C2C32]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#2C2C32]" />
          </div>
          <span className="font-mono text-xs text-[#A1A1AA]">
            {AXIS_CONTENT.windowTitle}
          </span>
        </div>
        <span className="font-mono text-[11px] text-[#7A7A85]">
          {activeModule.headlineMetric}
        </span>
      </div>

      {/* Clean 2-Column Cockpit */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        {/* Left Navigation Rail */}
        <aside
          aria-label="Módulos en AXIS"
          className="border-b border-[#222227] bg-[#101013] p-3 lg:col-span-4 lg:border-r lg:border-b-0"
        >
          <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
            {AXIS_CONTENT.modules.map((mod) => {
              const Icon = MODULE_ICONS[mod.id];
              const isSelected = mod.id === selectedId;
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelectModule(mod.id)}
                  className={`flex items-center gap-3 rounded-xl px-3.5 py-3 text-left transition-colors ${
                    isSelected
                      ? 'bg-[#1D1D22] text-[#F5F5F7]'
                      : 'text-[#8E8E98] hover:bg-[#16161B] hover:text-[#E4E4E7]'
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? 'text-[#F5F5F7]' : 'text-[#6E6E78]'
                    }`}
                  />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-semibold">
                      {mod.sidebarTitle}
                    </div>
                    <div className="truncate text-xs text-[#7A7A85]">
                      {mod.sidebarSubtitle}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Right Clean Stage: 1 Visual Graphic + 2 Concise Columns + Action */}
        <div
          key={activeModule.id}
          className="animate-axis-in flex flex-col justify-between p-6 lg:col-span-8"
        >
          <div>
            {/* Simple Visual Graphic */}
            <div className="leika-inset rounded-xl p-4">
              <ModuleVisualSchematic moduleId={activeModule.id} />
            </div>

            {/* Concise Before vs Solution */}
            <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <div className="font-mono text-[11px] tracking-wider text-[#7A7A85] uppercase">
                  El problema hoy
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#A1A1AA]">
                  {activeModule.painShort}
                </p>
              </div>
              <div className="border-t border-[#222227] pt-4 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6">
                <div className="font-mono text-[11px] tracking-wider text-[#F5F5F7] uppercase">
                  Cómo lo resuelve LEIKA
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#E4E4E7]">
                  {activeModule.solutionShort}
                </p>
              </div>
            </div>
          </div>

          {/* Clean Footer: Inter-module links + Deep Dive CTA */}
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#222227] pt-4">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#7A7A85]">
              <span>Conecta con:</span>
              {activeModule.connectedTo.map((target) => (
                <button
                  key={target.id}
                  type="button"
                  onClick={() => handleSelectModule(target.id)}
                  className="rounded-md border border-[#26262B] bg-[#0F0F12] px-2.5 py-1 font-mono text-[11px] text-[#D4D4D8] transition-colors hover:border-[#4A4A54] hover:text-white"
                >
                  {target.name}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => onNavigateSection(activeModule.deepDiveSection)}
              className="inline-flex items-center gap-2 rounded-lg bg-[#F5F5F7] px-4 py-2 text-xs font-semibold text-[#0C0C0E] transition-colors hover:bg-white"
            >
              <span>{activeModule.deepDiveLabel}</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
