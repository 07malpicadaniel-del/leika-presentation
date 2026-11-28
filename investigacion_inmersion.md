# Investigación de Diseño Inmersivo — Experiencia "Dentro del Ecosistema LEIKA"

Este documento recopila los sitios web de referencia, repositorios open-source y patrones de ingeniería de interfaz investigados para transformar la presentación de **LEIKA** en una **experiencia inmersiva tipo sistema operativo / cabina operativa**, sin sacrificar velocidad ni romper el stack ligero (`Vite + React + TypeScript + Tailwind CSS v4 + lucide-react`, cero dependencias 3D pesadas).

---

## 1. Webs de Referencia Analizadas

| Referencia | URL | Qué la hace sentirse "dentro del producto" | Qué adaptamos para LEIKA |
| :--- | :--- | :--- | :--- |
| **Linear** | https://linear.app | Superficies oscuras por capas, bordes de `1px`, iluminación ambiental sutil y UI real embebida en lugar de capturas estáticas. | Escala de superficies obsidiana, bordes especulares y la cabina interactiva viva de AXIS. |
| **Raycast** | https://raycast.com | Metáfora de paleta de comandos (`⌘K` / `Ctrl+K`) que convierte el sitio en una extensión operable del software de escritorio. | **Paleta de Comandos global (`⌘K`)** capaz de navegar entre módulos y disparar acciones reales dentro de la presentación. |
| **Anduril (Lattice)** | https://anduril.com | Estética de centro de mando: telemetría en tiempo real, flujo de nodos/eventos vivos y capas HUD sobrias orientadas a misión. | **Consola de Telemetría Viva (HUD)** conectada a cada interacción real del visitante y malla espacial reactiva en Canvas 2D. |
| **Warp** | https://warp.dev | Bloques interactivos de consola de alta velocidad con respuesta inmediata y diseño técnico enfocado en ingeniería moderna. | Logs estructurados en vivo con timestamps, latencias reales en microsegundos (`μs`) y simulación de handshake en MOLEX. |
| **Stripe** | https://stripe.com | Transiciones limpias entre estados técnicos y de negocio, combinando claridad ejecutiva con profundidad técnica bajo demanda. | Doble capa `Vista Ejecutiva / Vista Técnica` en BOB y transiciones fluidas entre carriles en AURORA. |

---

## 2. Repositorios Open-Source de Referencia

| Repositorio | URL en GitHub | Arquitectura y patrón clave | Inspiración aplicada en LEIKA |
| :--- | :--- | :--- | :--- |
| **daedalOS** | https://github.com/DustinBrett/daedalOS | Referente máximo de sistema operativo completo en navegador (React + TypeScript): gestión de ventanas, terminal interna y estado vivo persistente. | Sensación de "cabina viva" donde el visitante no solo lee texto, sino que opera módulos conectados por un bus de eventos común. |
| **Puter** | https://github.com/HeyPuter/puter | Entorno de escritorio web completo con apps integradas dentro de un solo shell reactivo sin recargas. | Navegación en un único shell espacial donde `AXIS`, `BOB`, `AURORA` y `MOLEX` coexisten como subsistemas activos. |
| **win11React** | https://github.com/blueedgetechno/win11React | Simulación fluida de escritorio nativo con React y Tailwind CSS, widgets interactivos y barra inferior tipo dock. | Barra inferior de presentación evolucionada a **Dock de Operación LEIKA** con telemetría viva, acceso a consola y estado del nodo local. |
| **macos-portfolio** | https://github.com/xiaopeng-ye/macos-portfolio | Escritorio interactivo con Vite + React + TypeScript + Tailwind que demuestra que no se necesita WebGL pesado para lograr sensación táctil nativa. | Ventana nativa de AXIS con barra de título, indicadores de estado y telemetría local en tiempo real. |
| **cmdk** | https://github.com/pacocoursey/cmdk | Estándar de industria para menús de comandos accesibles, búsqueda difusa y navegación por teclado en React. | Implementación nativa ligera (sin librerías externas) de la paleta `⌘K / Ctrl+K` con búsqueda en vivo y ejecución directa de acciones en LEIKA. |
| **Slidev** | https://github.com/slidevjs/slidev | Presentaciones técnicas interactivas sobre Vite donde cada diapositiva ejecuta componentes vivos con modo presentador. | Doble modo `Presentación` / `Exploración` con controles discretos de teclado (`←`, `→`, `⌘K`) y progreso por módulo. |
| **impress.js** | https://github.com/impress/impress.js | Presentaciones espaciales basadas en cámara virtual y transformaciones CSS nativas de alto rendimiento. | Transiciones direccionales con profundidad espacial sincronizadas con la cámara virtual en Canvas 2D. |

