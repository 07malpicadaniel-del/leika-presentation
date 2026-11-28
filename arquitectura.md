# Arquitectura de Producto y Contenido — Web Interactiva Ecosistema LEIKA

## 1. Propósito y Audiencia
Construir una aplicación web interactiva de presentación ejecutiva para mostrar el **Ecosistema LEIKA**, diseñado y desarrollado como una arquitectura completa de tecnología soberana (*local-first*).

* **Objetivo principal:** Presentar capacidades de ingeniería de sistemas, inteligencia artificial privada, automatización comercial y diseño de producto ante empresas, directivos, clientes potenciales y contactos estratégicos.
* **Tono comunicativo:** Ejecutivo, sobrio, claro y orientado a problemas reales de negocio. Evitar jerga agresiva o de laboratorio sin contexto; usar un enfoque de **necesidad empresarial -> solución en LEIKA -> prueba medible**.
* **Modos de uso:**
  1. **Modo Presentación (en vivo):** Navegación secuencial controlada por flechas del teclado (`ArrowRight` / `ArrowLeft` / `ArrowDown` / `ArrowUp`) o barra lateral minimalista, ideal para proyectar o compartir pantalla en reuniones.
  2. **Modo Exploración (asíncrono):** Navegación libre para compartir el enlace con contactos y permitirles probar cada módulo a su ritmo.

---

## 2. Identidad Visual y Principios de UI
La web debe reflejar la estética nativa de **AXIS**, transmitiendo precisión, sobriedad y madurez de producto:

* **Paleta:** Monocromática de alto contraste en modo oscuro (`#09090B` fondo principal, `#111114` superficies elevadas, `#27272A` bordes sutiles de `1px`, `#FAFAFA` texto principal, `#A1A1AA` texto secundario). Usar un único acento técnico muy contenido (por ejemplo, blanco puro o verde/ámbar semántico exclusivo para estados operativos como *Carril Verde* y *Carril Ámbar* o indicadores de mejora).
* **Tipografía:** Sans-serif geométrica limpia para narrativa (`Inter` o sistema equivalente) combinada con fuente monoespaciada (`JetBrains Mono` o `ui-monospace`) exclusivamente para métricas, etiquetas de sistema y la vista técnica de benchmarks.
* **Cero saturación visual:** Sin emojis decorativos, sin gradientes neón, sin librerías 3D pesadas. Toda la interacción debe sentirse instantánea, nítida y fluida (`60 FPS` usando CSS, SVG y Canvas 2D ligero si aplica).

---

## 3. Stack Tecnológico (Cero Fricción de Dependencias)
Para evitar conflictos de paquetes y mantener un build rápido y portable (listo para despliegue estático en Vercel, Netlify o Cloudflare Pages):

* **Framework:** `Vite` + `React` + `TypeScript`
* **Estilos:** `Tailwind CSS v4` (`@import "tailwindcss";`)
* **Iconografía:** `lucide-react` (única librería visual externa)
* **Gestor de paquetes:** `pnpm`
* **Restricción estricta:** No instalar `three`, `@react-three/fiber`, `framer-motion`, `recharts`, ni frameworks de componentes pesados. Todas las gráficas de barras comparativas, diagramas nodales e interacciones se construyen con componentes React puros, SVG y transiciones CSS nativas.

---

## 4. Hilo Narrativo: Mapa del Ecosistema (6 Vistas)

### Vista 1: Portada — Ecosistema LEIKA
* **Concepto:** Presentar LEIKA como una infraestructura integral que reemplaza el modelo fragmentado de múltiples suscripciones SaaS por un entorno propio, rápido y privado.
* **Contenido clave:**
  * Título principal: **LEIKA — Tecnología Soberana de Punta a Punta**.
  * Subtítulo ejecutivo: *Infraestructura privada de IA, automatización comercial, control remoto de hardware y operación centralizada en un solo ecosistema.*
  * Indicadores de anclaje rápido (3 métricas resumen):
    * `$0` en renta de servidores nube para cómputo central.
    * Respuesta de memoria asociativa en microsegundos (`$\mu\text{s}$`).
    * Control humano auditable en cada decisión crítica.
  * Botones de entrada: **Iniciar Presentación** (modo guiado) y **Explorar AXIS** (salto directo al mapa interactivo).

---

