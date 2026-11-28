// ============================================================================
// ECOSISTEMA LEIKA — Fuente única de verdad para copy, métricas y comandos
// ============================================================================

export type SectionId = 'hero' | 'axis' | 'bob' | 'aurora' | 'molex';

export interface SectionMeta {
  id: SectionId;
  index: string;
  navLabel: string;
  fullTitle: string;
}

export const SECTIONS: SectionMeta[] = [
  { id: 'hero', index: '01', navLabel: 'LEIKA', fullTitle: 'Ecosistema LEIKA' },
  { id: 'axis', index: '02', navLabel: 'AXIS', fullTitle: 'AXIS — Cabina Unificada' },
  { id: 'bob', index: '03', navLabel: 'BOB', fullTitle: 'BOB — Memoria y Benchmarks' },
  { id: 'aurora', index: '04', navLabel: 'AURORA', fullTitle: 'AURORA — Motor Comercial' },
  { id: 'molex', index: '05', navLabel: 'MOLEX', fullTitle: 'MOLEX — Puente Remoto' },
];

export const SITE_META = {
  brand: 'LEIKA',
  presentationModeLabel: 'Presentación',
  exploreModeLabel: 'Exploración',
  footerLine: 'Ecosistema LEIKA · AXIS · BOB · AURORA · MOLEX',
  hardwareBadge: 'Ryzen 9 7900 · RTX 5060 Ti 16 GB · $0 Nube',
  commandButtonLabel: 'Comandos',
  telemetryDrawerTitle: 'Actividad del sistema',
  telemetryDrawerSubtitle: 'Registro local en tiempo real',
};

export type TelemetryModule = 'LEIKA' | 'AXIS' | 'BOB' | 'AURORA' | 'MOLEX';
export type TelemetryTone = 'info' | 'success' | 'amber';

export interface TelemetryEvent {
  id: string;
  time: string;
  module: TelemetryModule;
  latency: string;
  message: string;
  tone: TelemetryTone;
}

export const INITIAL_TELEMETRY_EVENTS: Omit<TelemetryEvent, 'id' | 'time'>[] = [
  {
    module: 'AXIS',
    latency: '0.0 ms',
    message: '26 repositorios locales sincronizados',
    tone: 'info',
  },
  {
    module: 'BOB',
    latency: '1.38 μs',
    message: 'Memoria 4D lista · Escudo Quirón activo',
    tone: 'success',
  },
  {
    module: 'AURORA',
    latency: '24/7',
    message: 'Carril Verde activo · PiiFirewall + LFPDPPP',
    tone: 'success',
  },
  {
    module: 'MOLEX',
    latency: '60 FPS',
    message: 'Wake-on-LAN, SSH y video H.264 HW en espera',
    tone: 'info',
  },
];

export type CommandActionId =
  | 'nav-hero'
  | 'nav-axis'
  | 'nav-bob'
  | 'nav-aurora'
  | 'nav-molex'
  | 'bob-quiron-cloud'
  | 'bob-quiron-local'
  | 'bob-tech'
  | 'bob-exec'
  | 'aurora-amber'
  | 'aurora-green'
  | 'molex-handshake'
  | 'system-diagnostic'
  | 'toggle-mode'
  | 'toggle-telemetry';

export interface CommandPaletteItem {
  id: CommandActionId;
  group: 'Acciones en Vivo' | 'Navegación' | 'Interfaz';
  title: string;
  subtitle: string;
  moduleTag: TelemetryModule;
}

