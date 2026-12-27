// Figuras de puntos de la portada: lo que se ve por la abertura cuando se parte el nombre (intro.js).
// Unos dos mil puntos dibujan, uno detrás de otro, en qué trabaja Pedro: una interfaz, los servicios de
// un backend, una red neuronal y un equipo de agentes. El scroll los lleva de una figura a la siguiente;
// al abrirse y al cerrarse el nombre son una sola línea, la del corte. En cada figura, una señal roja
// recorre el dibujo y enciende los puntos por los que pasa, y el ratón los aparta.
// Los puntos los pinta WebGL (dos mil círculos por fotograma en un lienzo 2D iban a tirones) y los rótulos,
// un lienzo 2D encima que sólo se redibuja cuando cambian.
// intro.js decide qué figura toca con figuras.poner(sitio): 0 es la línea, 1 a 4 las figuras y 5 la línea.
(() => {
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const mix = (a, b, k) => a + (b - a) * k;
    const suave = x => x * x * (3 - 2 * x);
    const ANCHO = 880, ALTO = 480;              // las figuras se dibujan en este espacio y se escalan al hueco

    // ---------- lápiz: cada trazo deja puntos {x, y, r: radio, l: luz} ----------
    function lapiz() {
        const p = [];
        const punto = (x, y, r = 2, l = 0.7) => p.push({ x, y, r, l });
        const linea = (x0, y0, x1, y1, { paso = 8, r = 2, l = 0.7 } = {}) => {
            const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / paso));
            for (let i = 0; i <= n; i++) punto(mix(x0, x1, i / n), mix(y0, y1, i / n), r, l);
        };
        const marco = (x, y, w, h, o) => {
            linea(x, y, x + w, y, o); linea(x, y + h, x + w, y + h, o);
            linea(x, y + 8, x, y + h - 8, o); linea(x + w, y + 8, x + w, y + h - 8, o);
        };
        const relleno = (x, y, w, h, { paso = 9, r = 2, l = 0.7 } = {}) => {
            const c = Math.max(1, Math.round(w / paso)), f = Math.max(1, Math.round(h / paso));
            for (let j = 0; j <= f; j++) for (let i = 0; i <= c; i++) punto(x + w * i / c, y + h * j / f, r, l);
        };
        const arco = (x, y, rx, ry, a0 = 0, a1 = Math.PI * 2, { paso = 8, r = 2, l = 0.7 } = {}) => {
            const n = Math.max(6, Math.round((rx + ry) / 2 * Math.abs(a1 - a0) / paso));
            for (let i = 0; i < n; i++) { const a = a0 + (a1 - a0) * i / n; punto(x + Math.cos(a) * rx, y + Math.sin(a) * ry, r, l); }
        };
        const disco = (x, y, radio, { paso = 8, r = 2.4, l = 1 } = {}) => {
            punto(x, y, r, l);
            for (let q = paso; q <= radio; q += paso) arco(x, y, q, q, 0, Math.PI * 2, { paso, r, l });
        };
        return { p, punto, linea, marco, relleno, arco, disco };
    }

    // ---------- figuras: puntos, ruta de la señal y rótulos [texto, x, y, alineación, va debajo] ----------
    // Una interfaz en el navegador y la misma en el móvil. La señal es el cursor.
    function interfaz() {
        const d = lapiz(), movil = [668, 150, 152, 300];
        d.marco(60, 40, 680, 380, { r: 2.2, l: 0.8 });
        d.linea(68, 82, 732, 82, { l: 0.35, r: 1.6 });
        [84, 104, 124].forEach(x => d.punto(x, 61, 4.4, 0.9));
        d.linea(190, 61, 520, 61, { l: 0.3, r: 1.8, paso: 9 });
        d.linea(210, 90, 210, 412, { l: 0.35, r: 1.6 });
        [118, 150, 182, 214, 246].forEach((y, i) => { d.punto(88, y, 4, i === 1 ? 1 : 0.45); d.linea(106, y, 106 + [70, 84, 58, 76, 50][i], y, { l: i === 1 ? 1 : 0.4 }); });
        d.relleno(242, 114, 200, 16, { l: 1, r: 2.8, paso: 8 });
        d.linea(242, 152, 396, 152, { l: 0.4 });
        d.relleno(548, 112, 88, 30, { l: 1, r: 3, paso: 8 });
        [70, 118, 92, 152, 126, 186, 164].forEach((h, i) => d.relleno(246 + i * 58, 392 - h, 32, h, { l: 0.32 + i * 0.08, r: 2.5, paso: 8 }));
        // El móvil tapa lo que tiene debajo
        const [x, y, w, h] = movil;
        const quedan = d.p.filter(q => q.x < x - 12 || q.x > x + w + 12 || q.y < y - 12 || q.y > y + h + 12);
        d.p.length = 0; d.p.push(...quedan);
        d.marco(x, y, w, h, { r: 2.6, l: 1 });
        d.linea(x + 58, y + 16, x + w - 58, y + 16, { l: 0.6, paso: 6 });
        d.relleno(x + 20, y + 42, 74, 10, { l: 1, r: 2.4, paso: 8 });
        d.linea(x + 20, y + 72, x + w - 34, y + 72, { l: 0.4 });
        [40, 66, 52, 92].forEach((q, i) => d.relleno(x + 20 + i * 30, y + 202 - q, 18, q, { l: 0.4 + i * 0.15, r: 2.3, paso: 8 }));
        d.relleno(x + 20, y + 236, w - 40, 30, { l: 1, r: 2.8, paso: 8 });
        return { puntos: d.p, ruta: [[130, 150], [330, 124], [592, 127], [612, 240], [494, 300], [320, 330], [130, 150]], velocidad: 150,
            rotulos: [['Navegador', 60, 24, 'left'], ['Móvil', 744, 476, 'center', true]] };
    }
    // Una petición entra por la pasarela y cada servicio trabaja con su propia base de datos.
    function servicios() {
        const d = lapiz(), ys = [80, 240, 400];
        d.linea(20, 240, 146, 240, { l: 0.6, paso: 10 });
        d.marco(160, 178, 124, 124, { r: 2.6, l: 1 });
        d.relleno(184, 202, 76, 76, { paso: 13, r: 3, l: 0.55 });
        ys.forEach(y => {
            d.linea(296, 240, 330, 240, { l: 0.4, r: 1.7 });
            d.linea(330, 240, 330, y, { l: 0.4, r: 1.7 });
            d.linea(330, y, 416, y, { l: 0.4, r: 1.7 });
            d.marco(426, y - 40, 150, 80, { r: 2.3, l: 0.9 });
            [-16, 0, 16].forEach((o, i) => { d.punto(446, y + o, 3.6, 0.9); d.linea(464, y + o, 464 + [84, 56, 72][i], y + o, { l: 0.5 }); });
            d.linea(588, y, 694, y, { l: 0.4, r: 1.7 });
            // Cilindro
            d.arco(766, y - 40, 60, 15, 0, Math.PI * 2, { l: 1, r: 2.4, paso: 7 });
            [-12, 14, 40].forEach(o => d.arco(766, y + o, 60, 15, 0, Math.PI, { l: o === 40 ? 1 : 0.5, r: 2.2, paso: 6 }));
            d.linea(706, y - 32, 706, y + 40, { l: 0.9 }); d.linea(826, y - 32, 826, y + 40, { l: 0.9 });
        });
        const vuelta = y => [[222, 240], [330, 240], [330, y], [500, y], [766, y], [500, y], [330, y], [330, 240], [222, 240]];
        return { puntos: d.p, ruta: [[20, 240], ...ys.flatMap(vuelta), [20, 240]], velocidad: 330,
            rotulos: [['Petición', 20, 222, 'left'], ['Pasarela', 222, 166, 'center'], ['Servicio', 501, 28, 'center'], ['Base de datos', 766, 14, 'center']] };
    }
    // Una red neuronal de cuatro capas. La señal avanza de capa en capa y enciende el frente.
    function red() {
        const d = lapiz(), capas = [[90, 4], [320, 6], [550, 6], [780, 2]];
        const nodos = capas.map(([x, n]) => Array.from({ length: n }, (_, i) => [x, 250 + (i - (n - 1) / 2) * (n === 2 ? 150 : n === 4 ? 104 : 76)]));
        nodos.slice(1).forEach((capa, c) => nodos[c].forEach(([x0, y0], i) => capa.forEach(([x1, y1], j) => {
            const fuerte = (i * 3 + j * 5 + c) % 7 < 2, a = Math.atan2(y1 - y0, x1 - x0), m = 30;
            d.linea(x0 + Math.cos(a) * m, y0 + Math.sin(a) * m, x1 - Math.cos(a) * m, y1 - Math.sin(a) * m, { paso: fuerte ? 9 : 14, r: fuerte ? 1.8 : 1.3, l: fuerte ? 0.55 : 0.2 });
        })));
        nodos.flat().forEach(([x, y]) => { d.disco(x, y, 9, { paso: 8, r: 2.8, l: 1 }); d.arco(x, y, 21, 21, 0, Math.PI * 2, { l: 0.75, r: 2, paso: 8 }); });
        const camino = [[1, 4, 2, 0], [3, 1, 4, 1], [0, 2, 5, 0], [2, 5, 1, 1]];
        return { puntos: d.p, rutas: camino.map(q => q.map((n, c) => nodos[c][n])), velocidad: 300, frente: true,
            rotulos: [['Datos', 90, 34, 'center'], ['Aprende', 435, 14, 'center'], ['Decide', 780, 112, 'center']] };
    }
    // Un orquestador reparte entre tres agentes con sus herramientas, y una persona firma.
    function agentes() {
        const d = lapiz(), c = [440, 240], otros = [[190, 110], [190, 370], [690, 110]], persona = [690, 366];
        d.arco(...c, 188, 188, 0, Math.PI * 2, { l: 0.16, r: 1.5, paso: 12 });
        d.disco(...c, 34, { paso: 9, r: 3.2, l: 1 });
        d.arco(...c, 62, 62, 0, Math.PI * 2, { l: 0.9, r: 2.5, paso: 8 });
        const union = (a, b, ra, rb, o) => { const g = Math.atan2(b[1] - a[1], b[0] - a[0]); d.linea(a[0] + Math.cos(g) * ra, a[1] + Math.sin(g) * ra, b[0] - Math.cos(g) * rb, b[1] - Math.sin(g) * rb, o); };
        const herramientas = [];
        otros.forEach((q, i) => {
            union(c, q, 74, 52, { l: 0.5, r: 1.9 });
            d.disco(...q, 18, { paso: 9, r: 2.7, l: 0.8 });
            d.arco(...q, 40, 40, 0, Math.PI * 2, { l: 0.85, r: 2.2, paso: 8 });
            const lado = i === 2 ? 1 : -1;
            [-52, 52].forEach(o => { const h = [q[0] + lado * 118, q[1] + o]; herramientas.push(h);
                union(q, h, 48, 24, { l: 0.3, r: 1.5, paso: 9 }); d.marco(h[0] - 13, h[1] - 13, 26, 26, { l: 0.7, r: 2, paso: 6.5 }); });
        });
        union(c, persona, 74, 58, { l: 0.5, r: 1.9 });
        d.disco(persona[0], persona[1] - 22, 17, { paso: 8, r: 2.7, l: 1 });
        for (let q = 12; q <= 44; q += 8) d.arco(persona[0], persona[1] + 46, q, q, Math.PI, Math.PI * 2 + 0.01, { l: 1, r: 2.6, paso: 8 });
        const ida = (q, a, b) => [q, a, q, b, q, c];
        return { puntos: d.p, ruta: [c, ...ida(otros[0], herramientas[0], herramientas[1]), ...ida(otros[2], herramientas[4], herramientas[5]), ...ida(otros[1], herramientas[2], herramientas[3]), persona, c], velocidad: 330,
            rotulos: [['Orquestador', 440, 156, 'center'], ['Agente', 190, 52, 'center'], ['Agente', 190, 436, 'center', true], ['Agente', 690, 52, 'center'], ['Persona', 690, 438, 'center', true], ['Herramientas', 808, 204, 'center', true]] };
    }

    const VERTICE = `#version 300 es
layout(location = 0) in vec4 d;   // x, y, radio y luz (negativa: la señal roja)
uniform vec3 uTam;                // ancho, alto y píxeles por punto CSS
out float luz; out float radio;
void main() {
    gl_Position = vec4(d.x / uTam.x * 2. - 1., 1. - d.y / uTam.y * 2., 0., 1.);
    radio = d.z * uTam.z; luz = d.w;
    gl_PointSize = radio * 2. + 2.;
}`;
    const FRAGMENTO = `#version 300 es
precision mediump float;
in float luz; in float radio; out vec4 color;
void main() {
    float a = clamp(radio + .5 - length(gl_PointCoord - .5) * (radio * 2. + 2.), 0., 1.);
    color = luz < 0. ? vec4(vec3(.898, .196, .176) * a, a) * -luz : vec4(vec3(mix(.18, 1., luz) * a), a);
}`;

    window.Figuras = (canvas, rotulos) => {
        const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false });
        const ctx = rotulos.getContext('2d');
        if (!gl) return null;
        let uTam = null;
        function preparar() {
            const programa = gl.createProgram();
            [[gl.VERTEX_SHADER, VERTICE], [gl.FRAGMENT_SHADER, FRAGMENTO]].forEach(([tipo, fuente]) => {
                const t = gl.createShader(tipo); gl.shaderSource(t, fuente); gl.compileShader(t); gl.attachShader(programa, t);
            });
            gl.linkProgram(programa); gl.useProgram(programa);
            uTam = gl.getUniformLocation(programa, 'uTam');
            gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
            gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
            gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 1);
        }
        preparar();
        const dibujos = [interfaz(), servicios(), red(), agentes()];
        const N = Math.max(...dibujos.map(f => f.puntos.length));
        // Un azar fijo, para que el recorrido sea siempre el mismo al ir y al volver
        let semilla = 7;
        const azar = () => (semilla = (semilla * 16807) % 2147483647) / 2147483647;
        const deriva = Float32Array.from({ length: N }, () => azar() - 0.5), turno = Float32Array.from({ length: N }, azar);
        // Todas las figuras con los mismos puntos y en orden de izquierda a derecha: los que sobran se esconden bajo otros
        const formas = dibujos.map(f => {
            const p = f.puntos.slice(), total = p.length;
            while (p.length < N) { const q = p[Math.floor(azar() * total)]; p.push({ ...q, r: 0 }); }
            return p.sort((a, b) => a.x - b.x || a.y - b.y);
        });
        const raya = Array.from({ length: N }, (_, i) => ({ x: mix(-60, ANCHO + 60, i / (N - 1)), y: ALTO / 2, r: 1.6, l: 1 }));
        const etapas = [raya, ...formas, raya];

        const datos = new Float32Array((N + 1) * 4);
        let rotulado = '';
        const ox = new Float32Array(N), oy = new Float32Array(N), vx = new Float32Array(N), vy = new Float32Array(N);
        const raton = { x: 0, y: 0, dentro: false };
        let W = 0, H = 0, dpr = 1, esc = 1, x0 = 0, y0 = 0, sitio = 0, activa = false, cuadro = 0, antes = 0, tiempo = 0;

        function medir() {
            W = canvas.clientWidth; H = canvas.clientHeight;
            if (!W || !H) return;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            [canvas, rotulos].forEach(l => { l.width = Math.round(W * dpr); l.height = Math.round(H * dpr); });
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform3f(uTam, W, H, dpr);
            rotulado = '';
            esc = Math.min(W * 0.95 / ANCHO, H * 0.9 / ALTO);
            x0 = (W - ANCHO * esc) / 2; y0 = (H - ALTO * esc) / 2;
        }

        // Dónde va la señal roja: recorre la ruta a velocidad constante y vuelve a empezar
        function senal(f) {
            const largo = r => r.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - r[i][0], q[1] - r[i][1]), 0);
            let ruta = f.ruta, s = tiempo * f.velocidad;
            if (f.rutas) { const l = largo(f.rutas[0]) + 160; ruta = f.rutas[Math.floor(s / l) % f.rutas.length]; s %= l; } else s %= largo(ruta);
            for (let i = 1; i < ruta.length; i++) {
                const [ax, ay] = ruta[i - 1], [bx, by] = ruta[i], l = Math.hypot(bx - ax, by - ay);
                if (s <= l) return { x: mix(ax, bx, s / l), y: mix(ay, by, s / l) };
                s -= l;
            }
            return null;
        }

        function pintar(dt) {
            const i = Math.min(etapas.length - 2, Math.floor(sitio)), m = clamp(sitio - i);
            const A = etapas[i], B = etapas[i + 1], cerca = m < 0.5 ? i : i + 1;
            const asentada = clamp(1 - Math.min(m, 1 - m) * 7);          // 1 con la figura hecha, 0 a mitad del cambio
            const f = dibujos[cerca - 1], s = f && asentada > 0 ? senal(f) : null;
            let total = 0;
            const poner = (x, y, r, l) => { datos[total++] = x; datos[total++] = y; datos[total++] = r; datos[total++] = l; };
            const radio = Math.max(46, 84 * esc), k = 90, freno = 9;
            const grosor = Math.max(esc * 1.32, 0.62);
            for (let n = 0; n < N; n++) {
                const a = A[n], b = B[n];
                const q = suave(clamp((m - turno[n] * 0.35) / 0.65)), vuelo = Math.sin(q * Math.PI);
                const ux = mix(a.x, b.x, q) + vuelo * deriva[n] * 90, uy = mix(a.y, b.y, q) + vuelo * deriva[(n * 7) % N] * 150;
                let r = mix(a.r, b.r, q), l = mix(a.l, b.l, q);
                if (s) {
                    const e = Math.hypot(ux - s.x, uy - s.y);
                    let luz = clamp(1 - e / 46);
                    if (f.frente) luz = Math.max(luz, 0.75 * clamp(1 - Math.abs(ux - s.x) / 60));
                    luz *= asentada; r *= 1 + 0.55 * luz; l += luz * 0.8;
                }
                let x = x0 + ux * esc, y = y0 + uy * esc;
                // Ratón: cada punto cuelga de su sitio con un muelle
                let fx = -k * ox[n] - freno * vx[n], fy = -k * oy[n] - freno * vy[n];
                if (raton.dentro) {
                    const dx = x + ox[n] - raton.x, dy = y + oy[n] - raton.y, e = Math.hypot(dx, dy) || 1;
                    if (e < radio) { const g = 1 - e / radio; fx += dx / e * g * 5200; fy += dy / e * g * 5200; r *= 1 + g * 0.35; l += g * 0.5; }
                }
                vx[n] += fx * dt; vy[n] += fy * dt; ox[n] += vx[n] * dt; oy[n] += vy[n] * dt;
                if (r < 0.15) continue;
                x += ox[n]; y += oy[n];
                poner(x, y, r * grosor, clamp(l));
            }
            if (s) poner(x0 + s.x * esc, y0 + s.y * esc, Math.max(4.5, 8 * esc), -asentada);
            gl.clear(gl.COLOR_BUFFER_BIT);
            gl.bufferData(gl.ARRAY_BUFFER, datos.subarray(0, total), gl.DYNAMIC_DRAW);
            gl.drawArrays(gl.POINTS, 0, total / 4);
            rotular(f, f ? asentada : 0);
        }

        function rotular(f, alfa) {
            const clave = alfa > 0 ? `${dibujos.indexOf(f)} ${alfa.toFixed(2)}` : 'nada';
            if (clave === rotulado) return;
            rotulado = clave;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, W, H);
            if (alfa <= 0) return;
            const letra = Math.round(clamp(19 * esc, 12, 19)), sobra = letra - 19 * esc;
            ctx.globalAlpha = alfa;
            ctx.fillStyle = '#d0d0cd';
            ctx.font = `${letra}px Arial, Helvetica, sans-serif`;
            // En pantallas pequeñas la letra no encoge como el dibujo: los rótulos de debajo bajan lo que crecen
            f.rotulos.forEach(([texto, x, y, lado, debajo]) => { ctx.textAlign = lado; ctx.fillText(texto, x0 + x * esc, y0 + y * esc + (debajo ? sobra : 0)); });
        }

        function latido(ahora) {
            cuadro = 0;
            const dt = Math.min((ahora - antes) / 1000, 0.033);
            antes = ahora; tiempo += dt;
            pintar(dt);
            pedir();
        }
        function pedir() { if (!cuadro && activa && W && !document.hidden) cuadro = requestAnimationFrame(latido); }
        window.addEventListener('pointermove', e => {
            if (!activa) return;
            const r = canvas.getBoundingClientRect();
            raton.x = e.clientX - r.left; raton.y = e.clientY - r.top;
            raton.dentro = raton.x > -60 && raton.y > -60 && raton.x < r.width + 60 && raton.y < r.height + 60;
        }, { passive: true });
        const soltar = () => { raton.dentro = false; };
        window.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') soltar(); }, { passive: true });
        window.addEventListener('pointercancel', soltar, { passive: true });
        document.documentElement.addEventListener('pointerleave', soltar);
        document.addEventListener('visibilitychange', () => { antes = performance.now(); pedir(); });
        canvas.addEventListener('webglcontextlost', e => e.preventDefault());
        canvas.addEventListener('webglcontextrestored', () => { preparar(); medir(); });
        new ResizeObserver(medir).observe(canvas);
        medir();

        return {
            // Con la abertura cerrada no se dibuja nada
            poner(nuevo, abierta) {
                sitio = clamp(nuevo, 0, etapas.length - 1);
                if (abierta && !activa) antes = performance.now();
                activa = abierta;
                pedir();
            },
        };
    };
})();
