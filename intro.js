// Intro de la portada: «Corte transversal».
// Una línea cruza el nombre y lo corta por la mitad. Al bajar, las dos mitades se separan y por la
// abertura se ve en qué trabaja Pedro: frontend, backend, IA y sistemas multiagente, cada uno con una
// figura hecha de puntos (figuras.js) que se deshace para formar la siguiente. Después el nombre se cierra
// y sube a su sitio en la cabecera, donde entra el resto del texto. Detrás está el globo (globo.js), que se
// parte en dos hemisferios con el nombre y crece mientras se abre.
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

    // Lo que se cuenta en la abertura, en el mismo orden que las figuras de figuras.js
    const OFICIOS = [
        { nombre: 'Frontend', texto: 'Interfaces rápidas y accesibles, en el ordenador y en el móvil: de un panel de gestión a una escena en 3D.', con: 'React, TypeScript, Three.js y WebGL' },
        { nombre: 'Backend', texto: 'Reglas de negocio y servicios independientes, cada uno con su base de datos.', con: 'Java, Spring Boot, Python y PostgreSQL' },
        { nombre: 'IA', texto: 'Redes neuronales programadas desde cero y modelos conectados a datos y herramientas.', con: 'Python, TensorFlow, Scikit-learn y MCP' },
        { nombre: 'Sistemas multiagente', texto: 'Varios agentes trabajando a la vez. El servidor pone los límites y una persona firma lo importante.', con: 'MCP, subagentes, Claude Code y Codex' },
    ];

    // Tramos del recorrido (0 = arriba del todo, 1 = cabecera colocada)
    const SCORE = [0.012, 0.07];  // la línea de corte cruza el nombre
    const OPEN = [0.06, 0.18];    // las mitades se separan
    const WORK = [0.18, 0.74];    // las figuras pasan por la abertura
    const CLOSE = [0.75, 0.85];   // las mitades vuelven a juntarse
    const SETTLE = [0.84, 0.94];  // el nombre sube a la cabecera
    const REVEAL = [0.885, 0.98]; // entra el resto de la cabecera
    const END = 0.985;
    const TURNO = (WORK[1] - WORK[0]) / OFICIOS.length;
    const RELEVO = TURNO * 0.5;   // parte de cada turno que tardan los puntos en formar la siguiente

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
    const gap = el('div', 'cut-gap', cut);
    const stack = el('div', 'cut-stack', gap);
    const textos = el('div', 'cut-textos', stack);
    const vista = el('div', 'cut-vista', stack);
    vista.setAttribute('aria-hidden', 'true');
    const figuras = window.Figuras ? window.Figuras(el('canvas', 'cut-figuras', vista), el('canvas', 'cut-figuras', vista)) : null;
    const fichas = OFICIOS.map(o => {
        // Texto: entra por líneas con la receta «texts reveal» de transitions.dev
        const ficha = el('div', 'cut-oficio t-stagger', textos);
        el('p', 'cut-nombre t-stagger-line', ficha, o.nombre);
        el('p', 'cut-texto t-stagger-line t-stagger-line--2', ficha, o.texto);
        el('p', 'cut-con t-stagger-line t-stagger-line--3', ficha, o.con);
        return ficha;
    });
    const edges = [el('i', 'cut-rule', cut), el('i', 'cut-rule', cut)];
    const reveal = [...content.children].filter(n => n !== nameEl && !n.classList.contains('hero-links'))
        .concat([...content.querySelectorAll('.hero-links a')]);

    let spec = null, vw = 0, vh = 0, t = -1, frame = 0, mostrada = -1;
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

        const mobile = vw <= 768;
        // La abertura: apaisada en escritorio; en el móvil, la figura arriba y el texto debajo
        const G = Math.round(mobile ? clamp(vh * 0.54, 380, 500) : clamp(vh * 0.56, 380, 760));
        const band = bottom - top;
        const s0 = Math.max(1, Math.min(1.62, (vw * 0.88) / (right - left), (vh * 0.46) / band));
        const sOpen = Math.min(s0, Math.max(0.5, (vh * (mobile ? 0.76 : 0.8) - G) / band));
        spec = {
            origin: { x: nb.left - sb.left, y: nb.top - sb.top },
            cutY, G, s0, sOpen, top, bottom,
            centerX: (left + right) / 2, centerY: (top + bottom) / 2,
        };
        stack.style.height = `${G}px`;
        // Con inset() el recorte es un rectángulo y sale casi gratis; con polygon() la gráfica usa una máscara
        halves[0].style.clipPath = `inset(${-fs}px -20% ${nb.height - cutY}px -20%)`;
        halves[1].style.clipPath = `inset(${cutY}px -20% ${-fs}px -20%)`;
        t = -1;
    }

    // Traslado que centra la tinta del nombre en pantalla a una escala dada
    const centered = s => ({
        x: vw / 2 - (spec.origin.x + spec.centerX * s),
        y: vh / 2 - (spec.origin.y + spec.centerY * s),
    });

    // ---------- la escena en el punto p del recorrido ----------
    function render(p) {
        const open = ease(prog(p, ...OPEN)) * (1 - ease(prog(p, ...CLOSE)));
        const settle = ease(prog(p, ...SETTLE));
        const g = spec.G * open;
        const sCenter = mix(spec.s0, spec.sOpen, open);
        const c0 = centered(sCenter);
        const s = mix(sCenter, 1, settle);
        const dx = mix(c0.x, 0, settle), dy = mix(c0.y, 0, settle);
        word.style.transform = `translate(${dx.toFixed(2)}px, ${dy.toFixed(2)}px) scale(${s.toFixed(5)})`;

        // Las mitades se apartan del corte; un leve desplazamiento lateral delata el corte
        const nudge = Math.min(10, vw * 0.007) * open;
        halves[0].style.transform = `translate(${(-nudge / s).toFixed(3)}px, ${(-g / 2 / s).toFixed(3)}px)`;
        halves[1].style.transform = `translate(${(nudge / s).toFixed(3)}px, ${(g / 2 / s).toFixed(3)}px)`;

        // El hueco entre las mitades enseña las figuras, centradas, como al abrir una caja
        const cutAt = spec.origin.y + dy + spec.cutY * s;
        const gapTop = cutAt - g / 2;
        gap.style.transform = `translateY(${gapTop.toFixed(2)}px)`;
        gap.style.height = `${g.toFixed(2)}px`;
        stack.style.transform = `translateY(${((g - spec.G) / 2).toFixed(2)}px)`;
        gap.style.visibility = open > 0.001 ? 'visible' : 'hidden';

        // Bordes del corte: cruzan la pantalla antes de abrir y se recogen tras cerrar
        const score = out(prog(p, ...SCORE)) * (1 - out(prog(p, CLOSE[1] - 0.03, CLOSE[1] + 0.04)));
        edges[0].style.transform = `translateY(${gapTop.toFixed(2)}px) scaleX(${score.toFixed(4)})`;
        edges[1].style.transform = `translateY(${(gapTop + g).toFixed(2)}px) scaleX(${score.toFixed(4)})`;

        // La línea se funde por diferencia sólo mientras cruza las letras: esa mezcla obliga a recomponer la pantalla entera
        cut.classList.toggle('is-cortando', score > 0 && open === 0);

        // Los puntos salen de la línea del corte, pasan por las cuatro figuras y vuelven a ser línea
        let sitio = ease(prog(p, OPEN[0], OPEN[1] - 0.005)) + prog(p, WORK[1] - 0.02, CLOSE[1] - 0.03);
        for (let i = 1; i < OFICIOS.length; i++) sitio += prog(p, WORK[0] + TURNO * i - RELEVO / 2, WORK[0] + TURNO * i + RELEVO / 2);
        if (figuras) figuras.poner(sitio, open > 0.001);
        const turno = open > 0.35 ? clamp(Math.round(sitio), 1, OFICIOS.length) - 1 : -1;
        if (turno !== mostrada) {
            fichas.forEach((ficha, i) => {
                ficha.classList.toggle('is-hiding', i === mostrada);
                ficha.classList.toggle('is-shown', i === turno);
            });
            mostrada = turno;
        }

        // El globo: se parte por el mismo corte, crece al abrirse y no vuelve a encoger hasta colocarse
        portada.corte = { abierto: open, arriba: gapTop, abajo: gapTop + g, y: cutAt, letra: (spec.bottom - spec.top) * s / 4, crece: ease(prog(p, ...OPEN)) };
        portada.fase = settle;
        if (portada.despertar) portada.despertar();

        // Resto de la cabecera
        reveal.forEach((node, i) => {
            const a = REVEAL[0] + i * 0.008;
            node.style.setProperty('--k', out(prog(p, a, a + 0.055)).toFixed(4));
        });
        hero.classList.toggle('intro-finished', p >= END);
        hero.classList.toggle('cue-hidden', p > 0.004);
    }

    // ---------- scroll ----------
    const progress = () => {
        const r = hero.getBoundingClientRect();
        return clamp(-r.top / Math.max(1, r.height - vh));
    };
    // El escenario sigue al scroll con un suavizado corto (la rueda da saltos), pero el destino es
    // siempre la posición real: si se para, la escena se para; si se vuelve arriba, se deshace.
    function update() {
        frame = 0;
        const p = progress();
        if (t === p) return;                    // más abajo de la portada no hay nada que mover
        if (t < 0) t = p;
        else t += (p - t) * 0.2;
        if (Math.abs(p - t) < 0.0004) t = p;
        render(t);
        if (t !== p) frame = requestAnimationFrame(update);
    }
    const wake = () => { if (!frame) frame = requestAnimationFrame(update); };

    // Ensayo de la escena detrás del telón de la carga: la primera vez que se pinta cada cosa es la cara
    // (sombreadores, letras a cada tamaño), y así ya ha pasado cuando llega el scroll de verdad
    portada.ensayar = async (cuadro, cancelado) => {
        for (const p of [0.04, 0.1, 0.13, 0.17, 0.22, 0.39, 0.46, 0.6, 0.79, 0.87, 0.9, 0.95]) {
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
