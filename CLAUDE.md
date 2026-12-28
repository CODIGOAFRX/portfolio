# Portfolio de Pedro Gómez (pedrogomez.dev)

Web estática (HTML, CSS y JavaScript sin frameworks) con funciones de Vercel en `api/` y un Worker de
Cloudflare en `worker/`. Todo el texto de la web y de los comentarios va en español de España.

- Contexto de producto: [PRODUCT.md](PRODUCT.md). Sistema visual: [DESIGN.md](DESIGN.md).
- Vista local con las mismas cabeceras y reescrituras que Vercel: `node scripts/serve-local.mjs` (puerto 8010).
- La cifra de «productos públicos» del perfil es el número de fichas de «Productos»: un test avisa si no cuadran.
- Comprobaciones: `npm run check` (sintaxis). Tests: en Windows `node --test` se queda colgado; ejecuta
  cada archivo con `node tests/<archivo>.test.mjs`.
- Cada cambio en un `.js` o `.css` de la portada sube su `?v=` en `index.html` para romper la caché.

## Escenas de la portada

| Archivo | Escena |
|---|---|
| `intro-boot.js` + `intro.js` | Intro «Corte transversal»: el nombre se parte y por la abertura se cuenta en qué trabaja Pedro (frontend, backend, IA y sistemas multiagente). Los textos están en `OFICIOS`. **Ahí no van proyectos ni capturas:** Pedro lo descartó |
| `carga.js` + `carga-hilo.js` | Carga inicial: la Tierra se llena de puntos como un líquido y gira. Cada tramo espera a algo real (página, tipografías) y al final ensaya la portada detrás del telón para que el primer scroll ya vaya fluido. También visita a escondidas lo que da un tirón la primera vez (`VISITAS` en `carga.js`: Alhambra, PERA y BookAF); si otra sección se atasca sólo la primera vez, añádela ahí. La dibuja un hilo aparte y, al acabar, `globo.js` la releva en el mismo sitio, tamaño y giro. `intro-boot.js` decide si sale: al llegar y al recargar, no al volver en la misma visita ni con un enlace a una sección. Tope de 8 segundos |
| `mundo.js` + `costas.js` | Las cuentas del globo que comparten la carga (lienzo 2D) y `globo.js` (WebGL): luz, inclinación, tamaño de los puntos y costas. **Los dos tienen que dar los mismos puntos**: si se toca la luz o el semitono en un sitio, hay que tocarlo en el otro. Las costas salen de la máscara de Horizonte |
| `figuras.js` | Las cuatro figuras de esa abertura, hechas con puntos con WebGL. El scroll los lleva de una a otra, una señal roja recorre cada dibujo y el ratón los aparta. Cada figura es una función (`interfaz`, `servicios`, `red`, `agentes`) en el mismo orden que `OFICIOS` |
| `globo.js` | El globo de puntos de toda la página, uno solo. Nace donde lo deja la carga, crece y se queda detrás del nombre; se parte en dos hemisferios con el corte de la intro y sigue creciendo; se junta a la derecha de la cabecera y crece otra vez hasta el perfil. Después va de fondo con poca luz, `scenes.js` lo toma prestado para el amanecer de las tecnologías y en el contacto se para con Granada en rojo. Los puntos ondulan al paso del ratón. `intro.js` le pasa el corte por `window.Portada`. Detrás del nombre baja la luz sin que se vea una franja, y la barra no tiene fondo sobre la portada (Pedro no quiere franjas negras que lo corten). En el móvil asoma bajo la cabecera y luego sólo aparece en sus huecos (`.globo-hueco`). Los puntos encogen antes de llegar a una sección que los tapa: **si una sección nueva lleva `z-index` y fondo propio, añádela a `situar`** |
| `hilo.js` | «Lo que sé, conectado», entre AFR-MIND y la trayectoria: un hilo rojo une las tecnologías de cada proyecto y al final se puede pulsar cualquiera. **Al publicar un proyecto, añádelo a `USOS`** (y la tecnología nueva a la lista de `#red` en `index.html`) |
| `trayecto.js` | «Experiencia y formación»: línea de tiempo con los puntos del globo. Cada etapa es un `li` de `index.html` con `data-desde`, `data-hasta` (`hoy` crece solo) y `data-tipo`; al añadir una, basta con copiar el `li`. En escritorio el scroll lleva el presente de 2023 a hoy; en el móvil cada franja se llena al llegar |
| `scenes.js` | Portal de proyectos (el corte de la cabecera) y órbitas del stack. En la primera órbita, la de IA, el orquestador manda señales rojas a los demás agentes |
| `horizonte.js` | Ficha Horizonte, entre Alhambra y Palimpsesto: carga el sombreador de su web (`/proyecto/horizonte/gl.js`, función `descenso`) y acerca la cámara mientras la ficha cruza la pantalla. Si cambia esa función en el repo de Horizonte, hay que revisarlo aquí |
| `script.js` | Barra, navegación y lista de «Otros proyectos» |

**Rendimiento:** aligerar nunca puede bajar la calidad (norma de Pedro): compara capturas al doble de resolución antes y después. En los lienzos 2D que se redibujan, agrupa los tramos en un trazo por color; en lo que escuche el scroll, no toques el documento si nada ha cambiado.

Reglas: todas las escenas avanzan y retroceden con la posición del scroll (nada que se reproduzca solo,
salvo la entrada del globo al cargar, su giro lento y la señal roja de las figuras),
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

1. Sigue `DESIGN.md` (toda la página de noche, un único rojo `#e5322d` por escena, Georgia + Arial).
2. Comprueba escritorio (1440×900) y móvil (390×844).
3. Pasa `/impeccable audit` sobre lo que has tocado.
