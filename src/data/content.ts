// ============================================================================
// ECOSISTEMA LEIKA — Fuente única de verdad para copy, métricas y arquitectura
// Edita este archivo para iterar textos o métricas sin modificar la interfaz.
// ============================================================================

export type SectionId = 'hero' | 'axis' | 'bob' | 'aurora' | 'molex';

export interface SectionMeta {
  id: SectionId;
  index: string;
  navLabel: string;
  fullTitle: string;
  accentDot: string;
}

export const SECTIONS: SectionMeta[] = [
  {
    id: 'hero',
    index: '01',
    navLabel: 'LEIKA',
    fullTitle: 'Portada — Ecosistema LEIKA',
    accentDot: 'bg-sky-400',
  },
  {
    id: 'axis',
    index: '02',
    navLabel: 'AXIS',
    fullTitle: 'El Núcleo — AXIS',
    accentDot: 'bg-sky-400',
  },
  {
    id: 'bob',
    index: '03',
    navLabel: 'BOB',
    fullTitle: 'BOB — Inteligencia y Benchmarks',
    accentDot: 'bg-violet-400',
  },
  {
    id: 'aurora',
    index: '04',
    navLabel: 'AURORA',
    fullTitle: 'AURORA — Motor Comercial',
    accentDot: 'bg-emerald-400',
  },
  {
    id: 'molex',
    index: '05',
    navLabel: 'MOLEX',
    fullTitle: 'MOLEX — Puente Remoto',
    accentDot: 'bg-cyan-400',
  },
];

export const SITE_META = {
  brand: 'LEIKA',
  tagline: 'SOVEREIGN STACK · LOCAL-FIRST',
  presentationModeLabel: 'Presentación',
  exploreModeLabel: 'Exploración',
  keyboardHint: 'Flechas ← → para avanzar',
  footerLine: 'Ecosistema LEIKA · AXIS · BOB · AURORA · MOLEX',
  hardwareBadge: 'RYZEN 9 7900 · RTX 5060 Ti · $0 NUBE',
  commandButtonLabel: 'Comandos',
  telemetryDrawerTitle: 'Telemetría Viva del Ecosistema',
  telemetryDrawerSubtitle: 'Bus local de eventos en tiempo real · Sin salida a servidores de terceros',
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
    message: 'Cabina local inicializada · 26 repositorios Git sincronizados',
    tone: 'info',
  },
  {
    module: 'BOB',
    latency: '1.38 μs',
    message: 'Hipergrafo 4D CSR montado en caché · Escudo Quirón listo',
    tone: 'success',
  },
  {
    module: 'AURORA',
    latency: '24/7',
    message: 'Carril Verde activo · PiiFirewall y política LFPDPPP verificados',
    tone: 'success',
  },
  {
    module: 'MOLEX',
    latency: '60 FPS',
    message: 'Daemon SSH/WoL y encoder H.264 por hardware en espera',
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
  group: 'Navegación' | 'Acciones en Vivo' | 'Interfaz';
  title: string;
  subtitle: string;
  moduleTag: TelemetryModule;
  shortcut?: string;
}

export const COMMAND_PALETTE_ITEMS: CommandPaletteItem[] = [
  {
    id: 'nav-hero',
    group: 'Navegación',
    title: 'Ir a 01 · Portada LEIKA',
    subtitle: 'Visión ejecutiva y mapa interactivo del ecosistema',
    moduleTag: 'LEIKA',
    shortcut: '01',
  },
  {
    id: 'nav-axis',
    group: 'Navegación',
    title: 'Ir a 02 · AXIS (Cabina Local)',
    subtitle: 'Simulador de cockpit nativo y 26 repositorios Git',
    moduleTag: 'AXIS',
    shortcut: '02',
  },
  {
    id: 'nav-bob',
    group: 'Navegación',
    title: 'Ir a 03 · BOB (IA y Benchmarks)',
    subtitle: 'Memoria 4D, Escudo Quirón y 4 benchmarks empíricos',
    moduleTag: 'BOB',
    shortcut: '03',
  },
  {
    id: 'nav-aurora',
    group: 'Navegación',
    title: 'Ir a 04 · AURORA (Motor Comercial)',
    subtitle: 'Pipeline comercial, Carril Verde y Carril Ámbar LFPDPPP',
    moduleTag: 'AURORA',
    shortcut: '04',
  },
  {
    id: 'nav-molex',
    group: 'Navegación',
    title: 'Ir a 05 · MOLEX (Puente Remoto)',
    subtitle: 'Wake-on-LAN, SSH cifrado y streaming H.264 por hardware',
    moduleTag: 'MOLEX',
    shortcut: '05',
  },
  {
    id: 'bob-quiron-cloud',
    group: 'Acciones en Vivo',
    title: 'Activar Escudo Quirón (Lo que ve la Nube)',
    subtitle: 'Ofusca cliente, tarifa y ruta interna en BOB al instante',
    moduleTag: 'BOB',
  },
  {
    id: 'bob-quiron-local',
    group: 'Acciones en Vivo',
    title: 'Ver Dato Interno Local en Quirón',
    subtitle: 'Re-hidrata los identificadores simbólicos dentro de AXIS',
    moduleTag: 'BOB',
  },
  {
    id: 'bob-tech',
    group: 'Acciones en Vivo',
    title: 'Cambiar Benchmarks de BOB a Vista Técnica',
    subtitle: 'Muestra cifras exactas en μs, KB, CSR, SNN LIF, RK4 y AER',
    moduleTag: 'BOB',
  },
  {
    id: 'bob-exec',
    group: 'Acciones en Vivo',
    title: 'Cambiar Benchmarks de BOB a Vista Ejecutiva',
    subtitle: 'Lectura de negocio e impacto frente al estándar comercial',
    moduleTag: 'BOB',
  },
  {
    id: 'aurora-amber',
    group: 'Acciones en Vivo',
    title: 'Abrir Cola Humana (Carril Ámbar · 5 min/día)',
    subtitle: 'Revisar autorizaciones 1-a-1 y purga física LFPDPPP',
    moduleTag: 'AURORA',
  },
  {
    id: 'aurora-green',
    group: 'Acciones en Vivo',
    title: 'Ver Operación Autónoma (Carril Verde · 24/7)',
    subtitle: 'Detección verificable, perfilado en BOB y manufactura local',
    moduleTag: 'AURORA',
  },
  {
    id: 'molex-handshake',
    group: 'Acciones en Vivo',
    title: 'Ejecutar Handshake Remoto MOLEX (WoL → SSH → H.264)',
    subtitle: 'Simula el encendido y enlace cifrado en vivo desde Android',
    moduleTag: 'MOLEX',
  },
  {
    id: 'system-diagnostic',
    group: 'Acciones en Vivo',
    title: 'Ejecutar Diagnóstico Completo del Ecosistema',
    subtitle: 'Verifica telemetría viva en AXIS, BOB, AURORA y MOLEX',
    moduleTag: 'LEIKA',
  },
  {
    id: 'toggle-telemetry',
    group: 'Interfaz',
    title: 'Abrir / Cerrar Consola de Telemetría Viva',
    subtitle: 'Inspecciona el bus local de eventos en tiempo real',
    moduleTag: 'LEIKA',
    shortcut: 'HUD',
  },
  {
    id: 'toggle-mode',
    group: 'Interfaz',
    title: 'Alternar Modo Presentación / Exploración',
    subtitle: 'Cambia entre diapositivas guiadas y scroll libre',
    moduleTag: 'LEIKA',
  },
];