### Vista 2: El Núcleo — AXIS (Necesidades y Mapa del Ecosistema)
* **Necesidad que resuelve:** Las empresas operan fragmentadas entre decenas de pestañas (repositorios, asistentes de IA, CRMs, paneles de métricas) con datos dispersos y costos crecientes por usuario.
* **Qué es AXIS:** Es el cockpit nativo de escritorio donde vive todo el ecosistema LEIKA. Centraliza en una sola aplicación local los repositorios Git de la organización (26 repositorios locales sincronizados con estado vivo), el cerebro de **BOB**, el motor comercial **AURORA** y la operación conectada con **MOLEX**.
* **Micro-interacción principal ("Simulador de Cabina AXIS"):**
  * Una réplica minimalista y limpia de la interfaz de AXIS con una barra lateral de 4 módulos seleccionables:
    1. `Workspace & Git Local` (Repositorios y operación unificada)
    2. `BOB — Cerebro Privado` (Memoria 4D e inteligencia local)
    3. `AURORA — Motor Comercial` (Prospección y manufactura de activos)
    4. `MOLEX — Puente Remoto` (Movilidad sobre hardware propio)
  * Al hacer clic en cada módulo dentro de la cabina simulada, el panel derecho actualiza dinámicamente: **El Dolor Empresarial**, **Cómo lo resuelve LEIKA**, **Flujo de datos con los demás módulos** y un botón directo para profundizar en esa sección.

---

### Vista 3: BOB — Inteligencia Privada y Laboratorio de Benchmarks
* **Necesidad que resuelve:** Adoptar IA en una empresa hoy suele implicar elegir entre velocidad, costo recurrente por tokens o el riesgo de exponer propiedad intelectual en servidores de terceros.
* **Qué resuelve BOB (3 pilares ejecutivos):**
  1. **Memoria Asociativa 4D:** Conecta causas, dependencias y vigencia temporal entre proyectos en lugar de buscar solo palabras parecidas.
  2. **Islas Corticales Aisladas:** Separa el conocimiento por área (ej. *Código*, *Ventas*, *Reglas Base*) evitando contaminación cruzada de datos.
  3. **Escudo de Privacidad Zero-Knowledge (Quirón):** Si se requiere apoyo externo, ofusca automáticamente nombres de clientes, rutas y métricas confidenciales antes de salir y re-hidrata la respuesta localmente.

* **Micro-interacción 1 — Simulador Rápido del Escudo Quirón:**
  * Un pequeño bloque interactivo con interruptor (`Vista Interna (Local)` vs. `Lo que ve la Nube`) donde un ejemplo real (ej. nombre de empresa, tarifa y proyecto interno) se transforma visualmente en identificadores anónimos (`Symbol_Node_01`, `Entity_Alpha`).

