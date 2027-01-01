// Intro de la portada: «Corte transversal».
// Una línea cruza el nombre y lo corta por la mitad. Al bajar, las dos mitades se separan y por la abertura sale
// el rojo hasta llenar la pantalla: dentro hay un cerebro de puntos (cerebro.js y trama.js). Se enciende una zona
// por oficio (frontend, backend, IA y sistemas multiagente) y sus puntos construyen la figura que lo cuenta.
// Después el nombre se cierra y sube a su sitio en la cabecera, donde entra el resto del texto. Detrás está el
// globo (globo.js), siempre pequeño: se parte con el nombre, se junta al cerrarse y pasa a la derecha de la cabecera.
// La escena depende sólo de la posición del scroll: avanza y retrocede con la rueda.
// El nombre real (h1) sigue en el HTML; las mitades son una copia visual.
(() => {
    const root = document.documentElement;
    const hero = document.getElementById('hero');
    const stage = hero && hero.querySelector('.hero-stage');
    const content = hero && hero.querySelector('.hero-content');
    const nameEl = hero && hero.querySelector('.name');
    if (!root.classList.contains('has-intro') || !hero || !stage || !content || !nameEl) {
        root.classList.remove('has-intro');
        return;
    }

    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const mix = (a, b, k) => a + (b - a) * k;
    const prog = (t, a, b) => clamp((t - a) / (b - a));
    const ease = x => (x <= 0 ? 0 : x >= 1 ? 1 : x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);
    const out = x => 1 - Math.pow(1 - clamp(x), 3);

    // Lo que se cuenta en la abertura, en el mismo orden que TURNOS (cerebro.js) y las figuras de trama.js
    const OFICIOS = [
        { nombre: 'Frontend', texto: 'Interfaces rápidas y accesibles, en el ordenador y en el móvil: de un panel de gestión a una escena en 3D.', con: 'React, TypeScript, Three.js y WebGL' },
        { nombre: 'Backend', texto: 'Reglas de negocio y servicios independientes, cada uno con su base de datos.', con: 'Java, Spring Boot, Python y PostgreSQL' },
        { nombre: 'IA', texto: 'Redes neuronales programadas desde cero y modelos conectados a datos y herramientas.', con: 'Python, TensorFlow, Scikit-learn y MCP' },
        { nombre: 'Sistemas multiagente', texto: 'Varios agentes trabajando a la vez. El servidor pone los límites y una persona firma lo importante.', con: 'MCP, subagentes, Claude Code y Codex' },
    ];

    // Tramos del recorrido, en pantallas de scroll. El total es el alto de .hero en styles.css menos una
    const RECORRIDO = 6.6;
    const SCORE = [0.03, 0.26];     // la línea de corte cruza el nombre
    const OPEN = [0.2, 1.02];       // las mitades se separan y el rojo llena la pantalla
    const INICIO = 1.36;            // primer oficio
    const TURNO = 0.95;             // lo que dura cada uno
    const FIN = INICIO + TURNO * OFICIOS.length;
    const CLOSE = [5.3, 5.98];      // las mitades vuelven a juntarse
    const SETTLE = [5.94, 6.28];    // el nombre sube a la cabecera
    const REVEAL = [6.22, 6.57];     // entra el resto de la cabecera
    const END = 6.58;

    // ---------- piezas ----------
    const el = (tag, cls, parent, text) => {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (text != null) node.textContent = text;
        parent.appendChild(node);
        return node;
    };
    hero.classList.add('intro-on');
    const cut = el('div', 'cut', stage);
    const word = el('div', 'cut-word', cut);
    word.setAttribute('aria-hidden', 'true');
    const halves = [0, 1].map(() => el('span', 'cut-half', word, nameEl.textContent.trim()));
    const fondo = el('div', 'cut-fondo', cut);          // el papel rojo, sólo si no hay WebGL
    const textos = el('div', 'cut-textos', cut);
    const barra = document.querySelector('.navbar');
    const fichas = OFICIOS.map(o => {
        // Texto: entra por líneas con la receta «texts reveal» de transitions.dev
        const ficha = el('div', 'cut-oficio t-stagger', textos);
        el('p', 'cut-nombre t-stagger-line', ficha, o.nombre);
        el('p', 'cut-texto t-stagger-line t-stagger-line--2', ficha, o.texto);
        el('p', 'cut-con t-stagger-line t-stagger-line--3', ficha, o.con);
        return ficha;
    });
    const raya = el('i', 'cut-rule', cut);
    const reveal = [...content.children].filter(n => n !== nameEl && !n.classList.contains('hero-links'))
        .concat([...content.querySelectorAll('.hero-links a')]);

    let spec = null, vw = 0, vh = 0, t = -1, frame = 0, antes = 0, mostrada = -1, enRojo = false, entero = null;
    const portada = window.Portada = window.Portada || {};

    // ---------- medidas (el h1 sin transformar, relativo al escenario) ----------
    function measure() {
        const sb = stage.getBoundingClientRect();
        vw = sb.width; vh = sb.height;
        const nb = nameEl.getBoundingClientRect();
        const cs = getComputedStyle(nameEl);
        const fs = parseFloat(cs.fontSize);
        Object.assign(word.style, {
            left: `${nb.left - sb.left}px`, top: `${nb.top - sb.top}px`, width: `${nb.width}px`, height: `${nb.height}px`,
            fontFamily: cs.fontFamily, fontSize: cs.fontSize, fontWeight: cs.fontWeight,
            letterSpacing: cs.letterSpacing, lineHeight: cs.lineHeight,
        });

        // Líneas base de cada letra (relativas al h1), a partir de sus cajas y de la métrica de la fuente
        const node = nameEl.firstChild;
        const range = document.createRange();
        const rects = [...node.data].map((ch, i) => { range.setStart(node, i); range.setEnd(node, i + 1); return { ch, r: range.getBoundingClientRect() }; })
            .filter(x => x.ch.trim());
        const c = document.createElement('canvas').getContext('2d');
        c.font = `${cs.fontStyle} ${cs.fontWeight} ${fs}px ${cs.fontFamily}`;
        const fm = c.measureText('H');
        const boxAscent = fm.fontBoundingBoxAscent || fs * 0.9;
        const boxDescent = fm.fontBoundingBoxDescent || fs * 0.22;
        const baselineOf = r => r.top - nb.top + (r.height - boxAscent - boxDescent) / 2 + boxAscent;
        const ascent = Math.max(...[...'PGdó'].map(ch => c.measureText(ch).actualBoundingBoxAscent));
        const xHeight = c.measureText('x').actualBoundingBoxAscent;
        const baselines = [...new Set(rects.map(x => Math.round(baselineOf(x.r))))].sort((a, b) => a - b);
        const top = baselines[0] - ascent, bottom = baselines[baselines.length - 1] + fs * 0.03;
        // Una línea: el corte pasa por la mitad de la altura x. Dos líneas (móvil): entre ellas.
        const cutY = baselines.length > 1
            ? (baselines[0] + baselines[1] - ascent) / 2
            : baselines[0] - xHeight * 0.5;
        const left = Math.min(...rects.map(x => x.r.left)) - nb.left;
        const right = Math.max(...rects.map(x => x.r.right)) - nb.left;

        const band = bottom - top;
        const s0 = Math.max(1, Math.min(1.62, (vw * 0.88) / (right - left), (vh * 0.46) / band));
        spec = {
            origin: { x: nb.left - sb.left, y: nb.top - sb.top },
            cutY, s0, top, bottom, zona: Math.min(300, vh * 0.34),
            centerX: (left + right) / 2, centerY: (top + bottom) / 2,
        };
        // Con inset() el recorte es un rectángulo y sale casi gratis; con polygon() la gráfica usa una máscara
        spec.recortes = [`inset(${-fs}px -20% ${nb.height - cutY}px -20%)`, `inset(${cutY}px -20% ${-fs}px -20%)`];
        entero = null;
        // Las cajas de los textos, para que los puntos no engorden detrás
        spec.claros = fichas.map(f => [...f.children].map(n => {
            const r = document.createRange(); r.selectNodeContents(n);
            const b = r.getBoundingClientRect(); return [b.left - sb.left, b.top - sb.top, b.width, b.height];
        }));
        t = -1;
    }

    // Traslado que centra la tinta del nombre en pantalla a una escala dada
    const centered = s => ({
        x: vw / 2 - (spec.origin.x + spec.centerX * s),
        y: vh / 2 - (spec.origin.y + spec.centerY * s),
    });

    // ---------- la escena en el punto p del recorrido (en pantallas) ----------
    function render(p) {
        const abre = ease(prog(p, ...OPEN)), cierra = ease(prog(p, ...CLOSE)), open = abre * (1 - cierra);
        const settle = ease(prog(p, ...SETTLE));
        // El rojo empieza siendo la línea y acaba fuera de la pantalla, con su borde de puntos incluido
        const g = Math.pow(open, 1.35) * (vh + spec.zona * 2.3);
        const c0 = centered(spec.s0);
        const s = mix(spec.s0, 1, settle);
        const dx = mix(c0.x, 0, settle), dy = mix(c0.y, 0, settle);
        word.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${s.toFixed(5)})`;
        word.style.visibility = g < vh * 1.35 ? '' : 'hidden';

        // Con el corte cerrado el nombre va de una pieza: entre dos mitades pegadas se adivina la junta
        if (entero !== (open === 0)) {
            entero = open === 0;
            halves[0].style.clipPath = entero ? '' : spec.recortes[0];
            halves[1].style.clipPath = spec.recortes[1];
            halves[1].style.visibility = entero ? 'hidden' : '';
        }
        // Las mitades se apartan del corte; un leve desplazamiento lateral delata el corte
        const nudge = Math.min(10, vw * 0.007) * clamp(open * 5);
        halves[0].style.transform = `translate(${(-nudge / s).toFixed(3)}px, ${(-g / 2 / s).toFixed(3)}px)`;
        halves[1].style.transform = `translate(${(nudge / s).toFixed(3)}px, ${(g / 2 / s).toFixed(3)}px)`;

        // La línea cruza la pantalla antes de abrir, se deshace en el rojo y vuelve un momento al cerrar
        const cutAt = spec.origin.y + dy + spec.cutY * s;
        const score = out(prog(p, ...SCORE)) * (1 - out(prog(p, CLOSE[1] - 0.04, CLOSE[1] + 0.2)));
        raya.style.transform = `translateY(${cutAt.toFixed(2)}px) scaleX(${score.toFixed(4)})`;
        raya.style.opacity = clamp(1 - open * 40);
        // Se funde por diferencia sólo mientras cruza las letras: esa mezcla obliga a recomponer la pantalla entera
        cut.classList.toggle('is-cortando', score > 0 && open < 0.03);

        // Qué oficio toca y cuánto hueco pide su texto en la trama
        const arriba = cutAt - g / 2, abajo = cutAt + g / 2;
        const sitio = (p - INICIO) / TURNO, k = Math.floor(sitio), u = sitio - k;
        const turno = k >= 0 && k < OFICIOS.length && u > 0.05 && u < 0.97 ? k : -1;
        if (turno !== mostrada) {
            fichas.forEach((ficha, i) => {
                ficha.classList.toggle('is-hiding', i === mostrada);
                ficha.classList.toggle('is-shown', i === turno);
            });
            mostrada = turno;
        }
        portada.rojo = g > 0.5 ? {
            s: p, inicio: INICIO, turno: TURNO, fin: FIN, alto: vh, franja: [arriba, abajo],
            zona: Math.max(6, Math.min(spec.zona, g * 0.5)), claros: spec.claros[Math.max(0, Math.min(OFICIOS.length - 1, k))], peso: turno < 0 ? 0 : Math.min(1, prog(u, 0.05, 0.16), 1 - prog(u, 0.9, 0.97)),
        } : null;
        if (!portada.trama) { fondo.style.transform = `translateY(${arriba.toFixed(1)}px)`; fondo.style.height = `${g.toFixed(1)}px`; }
        const rojo = arriba < 10 && abajo > 90;
        if (rojo !== enRojo && barra) barra.classList.toggle('sobre-rojo', enRojo = rojo);

        // El globo se parte por el mismo corte
        portada.corte = { abierto: open, arriba, abajo, y: cutAt, letra: (spec.bottom - spec.top) * s / 4 };
        portada.fase = settle;
        if (portada.despertar) portada.despertar();

        // Resto de la cabecera
        reveal.forEach((node, i) => {
            const a = REVEAL[0] + i * 0.02;
            node.style.setProperty('--k', out(prog(p, a, a + 0.17)).toFixed(4));
        });
        hero.classList.toggle('intro-finished', p >= END);
        hero.classList.toggle('cue-hidden', p > 0.02);
    }

    // ---------- scroll ----------
    const progress = () => {
        const r = hero.getBoundingClientRect();
        return clamp(-r.top / Math.max(1, r.height - vh)) * RECORRIDO;
    };
    // El escenario sigue al scroll con un suavizado corto (la rueda da saltos), pero el destino es
    // siempre la posición real: si se para, la escena se para; si se vuelve arriba, se deshace.
    function update(ahora = 0) {
        frame = 0;
        // Con la hora del fotograma va igual de suave a 60 que a 120 por segundo
        const dt = antes && ahora > antes ? Math.min(0.05, (ahora - antes) / 1000) : 1 / 60;
        antes = ahora;
        const p = progress();
        if (t === p) return;                    // más abajo de la portada no hay nada que mover
        if (t < 0) t = p;
        else t += (p - t) * (1 - Math.exp(-dt * 13));
        if (Math.abs(p - t) < 0.0015) t = p;
        render(t);
        if (t !== p) frame = requestAnimationFrame(update); else antes = 0;
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(update); };

    // Ensayo de la escena detrás del telón de la carga: la primera vez que se pinta cada cosa es la cara
    // (sombreadores, letras a cada tamaño), y así ya ha pasado cuando llega el scroll de verdad
    portada.ensayar = async (cuadro, cancelado) => {
        for (const p of [0.12, 0.4, 0.6, 0.85, 1.2, ...OFICIOS.flatMap((o, i) => [INICIO + TURNO * (i + 0.15), INICIO + TURNO * (i + 0.4), INICIO + TURNO * (i + 0.7)]), 5.25, 5.7, 5.9, 6.1, 6.3]) {
            render(p);
            if (portada.pintar) portada.pintar();
            await cuadro();
            if (cancelado()) break;
        }
        t = -1;
        update();
    };

    measure();
    root.classList.add('intro-ready');
    update();
    window.addEventListener('scroll', wake, { passive: true });
    let lastWidth = window.innerWidth;
    window.addEventListener('resize', () => {
        // En móvil las barras del navegador cambian la altura al hacer scroll: sólo manda el ancho
        const coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        if (coarse && window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        measure();
        update();
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { measure(); update(); });
})();