// ============================================================================
// VISTA 1: PORTADA — ECOSISTEMA LEIKA
// ============================================================================

export const HERO_CONTENT = {
  eyebrow: 'ECOSISTEMA LEIKA · ARQUITECTURA LOCAL-FIRST',
  titleBrand: 'LEIKA',
  titleMain: 'Tecnología Soberana',
  titleHighlight: 'de Punta a Punta',
  subtitle:
    'Infraestructura privada de IA, automatización comercial, control remoto de hardware y operación centralizada en un solo ecosistema.',
  valueStatement:
    'Reemplaza el modelo fragmentado de múltiples suscripciones SaaS por un entorno propio, rápido y privado.',
  primaryCta: 'Iniciar Presentación',
  secondaryCta: 'Explorar AXIS',
  anchorMetrics: [
    {
      id: 'cloud',
      value: '$0',
      unit: 'USD / mes',
      label: 'En renta de servidores nube',
      detail: 'Cómputo central ejecutado íntegramente sobre hardware propio.',
    },
    {
      id: 'latency',
      value: '1.38 μs',
      unit: 'Microsegundos',
      label: 'Memoria asociativa instantánea',
      detail: 'Recuperación causal nativa en Rust sin viajes a servidores externos.',
    },
    {
      id: 'control',
      value: '100%',
      unit: 'Auditable',
      label: 'Control humano en cada decisión crítica',
      detail: 'Aprobación explícita antes de cada envío externo y cumplimiento LFPDPPP.',
    },
  ],
  topologyNodes: [
    {
      id: 'axis' as SectionId,
      name: 'AXIS',
      role: 'Cockpit Nativo',
      stat: '26 repos locales',
      accent: 'sky' as const,
    },
    {
      id: 'bob' as SectionId,
      name: 'BOB',
      role: 'Cerebro Privado',
      stat: '1.38 μs · 4D CSR',
      accent: 'violet' as const,
    },
    {
      id: 'aurora' as SectionId,
      name: 'AURORA',
      role: 'Motor Comercial',
      stat: 'Doble Carril + LFPDPPP',
      accent: 'emerald' as const,
    },
    {
      id: 'molex' as SectionId,
      name: 'MOLEX',
      role: 'Puente Remoto',
      stat: 'WoL · SSH · H.264 HW',
      accent: 'cyan' as const,
    },
  ],
};

// ============================================================================
// VISTA 2: EL NÚCLEO — AXIS
// ============================================================================

export type AxisModuleId = 'workspace' | 'bob' | 'aurora' | 'molex';

export interface AxisConnection {
  targetId: AxisModuleId;
  targetName: string;
  flowLabel: string;
}

export interface AxisPreviewItem {
  label: string;
  meta: string;
  status: string;
}

export interface AxisModuleItem {
  id: AxisModuleId;
  accent: 'sky' | 'violet' | 'emerald' | 'cyan';
  sidebarTitle: string;
  sidebarSubtitle: string;
  statusBadge: string;
  windowPath: string;
  painTitle: string;
  painDescription: string;
  solutionTitle: string;
  solutionDescription: string;
  telemetry: { label: string; value: string }[];
  livePreviewTitle: string;
  livePreviewItems: AxisPreviewItem[];
  connections: AxisConnection[];
  deepDiveSection: SectionId;
  deepDiveLabel: string;
}

