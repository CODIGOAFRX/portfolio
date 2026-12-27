// Fondo de la portada: un degradado de malla dibujado con puntos de imprenta (semitono).
// Cada punto de la trama (cada 13 px, girada 30°) toma un sitio en la lista de colores
// #000 → #292929 → #A3A3A3 → #000 → #FFF → #000, y los puntos del color siguiente crecen hasta tapar
// al anterior. La forma se mueve muy despacio: una onda tarda 45 segundos en pasar.
//
// Los puntos reaccionan al ratón como la superficie del agua: el cursor los hunde y los levanta, la onda
// se propaga de un punto a otro y cada uno crece, encoge y se aparta según le llega. La física y el sitio
// en la lista se calculan aquí, punto a punto; un único sombreador los pinta.
//
// El fondo acompaña a toda la portada, también con el nombre partido (intro.js avisa por window.Portada),
// y al final la luz se va a la derecha para dejar el texto sobre lo oscuro. Fuera de pantalla se detiene y
// con movimiento reducido se queda en un fotograma fijo. Sin WebGL 2 queda el fondo del CSS.
(() => {
    const hero = document.getElementById('hero');
    const stage = hero && hero.querySelector('.hero-stage');
    if (!stage) return;
    const portada = window.Portada = window.Portada || {};
    const conIntro = hero.classList.contains('intro-on');
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));

    // ---------- lo que depende de si la portada está a la vista ----------
    const navbar = document.querySelector('.navbar');
    const globo = document.querySelector('.page-globe');
    let final = 0, barra = 0, encima = null, opaca = null, luzGlobo = '';
    function alDesplazar() {
        const fin = final - window.scrollY;
        // Sobre la portada la barra es transparente, salvo cuando ésta ya se mueve y su texto le pasa por debajo.
        // El globo de la página espera a que se vaya
        const ahora = fin > barra, luz = clamp(1.15 - fin / window.innerHeight * 1.5).toFixed(3);
        // Se llama en cada paso del scroll de toda la página: sólo se toca el documento si algo cambia
        if (navbar && ahora !== encima) navbar.classList.toggle('sobre-portada', encima = ahora);
        const fondo = fin < window.innerHeight - 2;
        if (navbar && fondo !== opaca) navbar.classList.toggle('con-fondo', opaca = fondo);
        if (globo && luz !== luzGlobo) globo.style.setProperty('--intro-globe', luzGlobo = luz);
    }
    const situar = () => { final = hero.offsetTop + hero.offsetHeight; barra = navbar ? navbar.offsetHeight : 0; alDesplazar(); };
    window.addEventListener('scroll', alDesplazar, { passive: true });
    window.addEventListener('resize', situar);
    new ResizeObserver(situar).observe(hero);
    situar();

    // ---------- lienzo ----------
    const canvas = document.createElement('canvas');
    canvas.className = 'puntos';
    canvas.setAttribute('aria-hidden', 'true');
    const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) return;
    stage.prepend(canvas);

    const COLORES = ['#000000', '#292929', '#A3A3A3', '#000000', '#FFFFFF', '#000000'];
    const PASO = 13, ANGULO = Math.PI / 6;      // separación y giro de la trama
    const ESCALA = 0.75;                        // tamaño de la forma respecto al normal
    const ONDA = 45;                            // segundos que tarda en pasar una onda
    const COS = Math.cos(ANGULO), SEN = Math.sin(ANGULO);

    // Puntos de la malla: sitio en pantalla con el nombre centrado (a) y con la cabecera colocada (c),
    // y su lugar en la lista de colores. Los oscuros van detrás del texto.
    const MALLA = [
        { a: [0.26, 0.45], c: [0.12, 0.24], v: 0 },
        { a: [0.66, 0.54], c: [0.30, 0.74], v: 0 },
        { a: [1.02, 0.02], c: [1.05, 0.30], v: 5 },
        { a: [0.80, -0.08], c: [0.88, 0.60], v: 3.9 },
        { a: [0.03, 1.06], c: [0.80, 0.0], v: 4.3 },
        { a: [0.62, 1.04], c: [1.0, 1.1], v: 0.4 },
    ];

    const VERTICE = `#version 300 es
in vec2 p; void main() { gl_Position = vec4(p, 0., 1.); }`;
    const FRAGMENTO = `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uPuntos;   // por punto: desplazamiento (xy), sitio en la lista (z) y papel (w)
uniform vec2 uTam;           // lienzo en píxeles reales
uniform vec2 uGiro;
uniform float uPaso;
uniform ivec2 uTrama;
uniform vec3 uColor[6];
uniform vec2 uBarra;         // alto de la barra en píxeles reales y cuánto se apaga la luz detrás
out vec4 color;
void main() {
    vec2 q = vec2(gl_FragCoord.x, uTam.y - gl_FragCoord.y) - uTam * .5;
    vec2 g = vec2(q.x * uGiro.x + q.y * uGiro.y, q.y * uGiro.x - q.x * uGiro.y) / uPaso + vec2(uTrama) * .5;
    ivec2 celda = ivec2(floor(g));
    float filo = .55 / uPaso, papel = 0.;
    float tinta[5] = float[5](0., 0., 0., 0., 0.);
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
        ivec2 c = clamp(celda + ivec2(i, j), ivec2(0), uTrama - 1);
        vec4 d = texelFetch(uPuntos, c, 0);
        float r = distance(g, vec2(c) + .5 + d.xy);
        for (int n = 0; n < 5; n++) {
            float f = min(d.z - float(n) - .012, 1.);
            if (f <= 0.) break;
            tinta[n] = max(tinta[n], clamp((.76 * sqrt(f) - r) / (2. * filo) + .5, 0., 1.));
        }
        if (d.w > 0.) papel = max(papel, clamp((.76 * sqrt(d.w) - r) / (2. * filo) + .5, 0., 1.));
    }
    vec3 k = uColor[0];
    for (int n = 0; n < 5; n++) k = mix(k, uColor[n + 1], tinta[n]);
    // El dibujo sigue hasta el borde; detrás de los enlaces sólo pierde luz, sin corte
    float y = uTam.y - gl_FragCoord.y;
    k *= mix(1., mix(.27, 1., smoothstep(uBarra.x * .5, uBarra.x * 2.5, y)), uBarra.y);
    color = vec4(mix(k, vec3(1.), papel), 1.);
}`;

    let u = null;
    function preparar() {
        const programa = gl.createProgram();
        [[gl.VERTEX_SHADER, VERTICE], [gl.FRAGMENT_SHADER, FRAGMENTO]].forEach(([tipo, fuente]) => {
            const s = gl.createShader(tipo);
            gl.shaderSource(s, fuente); gl.compileShader(s); gl.attachShader(programa, s);
        });
        gl.bindAttribLocation(programa, 0, 'p');
        gl.linkProgram(programa);
        if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) return false;
        gl.useProgram(programa);
        gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        gl.enableVertexAttribArray(0);
        gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        [[gl.TEXTURE_MIN_FILTER, gl.NEAREST], [gl.TEXTURE_MAG_FILTER, gl.NEAREST],
            [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]
            .forEach(([clave, valor]) => gl.texParameteri(gl.TEXTURE_2D, clave, valor));
        u = Object.fromEntries(['uTam', 'uGiro', 'uPaso', 'uTrama', 'uColor', 'uBarra'].map(n => [n, gl.getUniformLocation(programa, n)]));
        gl.uniform3fv(u.uColor, COLORES.flatMap(h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)));
        gl.uniform2f(u.uGiro, COS, SEN);
        return true;
    }

    // ---------- la trama ----------
    let W = 0, H = 0, cols = 0, filas = 0;
    let letra, alcance = 0, nace = document.documentElement.classList.contains('cargando') && portada.letra ? 0 : 1;
    let texto = 0, libre = 0;                   // borde derecho del texto y hueco que deja por debajo
    let datos, altura, vel, px, py, visibles;   // px, py: sitio de cada punto en pantalla
    function medir() {
        const ancho = stage.clientWidth, alto = stage.clientHeight;
        if (!ancho || !alto) return;
        W = ancho; H = alto;
        const caja = stage.querySelector('.hero-content'), ficha = stage.querySelector('.hero-ficha');
        texto = (caja.offsetLeft + caja.offsetWidth) / W;
        libre = H - caja.offsetTop - ficha.offsetTop - ficha.offsetHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        cols = Math.ceil((W * COS + H * SEN) / PASO / 2) * 2 + 4;
        filas = Math.ceil((W * SEN + H * COS) / PASO / 2) * 2 + 4;
        const n = cols * filas;
        datos = new Float32Array(n * 4); altura = new Float32Array(n); vel = new Float32Array(n);
        px = new Float32Array(n); py = new Float32Array(n);
        const lista = [];
        for (let j = 1; j < filas - 1; j++) for (let i = 1; i < cols - 1; i++) {
            const gx = (i + 0.5 - cols / 2) * PASO, gy = (j + 0.5 - filas / 2) * PASO, k = j * cols + i;
            px[k] = W / 2 + gx * COS - gy * SEN;
            py[k] = H / 2 + gx * SEN + gy * COS;
            // Sólo se calculan los puntos que se ven, con un margen para que las ondas salgan sin rebotar
            if (px[k] > -40 && px[k] < W + 40 && py[k] > -40 && py[k] < H + 40) lista.push(k);
        }
        visibles = Int32Array.from(lista);
        alcance = Math.hypot(W, H) / 2;
        letra = new Float32Array(n);
        if (nace < 1 && window.LetraP) for (const k of lista) letra[k] = window.LetraP.mirar(px[k] - W / 2, py[k] - H / 2, portada.letra).f;
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(u.uTam, canvas.width, canvas.height);
        gl.uniform1f(u.uPaso, PASO * dpr);
        gl.uniform2i(u.uTrama, cols, filas);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, cols, filas, 0, gl.RGBA, gl.FLOAT, datos);
    }

    // ---------- física: una onda que pasa de punto a punto ----------
    const TENSION = 1500, RETORNO = 15, FRENO = 2.1;
    const raton = { x: 0, y: 0, ax: 0, ay: 0, dentro: false, impulso: 0 };
    let viva = 0;                               // segundos que le quedan de movimiento a la superficie

    function empujar(x0, y0, x1, y1, radio, fuerza) {
        const dx = x1 - x0, dy = y1 - y0, l2 = dx * dx + dy * dy || 1, r2 = radio * radio;
        for (let n = 0; n < visibles.length; n++) {
            const k = visibles[n];
            const s = clamp(((px[k] - x0) * dx + (py[k] - y0) * dy) / l2);
            const ex = px[k] - x0 - dx * s, ey = py[k] - y0 - dy * s, d2 = ex * ex + ey * ey;
            if (d2 < r2) { const f = 1 - d2 / r2; vel[k] += fuerza * f * f; }
        }
    }

    function avanzar(dt) {
        const sosten = raton.dentro ? 34 : 0, r2 = 140 * 140;
        for (let n = 0; n < visibles.length; n++) {
            const k = visibles[n], a = altura[k];
            const lap = altura[k - 1] + altura[k + 1] + altura[k - cols] + altura[k + cols] - 4 * a;
            let f = TENSION * lap - RETORNO * a - FRENO * vel[k];
            // El cursor parado mantiene levantados los puntos que tiene debajo
            if (sosten) {
                const ex = px[k] - raton.x, ey = py[k] - raton.y, d2 = ex * ex + ey * ey;
                if (d2 < r2) f += sosten * (1 - d2 / r2);
            }
            vel[k] += f * dt;
        }
        for (let n = 0; n < visibles.length; n++) { const k = visibles[n]; altura[k] += vel[k] * dt; }
    }

    // ---------- forma: el sitio de cada punto en la lista de colores ----------
    const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    function componer(t) {
        const fase = conIntro ? portada.fase || 0 : 1;
        const giro = t / ONDA * Math.PI * 2;
        const ancho = texto > 0.75, ref = ESCALA * Math.max(H, W * 0.62);
        const nodos = MALLA.map((m, i) => ({
            x: (m.a[0] + (m.c[0] - m.a[0]) * fase) * W + Math.sin(giro + i * 1.9) * ref * 0.07,
            y: (m.a[1] + (m.c[1] - m.a[1]) * fase) * H + Math.cos(giro + i * 2.6) * ref * 0.06,
            v: m.v,
        }));
        const abre = portada.corte ? portada.corte.abierto * 0.2 : 0;   // con el nombre partido, la franja se ensancha
        const orilla = Math.min(Math.max(56, H * 0.1), libre - 14);
        // Con el nombre partido, lo que tapa la abertura no hace falta calcularlo
        const tapa = portada.corte && portada.corte.abierto > 0 ? portada.corte : null;
        const desde = tapa ? tapa.arriba + 24 : Infinity, hasta = tapa ? tapa.abajo - 24 : -Infinity;
        for (let n = 0; n < visibles.length; n++) {
            const k = visibles[n], x = px[k], y = py[k];
            if (y > desde && y < hasta) continue;
            // La onda que cruza la pantalla dobla la forma a su paso
            const fx = x + Math.sin(y / ref * 3.1 + giro) * ref * 0.09;
            const fy = y + Math.sin(x / ref * 2.7 - giro) * ref * 0.11;
            let suma = 0, pesos = 0;
            for (let i = 0; i < 6; i++) {
                const dx = (fx - nodos[i].x) / ref, dy = (fy - nodos[i].y) / ref, d = dx * dx + dy * dy + 0.035;
                const w = 1 / (d * d);
                suma += w * nodos[i].v; pesos += w;
            }
            let v = suma / pesos;
            // Sombra detrás del texto: la franja del nombre al empezar, la columna izquierda al acabar
            const franja = (1 - suave(0.1 + abre, 0.34 + abre, Math.abs(y / H - 0.5))) * (1 - fase);
            const columna = ancho
                ? 1 - (1 - suave(0.17, 0.3, y / H)) * suave(W < 500 ? 0.6 : 0.72, W < 500 ? 0.86 : 0.95, x / W)
                : 1 - suave(texto - 0.02, texto + 0.2, x / W);
            const ex = (x - W / 2) / 190, ey = (y - H * 0.9) / 130;
            const guia = Math.exp(-ex * ex - ey * ey) * (1 - fase);          // bajo «Desliza»
            const sombra = Math.max(franja, columna * fase, guia);
            v *= 1 - 0.78 * sombra;
            const a = altura[k], j = k * 4;
            // Al acabar la carga, la P se abre en onda desde el centro hasta ser el fondo
            if (nace < 1) {
                const ex = x - W / 2, ey = y - H / 2, q = suave(0, 1, (nace * (alcance + 340) - Math.hypot(ex, ey)) / 340);
                const f = letra[k];
                v = q <= 0 ? (f > 0 ? 3 + f : 0) : (f > 0 ? 3 + f : 0) * (1 - q) + v * q;
            }
            v += a * (1 - 0.45 * sombra * fase);
            // Cada punto resbala por la pendiente de la onda, sin salirse de sus vecinos
            const gx = clamp((altura[k - 1] - altura[k + 1]) * 3, -0.7, 0.7);
            const gy = clamp((altura[k - cols] - altura[k + cols]) * 3, -0.7, 0.7);
            datos[j] = gx; datos[j + 1] = gy;
            datos[j + 2] = clamp(v, 0, 5);
            // Orilla: al colocarse la cabecera, puntos de papel crecen abajo y la unen con la página blanca
            datos[j + 3] = fase > 0 && orilla > 10 ? clamp((y - H + orilla * fase) / (orilla * 0.92)) : 0;
        }
    }

    function pintar(t) {
        componer(t);
        gl.uniform2f(u.uBarra, Math.max(barra, 56) * canvas.width / W, techo);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols, filas, gl.RGBA, gl.FLOAT, datos);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    // ---------- bucle ----------
    let cuadro = 0, ultimo = 0, pintado = 0, tiempo = 6, aLaVista = true, abierto = 0, fasePintada = -1;
    const PASO_T = 1 / 120;
    let naciendo = false, techo = 1;            // techo: cuánto se apaga la luz bajo la barra
    portada.pintar = () => pintar(tiempo);
    portada.nacer = () => {
        nace = 0; altura.fill(0); vel.fill(0);
        pintar(tiempo);
        naciendo = true;
        empujar(W / 2, H / 2, W / 2, H / 2, portada.letra * 0.5, 7);
        viva = 4;
        // Un respiro con la P entera antes de que se abra
        setTimeout(despertar, 160);
    };
    const cargando = () => nace < 1 && !naciendo;     // detrás del telón no se gasta nada
    let resto = 0;
    function latido(ahora) {
        cuadro = 0;
        const dt = Math.min((ahora - ultimo) / 1000, 0.05);
        ultimo = ahora;
        tiempo += dt;
        if (naciendo) { nace = Math.min(1, nace + dt / 1.5); naciendo = nace < 1; viva = Math.max(viva, 0.1); }
        // Al partirse el nombre, los dos bordes del corte empujan los puntos hacia fuera
        const corte = portada.corte;
        if (corte) {
            const v = clamp((corte.abierto - abierto) / Math.max(dt, 0.008), -4, 4);
            abierto = corte.abierto;
            if (Math.abs(v) > 0.05) {
                empujar(0, corte.arriba, W, corte.arriba, 70, v * dt * 22);
                empujar(0, corte.abajo, W, corte.abajo, 70, v * dt * 22);
                viva = 2.5;
            }
        }
        if (raton.dentro && (raton.x !== raton.ax || raton.y !== raton.ay)) {
            const largo = Math.hypot(raton.x - raton.ax, raton.y - raton.ay);
            empujar(raton.ax, raton.ay, raton.x, raton.y, 85, Math.min(5, 1 + largo * 0.1));
            raton.ax = raton.x; raton.ay = raton.y;
            viva = 4;
        }
        if (raton.impulso) { empujar(raton.x, raton.y, raton.x, raton.y, 110, raton.impulso); raton.impulso = 0; viva = 3; }
        if (viva > 0) {
            viva -= dt;
            resto = Math.min(resto + dt, 0.026);
            while (resto >= PASO_T) { avanzar(PASO_T); resto -= PASO_T; }
        }
        // Al esconderse la barra, la luz vuelve hasta el borde
        const meta = navbar && navbar.style.transform === 'translateY(-100%)' ? 0 : 1, moviendo = Math.abs(meta - techo) > 0.004;
        techo = moviendo ? techo + (meta - techo) * Math.min(1, dt * 5) : meta;
        // En calma la forma cambia tan despacio que basta con la mitad de fotogramas
        const activo = viva > 0 || moviendo || (portada.fase || 0) !== fasePintada;
        if (activo || ahora - pintado > 31) { pintar(tiempo); pintado = ahora; fasePintada = portada.fase || 0; }
        pedir();
    }
    function pedir() {
        if (!cuadro && !quieto && !cargando() && aLaVista && !document.hidden) cuadro = requestAnimationFrame(latido);
    }
    const despertar = () => { ultimo = performance.now(); pedir(); };

    // ---------- entrada ----------
    function mover(e) {
        const r = stage.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
        const dentro = x >= 0 && y >= 0 && x <= r.width && y <= r.height;
        if (!raton.dentro) { raton.ax = x; raton.ay = y; }
        if (dentro !== raton.dentro) viva = 3;
        raton.x = x; raton.y = y; raton.dentro = dentro;
    }
    const soltar = () => { if (raton.dentro) viva = 3; raton.dentro = false; };
    if (!quieto) {
        window.addEventListener('pointermove', mover, { passive: true });
        window.addEventListener('pointerdown', e => { mover(e); if (raton.dentro) raton.impulso = 9; }, { passive: true });
        // El dedo no se queda encima como el ratón: al levantarlo o al desplazar la página, se suelta
        window.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') soltar(); }, { passive: true });
        window.addEventListener('pointercancel', soltar, { passive: true });
        document.documentElement.addEventListener('pointerleave', soltar);
        window.addEventListener('blur', soltar);
        document.addEventListener('visibilitychange', despertar);
        new IntersectionObserver(([e]) => { aLaVista = e.isIntersecting; despertar(); }).observe(stage);
    }
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); aLaVista = false; });
    canvas.addEventListener('webglcontextrestored', () => { if (preparar()) { medir(); pintar(tiempo); aLaVista = true; despertar(); } });

    if (!preparar()) { canvas.remove(); return; }
    new ResizeObserver(() => { medir(); if (W) pintar(tiempo); }).observe(stage);
    medir();
    pintar(tiempo);
    despertar();
})();