---

## 3. Cómo Lograr Inmersión Real a 60 FPS sin Three.js ni Framer Motion

La investigación de motores espaciales en **HTML5 Canvas 2D + CSS nativo** demuestra que se puede crear una sensación auténtica de profundidad ("estar dentro del sistema") manteniendo un bundle ultraligero:

1. **Cámara Virtual 2.5D en Canvas 2D (`lerp`):** En lugar de un fondo estático, un `<canvas>` de alta densidad (`devicePixelRatio`) interpola suavemente (`panX`, `panY`, `zoom`) y adapta el color y el patrón de actividad cada vez que cambias de módulo (`LEIKA` → `AXIS` → `BOB` → `AURORA` → `MOLEX`), reaccionando con paralaje sutil al puntero y respetando `prefers-reduced-motion`.
2. **Bus de Eventos Vivo del Ecosistema:** Cada clic del usuario o presentador (cambiar pestaña en AXIS, activar el Escudo Quirón, pasar BOB a Vista Técnica, autorizar o purgar un registro en AURORA, o ejecutar el handshake Wake-on-LAN en MOLEX) emite un evento real con marca de tiempo y módulo hacia un **HUD de Telemetría Viva** visible y expandible desde el dock inferior.
3. **Paleta de Comandos Operable (`⌘K` / `Ctrl+K`):** Permite comandar toda la presentación desde el teclado como si ya estuvieras dentro de AXIS: saltar a cualquier módulo, encender el Escudo Quirón, abrir el Carril Ámbar, cambiar a Vista Técnica o despertar la estación base en MOLEX con un solo `Enter`.
4. **Transiciones Espaciales Direccionales:** Al avanzar o retroceder entre vistas en Modo Presentación, las vistas entran con desplazamiento direccional y leve escala de profundidad sincronizadas con el desplazamiento del campo de nodos en el Canvas 2D.
5. **Secuencia Interactiva de Handshake en MOLEX:** Botón interactivo *"Simular conexión remota (WoL → SSH → H.264)"* que recorre en vivo las 3 fases de encendido y enlace cifrado iluminando el diagrama SVG paso a paso y registrando cada paquete en la consola de telemetría.

---

## 4. Mapa de Componentes Inmersivos Implementados

- `src/components/EcosystemCanvas.tsx` — Campo espacial interactivo en Canvas 2D (`60 FPS`, cámara virtual con `lerp`, paralaje sutil y estados visuales propios por módulo).
- `src/components/CommandPalette.tsx` — Paleta de comandos `⌘K / Ctrl+K` estilo Raycast/Linear para operar la presentación completa desde el teclado.
- `src/components/LiveTelemetryDrawer.tsx` — Consola HUD desplegable de eventos reales del ecosistema conectada al dock inferior.
- **Integración reactiva en `App.tsx`, `TopBar.tsx`, `AxisCockpitMock.tsx`, `QuironSimulator.tsx`, `BobBenchmarks.tsx`, `AuroraLanes.tsx` y `MolexBridge.tsx`** — Todas las micro-interacciones reportan telemetría real y responden a comandos directos desde `⌘K`.