* **Micro-interacción 2 — Tablero de los 4 Benchmarks vs. Industria (Doble Capa):**
  * Incluye un interruptor global en la parte superior del tablero: **`Vista Ejecutiva` (por defecto)** y **`Vista Técnica`**.
  * Muestra una tarjeta o selector interactivo para los 4 experimentos validados empíricamente en hardware local (AMD Ryzen 9 7900 + RTX 5060 Ti 16 GB), con barras animadas en CSS/SVG que comparan el enfoque tradicional frente a BOB:

  | # | Nombre Ejecutivo / Técnico | Lectura Ejecutiva (Negocio) | Baseline Tradicional vs. BOB (Vista Técnica) | Mejora Verificada |
  | :--- | :--- | :--- | :--- | :--- |
  | **1** | **Memoria Asociativa 4D** / *Hipergrafo CSR vs. K-NN Plano* | Conecta causas y dependencias entre proyectos al instante, encontrando respuestas que los buscadores tradicionales omiten. | K-NN plano: `$1,674.85\,\mu\text{s}$` (`$0.0\%$` recall multi-salto) vs. Hipergrafo 4D CSR: `$1.38\,\mu\text{s}$` (`$100.0\%$` recall). | **`$1,214.2\times$` más rápido** (`$-99.92\%$` latencia) y **`$100\%$` precisión causal** |
  | **2** | **Subconsciente de Bajo Consumo** / *Motor SNN LIF (SoA 64B) vs. Reloj Discreto (AoS)* | Monitorea eventos en segundo plano sin despertar la GPU ni saturar la memoria, activando cómputo pesado solo cuando importa. | Reloj discreto AoS: `$7,550.56\,\mu\text{s}$` (`$2,304\text{ KB}$` RAM) vs. Motor SNN por eventos SoA: `$209.83\,\mu\text{s}$` (`$129\text{ KB}$` RAM). | **`$36.0\times$` más rápido** (`$-97.22\%$` latencia) y **`$-94.40\%$` menos RAM** |
  | **3** | **Aprendizaje y Escala en Memoria** / *Crossbar Memristivo Lock-Free vs. Integrador ODE RK4* | Ajusta conexiones internas a gran escala en tiempo real dentro de la caché del procesador, evitando bloqueos y costos de servidor. | Integrador RK4 con bloqueos: `$420.60\,\mu\text{s}$`, `$10,240\text{ KB}$` RAM vs. Crossbar Lock-Free (`u16`/`AtomicU64`): `$161.92\,\mu\text{s}$`, `$512\text{ KB}$` RAM. | **`$51.93\times$` capacidad de escala**, **`$2.6\times$` más rápido** y **`$-95.00\%$` RAM** |
  | **4** | **Priorización en Tiempo Real** / *Planificador AER (`$O(1)$`) vs. Time-Slice (CFS)* | Bajo ráfagas críticas de tareas simultáneas, los planificadores tradicionales colapsan y descartan eventos; BOB procesa el 100% sin pérdidas. | Planificador tradicional CFS: `$19,916$` eventos perdidos de `$20,000$` (`$99.58\%$` drop rate) vs. Planificador AER (`tzcnt`): `$0$` perdidos (`$0.00\%$` drop rate). | **`$-100\%$` pérdida de eventos críticos** (`$0.00\%$` drop rate) |

  * **Bloque de Contexto de Industria (Barra comparativa visual):**
    * Estándar comercial/académico actual en memoria para agentes (ej. Graphiti, HippoRAG 2, Mem0 sobre Python y bases externas): `$50\text{ ms}$` a `$200\text{ ms}$`.
    * BOB en local (Rust nativo): enrutamiento en `$2.16\,\mu\text{s} - 3.10\,\mu\text{s}$` y recuperación en Hipocampo 4D en `$5.30\,\mu\text{s} - 62.1\,\mu\text{s}$` (más de `$2,000\times$` más rápido sin servidores externos).

---

### Vista 4: AURORA — Motor Comercial Autónomo y Cumplimiento
* **Necesidad que resuelve:** Adquirir clientes B2B/B2C de forma personalizada suele requerir equipos grandes de prospección, agencias de contenido y presupuestos altos en pauta.
* **Qué resuelve AURORA:** Vive como módulo nativo dentro de AXIS y automatiza la inteligencia comercial de principio a fin a costo marginal cercano a cero (`$0` en nube local; stack opcional multi-IA de `$60 - $80\text{ USD/mes}$`):
  1. **Detección en fuentes públicas verificables:** Identifica empresas y señales comerciales abiertas con trazabilidad de origen.
  2. **Perfilado contextual:** Cruza necesidades con la oferta ideal utilizando el cerebro local de BOB.
  3. **Manufactura de activos personalizados:** Genera dossiers ejecutivos en PDF, guiones, voz y piezas de video corto listas para publicación.
  4. **Control humano y privacidad:** Protegido por `PiiFirewall` (cero fuga de datos personales) y cumplimiento de la LFPDPPP (purga física inmediata ante *opt-out*).
* **Micro-interacción ("Control de Doble Carril"):**
  * Un interruptor limpio que alterna entre:
    * **Carril Verde (Autónomo 24/7):** Análisis de fuentes públicas, enriquecimiento de contexto, creación de borradores/videos y consolidación de métricas.
    * **Carril Ámbar (Revisión Humana — 5 min/día):** Cola de aprobación en AXIS (y vista móvil segura) donde una persona autoriza con un clic cualquier contacto 1-a-1, mensaje a clientes o cambio de código antes de salir al exterior.

---