export const AXIS_CONTENT = {
  eyebrow: '02 // EL NÚCLEO OPERATIVO',
  title: 'AXIS — Cabina Nativa Unificada',
  needLabel: 'Necesidad empresarial',
  needText:
    'Las empresas operan fragmentadas entre decenas de pestañas (repositorios, asistentes de IA, CRMs y paneles de métricas) con datos dispersos y costos crecientes por usuario.',
  summaryText:
    'AXIS es el cockpit nativo de escritorio donde vive todo el ecosistema LEIKA. Centraliza los 26 repositorios Git de la organización con estado vivo, el cerebro privado BOB, el motor comercial AURORA y el puente remoto MOLEX.',
  windowHeader: {
    title: 'AXIS // Cockpit Operativo Local',
    badges: ['26 REPOS SINCRONIZADOS', 'LOCAL-FIRST', '0 ms RED INTERNA'],
  },
  modules: [
    {
      id: 'workspace',
      accent: 'sky',
      sidebarTitle: 'Workspace & Git Local',
      sidebarSubtitle: 'Repositorios y operación unificada',
      statusBadge: '26 REPOS LIVE',
      windowPath: 'axis://workspace/git-monitor',
      painTitle: 'El Dolor Empresarial',
      painDescription:
        'Equipos de ingeniería y dirección pierden contexto saltando entre decenas de pestañas, ramas desincronizadas, paneles aislados y suscripciones SaaS por asiento que escalan sin control.',
      solutionTitle: 'Cómo lo resuelve LEIKA en AXIS',
      solutionDescription:
        'Unifica los 26 repositorios locales en una sola aplicación de escritorio con estado Git en vivo, auditoría inmediata y acceso directo a todo el ecosistema sin depender del navegador.',
      telemetry: [
        { label: 'Repositorios locales', value: '26 activos' },
        { label: 'Dependencia SaaS', value: '$0 / asiento' },
        { label: 'Estado de árbol', value: 'Sincronizado' },
      ],
      livePreviewTitle: 'Estado vivo del workspace local (muestra)',
      livePreviewItems: [
        { label: 'axis-cockpit-core', meta: 'main · sin conflictos', status: 'SYNCED' },
        { label: 'bob-hypergraph-rs', meta: 'release · Rust 1.85', status: 'VERIFIED' },
        { label: 'aurora-pipeline', meta: 'main · PiiFirewall ON', status: 'ACTIVE' },
        { label: 'molex-bridge-hw', meta: 'main · H.264 encoder', status: 'READY' },
      ],
      connections: [
        {
          targetId: 'bob',
          targetName: 'BOB',
          flowLabel: 'Indexa arquitectura, commits y dependencias en la isla de Código',
        },
        {
          targetId: 'aurora',
          targetName: 'AURORA',
          flowLabel: 'Centraliza alertas comerciales y aprobación del Carril Ámbar',
        },
        {
          targetId: 'molex',
          targetName: 'MOLEX',
          flowLabel: 'Proyecta consola SSH y escritorio completo de forma remota',
        },
      ],
      deepDiveSection: 'bob',
      deepDiveLabel: 'Explorar cerebro conectado (BOB)',
    },
    {
      id: 'bob',
      accent: 'violet',
      sidebarTitle: 'BOB — Cerebro Privado',
      sidebarSubtitle: 'Memoria 4D e inteligencia local',
      statusBadge: 'RUST · 1.38 μs',
      windowPath: 'axis://bob/cortical-core',
      painTitle: 'El Dolor Empresarial',
      painDescription:
        'Adoptar IA en la nube obliga a elegir entre latencias altas, costos impredecibles por token o el riesgo estratégico de exponer propiedad intelectual y precios en servidores de terceros.',
      solutionTitle: 'Cómo lo resuelve LEIKA en AXIS',
      solutionDescription:
        'Motor nativo en Rust de memoria asociativa 4D con islas corticales aisladas y Escudo Quirón Zero-Knowledge: responde en microsegundos protegiendo cada dato interno.',
      telemetry: [
        { label: 'Hipergrafo 4D CSR', value: '1.38 μs' },
        { label: 'Recall multi-salto', value: '100.0%' },
        { label: 'Escudo Quirón', value: 'Zero-Knowledge' },
      ],
      livePreviewTitle: 'Islas corticales aisladas en memoria local',
      livePreviewItems: [
        { label: 'Isla: Código', meta: '26 repos · dependencias causales', status: 'ISOLATED' },
        { label: 'Isla: Ventas', meta: 'Oferta, dossiers y perfilado', status: 'ISOLATED' },
        { label: 'Isla: Reglas Base', meta: 'Políticas y límites de negocio', status: 'LOCKED' },
        { label: 'Escudo Quirón', meta: 'Ofuscación determinística previa', status: 'SHIELD ON' },
      ],
      connections: [
        {
          targetId: 'workspace',
          targetName: 'Workspace & Git',
          flowLabel: 'Conecta decisiones técnicas con historial real de repositorios',
        },
        {
          targetId: 'aurora',
          targetName: 'AURORA',
          flowLabel: 'Aporta perfilado contextual desde Ventas sin mezclar Código',
        },
        {
          targetId: 'molex',
          targetName: 'MOLEX',
          flowLabel: 'Mantiene la inferencia en GPU local al consultarse desde móvil',
        },
      ],
      deepDiveSection: 'bob',
      deepDiveLabel: 'Ver BOB y Benchmarks',
    },
    {
      id: 'aurora',
      accent: 'emerald',
      sidebarTitle: 'AURORA — Motor Comercial',
      sidebarSubtitle: 'Prospección y manufactura de activos',
      statusBadge: 'DOBLE CARRIL',
      windowPath: 'axis://aurora/pipeline',
      painTitle: 'El Dolor Empresarial',
      painDescription:
        'Ejecutar prospección personalizada B2B/B2C y producir dossiers, guiones y piezas de video suele requerir equipos grandes, agencias externas y alto gasto en pauta.',
      solutionTitle: 'Cómo lo resuelve LEIKA en AXIS',
      solutionDescription:
        'Opera en Carril Verde 24/7 (detección verificable, perfilado con BOB y manufactura de activos) y detiene cada contacto exterior en Carril Ámbar para revisión humana de 5 min/día.',
      telemetry: [
        { label: 'Cómputo local', value: '$0 / mes' },
        { label: 'Revisión humana', value: '5 min / día' },
        { label: 'Privacidad', value: 'PiiFirewall · LFPDPPP' },
      ],
      livePreviewTitle: 'Estado del flujo comercial en AXIS',
      livePreviewItems: [
        { label: 'Carril Verde (24/7)', meta: 'Fuentes públicas y borradores PDF/video', status: 'RUNNING' },
        { label: 'Carril Ámbar (Humano)', meta: 'Cola lista para autorización con 1 clic', status: '3 PENDING' },
        { label: 'PiiFirewall', meta: 'Cero fuga de datos personales', status: 'PROTECTED' },
        { label: 'Cumplimiento LFPDPPP', meta: 'Purga física inmediata ante opt-out', status: 'COMPLIANT' },
      ],
      connections: [
        {
          targetId: 'bob',
          targetName: 'BOB',
          flowLabel: 'Consulta contexto comercial y propuesta de valor verificada',
        },
        {
          targetId: 'workspace',
          targetName: 'Workspace & Git',
          flowLabel: 'Publica entregables y trazabilidad dentro del cockpit',
        },
        {
          targetId: 'molex',
          targetName: 'MOLEX',
          flowLabel: 'Permite autorizar el Carril Ámbar con un toque desde Android',
        },
      ],
      deepDiveSection: 'aurora',
      deepDiveLabel: 'Ver Doble Carril de AURORA',
    },
    {
      id: 'molex',
      accent: 'cyan',
      sidebarTitle: 'MOLEX — Puente Remoto',
      sidebarSubtitle: 'Movilidad sobre hardware propio',
      statusBadge: 'H.264 HW · SSH',
      windowPath: 'axis://molex/remote-bridge',
      painTitle: 'El Dolor Empresarial',
      painDescription:
        'Invertir en hardware propio ahorra miles de dólares en nube, pero tradicionalmente obliga al operador a estar físicamente sentado frente al escritorio.',
      solutionTitle: 'Cómo lo resuelve LEIKA en AXIS',
      solutionDescription:
        'Despierta la estación base con Wake-on-LAN, abre consola cifrada por SSH y transmite el escritorio completo en video H.264 acelerado por hardware hacia Android o laptop ligera.',
      telemetry: [
        { label: 'Encendido remoto', value: 'Wake-on-LAN' },
        { label: 'Streaming nativo', value: 'H.264 HW' },
        { label: 'Acceso seguro', value: 'Túnel SSH' },
      ],
      livePreviewTitle: 'Canales de conectividad soberana',
      livePreviewItems: [
        { label: 'Wake-on-LAN', meta: 'Activación bajo demanda del nodo anfitrión', status: 'ARMED' },
        { label: 'Túnel SSH cifrado', meta: 'Llaves dedicadas · cero puertos expuestos', status: 'ENCRYPTED' },
        { label: 'Encoder H.264 HW', meta: 'Acelerado por GPU · ultra-baja latencia', status: '60 FPS' },
        { label: 'Clientes ligeros', meta: 'Android y laptop sin datos locales', status: 'READY' },
      ],
      connections: [
        {
          targetId: 'workspace',
          targetName: 'Workspace & Git',
          flowLabel: 'Entrega acceso completo al cockpit AXIS desde cualquier lugar',
        },
        {
          targetId: 'bob',
          targetName: 'BOB',
          flowLabel: 'Ejecuta inferencia pesada en la estación base sin agotar batería',
        },
        {
          targetId: 'aurora',
          targetName: 'AURORA',
          flowLabel: 'Habilita aprobación segura del Carril Ámbar en movilidad',
        },
      ],
      deepDiveSection: 'molex',
      deepDiveLabel: 'Ver puente remoto MOLEX',
    },
  ] as AxisModuleItem[],
};