export const COMMAND_PALETTE_ITEMS: CommandPaletteItem[] = [
  {
    id: 'bob-quiron-cloud',
    group: 'Acciones en Vivo',
    title: 'Activar Escudo Quirón (Lo que ve la Nube)',
    subtitle: 'Oculta cliente, tarifa y ruta interna al instante',
    moduleTag: 'BOB',
  },
  {
    id: 'bob-quiron-local',
    group: 'Acciones en Vivo',
    title: 'Ver Dato Interno Local en Quirón',
    subtitle: 'Muestra los datos originales dentro de AXIS',
    moduleTag: 'BOB',
  },
  {
    id: 'bob-tech',
    group: 'Acciones en Vivo',
    title: 'Benchmarks de BOB: Vista Técnica',
    subtitle: 'Cifras reales en μs, KB y tasa de descarte',
    moduleTag: 'BOB',
  },
  {
    id: 'bob-exec',
    group: 'Acciones en Vivo',
    title: 'Benchmarks de BOB: Vista Ejecutiva',
    subtitle: 'Impacto de negocio frente a sistemas tradicionales',
    moduleTag: 'BOB',
  },
  {
    id: 'aurora-amber',
    group: 'Acciones en Vivo',
    title: 'Abrir Carril Ámbar (Revisión Humana)',
    subtitle: 'Cola de aprobación 5 min/día y purga LFPDPPP',
    moduleTag: 'AURORA',
  },
  {
    id: 'aurora-green',
    group: 'Acciones en Vivo',
    title: 'Abrir Carril Verde (Autónomo 24/7)',
    subtitle: 'Investigación pública y borradores locales',
    moduleTag: 'AURORA',
  },
  {
    id: 'molex-handshake',
    group: 'Acciones en Vivo',
    title: 'Probar conexión remota MOLEX',
    subtitle: 'Secuencia Wake-on-LAN → SSH → H.264 HW',
    moduleTag: 'MOLEX',
  },
  {
    id: 'system-diagnostic',
    group: 'Acciones en Vivo',
    title: 'Ejecutar diagnóstico del ecosistema',
    subtitle: 'Verifica AXIS, BOB, AURORA y MOLEX en vivo',
    moduleTag: 'LEIKA',
  },
  {
    id: 'nav-hero',
    group: 'Navegación',
    title: '01 · Portada LEIKA',
    subtitle: 'Resumen general del ecosistema',
    moduleTag: 'LEIKA',
  },
  {
    id: 'nav-axis',
    group: 'Navegación',
    title: '02 · AXIS',
    subtitle: 'Cabina nativa de escritorio',
    moduleTag: 'AXIS',
  },
  {
    id: 'nav-bob',
    group: 'Navegación',
    title: '03 · BOB',
    subtitle: 'Inteligencia privada y benchmarks',
    moduleTag: 'BOB',
  },
  {
    id: 'nav-aurora',
    group: 'Navegación',
    title: '04 · AURORA',
    subtitle: 'Motor comercial y cumplimiento',
    moduleTag: 'AURORA',
  },
  {
    id: 'nav-molex',
    group: 'Navegación',
    title: '05 · MOLEX',
    subtitle: 'Acceso remoto a hardware propio',
    moduleTag: 'MOLEX',
  },
  {
    id: 'toggle-telemetry',
    group: 'Interfaz',
    title: 'Mostrar / ocultar actividad del sistema',
    subtitle: 'Registro de eventos locales en vivo',
    moduleTag: 'LEIKA',
  },
  {
    id: 'toggle-mode',
    group: 'Interfaz',
    title: 'Cambiar Presentación / Exploración',
    subtitle: 'Alterna entre diapositivas y scroll continuo',
    moduleTag: 'LEIKA',
  },
];

// ============================================================================
// VISTA 1: PORTADA — ECOSISTEMA LEIKA
// ============================================================================

export const HERO_CONTENT = {
  eyebrow: '01 · Ecosistema LEIKA',
  titleMain: 'Tecnología soberana,',
  titleSub: 'de punta a punta.',
  subtitle:
    'IA privada, automatización comercial, acceso remoto y control de proyectos en tu propio hardware — sin depender de decenas de suscripciones en la nube.',
  primaryCta: 'Iniciar Presentación',
  secondaryCta: 'Explorar AXIS',
  anchorMetrics: [
    {
      value: '$0',
      label: 'En renta de nube',
      detail: 'Cómputo central en equipo propio.',
    },
    {
      value: '1.38 μs',
      label: 'Memoria instantánea',
      detail: 'Respuesta local en microsegundos.',
    },
    {
      value: '100%',
      label: 'Control humano',
      detail: 'Aprobación en cada decisión crítica.',
    },
  ],
  topologyNodes: [
    { id: 'axis' as SectionId, name: 'AXIS', role: 'Cabina central · 26 repos' },
    { id: 'bob' as SectionId, name: 'BOB', role: 'IA privada · 1.38 μs' },
    { id: 'aurora' as SectionId, name: 'AURORA', role: 'Comercial · Doble Carril' },
    { id: 'molex' as SectionId, name: 'MOLEX', role: 'Remoto · H.264 y SSH' },
  ],
};

