// «Lo que sé, conectado»: el hilo. Va entre AFR-MIND y la trayectoria.
// Las tecnologías son un muro de texto. Sobre el negro de AFR-MIND, un hilo rojo sale del nombre
// de cada proyecto y pasa entre las palabras, sin pisarlas, encendiendo las que lo componen; avanza
// y retrocede con el scroll. Al final la hoja se recoge y el muro de debajo se puede usar:
// se elige una tecnología y el hilo lleva a los proyectos donde está.
//
// Las palabras viven en index.html (#red .hilo-muro). Aquí, qué usa cada proyecto. Al publicar uno
// nuevo hay que añadirlo a USOS; tests/hilo.test.mjs avisa si una palabra no cuadra.
// Sin JS o con movimiento reducido queda sólo la hoja que se usa, sin fijarse.
(() => {
    const section = document.getElementById('red');
    const lista = section && section.querySelector('.hilo-muro');
    if (!lista || !('IntersectionObserver' in window)) return;

    // ---------- datos: qué hay en cada proyecto, del más antiguo al más reciente ----------
    // [nombre, enlace, tecnologías]
    const USOS = [
        ['Máster en Big Data e IA', '#timeline', ['Python', 'Machine Learning', 'TensorFlow', 'Scikit-learn', 'Pandas', 'NumPy']],
        ['Kyndryl', '#timeline', ['Python', 'Selenium', 'Navegaciones sintéticas', 'Splunk', 'IBM ITM']],
        ['ORBIS', 'https://github.com/CODIGOAFRX/ORBIS', ['Python', 'NumPy', 'Blender']],
        ['GSMFair', 'https://github.com/CODIGOAFRX/sesgo_framework', ['Python', 'Pandas', 'NumPy', 'Scikit-learn']],
        ['TrackMix', 'https://github.com/CODIGOAFRX/TrackMix', ['Java', 'Spring Boot', 'APIs REST']],
        ['Estación Diseño', '#timeline', ['Docencia de IA']],
        ['Biblioteca', '/proyecto/biblioteca', ['PHP', 'APIs REST', 'MariaDB', 'Docker', 'React', 'Tailwind', 'GitHub Actions']],
        ['Leads', '/proyecto/leads', ['PHP', 'APIs REST', 'MariaDB', 'PHPUnit', 'Vitest', 'GitHub Actions', 'React']],
        ['Historia de la Moda', 'https://historiadelamoda.net', ['React', 'TypeScript', 'Cloudflare Workers', 'D1']],
        ['AfroPX Music', 'https://afropxmusic.com', ['TypeScript', 'D1']],
        ['PERA ERP', '/proyecto/pera-erp/', ['Java', 'Spring Boot', 'Spring Security', 'Microservicios', 'APIs REST', 'PostgreSQL', 'JUnit', 'Vitest', 'React', 'TypeScript', 'GitHub Actions']],
        ['FinanX', '/proyecto/FinanX/', ['React', 'TypeScript', 'Cloudflare Workers', 'D1', 'Vitest', 'Playwright', 'GitHub Actions']],
        ['AFORO', '/proyecto/aforo', ['Java', 'Spring Boot', 'PostgreSQL', 'React', 'TypeScript', 'Cloudflare Workers', 'D1', 'GitHub Actions']],
        ['AFR-MIND', '/proyecto/afr-mind/', ['JavaScript', 'WebGL', 'Web Workers', 'Redes neuronales', 'Cloudflare Workers', 'GitHub Actions']],
        ['ORBIS 2', '/proyecto/orbis-2/', ['React', 'TypeScript', 'Three.js', 'Web Audio']],
        ['Tune?', '/proyecto/tune-interrogacion/', ['React', 'WebAssembly', 'Web Audio', 'Web Workers']],
        ['Horizonte', '/proyecto/horizonte/', ['WebGL']],
        ['PayAF', '/proyecto/PayAF/', ['Java', 'Spring Boot', 'Arquitectura hexagonal', 'PostgreSQL', 'JUnit', 'Testcontainers', 'Docker']],
        ['BookAF', '/proyecto/bookaf/', ['Java', 'Spring Boot', 'Arquitectura hexagonal', 'PostgreSQL', 'JUnit', 'Testcontainers', 'Docker', 'WebSocket']],
        ['SagaAF', '/proyecto/sagaaf/', ['Java', 'Spring Boot', 'Arquitectura hexagonal', 'Microservicios', 'PostgreSQL', 'JUnit', 'Testcontainers', 'Docker']],
        ['RiesgoAF', '/proyecto/riesgoaf/', ['Java', 'Spring Boot', 'Monte Carlo', 'Web Workers', 'Cloudflare Workers']],
        ['Consigna', '/proyecto/consigna/', ['JavaScript', 'Cloudflare Workers', 'Durable Objects', 'SQLite', 'WebSocket']],
        ['RIPCLOUD', '/proyecto/ripcloud/', ['TypeScript', 'Cloudflare Workers', 'D1', 'R2']],
        ['Poda', '/proyecto/poda/', ['Python']],
        ['MealsAF', '/proyecto/mealsaf/', ['JavaScript', 'Cloudflare Workers', 'D1', 'IA agéntica']],
        ['LibretAF', '/proyecto/libretaf/', ['JavaScript', 'Cloudflare Workers', 'D1', 'Durable Objects', 'SQLite', 'WebSocket', 'IA agéntica']],
        ['Neon Gambit', '/proyecto/neon-gambit/', ['TypeScript', 'Three.js', 'WebAssembly', 'Playwright']],
        ['EscapAF', '/proyectos/EscapAF/', ['JavaScript', 'Three.js', 'Web Audio']],
        ['Ráfaga', '/proyecto/rafaga/', ['Three.js', 'Web Audio']],
        ['Ímpetu', '/proyecto/impetu/', ['Three.js', 'Web Audio']],
        ['Vértigo', '/proyecto/vertigo/', ['JavaScript', 'WebGL', 'Node.js', 'Playwright']],
        ['AF Studio', '/proyecto/af-studio/', ['C#', 'WebView2', 'JavaScript', 'Rust', 'WebAssembly', 'Web Audio']],
        ['Claude Skills', '/proyecto/skills/', ['Claude Code', 'Subagentes']],
        ['CobrAF', '/proyecto/cobraf/', ['JavaScript', 'Cloudflare Workers', 'D1', 'Durable Objects', 'SQLite']],
        ['Alhambra', '/proyecto/alhambra/', ['WebGL', 'Cloudflare Workers']],
        ['Publicador', '/proyecto/publicador/', ['Rust', 'Tauri', 'TypeScript']],
        ['LODO', '/proyecto/lodo/', ['Three.js', 'WebAssembly', 'Web Audio', 'Blender', 'Cloudflare Workers']],
        ['Caudal', '/proyecto/caudal/', ['Node.js', 'Electron', 'JavaScript', 'SQLite', 'Claude Code', 'Codex']],
        ['Cuadro', '/proyecto/cuadro/', ['Rust', 'API de Windows', 'JavaScript', 'Docker']],
        ['Trasvase', '/proyecto/trasvase/', ['Blood', 'API de Windows', 'WebAssembly']],
        ['Córtex', '/proyecto/cortex/', ['Blood', 'API de Windows', 'WebAssembly', 'WebGL', 'IA agéntica', 'MCP', 'Claude Code', 'Codex']],
        ['CaseFlow', '/proyecto/caseflow/', ['Rust', 'SQLite', 'Three.js', 'IA agéntica', 'MCP', 'Claude Code', 'Codex', 'Subagentes']],
    ];
    const INICIAL = 'Java';   // la que aparece elegida cuando el muro se puede usar

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const prog = (t, a, b) => clamp((t - a) / (b - a));
    const ease = x => (x < 0.5 ? 2 * x * x : 1 - Math.pow(-2 * x + 2, 2) / 2);
    const el = (tag, cls, text) => {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text != null) n.textContent = text;
        return n;
    };
    const svg = (tag, cls) => {
        const n = document.createElementNS('http://www.w3.org/2000/svg', tag);
        if (cls) n.setAttribute('class', cls);
        return n;
    };

    const escena = section.querySelector('.hilo-escena');
    const dia = section.querySelector('.hilo-dia');
    const noche = section.querySelector('.hilo-noche');
    const ficha = section.querySelector('.hilo-ficha');
    const paradas = [...section.querySelectorAll('.hilo-parada')];
    const palabras = [...lista.children].map(li => li.textContent.trim());

    // ---------- el muro blanco pasa a ser un grupo de opciones; el negro es su copia visual ----------
    const muro = el('div', 'hilo-muro');
    muro.setAttribute('role', 'radiogroup');
    muro.setAttribute('aria-label', 'Tecnologías: elige una para ver en qué proyectos está');
    const muroNoche = el('div', 'hilo-muro');
    muroNoche.setAttribute('aria-hidden', 'true');
    const opciones = new Map(), copias = new Map();
    palabras.forEach(palabra => {
        const label = el('label', 'hilo-palabra');
        const radio = el('input');
        radio.type = 'radio';
        radio.name = 'hilo';
        radio.value = palabra;
        label.append(radio, el('span', '', palabra));
        muro.append(label);
        opciones.set(palabra, { label, radio });
        const copia = el('span', 'hilo-palabra', palabra);
        copia.dataset.palabra = palabra;
        muroNoche.append(copia);
        copias.set(palabra, copia);
    });
    lista.replaceWith(muro);
    dia.querySelector('.hilo-texto').textContent = 'Pulsa una tecnología y sigue el hilo hasta los proyectos donde está.';
    noche.append(muroNoche);

    const trazoDia = svg('svg', 'hilo-trazo'), trazoNoche = svg('svg', 'hilo-trazo');
    [trazoDia, trazoNoche].forEach(s => s.setAttribute('aria-hidden', 'true'));
    dia.prepend(trazoDia);
    noche.prepend(trazoNoche);

    section.classList.add('is-on');
    if (reduce) section.classList.add('is-still');

    // ---------- geometría: filas del muro y huecos por los que puede pasar el hilo ----------
    let L = null;
    const caja = (nodo, origen) => {
        const r = nodo.getBoundingClientRect();
        return { x0: r.left - origen.left, x1: r.right - origen.left, y0: r.top - origen.top, y1: r.bottom - origen.top };
    };

    function medir() {
        const origen = escena.getBoundingClientRect();
        const apilado = window.matchMedia('(max-width: 900px)').matches;
        // La letra más grande con la que el muro cabe en la altura que de verdad se ve
        const visto = reduce ? Infinity : Math.min(origen.height, window.innerHeight);
        const ancho = muro.clientWidth;
        const alto = visto - (muro.getBoundingClientRect().top - origen.top) - (apilado ? 20 : 56);
        let fs = apilado ? Math.min(26, ancho * 0.047) : Math.min(36, ancho * 0.042);
        do {
            section.style.setProperty('--hilo-fs', `${fs}px`);
            fs -= 0.5;
        } while (fs >= 12.5 && muro.offsetHeight > alto);

        const filas = [];
        const sitio = new Map();
        palabras.forEach(p => {
            const c = caja(opciones.get(p).label, origen);
            let fila = filas[filas.length - 1];
            if (!fila || c.y0 > fila.y0 + 4) filas.push(fila = { y0: c.y0, y: c.y1 + 1.5, cajas: [] });
            c.fila = filas.length - 1;
            fila.cajas.push(c);
            sitio.set(p, c);
        });
        const m = caja(muro, origen);
        const canal = apilado ? m.x0 / 2 : m.x0 - 28;   // el canal vertical a la izquierda del muro
        filas.forEach(f => {
            f.huecos = [canal];
            f.cajas.forEach((c, i) => {
                const sig = f.cajas[i + 1];
                f.huecos.push(sig ? (c.x1 + sig.x0) / 2 : c.x1 + 9);
            });
        });
        L = { apilado, filas, sitio, canal };
    }

    // Puntos → trazado con las esquinas redondeadas
    function trazado(puntos) {
        const pts = puntos.filter((p, i) => !i || Math.abs(p[0] - puntos[i - 1][0]) + Math.abs(p[1] - puntos[i - 1][1]) > 0.5);
        let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
        for (let i = 1; i < pts.length; i++) {
            const [x, y] = pts[i], [ax, ay] = pts[i - 1], sig = pts[i + 1];
            if (!sig) { d += `L${x.toFixed(1)} ${y.toFixed(1)}`; break; }
            const l1 = Math.hypot(x - ax, y - ay), l2 = Math.hypot(sig[0] - x, sig[1] - y);
            const esquina = Math.abs((x - ax) * (sig[1] - y) - (y - ay) * (sig[0] - x)) > 0.01;
            const r = esquina ? Math.min(7, l1 / 2, l2 / 2) : 0;
            const ex = x - (x - ax) / l1 * r, ey = y - (y - ay) / l1 * r;
            d += `L${ex.toFixed(1)} ${ey.toFixed(1)}`;
            if (r) d += `Q${x.toFixed(1)} ${y.toFixed(1)} ${(x + (sig[0] - x) / l2 * r).toFixed(1)} ${(y + (sig[1] - y) / l2 * r).toFixed(1)}`;
        }
        return d;
    }

    // Del nombre del proyecto a sus palabras, fila a fila, bajando sólo por los huecos
    function ruta(usa, nombre) {
        const { filas, sitio, canal, apilado } = L;
        const origen = escena.getBoundingClientRect();
        const n = caja(nombre, origen);
        const ny = (n.y0 + n.y1) / 2;
        const puntos = [[apilado ? n.x0 - 5 : n.x1 + 12, ny], [canal, ny]];
        const marcas = [];
        let largo = Math.abs(puntos[1][0] - puntos[0][0]);
        let x = canal;
        const ir = (nx, y) => {
            const [ax, ay] = puntos[puntos.length - 1];
            largo += Math.abs(nx - ax) + Math.abs(y - ay);
            puntos.push([nx, y]);
            x = nx;
        };
        const porFila = new Map();
        usa.forEach(p => {
            const c = sitio.get(p);
            if (!porFila.has(c.fila)) porFila.set(c.fila, []);
            porFila.get(c.fila).push([p, c]);
        });
        let ultima = -1;
        [...porFila.keys()].sort((a, b) => a - b).forEach(k => {
            const grupo = porFila.get(k).sort((a, b) => a[1].x0 - b[1].x0);
            const izq = grupo[0][1].x0, der = grupo[grupo.length - 1][1].x1;
            const cerca = (huecos, a) => huecos.reduce((m, h) => (Math.abs(h - a) < Math.abs(m - a) ? h : m));
            if (ultima < 0) ir(canal, filas[k].y);   // la primera fila se alcanza por el canal
            else {
                for (let f = ultima + 1; f <= k; f++) {
                    let destino = x;
                    if (f === k) destino = Math.abs(x - izq) <= Math.abs(x - der) ? izq : der;
                    const h = cerca(filas[f].huecos, destino);
                    ir(h, filas[f - 1].y);
                    ir(h, filas[f].y);
                }
            }
            const haciaDerecha = Math.abs(x - izq) <= Math.abs(x - der);
            (haciaDerecha ? grupo : grupo.reverse()).forEach(([p, c]) => {
                ir(haciaDerecha ? c.x0 : c.x1, filas[k].y);
                marcas.push([p, largo]);
                ir(haciaDerecha ? c.x1 : c.x0, filas[k].y);
            });
            ultima = k;
        });
        return { d: trazado(puntos), marcas: marcas.map(([p, l]) => [p, l / largo]) };
    }

    // ---------- hoja blanca: una palabra y los proyectos donde está ----------
    let elegida = INICIAL;

    function pintarRelacion(usa) {
        opciones.forEach(({ label }, p) => {
            label.classList.toggle('es-elegida', p === elegida);
            label.classList.toggle('es-afin', p !== elegida && usa.has(p));
        });
    }

    function elegir(palabra, animar) {
        elegida = palabra;
        opciones.get(palabra).radio.checked = true;
        // Los más recientes primero
        const donde = USOS.filter(u => u[2].includes(palabra)).reverse();
        const todas = new Set(donde.flatMap(u => u[2]));
        const titulo = el('p', 'hilo-nombre', palabra);
        const ul = el('ul', 'hilo-donde');
        donde.forEach(([nombre, enlace, usa]) => {
            const li = el('li');
            const a = el('a', '', nombre);
            a.href = enlace;
            if (/^https/.test(enlace)) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
            // Al señalar un proyecto, el muro se queda sólo con lo que lleva
            a.addEventListener('pointerenter', () => pintarRelacion(new Set(usa)));
            a.addEventListener('focus', () => pintarRelacion(new Set(usa)));
            a.addEventListener('pointerleave', () => pintarRelacion(todas));
            a.addEventListener('blur', () => pintarRelacion(todas));
            li.append(a);
            ul.append(li);
        });
        ficha.replaceChildren(titulo, ul);
        pintarRelacion(todas);
        ramas(animar);
    }

    // Un tronco por el canal y una rama a cada proyecto
    function ramas(animar) {
        const { filas, sitio, canal, apilado } = L;
        const origen = escena.getBoundingClientRect();
        const c = sitio.get(elegida), y = filas[c.fila].y;
        const destinos = apilado
            ? [ficha.querySelector('.hilo-nombre')]
            : [...ficha.querySelectorAll('a')];
        trazoDia.replaceChildren(...destinos.map(nodo => {
            const b = caja(nodo, origen);
            const by = (b.y0 + b.y1) / 2;
            const path = svg('path');
            path.setAttribute('pathLength', '1');
            path.setAttribute('d', trazado([[c.x1, y], [canal, y], [canal, by], [apilado ? b.x0 - 5 : b.x1 + 10, by]]));
            if (animar && !reduce) path.classList.add('es-nueva');
            return path;
        }));
    }

    // ---------- hoja negra: el recorrido por los proyectos ----------
    const hilo = svg('path');
    hilo.setAttribute('pathLength', '1');
    trazoNoche.append(hilo);
    const tramos = paradas.map(li => ({
        li,
        nombre: li.querySelector('.hilo-nombre'),
        usa: USOS.find(u => u[0] === li.dataset.proyecto)[2],
    }));

    const GIRA = [0.03, 0.72];     // los proyectos, uno detrás de otro
    const BLANCO = [0.74, 0.88];   // sube el blanco; desde ahí el muro se queda quieto y se puede usar
    let activa = -2;

    function dibujar(p) {
        const n = tramos.length;
        const g = prog(p, ...GIRA) * n;
        const i = p < GIRA[0] ? 0 : Math.min(n - 1, Math.floor(g));
        const k = clamp(g - i);
        const tramo = tramos[i];
        if (i !== activa) {
            activa = i;
            tramos.forEach((t, j) => t.li.classList.toggle('es-activa', j === i));
            hilo.setAttribute('d', tramo.ruta.d);
        }
        // El hilo entra, aguanta y se recoge desde el principio; el último se queda
        const cabeza = ease(prog(k, 0, 0.52));
        const cola = i === n - 1 ? 0 : ease(prog(k, 0.82, 1));
        const visible = cabeza - cola > 0.002;
        hilo.style.visibility = visible ? 'visible' : 'hidden';
        hilo.style.strokeDasharray = `${Math.max(0, cabeza - cola).toFixed(4)} 2`;
        hilo.style.strokeDashoffset = (-cola).toFixed(4);
        muroNoche.classList.toggle('en-gira', p > GIRA[0]);
        const encendidas = new Set(tramo.ruta.marcas.filter(([, l]) => cabeza > l + 0.001 && cola <= l + 0.02).map(m => m[0]));
        copias.forEach((nodo, palabra) => nodo.classList.toggle('es-encendida', encendidas.has(palabra)));

        const sube = ease(prog(p, ...BLANCO));
        noche.style.clipPath = sube > 0 ? `inset(0 0 ${(sube * 100).toFixed(3)}% 0)` : '';
        noche.style.visibility = sube >= 1 ? 'hidden' : '';
        section.classList.toggle('is-light', sube > 0.5);
    }

    // ---------- scroll ----------
    let t = -1, frame = 0, near = false;
    const recorrido = () => Math.max(1, section.offsetHeight - escena.offsetHeight);
    const progreso = () => clamp(-section.getBoundingClientRect().top / recorrido());
    function tick() {
        frame = 0;
        const p = progreso();
        t = t < 0 ? p : t + (p - t) * 0.2;
        if (Math.abs(p - t) < 0.0004) t = p;
        dibujar(t);
        if (t !== p && near) frame = requestAnimationFrame(tick);
    }
    const wake = () => { if (!frame && near && !reduce) frame = requestAnimationFrame(tick); };

    // Llevar la página al tramo en el que el muro se puede usar
    const irAlMuro = suave => {
        if (reduce || progreso() >= BLANCO[1]) return;
        const top = section.getBoundingClientRect().top + window.scrollY + recorrido() * (BLANCO[1] + 0.02);
        window.scrollTo({ top, behavior: suave ? 'smooth' : 'instant' });
    };

    function colocar() {
        medir();
        elegir(elegida, false);
        if (reduce) return;
        tramos.forEach(tr => { tr.ruta = ruta(tr.usa, tr.nombre); });
        activa = -2;
        t = -1;
        tick();
    }

    let conPuntero = false;
    muro.addEventListener('pointerdown', () => { conPuntero = true; });
    muro.addEventListener('keydown', () => { conPuntero = false; });
    muro.addEventListener('change', e => elegir(e.target.value, conPuntero));
    dia.addEventListener('focusin', () => irAlMuro(false));
    muroNoche.addEventListener('click', e => {
        const nodo = e.target.closest('[data-palabra]');
        if (!nodo) return;
        elegir(nodo.dataset.palabra, false);
        irAlMuro(true);
    });

    colocar();
    new IntersectionObserver(([entry]) => {
        near = entry.isIntersecting;
        if (near) wake();
    }, { rootMargin: '25% 0px' }).observe(section);
    window.addEventListener('scroll', wake, { passive: true });
    let ultimoAncho = window.innerWidth;
    new ResizeObserver(() => {
        // En el móvil, esconder la barra del navegador no debe recolocar nada
        const tactil = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        if (tactil && window.innerWidth === ultimoAncho) return;
        ultimoAncho = window.innerWidth;
        colocar();
    }).observe(escena);
})();