### Vista 5: MOLEX — Potencia Local sin Ataduras
* **Necesidad que resuelve:** Invertir en infraestructura propia ahorra miles de dólares en nube, pero tradicionalmente obliga al operador a estar físicamente frente al escritorio.
* **Qué resuelve MOLEX:** Es el puente móvil y multiplataforma del ecosistema. Permite despertar la estación de trabajo de forma remota (Wake-on-LAN), ejecutar consola segura por SSH y transmitir el escritorio completo con video H.264 acelerado por hardware y ultra-baja latencia directo hacia un teléfono Android o una laptop ligera.
* **Micro-interacción ("Selector de Escenario Remoto"):**
  * Tres tarjetas/botones interactivos (`Desde Móvil Android`, `Desde Laptop Ligera`, `Estación Base Local`) que muestran en un diagrama de conexión minimalista qué ocurre en cada escenario (encendido remoto, túnel seguro, streaming de video fluido, acceso total a AXIS, BOB y AURORA desde cualquier lugar).

---

### Vista 6: Aplicaciones Empresariales y Cierre (Contacto)
* **Enfoque de venta y networking:** Traducir lo que el visitante acaba de ver en valor concreto para su organización.
* **Bloques de valor ("Qué puedo construir o aportar"):**
  1. **Agentes de IA Privados y Locales:** Automatización sobre datos internos sin fugas a la nube ni costos descontrolados por token.
  2. **Motores de Operación Comercial:** Sistemas a medida para investigación de mercado, generación de propuestas y flujos con aprobación humana.
  3. **Software Nativo de Alto Rendimiento:** Aplicaciones de escritorio, herramientas internas y sistemas críticos optimizados en memoria y latencia.
  4. **Integración de Infraestructura Propia:** Conectividad remota segura y paneles unificados para centralizar herramientas dispersas.
* **Cierre:** Espacio editable (con placeholders claros en un archivo `src/data/content.ts`) para nombre completo, rol, correo electrónico, GitHub, LinkedIn y botón de copiar correo con confirmación visual.

---

## 5. Arquitectura de Carpetas Recomendada
Mantener una separación estricta entre **datos/copy** y **componentes visuales** para poder ajustar textos, métricas o agregar módulos de LEIKA en segundos sin tocar el diseño:

```text
leika-showcase/
├── arquitectura.md
├── package.json
├── vite.config.ts
├── index.html
└── src/
    ├── main.tsx
    ├── index.css                 # @import "tailwindcss"; y tokens monocromáticos
    ├── App.tsx                   # Orquestador de vistas, modo presentación/libre y navegación por teclado
    ├── data/
    │   └── content.ts            # Todo el copy ejecutivo/técnico, benchmarks de BOB y datos de contacto
    ├── components/
    │   ├── TopBar.tsx            # Indicador de progreso, selector Presentación/Explorar, navegación rápida
    │   ├── AxisCockpitMock.tsx   # Micro-interacción Vista 2 (cabina interactiva de AXIS)
    │   ├── QuironSimulator.tsx   # Micro-interacción Vista 3A (toggle datos reales vs. nube)
    │   ├── BobBenchmarks.tsx     # Micro-interacción Vista 3B (4 benchmarks + toggle Ejecutivo/Técnico + barra industria)
    │   ├── AuroraLanes.tsx       # Micro-interacción Vista 4 (Carril Verde vs. Carril Ámbar)
    │   └── MolexBridge.tsx       # Micro-interacción Vista 5 (selector de dispositivos y flujo remoto)
    └── sections/
        ├── HeroSection.tsx
        ├── AxisSection.tsx
        ├── BobSection.tsx
        ├── AuroraSection.tsx
        ├── MolexSection.tsx
        └── ContactSection.tsx
```

---

## 6. Criterios de Calidad y Verificación
1. **Navegación impecable:** En *Modo Presentación*, las teclas de flecha avanzan y retroceden de sección limpiamente con indicador de diapositiva (`01 / 06` a `06 / 06`). En *Modo Exploración*, el scroll vertical es fluido con menú superior fijo.
2. **Responsividad real:** Debe verse impecable en proyector/monitor `16:9` (`1920x1080`), pantallas ultrawide y teléfonos móviles (para cuando se comparta el enlace por WhatsApp o LinkedIn).
3. **Cero dependencias rotas:** Compilación limpia verificada con `pnpm build` y cero errores de TypeScript (`tsc --noEmit`).
4. **Copy 100% centralizado:** Ningún dato de benchmark o texto largo debe quedar disperso; todo debe vivir en `src/data/content.ts` para iterar rápido.