// ============================================================================
// VISTA 2: EL NÚCLEO — AXIS
// ============================================================================

export type AxisModuleId = 'workspace' | 'bob' | 'aurora' | 'molex';

export interface AxisModuleItem {
  id: AxisModuleId;
  sidebarTitle: string;
  sidebarSubtitle: string;
  headlineMetric: string;
  painShort: string;
  solutionShort: string;
  connectedTo: { id: AxisModuleId; name: string }[];
  deepDiveSection: SectionId;
  deepDiveLabel: string;
}

export const AXIS_CONTENT = {
  eyebrow: '02 · El Núcleo',
  title: 'AXIS — Todo el ecosistema en una sola ventana',
  subtitle:
    'Reemplaza decenas de pestañas dispersas por una cabina local que reúne tus 26 repositorios Git, el cerebro de BOB, el motor AURORA y el puente MOLEX.',
  windowTitle: 'AXIS · Escritorio Local',
  modules: [
    {
      id: 'workspace',
      sidebarTitle: 'Workspace & Git',
      sidebarSubtitle: '26 repositorios locales',
      headlineMetric: '26 repos sincronizados · $0 / asiento',
      painShort:
        'Equipos saltando entre decenas de pestañas, ramas desincronizadas y costos crecientes por usuario.',
      solutionShort:
        'Un solo escritorio local con el estado vivo de los 26 repositorios y acceso directo a todo el ecosistema.',
      connectedTo: [
        { id: 'bob', name: 'BOB' },
        { id: 'aurora', name: 'AURORA' },
        { id: 'molex', name: 'MOLEX' },
      ],
      deepDiveSection: 'bob',
      deepDiveLabel: 'Ver BOB (IA Privada)',
    },
    {
      id: 'bob',
      sidebarTitle: 'BOB',
      sidebarSubtitle: 'Cerebro privado local',
      headlineMetric: '1.38 μs de respuesta · 0% fuga de datos',
      painShort:
        'Usar IA externa implica pagar por token, sufrir latencias altas o exponer propiedad intelectual.',
      solutionShort:
        'Memoria 4D en Rust con áreas aisladas por departamento y Escudo Quirón para proteger datos sensibles.',
      connectedTo: [
        { id: 'workspace', name: 'Workspace & Git' },
        { id: 'aurora', name: 'AURORA' },
        { id: 'molex', name: 'MOLEX' },
      ],
      deepDiveSection: 'bob',
      deepDiveLabel: 'Ver Benchmarks de BOB',
    },
    {
      id: 'aurora',
      sidebarTitle: 'AURORA',
      sidebarSubtitle: 'Motor comercial autónomo',
      headlineMetric: 'Autónomo 24/7 · Revisión 5 min/día',
      painShort:
        'Prospectar y crear material personalizado suele exigir equipos grandes, agencias y alto gasto en pauta.',
      solutionShort:
        'Prepara borradores, dossiers PDF y videos en Carril Verde; tú apruebas cada envío en 5 min/día en Carril Ámbar.',
      connectedTo: [
        { id: 'bob', name: 'BOB' },
        { id: 'workspace', name: 'Workspace & Git' },
        { id: 'molex', name: 'MOLEX' },
      ],
      deepDiveSection: 'aurora',
      deepDiveLabel: 'Ver Doble Carril de AURORA',
    },
    {
      id: 'molex',
      sidebarTitle: 'MOLEX',
      sidebarSubtitle: 'Acceso remoto propio',
      headlineMetric: 'Wake-on-LAN · SSH · Video H.264 HW',
      painShort:
        'Tener hardware propio ahorra miles en nube, pero normalmente obliga a estar frente al escritorio.',
      solutionShort:
        'Enciende tu estación a distancia y transmite el escritorio fluido por H.264 hacia tu celular o laptop ligera.',
      connectedTo: [
        { id: 'workspace', name: 'Workspace & Git' },
        { id: 'bob', name: 'BOB' },
        { id: 'aurora', name: 'AURORA' },
      ],
      deepDiveSection: 'molex',
      deepDiveLabel: 'Ver Puente MOLEX',
    },
  ] as AxisModuleItem[],
};

// ============================================================================
// VISTA 3: BOB — INTELIGENCIA PRIVADA Y BENCHMARKS
// ============================================================================

