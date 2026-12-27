# Portfolio de Pedro Gómez (pedrogomez.dev)

Web estática (HTML, CSS y JavaScript sin frameworks) con funciones de Vercel en `api/` y un Worker de
Cloudflare en `worker/`. Todo el texto de la web y de los comentarios va en español de España.

- Contexto de producto: [PRODUCT.md](PRODUCT.md). Sistema visual: [DESIGN.md](DESIGN.md).
- Vista local con las mismas cabeceras y reescrituras que Vercel: `node scripts/serve-local.mjs` (puerto 8010).
- Comprobaciones: `npm run check` (sintaxis). Tests: en Windows `node --test` se queda colgado; ejecuta
  cada archivo con `node tests/<archivo>.test.mjs`.
- Cada cambio en un `.js` o `.css` de la portada sube su `?v=` en `index.html` para romper la caché.

## Escenas de la portada

| Archivo | Escena |
|---|---|
| `intro-boot.js` + `intro.js` | Intro «Corte transversal»: el nombre se parte y por la abertura se cuenta en qué trabaja Pedro (frontend, backend, IA y sistemas multiagente). Los textos están en `OFICIOS`. **Ahí no van proyectos ni capturas:** Pedro lo descartó |
| `letra.js` + `carga.js` + `carga-hilo.js` | Carga inicial: la P de Pedro escrita con los puntos del fondo, que al acabar se abre y se convierte en él. Cada tramo espera a algo real (página, tipografías) y al final ensaya la portada detrás del telón para que el primer scroll ya vaya fluido. También visita a escondidas lo que da un tirón la primera vez (`VISITAS` en `carga.js`: Alhambra, PERA y BookAF); si otra sección se atasca sólo la primera vez, añádela ahí. La dibuja un hilo aparte. `intro-boot.js` decide si sale: al llegar y al recargar, no al volver en la misma visita ni con un enlace a una sección. Tope de 8 segundos |
| `figuras.js` | Las cuatro figuras de esa abertura, hechas con puntos con WebGL. El scroll los lleva de una a otra, una señal roja recorre cada dibujo y el ratón los aparta. Cada figura es una función (`interfaz`, `servicios`, `red`, `agentes`) en el mismo orden que `OFICIOS` |
| `puntos.js` | Fondo de la portada: degradado de malla con puntos de imprenta (WebGL 2) que ondulan al paso del ratón. Está presente en toda la portada, mide dónde cae el texto para dejarlo sobre lo oscuro, llega hasta el borde de arriba (sobre la portada la barra no tiene fondo: Pedro no quiere una franja negra que lo corte) y se funde abajo con la página blanca |
| `hilo.js` | «Lo que sé, conectado», entre AFR-MIND y la trayectoria: un hilo rojo une las tecnologías de cada proyecto y al final se puede pulsar cualquiera. **Al publicar un proyecto, añádelo a `USOS`** (y la tecnología nueva a la lista de `#red` en `index.html`) |
| `scenes.js` | Trayectoria, portal de proyectos (el corte de la cabecera) y órbitas del stack |
| `horizonte.js` | Pieza destacada Horizonte: carga el sombreador de su web (`/proyecto/horizonte/gl.js`, función `descenso`) y acerca la cámara con el scroll. Si cambia esa función en el repo de Horizonte, hay que revisarlo aquí |
| `script.js` | Globo de fondo (`WireGlobe`), navegación y proyectos |

**Rendimiento:** aligerar nunca puede bajar la calidad (norma de Pedro): compara capturas al doble de resolución antes y después. En los lienzos 2D que se redibujan, agrupa los tramos en un trazo por color; en lo que escuche el scroll, no toques el documento si nada ha cambiado.

Reglas: todas las escenas avanzan y retroceden con la posición del scroll (nada que se reproduzca solo,
salvo la onda de 45 segundos del fondo de la portada, que pidió Pedro, y la señal roja de las figuras),
funcionan sin JavaScript y tienen alternativa con `prefers-reduced-motion`.

## Skills de este proyecto

Instaladas en `.claude/skills/` (proyecto) o a nivel de usuario. Úsalas así:

| Skill | Dónde | Cuándo usarla |
|---|---|---|
| `impeccable` | proyecto | Para cualquier trabajo de diseño o UI. Usa `/impeccable audit` antes de dar un diseño por terminado y `/impeccable polish` como pasada final. Lee `PRODUCT.md` y `DESIGN.md`. Su hook revisa los archivos de UI tras cada edición. |
| `design-taste-frontend` (taste-skill) | proyecto y usuario | Al diseñar o rediseñar secciones públicas (hero, landing, proyecto): dirección de arte y reglas anti «hecho por IA». |
| `image-to-code` | proyecto | Cuando el punto de partida es una captura o un boceto. |
| `ui-ux-pro-max` | usuario | Para consultar paletas, tipografías, guías de UX y presets de animación antes de decidir. |
| `web-design-guidelines` | proyecto y usuario | Al revisar UI: «revisa la accesibilidad», «audita el diseño». |
| `playwright-cli` | proyecto y usuario | Para abrir la web en un navegador real, hacer capturas y probar flujos (`npx playwright cli <comando>`). |
| `awesome-design` | proyecto | Sólo si se decide adoptar el DESIGN.md de una marca concreta. Ahora mismo se sigue el lenguaje propio de la web (ver `DESIGN.md`). |

Subagentes en `.claude/agents/`: `frontend-developer`, `javascript-pro`, `ui-designer`,
`accessibility-tester` y `code-reviewer` (de VoltAgent), más los de impeccable (`impeccable-*`).

Antes de dar por terminado un cambio visual:

1. Sigue `DESIGN.md` (paleta blanco y negro, un único rojo `#e5322d` por escena, Georgia + Arial).
2. Comprueba escritorio (1440×900) y móvil (390×844).
3. Pasa `/impeccable audit` sobre lo que has tocado.