// ============================================================================
// VISTA 3: BOB — INTELIGENCIA PRIVADA Y LABORATORIO DE BENCHMARKS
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
  eyebrow: '03 // INTELIGENCIA PRIVADA Y PRUEBA EMPÍRICA',
  title: 'BOB — Cerebro Privado y Laboratorio de Benchmarks',
  needText:
    'Adoptar IA en una empresa hoy suele implicar elegir entre velocidad, costo recurrente por tokens o el riesgo de exponer propiedad intelectual en servidores de terceros.',
  pillars: [
    {
      index: '01',
      title: 'Memoria Asociativa 4D',
      description:
        'Conecta causas, dependencias y vigencia temporal entre proyectos en lugar de buscar solo palabras parecidas.',
      tags: ['Causalidad', 'Dependencias', 'Vigencia temporal'],
    },
    {
      index: '02',
      title: 'Islas Corticales Aisladas',
      description:
        'Separa el conocimiento por área operativa evitando contaminación cruzada entre equipos o clientes.',
      tags: ['Código', 'Ventas', 'Reglas Base'],
    },
    {
      index: '03',
      title: 'Escudo Zero-Knowledge (Quirón)',
      description:
        'Ofusca automáticamente clientes, tarifas y rutas confidenciales antes de cualquier consulta externa y re-hidrata localmente.',
      tags: ['Ofuscación previa', 'Cero fuga IP', 'Re-hidratación'],
    },
  ],
  quiron: {
    badge: 'ESCUDO QUIRÓN · ZERO-KNOWLEDGE',
    title: 'Protección automática de propiedad intelectual en tránsito',
    subtitle:
      'Alterna entre el dato interno y el paquete exacto que vería un modelo externo cuando se solicita apoyo puntual.',
    localToggleLabel: 'Dato Interno (Local)',
    cloudToggleLabel: 'Lo que ve la Nube',
    localStatus: 'ENTORNO LOCAL CIFRADO · MEMORIA DE BOB',
    cloudStatus: 'PAQUETE OFUSCADO · 0% IDENTIDAD EXPUESTA',
    rehydrationNote:
      'Al volver la respuesta, Quirón sustituye automáticamente los tokens simbólicos por los datos reales únicamente dentro de AXIS.',
    segments: [
      { type: 'text' as const, value: 'Evaluar propuesta técnica para ' },
      { type: 'token' as const, tokenId: 'client' },
      { type: 'text' as const, value: ' sobre el proyecto ' },
      { type: 'token' as const, tokenId: 'project' },
      { type: 'text' as const, value: ' con tarifa anual de ' },
      { type: 'token' as const, tokenId: 'rate' },
      { type: 'text' as const, value: ' y arquitectura en ' },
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
        localValue: 'Migración ERP Planta Monterrey',
        cloudToken: 'Symbol_Node_01',
      },
      {
        id: 'rate',
        category: 'Tarifa confidencial',
        localValue: '$148,000 USD / año',
        cloudToken: 'Metric_Val_04',
      },
      {
        id: 'path',
        category: 'Ruta interna',
        localValue: '/repos/core-finanzas/pricing.rs',
        cloudToken: 'Vault_Path_9F',
      },
    ] as QuironToken[],
  },
  benchmarks: {
    badge: 'VALIDACIÓN EMPÍRICA EN HARDWARE LOCAL',
    title: '4 Benchmarks Verificados frente al Enfoque Tradicional',
    hardwareSpec: 'AMD Ryzen 9 7900 · NVIDIA RTX 5060 Ti 16 GB · Rust Nativo',
    execToggleLabel: 'Vista Ejecutiva',
    techToggleLabel: 'Vista Técnica',
    items: [
      {
        id: 'hypergraph-csr',
        number: '01',
        execTitle: 'Memoria Asociativa 4D',
        techTitle: 'Hipergrafo CSR vs. K-NN Plano',
        execDescription:
          'Conecta causas y dependencias entre proyectos al instante, encontrando respuestas que los buscadores tradicionales omiten.',
        techDescription:
          'K-NN plano busca similitud vectorial sin grafo causal y obtiene 0.0% de recall multi-salto. El Hipergrafo 4D en formato CSR atraviesa aristas causales en caché con 100.0% de recall.',
        headlineImprovement: '1,214.2× más rápido',
        detailImprovement: '-99.92% latencia · 100% precisión causal',
        baselineTechSummary: 'K-NN plano: 1,674.85 μs (0.0% recall multi-salto)',
        bobTechSummary: 'Hipergrafo 4D CSR: 1.38 μs (100.0% recall)',
        metrics: [
          {
            labelExec: 'Tiempo de respuesta en búsqueda compleja',
            labelTech: 'Latencia de consulta multi-salto (μs)',
            baselineDisplay: '1,674.85 μs',
            bobDisplay: '1.38 μs',
            baselinePct: 100,
            bobPct: 1.4,
            lowerIsBetter: true,
          },
          {
            labelExec: 'Precisión al conectar causas y dependencias',
            labelTech: 'Recall multi-salto causal (%)',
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
        execTitle: 'Subconsciente de Bajo Consumo',
        techTitle: 'Motor SNN LIF (SoA 64B) vs. Reloj Discreto (AoS)',
        execDescription:
          'Monitorea eventos en segundo plano sin despertar la GPU ni saturar la memoria, activando cómputo pesado solo cuando importa.',
        techDescription:
          'Un reloj discreto AoS desperdicia ciclos en nodos inactivos (7,550.56 μs y 2,304 KB). El motor SNN dirigido por eventos con layout SoA alineado a 64B baja a 209.83 μs y 129 KB.',
        headlineImprovement: '36.0× más rápido',
        detailImprovement: '-97.22% latencia · -94.40% menos RAM',
        baselineTechSummary: 'Reloj discreto AoS: 7,550.56 μs (2,304 KB RAM)',
        bobTechSummary: 'Motor SNN por eventos SoA: 209.83 μs (129 KB RAM)',
        metrics: [
          {
            labelExec: 'Tiempo de monitoreo en segundo plano',
            labelTech: 'Latencia de ciclo SNN (μs)',
            baselineDisplay: '7,550.56 μs',
            bobDisplay: '209.83 μs',
            baselinePct: 100,
            bobPct: 2.8,
            lowerIsBetter: true,
          },
          {
            labelExec: 'Consumo de memoria en reposo',
            labelTech: 'Huella de RAM activa (KB)',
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
        execTitle: 'Aprendizaje y Escala en Memoria',
        techTitle: 'Crossbar Memristivo Lock-Free vs. Integrador ODE RK4',
        execDescription:
          'Ajusta conexiones internas a gran escala en tiempo real dentro de la caché del procesador, evitando bloqueos y costos de servidor.',
        techDescription:
          'El integrador ODE RK4 con bloqueos ocupa 10,240 KB y sufre contención. El Crossbar Lock-Free (u16 / AtomicU64) elimina mutex, ocupa 512 KB y multiplica 51.93× la escala.',
        headlineImprovement: '51.93× capacidad de escala',
        detailImprovement: '2.6× más rápido · -95.00% RAM',
        baselineTechSummary: 'Integrador RK4 con bloqueos: 420.60 μs · 10,240 KB RAM',
        bobTechSummary: 'Crossbar Lock-Free (u16/AtomicU64): 161.92 μs · 512 KB RAM',
        metrics: [
          {
            labelExec: 'Velocidad de ajuste interno',
            labelTech: 'Latencia de actualización sináptica (μs)',
            baselineDisplay: '420.60 μs',
            bobDisplay: '161.92 μs',
            baselinePct: 100,
            bobPct: 38.5,
            lowerIsBetter: true,
          },
          {
            labelExec: 'Memoria requerida a escala',
            labelTech: 'Huella de memoria en RAM (KB)',
            baselineDisplay: '10,240 KB',
            bobDisplay: '512 KB',
            baselinePct: 100,
            bobPct: 5.0,
            lowerIsBetter: true,
          },
          {
            labelExec: 'Capacidad de crecimiento en el mismo equipo',
            labelTech: 'Factor relativo de densidad y escala',
            baselineDisplay: '1.0×',
            bobDisplay: '51.93×',
            baselinePct: 2.0,
            bobPct: 100,
            lowerIsBetter: false,
          },
        ],
      },
      {
        id: 'aer-scheduler',
        number: '04',
        execTitle: 'Priorización en Tiempo Real',
        techTitle: 'Planificador AER (O(1)) vs. Time-Slice (CFS)',
        execDescription:
          'Bajo ráfagas críticas de tareas simultáneas, los planificadores tradicionales colapsan y descartan eventos; BOB procesa el 100% sin pérdidas.',
        techDescription:
          'Bajo ráfagas de 20,000 eventos críticos, CFS descarta 19,916 eventos (99.58% drop rate). El planificador AER con instrucción tzcnt en O(1) despacha 20,000 / 20,000 (0.00% drop rate).',
        headlineImprovement: '-100% pérdida de eventos críticos',
        detailImprovement: '0.00% drop rate vs. 99.58% en CFS',
        baselineTechSummary: 'Planificador tradicional CFS: 19,916 perdidos de 20,000 (99.58% drop)',
        bobTechSummary: 'Planificador AER (tzcnt O(1)): 0 perdidos de 20,000 (0.00% drop)',
        metrics: [
          {
            labelExec: 'Eventos críticos descartados bajo ráfaga extrema',
            labelTech: 'Tasa de descarte / Drop Rate (de 20,000)',
            baselineDisplay: '19,916 (99.58%)',
            bobDisplay: '0 (0.00%)',
            baselinePct: 99.58,
            bobPct: 0,
            lowerIsBetter: true,
          },
          {
            labelExec: 'Eventos críticos procesados con éxito',
            labelTech: 'Tasa de despacho garantizado (%)',
            baselineDisplay: '84 (0.42%)',
            bobDisplay: '20,000 (100.0%)',
            baselinePct: 1.0,
            bobPct: 100,
            lowerIsBetter: false,
          },
        ],
      },
    ] as BobBenchmarkItem[],
    industryContext: {
      badge: 'CONTEXTO DE INDUSTRIA · LATENCIA END-TO-END',
      titleExec: 'BOB Local frente al estándar comercial actual',
      titleTech: 'Rust Nativo Local (μs) vs. Frameworks de Memoria sobre Python + DB Externa (ms)',
      callout: '> 2,000× más rápido sin servidores externos',
      footnoteExec:
        'Mientras las soluciones comerciales tardan entre 50 ms y 200 ms viajando a bases externas, BOB resuelve el enrutamiento y la memoria en microsegundos dentro del equipo propio.',
      footnoteTech:
        'Estándar actual: Graphiti, HippoRAG 2 y Mem0 sobre Python + bases vectoriales/grafo externas (50,000 – 200,000 μs) vs. BOB en Rust nativo local (2.16 – 62.1 μs).',
      rows: [
        {
          id: 'industry',
          labelExec: 'Estándar comercial / académico',
          labelTech: 'Graphiti, HippoRAG 2, Mem0 (Python + DB externa)',
          rangeText: '50 ms – 200 ms',
          microSecondsEquivalent: '50,000 – 200,000 μs',
          linearPct: 100,
          logPct: 100,
          isBob: false,
        },
        {
          id: 'bob-hippocampus',
          labelExec: 'BOB — Recuperación en Hipocampo 4D',
          labelTech: 'BOB Hipocampo 4D (Rust nativo local)',
          rangeText: '5.30 μs – 62.1 μs',
          microSecondsEquivalent: '0.0053 – 0.0621 ms',
          linearPct: 1.2,
          logPct: 18,
          isBob: true,
        },
        {
          id: 'bob-router',
          labelExec: 'BOB — Enrutamiento Cortical',
          labelTech: 'BOB Enrutador Cortical (caché L1/L2)',
          rangeText: '2.16 μs – 3.10 μs',
          microSecondsEquivalent: '0.0022 – 0.0031 ms',
          linearPct: 0.8,
          logPct: 9,
          isBob: true,
        },
      ],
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
  complianceTag: string;
}

export const AURORA_CONTENT = {
  eyebrow: '04 // MOTOR COMERCIAL Y CUMPLIMIENTO',
  title: 'AURORA — Crecimiento Automatizado con Control Humano',
  needText:
    'Adquirir clientes B2B/B2C de forma personalizada suele requerir equipos grandes de prospección, agencias de contenido y presupuestos altos en pauta.',
  solutionText:
    'Vive como módulo nativo dentro de AXIS y automatiza la inteligencia comercial de principio a fin a costo marginal cercano a cero.',
  costMetrics: [
    { label: 'Cómputo local en AXIS', value: '$0 / mes' },
    { label: 'Stack opcional multi-IA', value: '$60 – $80 USD/mes' },
    { label: 'Cumplimiento legal', value: 'PiiFirewall + LFPDPPP' },
  ],
  steps: [
    {
      step: '01',
      title: 'Fuentes públicas verificables',
      description:
        'Detecta empresas y señales comerciales abiertas conservando trazabilidad auditable de cada origen.',
      tag: 'Trazabilidad abierta',
    },
    {
      step: '02',
      title: 'Perfilado contextual con BOB',
      description:
        'Cruza necesidades reales de cada prospecto con la oferta ideal consultando la memoria privada de BOB.',
      tag: 'Isla: Ventas',
    },
    {
      step: '03',
      title: 'Manufactura de activos',
      description:
        'Genera dossiers ejecutivos en PDF, guiones a medida, narración de voz y piezas de video corto listas para publicar.',
      tag: 'PDF · Voz · Video',
    },
    {
      step: '04',
      title: 'Control humano y LFPDPPP',
      description:
        'Protegido por PiiFirewall (cero fuga de datos personales) y purga física inmediata ante cualquier opt-out.',
      tag: 'Zero PII Leak',
    },
  ],
  lanes: {
    heading: 'Control de Doble Carril Operativo',
    subheading:
      'Separa estrictamente la manufactura autónoma 24/7 de cualquier acción que tenga contacto directo con el exterior.',
    green: {
      id: 'green' as AuroraLaneId,
      tabLabel: 'Carril Verde',
      tabMeta: 'Autónomo 24/7',
      title: 'Operación Autónoma en Segundo Plano',
      description:
        'AURORA trabaja continuamente sin interrumpir al equipo: analiza fuentes públicas, enriquece el contexto en BOB, crea borradores/videos y consolida métricas. Nunca dispara envíos externos por su cuenta.',
      cadenceBadge: 'EJECUCIÓN CONTINUA · 24/7',
      guardrailNote: 'Cero envío externo · Protegido por PiiFirewall',
      tasks: [
        {
          id: 'g1',
          name: 'Barrido de señales en fuentes públicas verificables',
          detail: '14 empresas identificadas con origen documentado y trazabilidad verificable.',
          status: 'ACTIVO',
        },
        {
          id: 'g2',
          name: 'Cruce de oferta y contexto en BOB (Isla Ventas)',
          detail: 'Alineación de caso de uso técnico sin exponer datos de otros clientes.',
          status: 'COMPLETADO',
        },
        {
          id: 'g3',
          name: 'Manufactura de dossier PDF y pieza de video corto',
          detail: 'Borradores compilados localmente y turnados al Carril Ámbar.',
          status: 'LISTO PARA REVISIÓN',
        },
        {
          id: 'g4',
          name: 'Consolidación diaria de métricas comerciales',
          detail: 'Actualización de embudo y costos en el cockpit local de AXIS.',
          status: 'SINCRONIZADO',
        },
      ],
    },
    amber: {
      id: 'amber' as AuroraLaneId,
      tabLabel: 'Carril Ámbar',
      tabMeta: 'Revisión Humana · 5 min/día',
      title: 'Cola de Aprobación Humana y Cumplimiento LFPDPPP',
      description:
        'Todo contacto 1-a-1, mensaje a clientes o cambio de código se detiene aquí. Desde AXIS o desde el móvil vía MOLEX, una persona revisa y autoriza con un clic en menos de 5 minutos al día.',
      cadenceBadge: 'INTERVENCIÓN HUMANA · 5 MIN/DÍA',
      guardrailNote: 'Ante cualquier opt-out, LFPDPPP ejecuta purga física inmediata.',
      queue: [
        {
          id: 'a1',
          type: 'Contacto 1-a-1 B2B',
          target: 'Dirección de Operaciones · Manufactura Industrial',
          summary: 'Envío de dossier ejecutivo PDF personalizado (3 páginas) sin exposición PII.',
          complianceTag: 'PiiFirewall: Verificado',
        },
        {
          id: 'a2',
          type: 'Publicación de Activo',
          target: 'Video corto técnico (45s) · Arquitectura local-first',
          summary: 'Guión revisado y voz sintetizada localmente; listo para autorización final.',
          complianceTag: 'Origen verificable',
        },
        {
          id: 'a3',
          type: 'Solicitud Opt-Out (LFPDPPP)',
          target: 'Registro comercial #4092',
          summary: 'Contacto solicitó baja de seguimiento. Listo para ejecutar purga física inmediata.',
          complianceTag: 'Purga física LFPDPPP',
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
  shortTag: string;
  deviceTitle: string;
  deviceSubtitle: string;
  summary: string;
  connectionType: string;
  protocolSteps: { label: string; shortDetail: string }[];
  metrics: { label: string; value: string }[];
  capabilities: string[];
}

export const MOLEX_CONTENT = {
  eyebrow: '05 // MOVILIDAD SOBRE HARDWARE PROPIO',
  title: 'MOLEX — Potencia Local sin Ataduras',
  needText:
    'Invertir en infraestructura propia ahorra miles de dólares en nube, pero tradicionalmente obliga al operador a estar físicamente frente al escritorio.',
  solutionText:
    'MOLEX es el puente móvil y multiplataforma del ecosistema. Despierta la estación de trabajo con Wake-on-LAN, abre consola segura por SSH y transmite el escritorio completo con video H.264 acelerado por hardware y ultra-baja latencia.',
  hostStation: {
    name: 'Estación Base LEIKA',
    hardware: 'Ryzen 9 7900 · RTX 5060 Ti 16 GB',
    hostedModules: ['AXIS Cockpit', 'BOB 4D Core', 'AURORA Engine', '26 Git Repos'],
  },
  scenarios: [
    {
      id: 'android',
      label: 'Desde Móvil Android',
      shortTag: 'MOVILIDAD 5G / WI-FI',
      deviceTitle: 'Teléfono Android',
      deviceSubtitle: 'Control total de bolsillo en cualquier lugar',
      summary:
        'Enciende el equipo principal a distancia con Wake-on-LAN, autoriza la cola de Carril Ámbar en AURORA o controla el escritorio completo de AXIS con streaming H.264 fluido desde el teléfono.',
      connectionType: 'Wake-on-LAN → Túnel SSH Cifrado → Stream H.264 HW',
      protocolSteps: [
        { label: 'Wake-on-LAN', shortDetail: 'Despierta la estación bajo demanda' },
        { label: 'Túnel SSH Cifrado', shortDetail: 'Consola segura por llave privada' },
        { label: 'Stream H.264 HW', shortDetail: 'Video acelerado · baja latencia' },
      ],
      metrics: [
        { label: 'Carga en móvil', value: 'Mínima (solo visor)' },
        { label: 'Aceleración video', value: 'H.264 por hardware' },
        { label: 'Acceso al ecosistema', value: 'AXIS + BOB + AURORA' },
      ],
      capabilities: [
        'Encendido remoto seguro de la estación base cuando está en reposo.',
        'Aprobación táctil del Carril Ámbar de AURORA en menos de 5 minutos.',
        'Consola SSH directa para despliegues, diagnóstico y control de servicios.',
      ],
    },
    {
      id: 'laptop',
      label: 'Desde Laptop Ligera',
      shortTag: 'TRABAJO HÍBRIDO / REUNIONES',
      deviceTitle: 'Laptop Ligera',
      deviceSubtitle: 'Potencia de workstation en equipo ultraportátil',
      summary:
        'Trabaja desde reuniones o en movimiento en una portátil silenciosa, mientras toda la compilación de los 26 repositorios, la inferencia de BOB y la manufactura de AURORA ocurren en la estación base.',
      connectionType: 'Túnel SSH Cifrado + Escritorio H.264 60 FPS',
      protocolSteps: [
        { label: 'Wake-on-LAN', shortDetail: 'Activación instantánea al conectar' },
        { label: 'Túnel SSH Cifrado', shortDetail: 'Control Git y port-forwarding' },
        { label: 'Stream H.264 HW', shortDetail: 'Escritorio AXIS completo a 60 FPS' },
      ],
      metrics: [
        { label: 'Batería portátil', value: 'Consumo mínimo' },
        { label: 'Datos sensibles en disco', value: '0 MB locales' },
        { label: 'Fluidez de interfaz', value: 'H.264 HW nativo' },
      ],
      capabilities: [
        'Cero archivos confidenciales almacenados en la laptop portátil.',
        'Acceso íntegro a GPU de 16 GB y memoria 4D de BOB sin servidores en la nube.',
        'Ideal para demostraciones técnicas en vivo frente a clientes o dirección.',
      ],
    },
    {
      id: 'workstation',
      label: 'Estación Base Local',
      shortTag: 'NODO ANFITRIÓN SOBERANO',
      deviceTitle: 'Estación Base Local',
      deviceSubtitle: 'Ejecución directa nativa · Latencia cero',
      summary:
        'El corazón físico del ecosistema: opera directamente en el escritorio nativo sin red intermedia y actúa como nodo anfitrión soberano siempre listo para conexiones seguras de MOLEX.',
      connectionType: 'Bus local directo · 0 ms de red · Anfitrión MOLEX',
      protocolSteps: [
        { label: 'Ejecución Nativa', shortDetail: 'AXIS, BOB y AURORA en hardware' },
        { label: 'Daemon SSH / WoL', shortDetail: 'Escucha solo llaves autorizadas' },
        { label: 'Encoder H.264 HW', shortDetail: 'Listo sin penalizar CPU' },
      ],
      metrics: [
        { label: 'Costo nube mensual', value: '$0 USD' },
        { label: 'Latencia de bus', value: 'Nativa (μs)' },
        { label: 'Propiedad de datos', value: '100% física local' },
      ],
      capabilities: [
        'Almacenamiento cifrado local de los 26 repositorios e islas corticales de BOB.',
        'Procesamiento continuo del Carril Verde de AURORA en segundo plano.',
        'Control físico absoluto sobre encendido, red, privacidad y respaldos.',
      ],
    },
  ] as MolexScenario[],
};
