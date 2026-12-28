// Experiencia y formación: una línea de tiempo impresa con los puntos del globo. Cada etapa es una franja de la
// misma trama girada 30°, colocada entre sus fechas (data-desde y data-hasta en index.html); «hoy» sale del
// reloj, así que la última crece sola. El scroll lleva el presente de 2023 a hoy: las franjas se llenan a su paso y
// las etapas se encienden de abajo arriba, de los estudios al trabajo actual. El ratón aparta los puntos.
// En pantallas estrechas no hay presente común: cada franja se llena cuando llega su etapa. Sin JS quedan las
// franjas del CSS; con movimiento reducido, todo lleno desde el principio.
(() => {
    const seccion = document.getElementById('timeline');
    const lista = seccion && seccion.querySelector('.trayecto');
    if (!lista) return;
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    const { COS, SEN } = window.Mundo;

    // Fechas en años con decimales: «2025-03» es el principio de marzo de 2025
    const ahora = new Date(), HOY = ahora.getFullYear() + (ahora.getMonth() + ahora.getDate() / 31) / 12;
    const fecha = (t, fin) => { if (t === 'hoy') return HOY; const [a, m] = t.split('-').map(Number); return a + (m - 1 + (fin ? 1 : 0)) / 12; };
    const etapas = [...lista.querySelectorAll('.trayecto-etapa')].map(li => ({
        li, banda: li.querySelector('.trayecto-banda'), desde: fecha(li.dataset.desde), hasta: fecha(li.dataset.hasta, true),
        trabajo: li.dataset.tipo === 'trabajo', avance: -1,
    }));
    const INICIO = Math.floor(Math.min(...etapas.map(e => e.desde))), FIN = HOY + 0.06;
    const sitio = t => (t - INICIO) / (FIN - INICIO);

    const nuevo = (tag, clase, padre, texto) => { const n = document.createElement(tag); n.className = clase; if (texto) n.textContent = texto; padre.appendChild(n); return n; };
    const lienzo = nuevo('canvas', 'trayecto-lienzo', lista), ctx = lienzo.getContext('2d');
    const eje = nuevo('div', 'trayecto-eje', lista);
    for (let a = INICIO; a <= Math.floor(HOY); a++) nuevo('span', '', eje, String(a)).style.left = `${(sitio(a) * 100).toFixed(2)}%`;
    const presente = nuevo('div', 'trayecto-presente', lista), rotulo = nuevo('span', '', presente);
    [lienzo, eje, presente].forEach(n => n.setAttribute('aria-hidden', 'true'));
    seccion.classList.add('tl-vivo');

    // ---------- medidas ----------
    // La trama apagada no cambia: se dibuja una vez y se copia. En cada fotograma sólo se calculan los puntos de las etapas
    const apagada = document.createElement('canvas');
    let W = 0, H = 0, paso = 9, fija = false, ancha = true, puntos = [];
    function medir() {
        seccion.classList.remove('tl-pin');
        const cabeza = seccion.querySelector('.timeline-header').getBoundingClientRect();
        ancha = window.innerWidth > 1024;
        // Sólo se fija si cabe entera en pantalla
        fija = !quieto && ancha && lista.getBoundingClientRect().bottom - cabeza.top <= window.innerHeight * 0.96;
        seccion.classList.toggle('tl-pin', fija);
        const caja = lista.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
        W = lista.clientWidth; H = lista.clientHeight;
        paso = window.Mundo.paso(window.innerWidth);
        lienzo.width = Math.round(W * dpr); lienzo.height = Math.round(H * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        for (const e of etapas) { const b = e.banda.getBoundingClientRect(); Object.assign(e, { x: b.left - caja.left, ancho: b.width, cy: b.top - caja.top + b.height / 2, alto: b.height }); }
        eje.style.left = `${etapas[0].x}px`; eje.style.width = `${etapas[0].ancho}px`;
        // Los puntos de la trama que caen en alguna franja, con su sitio en el tiempo y cuánto pertenecen a la etapa:
        // por los extremos se deshacen, como el globo por los suyos
        puntos = [];
        apagada.width = lienzo.width; apagada.height = lienzo.height;
        const fondo = apagada.getContext('2d'), px = (FIN - INICIO) / etapas[0].ancho, r0 = paso * 0.76 * Math.sqrt(0.022);
        fondo.setTransform(dpr, 0, 0, dpr, 0, 0);
        fondo.fillStyle = 'rgb(66,66,66)';
        fondo.beginPath();
        const n = Math.ceil(Math.hypot(W, H) / 2 / paso) + 1;
        for (let j = -n; j < n; j++) for (let i = -n; i < n; i++) {
            const gx = (i + 0.5) * paso, gy = (j + 0.5) * paso, x = W / 2 + gx * COS - gy * SEN, y = H / 2 + gx * SEN + gy * COS;
            for (const e of etapas) {
                const v = Math.abs(y - e.cy) / (e.alto / 2);
                if (v >= 1 || x <= e.x || x >= e.x + e.ancho) continue;
                const t = INICIO + (x - e.x) / e.ancho * (FIN - INICIO), lomo = 1 - v * v;
                const dentro = suave(e.desde - 9 * px, e.desde + 26 * px, t) * (1 - suave(e.hasta - 26 * px, e.hasta + 9 * px, t));
                if (dentro > 0.004) puntos.push({ x, y, e, t, lomo, dentro });
                else { fondo.moveTo(x + r0, y); fondo.arc(x, y, r0, 0, Math.PI * 2); }
                break;
            }
        }
        fondo.fill();
        pintada = '';
    }

    // ---------- dibujo ----------
    const raton = { x: -1e4, y: -1e4, k: 0 };
    let presenteEn = INICIO, pintada = '';
    const TONOS = 12;
    function pintar() {
        const clave = `${presenteEn.toFixed(4)}|${etapas.map(e => e.avance.toFixed(3))}|${raton.k.toFixed(3)}|${raton.k > 0 ? `${raton.x | 0},${raton.y | 0}` : ''}`;
        if (clave === pintada) return;
        pintada = clave;
        ctx.clearRect(0, 0, W, H);
        ctx.drawImage(apagada, 0, 0, W, H);
        const trazos = Array.from({ length: TONOS + 1 }, () => new Path2D()), px = (FIN - INICIO) / etapas[0].ancho;
        for (const p of puntos) {
            const { e, dentro, lomo } = p, hasta = ancha ? presenteEn : e.desde + (e.hasta - e.desde) * e.avance;
            const llega = suave(9 * px, -9 * px, p.t - hasta), cresta = llega * suave(-46 * px, 0, p.t - hasta) * suave(1, 0.9, e.avance);
            let f = 0.022 + dentro * llega * ((e.trabajo ? 0.86 : 0.42) * lomo + cresta * 0.3);
            let gris = 0.26 + dentro * llega * ((e.trabajo ? 0.74 : 0.36) * (0.72 + 0.28 * lomo) + cresta * 0.4);
            let { x, y } = p;
            if (raton.k > 0) {
                const dx = x - raton.x, dy = y - raton.y, d2 = dx * dx + dy * dy;
                if (d2 < 8100) { const q = (1 - d2 / 8100) ** 2 * raton.k, d = Math.sqrt(d2) || 1; x += dx / d * q * 8; y += dy / d * q * 8; f += q * 0.16; gris += q * 0.2; }
            }
            const r = paso * 0.76 * Math.sqrt(clamp(f)), t = trazos[Math.round(clamp(gris) * TONOS)];
            t.moveTo(x + r, y); t.arc(x, y, r, 0, Math.PI * 2);
        }
        trazos.forEach((t, k) => { const c = Math.round(k / TONOS * 255); ctx.fillStyle = `rgb(${c},${c},${c})`; ctx.fill(t); });
    }

    // ---------- scroll ----------
    let actual = -1, frame = 0, cerca = false, escrito = '';
    function paso_() {
        frame = 0;
        const r = seccion.getBoundingClientRect(), vh = window.innerHeight;
        // Empieza cuando la sección asoma y acaba con un buen tramo fijo de margen, para poder leerla entera
        const meta = quieto ? 1 : fija ? clamp((vh * 0.45 - r.top) / (vh * 0.45 + (r.height - vh) * 0.7)) : clamp((vh * 0.75 - r.top) / Math.max(1, vh * 0.8));
        actual = actual < 0 ? meta : actual + (meta - actual) * 0.16;
        if (Math.abs(meta - actual) < 0.0008) actual = meta;
        presenteEn = INICIO + (HOY - INICIO) * actual;
        const caja = lista.getBoundingClientRect();
        let sigue = actual !== meta;
        for (const e of etapas) {
            const m = quieto ? 1 : ancha ? clamp((presenteEn - e.desde) / (e.hasta - e.desde)) : suave(vh * 0.94, vh * 0.52, caja.top + e.cy);
            const v = ancha || e.avance < 0 ? m : e.avance + (m - e.avance) * 0.16;
            if (Math.abs(m - v) > 0.002) sigue = true;
            const nueva = Math.abs(m - v) > 0.002 ? v : m;
            if (nueva !== e.avance) {
                e.avance = nueva;
                e.li.style.setProperty('--on', (ancha ? suave(e.desde - 0.12, e.desde + 0.1, presenteEn) : suave(0, 0.35, nueva)).toFixed(3));
            } else if (ancha) e.li.style.setProperty('--on', suave(e.desde - 0.12, e.desde + 0.1, presenteEn).toFixed(3));
        }
        const metaRaton = raton.dentro ? 1 : 0;
        raton.k += (metaRaton - raton.k) * 0.14;
        if (Math.abs(metaRaton - raton.k) < 0.004) raton.k = metaRaton; else sigue = true;
        if (ancha) {
            presente.style.transform = `translateX(${(etapas[0].x + sitio(presenteEn) * etapas[0].ancho).toFixed(1)}px)`;
            const texto = actual > 0.985 ? 'Hoy' : String(Math.floor(presenteEn));
            if (texto !== escrito) rotulo.textContent = escrito = texto;
        }
        pintar();
        if (sigue && cerca) frame = requestAnimationFrame(paso_);
    }
    const despertar = () => { if (!frame && cerca) frame = requestAnimationFrame(paso_); };

    medir();
    new IntersectionObserver(es => { cerca = es[es.length - 1].isIntersecting; despertar(); }, { rootMargin: '20% 0px' }).observe(seccion);
    window.addEventListener('scroll', despertar, { passive: true });
    let antes = window.innerWidth;
    window.addEventListener('resize', () => {
        // En móvil la barra de direcciones cambia la altura al hacer scroll: sólo el ancho manda
        if (window.matchMedia('(hover: none) and (pointer: coarse)').matches && window.innerWidth === antes) return;
        antes = window.innerWidth;
        medir(); despertar();
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { medir(); despertar(); });
    if (!quieto && window.matchMedia('(hover: hover)').matches) {
        lista.addEventListener('pointermove', e => { const c = lista.getBoundingClientRect(); raton.x = e.clientX - c.left; raton.y = e.clientY - c.top; raton.dentro = true; despertar(); }, { passive: true });
        lista.addEventListener('pointerleave', () => { raton.dentro = false; despertar(); });
    }
})();