export interface QuironToken {
  id: string;
  category: string;
  localValue: string;
  cloudToken: string;
}

export interface BenchmarkMetricBar {
  labelExec: string;
  labelTech: string;
  baselineDisplay: string;
  bobDisplay: string;
  baselinePct: number;
  bobPct: number;
  lowerIsBetter: boolean;
}

export interface BobBenchmarkItem {
  id: string;
  number: string;
  shortLabel: string;
  shortStat: string;
  execTitle: string;
  techTitle: string;
  execDescription: string;
  techDescription: string;
  headlineImprovement: string;
  detailImprovement: string;
  baselineTechSummary: string;
  bobTechSummary: string;
  metrics: BenchmarkMetricBar[];
}

export const BOB_CONTENT = {
  eyebrow: '03 · Inteligencia Privada',
  title: 'BOB — Inteligencia privada en microsegundos',
  subtitle:
    'Conecta causas entre proyectos sin exponer tu información a terceros y supera por órdenes de magnitud a los sistemas actuales.',
  pillars: [
    {
      title: 'Memoria 4D',
      description: 'Conecta causas, dependencias y vigencia temporal entre proyectos.',
    },
    {
      title: 'Islas Aisladas',
      description: 'Separa Código, Ventas y Reglas Base sin mezclar datos.',
    },
    {
      title: 'Escudo Quirón',
      description: 'Ofusca datos confidenciales si se consulta un modelo externo.',
    },
  ],
  quiron: {
    title: 'Escudo de Privacidad Zero-Knowledge (Quirón)',
    subtitle: 'Compara lo que existe en tu equipo contra lo único que vería una nube externa.',
    localToggleLabel: 'Dato Interno (Local)',
    cloudToggleLabel: 'Lo que ve la Nube',
    rehydrationNote:
      'Cuando regresa la respuesta, Quirón restaura automáticamente los nombres reales solo dentro de tu equipo.',
    segments: [
      { type: 'text' as const, value: 'Evaluar propuesta para ' },
      { type: 'token' as const, tokenId: 'client' },
      { type: 'text' as const, value: ' sobre ' },
      { type: 'token' as const, tokenId: 'project' },
      { type: 'text' as const, value: ' con tarifa anual de ' },
      { type: 'token' as const, tokenId: 'rate' },
      { type: 'text' as const, value: ' en ' },
      { type: 'token' as const, tokenId: 'path' },
      { type: 'text' as const, value: '.' },
    ],
    tokens: [
      {
        id: 'client',
        category: 'Cliente',
        localValue: 'Grupo Industrial Norte S.A.',
        cloudToken: 'Entity_Alpha',
      },
      {
        id: 'project',
        category: 'Proyecto',
        localValue: 'Migración ERP Monterrey',
        cloudToken: 'Symbol_Node_01',
      },
      {
        id: 'rate',
        category: 'Tarifa',
        localValue: '$148,000 USD / año',
        cloudToken: 'Metric_Val_04',
      },
      {
        id: 'path',
        category: 'Archivo interno',
        localValue: '/repos/finanzas/pricing.rs',
        cloudToken: 'Vault_Path_9F',
      },
    ] as QuironToken[],
  },
  benchmarks: {
    hardwareSpec: 'Validado en local · AMD Ryzen 9 7900 + RTX 5060 Ti 16 GB (Rust)',
    execToggleLabel: 'Vista Ejecutiva',
    techToggleLabel: 'Vista Técnica',
    items: [
      {
        id: 'hypergraph-csr',
        number: '01',
        shortLabel: 'Memoria 4D',
        shortStat: '1,214× más rápido',
        execTitle: 'Memoria Asociativa 4D',
        techTitle: 'Hipergrafo CSR vs. K-NN Plano',
        execDescription:
          'Conecta causas y dependencias entre proyectos al instante, encontrando respuestas que los buscadores tradicionales omiten.',
        techDescription:
          'K-NN plano: 1,674.85 μs y 0.0% recall multi-salto. Hipergrafo 4D CSR: 1.38 μs y 100.0% de precisión causal.',
        headlineImprovement: '1,214.2× más rápido',
        detailImprovement: '-99.92% latencia · 100% precisión causal',
        baselineTechSummary: 'K-NN plano: 1,674.85 μs (0.0% recall)',
        bobTechSummary: 'Hipergrafo 4D CSR: 1.38 μs (100.0% recall)',
        metrics: [
          {
            labelExec: 'Tiempo de búsqueda',
            labelTech: 'Latencia multi-salto (μs)',
            baselineDisplay: '1,674.85 μs',
            bobDisplay: '1.38 μs',
            baselinePct: 100,
            bobPct: 1.5,
            lowerIsBetter: true,
          },
          {
            labelExec: 'Precisión en causas complejas',
            labelTech: 'Recall causal (%)',
            baselineDisplay: '0.0%',
            bobDisplay: '100.0%',
            baselinePct: 0,
            bobPct: 100,
            lowerIsBetter: false,
          },
        ],
      },
      {
        id: 'snn-lif',
        number: '02',
        shortLabel: 'Bajo Consumo',
        shortStat: '-94.4% RAM',
        execTitle: 'Subconsciente de Bajo Consumo',
        techTitle: 'Motor SNN LIF (SoA 64B) vs. Reloj Discreto (AoS)',
        execDescription:
          'Monitorea eventos en segundo plano sin despertar la GPU ni saturar la memoria, activando cómputo pesado solo cuando importa.',
        techDescription:
          'Reloj discreto AoS: 7,550.56 μs y 2,304 KB RAM. Motor SNN por eventos SoA (64B): 209.83 μs y 129 KB RAM.',
        headlineImprovement: '36.0× más rápido',
        detailImprovement: '-97.22% latencia · -94.40% menos RAM',
        baselineTechSummary: 'Reloj discreto AoS: 7,550.56 μs (2,304 KB)',
        bobTechSummary: 'Motor SNN SoA: 209.83 μs (129 KB)',
        metrics: [
          {
            labelExec: 'Tiempo de monitoreo',
            labelTech: 'Latencia de ciclo (μs)',
            baselineDisplay: '7,550.56 μs',
            bobDisplay: '209.83 μs',
            baselinePct: 100,
            bobPct: 2.8,
            lowerIsBetter: true,
          },
          {
            labelExec: 'Consumo de memoria',
            labelTech: 'Memoria RAM (KB)',
            baselineDisplay: '2,304 KB',
            bobDisplay: '129 KB',
            baselinePct: 100,
            bobPct: 5.6,
            lowerIsBetter: true,
          },
        ],
      },
      {
        id: 'memristive-crossbar',
        number: '03',
        shortLabel: 'Escala en Caché',
        shortStat: '51.9× escala',
        execTitle: 'Aprendizaje y Escala en Memoria',
        techTitle: 'Crossbar Memristivo Lock-Free vs. Integrador ODE RK4',
        execDescription:
          'Ajusta conexiones internas a gran escala dentro de la caché del procesador, evitando bloqueos y costos de servidor.',
        techDescription:
          'Integrador RK4 con bloqueos: 420.60 μs y 10,240 KB RAM. Crossbar Lock-Free (u16/AtomicU64): 161.92 μs y 512 KB RAM.',
        headlineImprovement: '51.93× capacidad de escala',
        detailImprovement: '2.6× más rápido · -95.00% RAM',
        baselineTechSummary: 'RK4 con bloqueos: 420.60 μs · 10,240 KB',
        bobTechSummary: 'Crossbar Lock-Free: 161.92 μs · 512 KB',
        metrics: [
          {
            labelExec: 'Velocidad de ajuste',
            labelTech: 'Actualización sináptica (μs)',
            baselineDisplay: '420.60 μs',
            bobDisplay: '161.92 μs',
            baselinePct: 100,
            bobPct: 38.5,
            lowerIsBetter: true,
          },
          {
            labelExec: 'Memoria a escala',
            labelTech: 'Huella RAM (KB)',
            baselineDisplay: '10,240 KB',
            bobDisplay: '512 KB',
            baselinePct: 100,
            bobPct: 5.0,
            lowerIsBetter: true,
          },
        ],
      },
      {
        id: 'aer-scheduler',
        number: '04',
        shortLabel: 'Tiempo Real',
        shortStat: '0% perdidos',
        execTitle: 'Priorización en Tiempo Real',
        techTitle: 'Planificador AER (O(1)) vs. Time-Slice (CFS)',
        execDescription:
          'Ante ráfagas de 20,000 tareas simultáneas, los sistemas tradicionales colapsan; BOB procesa el 100% sin pérdidas.',
        techDescription:
          'Planificador CFS descarta 19,916 de 20,000 eventos (99.58% drop rate). Planificador AER (tzcnt O(1)): 0 perdidos (0.00%).',
        headlineImprovement: '0 eventos perdidos',
        detailImprovement: '0.00% drop rate vs. 99.58% en CFS',
        baselineTechSummary: 'CFS: 19,916 perdidos / 20,000 (99.58%)',
        bobTechSummary: 'AER (tzcnt): 0 perdidos / 20,000 (0.00%)',
        metrics: [
          {
            labelExec: 'Eventos perdidos (de 20,000)',
            labelTech: 'Drop Rate bajo ráfaga',
            baselineDisplay: '19,916 (99.58%)',
            bobDisplay: '0 (0.00%)',
            baselinePct: 99.58,
            bobPct: 0,
            lowerIsBetter: true,
          },
          {
            labelExec: 'Eventos completados',
            labelTech: 'Despacho garantizado',
            baselineDisplay: '84 (0.42%)',
            bobDisplay: '20,000 (100%)',
            baselinePct: 1,
            bobPct: 100,
            lowerIsBetter: false,
          },
        ],
      },
    ] as BobBenchmarkItem[],
    industryContext: {
      callout: '> 2,000× más rápido sin servidores externos',
      industryLabelExec: 'Estándar comercial (Python + bases externas)',
      industryLabelTech: 'Graphiti, HippoRAG 2, Mem0 (Python + DB externa)',
      industryRange: '50 ms – 200 ms',
      bobHippocampusLabel: 'BOB — Memoria 4D (Rust local)',
      bobHippocampusRange: '5.30 μs – 62.1 μs',
      bobRouterLabel: 'BOB — Enrutamiento Cortical',
      bobRouterRange: '2.16 μs – 3.10 μs',
    },
  },
};

