---
name: Pedro Gómez — portfolio
description: Editorial de noche, hecho con puntos de imprenta, un único acento rojo y escenas atadas al scroll.
colors:
  night: "#000000"
  night-ink: "#ffffff"
  night-ink-secondary: "#b9b9b6"
  night-ink-tertiary: "#9a9a97"
  night-ink-dim: "#858582"
  night-ink-muted: "#8f8f8c"
  night-rule: "#292929"
  night-rule-strong: "#5c5c5a"
  night-track: "#3a3a3a"
  night-bar: "rgba(0, 0, 0, 0.86)"
  paper: "#ffffff"
  ink: "#111111"
  ink-secondary: "#666666"
  ink-tertiary: "#707070"
  rule: "#e2e2de"
  accent: "#e5322d"
  red-paper: "#f03a2f"
  red-grain: "#8e1610"
  pera-green: "#13261b"
typography:
  display:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "clamp(5rem, 9vw, 10.8rem)"
    fontWeight: 400
    lineHeight: 0.84
    letterSpacing: "-0.065em"
  heading:
    fontFamily: "Georgia, 'Times New Roman', serif"
    fontSize: "clamp(2rem, 5vw, 4rem)"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "Arial, Helvetica, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 500
    letterSpacing: "0.05em"
  code:
    fontFamily: "ui-monospace, 'SFMono-Regular', Menlo, Consolas, monospace"
    fontSize: "0.9rem"
rounded:
  none: "0"
  dot: "50%"
spacing:
  page-x: "6vw"
  section-y: "10vh"
components:
  text-link:
    textColor: "{colors.night-ink}"
    padding: "0 0 0.25rem"
  text-link-accent:
    textColor: "{colors.night-ink}"
  navbar:
    backgroundColor: "{colors.night-bar}"
    textColor: "{colors.night-ink}"
    padding: "1.5rem 6vw"
---

## Overview

Una sola noche hecha con puntos de imprenta: fondo negro de principio a fin, una serif grande para los titulares
y una sans neutra para el texto. Todo gira alrededor de un solo globo de puntos: se llena en la
carga, espera pequeño detrás del nombre, se parte con él, acompaña de fondo por la página y responde al ratón donde queda
a la vista. La única otra tinta es el rojo de la intro, que sale de dentro del nombre
con un cerebro de puntos negros, y el de la carga. Ninguna sección vuelve al blanco: Pedro
lo vivía como «dos páginas web distintas». El color está racionado: un único rojo (`accent`) marca lo que importa en cada
escena (el punto de «en producción», el trazo de una petición, la etapa «Hoy»). Los proyectos destacados
tienen su propio mundo (el verde de Cuadro, el papel antiguo de Catábasis, el blanco de FinanX) y
vuelven siempre a la noche.

La personalidad está en el movimiento: escenas fijadas que avanzan y retroceden exactamente con el scroll,
nunca animaciones que se disparan solas.

## Colors

- `night` y `night-ink*`: fondo y textos de toda la página (los tokens de `:root`). `night-rule` para filetes y
  `night-rule-strong` para bordes de botones y de la columna de Formación.
- `paper` e `ink*`: sólo dentro de las fichas de proyecto. Una regla en `styles.css` les devuelve los colores del
  papel y les pone un filete claro, para que las negras se separen del fondo.
- Detrás de un texto, el globo va siempre con poca luz (gris `#333333` como mucho).
- Puntos: del `#333333` del fondo al blanco de la tierra iluminada, en una trama girada 30° (9 px; 6,5 px en el móvil).
  El tamaño lleva la luz: mar pequeño y gris, tierra grande y clara. Detrás del nombre bajan hasta que se lee.
- `accent` (#e5322d): sólo para un elemento por escena. Nunca en fondos grandes ni en texto largo.
- `red-paper` (#f03a2f) con tinta negra y grano `red-grain`: sólo en la intro, al abrirse el nombre, y en la carga. Entra y
  sale siempre deshecho en puntos que engordan hasta tapar el negro, nunca con un corte seco. Encima, todo el texto va en negro.

## Typography

- Display y titulares: Georgia, tracking negativo, peso 400–500. El nombre del hero es la pieza tipográfica principal.
- Texto: Arial/Helvetica, 1rem, interlineado 1.5, medida 65–75 caracteres.
- Etiquetas: mayúsculas pequeñas con espaciado (0.05–0.24em).
- Monoespaciada sólo para código real (por ejemplo, un comando o una llamada).

## Layout

Márgenes laterales de `6vw`, contenido máximo de 1400px, secciones con 10–15vh de aire vertical.
Las escenas con scroll usan un escenario `position: sticky` de `100lvh` dentro de una sección más alta.

## Elevation & Depth

Plano. La profundidad sale de capas y escala, no de sombras. Sombras sólo suaves y con desplazamiento
(capturas de proyectos).

## Shapes

Esquinas rectas. El único círculo es el punto (estado, etapas, nodos).

## Components

- Enlaces de texto con subrayado de 1px (`text-link`); el de AFR-MIND con subrayado rojo.
- Barra de navegación negra translúcida con desenfoque y el logo que alterna «Desarrollador.» / «Pedro Gómez.».
- Fichas de proyecto (`case-study`): navegador con captura + texto con `dl` de hechos.

## Do's and Don'ts

- Sí: escenas atadas al scroll, reversibles, con alternativa para movimiento reducido y sin JS.
- Sí: datos y código reales en las escenas (las tecnologías reales en la intro, qué usa cada proyecto en el hilo).
- No: animaciones que se reproducen solas al pasar un punto, gradientes de texto, glassmorphism decorativo,
  tarjetas iguales de icono + título + texto, emojis como iconos.
- No: más de un rojo por escena.