// ============================================================================
// VISTA 4: AURORA — MOTOR COMERCIAL AUTÓNOMO Y CUMPLIMIENTO
// ============================================================================

export type AuroraLaneId = 'green' | 'amber';

export interface AuroraApprovalItem {
  id: string;
  type: string;
  target: string;
  summary: string;
}

export const AURORA_CONTENT = {
  eyebrow: '04 · Motor Comercial',
  title: 'AURORA — Prospección autónoma con filtro humano',
  subtitle:
    'Investiga, perfila con BOB y produce material personalizado a costo marginal cercano a cero ($0 local · stack opcional $60–$80/mes).',
  steps: [
    { step: '01', title: 'Fuentes públicas', detail: 'Señales verificables con origen auditable.' },
    { step: '02', title: 'Perfilado con BOB', detail: 'Cruza necesidades con tu oferta ideal.' },
    { step: '03', title: 'Activos a medida', detail: 'Dossiers PDF, guiones, voz y video corto.' },
    { step: '04', title: 'Filtro y LFPDPPP', detail: 'PiiFirewall y purga física ante opt-out.' },
  ],
  lanes: {
    green: {
      tabLabel: 'Carril Verde',
      tabMeta: 'Autónomo 24/7',
      title: 'Trabajo pesado en segundo plano',
      description:
        'Prepara investigación, borradores y videos sin interrumpirte. Nunca envía mensajes externos por su cuenta.',
      tasks: [
        {
          id: 'g1',
          name: 'Detección en fuentes públicas verificables',
          detail: '14 prospectos con enlace de origen documentado.',
        },
        {
          id: 'g2',
          name: 'Cruce contextual en BOB (Isla Ventas)',
          detail: 'Propuesta alineada sin mezclar datos de otros clientes.',
        },
        {
          id: 'g3',
          name: 'Manufactura de dossier PDF y video corto',
          detail: 'Listos para revisión rápida en el Carril Ámbar.',
        },
      ],
    },
    amber: {
      tabLabel: 'Carril Ámbar',
      tabMeta: 'Revisión · 5 min/día',
      title: 'Aprobación humana y cumplimiento LFPDPPP',
      description:
        'Un clic autoriza cualquier envío 1-a-1 o ejecuta purga física inmediata si un contacto solicita opt-out.',
      queue: [
        {
          id: 'a1',
          type: 'Contacto 1-a-1',
          target: 'Dirección de Operaciones · Industria',
          summary: 'Dossier ejecutivo PDF personalizado · PiiFirewall verificado.',
        },
        {
          id: 'a2',
          type: 'Video corto (45s)',
          target: 'Caso técnico de arquitectura local-first',
          summary: 'Guión y narración local listos para publicación.',
        },
        {
          id: 'a3',
          type: 'Opt-Out LFPDPPP',
          target: 'Registro comercial #4092',
          summary: 'Solicitud de baja recibida · Lista para purga física inmediata.',
        },
      ] as AuroraApprovalItem[],
    },
  },
};

// ============================================================================
// VISTA 5: MOLEX — POTENCIA LOCAL SIN ATADURAS
// ============================================================================

export type MolexScenarioId = 'android' | 'laptop' | 'workstation';

export interface MolexScenario {
  id: MolexScenarioId;
  label: string;
  deviceTitle: string;
  summary: string;
  connectionType: string;
  protocolSteps: { label: string; shortDetail: string }[];
  capabilities: string[];
}

export const MOLEX_CONTENT = {
  eyebrow: '05 · Acceso Remoto',
  title: 'MOLEX — Tu estación de trabajo, desde cualquier lugar',
  subtitle:
    'Ahorra miles de dólares usando hardware propio sin atarte a un escritorio: enciende tu equipo a distancia y opera AXIS por video H.264 fluido.',
  hostStation: {
    name: 'Estación Base',
    hardware: 'Ryzen 9 · RTX 5060 Ti',
    hostedModules: ['AXIS', 'BOB', 'AURORA', '26 Repos'],
  },
  scenarios: [
    {
      id: 'android',
      label: 'Móvil Android',
      deviceTitle: 'Móvil Android',
      summary:
        'Enciende el equipo con Wake-on-LAN, aprueba el Carril Ámbar de AURORA o controla el escritorio completo desde el teléfono.',
      connectionType: 'Wake-on-LAN → SSH Cifrado → Video H.264 HW',
      protocolSteps: [
        { label: 'Wake-on-LAN', shortDetail: 'Enciende el equipo remoto' },
        { label: 'Túnel SSH', shortDetail: 'Consola cifrada por llave' },
        { label: 'Video H.264 HW', shortDetail: 'Escritorio fluido 60 FPS' },
      ],
      capabilities: [
        'Encendido remoto bajo demanda cuando el equipo está en reposo.',
        'Revisión táctil del Carril Ámbar en menos de 5 minutos.',
        'Consola segura SSH para control inmediato desde cualquier red.',
      ],
    },
    {
      id: 'laptop',
      label: 'Laptop Ligera',
      deviceTitle: 'Laptop Ligera',
      summary:
        'Trabaja desde cualquier reunión en una portátil silenciosa sin guardar archivos sensibles en disco: toda la potencia corre en tu estación base.',
      connectionType: 'Túnel SSH Cifrado + Escritorio H.264 60 FPS',
      protocolSteps: [
        { label: 'Wake-on-LAN', shortDetail: 'Despierta al conectar' },
        { label: 'Túnel SSH', shortDetail: 'Control Git seguro' },
        { label: 'Video H.264 HW', shortDetail: 'AXIS completo a 60 FPS' },
      ],
      capabilities: [
        'Cero archivos confidenciales almacenados en la portátil.',
        'Acceso total a los 16 GB de GPU y memoria 4D de BOB sin nube.',
        'Ideal para demostraciones en vivo y trabajo híbrido.',
      ],
    },
    {
      id: 'workstation',
      label: 'Estación Base',
      deviceTitle: 'Estación Base Local',
      summary:
        'Ejecución directa nativa a latencia cero y nodo anfitrión siempre disponible para recibir conexiones seguras de MOLEX.',
      connectionType: 'Bus local directo · 0 ms de red',
      protocolSteps: [
        { label: 'Ejecución Nativa', shortDetail: 'AXIS, BOB y AURORA locales' },
        { label: 'Escucha SSH / WoL', shortDetail: 'Solo llaves autorizadas' },
        { label: 'Encoder H.264 HW', shortDetail: 'Listo sin cargar la CPU' },
      ],
      capabilities: [
        'Propiedad física del 100% de tus datos y 26 repositorios.',
        'Carril Verde de AURORA trabajando continuo en segundo plano.',
        'Costo mensual en renta de nube: $0 USD.',
      ],
    },
  ] as MolexScenario[],
};
