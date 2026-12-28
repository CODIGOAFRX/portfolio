// El globo de puntos: una trama fija a la pantalla, girada 30°, que está apagada y se enciende donde pasa algo.
// Pasa el globo (la Tierra de verdad, con las costas de costas.js, impresa en semitono) y pasa el ratón, que la
// hunde y la levanta como la superficie del agua. Es uno solo para toda la página:
//  - Nace en el sitio exacto donde lo deja la carga (carga.js), crece y se queda detrás del nombre.
//  - Con el corte de la intro (intro.js avisa por window.Portada) se parte en dos hemisferios y sigue creciendo.
//  - Con la cabecera colocada se junta a la derecha, y al bajar crece otra vez hasta el perfil.
//  - Después acompaña de fondo, con menos luz; la escena de tecnologías (scenes.js) lo toma prestado para que
//    amanezca en él, y en el contacto se queda mirando a Granada, marcada en rojo.
//
// La trama es una sola llamada de dibujo: el sombreador coloca cada punto y calcula su tamaño (las mismas
// cuentas que mundo.js, con el que se dibuja la carga). Aquí sólo se mueve la onda. Los puntos encogen hasta
// desaparecer antes de llegar a una sección que los tapa, así que nunca hay un corte. Sin WebGL 2 no hay globo y
// la página queda igual de completa; con movimiento reducido no gira.
window.Globo = (() => {
    const { INCLINACION, LUZ, COS, SEN } = window.Mundo;
    const portada = window.Portada = window.Portada || {};
    const nada = { inclinacion: INCLINACION, base: null, prestar() {}, soltar() {} };
    const canvas = document.querySelector('canvas.globo');
    const hero = document.getElementById('hero');
    if (!canvas || !hero) return nada;
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, powerPreference: 'low-power' });
    if (!gl) { canvas.remove(); return nada; }

    const root = document.documentElement;
    const conIntro = hero.classList.contains('intro-on'), ficha = hero.querySelector('.hero-ficha');
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const mix = (a, b, t) => a + (b - a) * t;
    const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    const DE_FRENTE = 0.14;                     // giro con el que Granada queda a la vista, algo a la izquierda

    const VERTICE = `#version 300 es
precision highp float;
precision highp sampler2D;
uniform sampler2D uAltura, uCostas;
uniform ivec2 uTrama;
uniform vec2 uTam, uGiro, uRota, uVano;   // uRota: giro e inclinación del globo; uVano: franja libre de la pantalla
uniform vec3 uGlobo, uLuz;                // uGlobo: centro y radio
uniform float uDpr, uPaso, uBrillo, uNivel, uHalo, uTiempo;
uniform vec2 uCorte;                      // altura del corte y cuánto se aparta cada hemisferio
uniform vec4 uSombra;                     // las dos mitades del nombre: alturas, alto y fuerza de su sombra
uniform vec2 uTecho;                      // alto de la barra y cuánto se apaga la luz detrás de ella
uniform vec3 uMarca;                      // Granada: sitio y radio; con radio 0 se dibuja la trama
out vec3 vColor;
flat out float vRadio;
float altura(ivec2 c) { return texelFetch(uAltura, clamp(c, ivec2(0), uTrama - 1), 0).r; }
void coloca(vec2 p, float radio) {
    vRadio = radio;
    gl_PointSize = 2. * radio + 2.;
    gl_Position = vec4(p.x / uTam.x * 2. - 1., 1. - p.y / uTam.y * 2., 0., 1.);
}
void main() {
    if (uMarca.z > 0.) { vColor = vec3(.898, .196, .176); coloca(uMarca.xy, uMarca.z * uDpr); return; }
    ivec2 c = ivec2(gl_VertexID % uTrama.x, gl_VertexID / uTrama.x);
    vec2 g = (vec2(c) + .5 - vec2(uTrama) * .5) * uPaso;
    vec2 p = uTam * .5 + vec2(g.x * uGiro.x - g.y * uGiro.y, g.x * uGiro.y + g.y * uGiro.x);
    float a = altura(c), f = 0., gris = .2;
    vec2 q = (p - uGlobo.xy - vec2(0., p.y < uCorte.x ? -uCorte.y : uCorte.y)) / uGlobo.z;
    float d = length(q);
    if (d < 1. && uBrillo > .002) {
        // Del punto de la pantalla a su sitio en la Tierra
        vec3 n = vec3(q.x, -q.y, sqrt(1. - d * d));
        float ct = cos(uRota.y), st = sin(uRota.y);
        float y = n.y * ct + n.z * st, z = n.z * ct - n.y * st;
        vec2 uv = vec2((atan(n.x, z) - uRota.x) / 6.2831853 + .5, asin(clamp(y, -1., 1.)) / 3.1415927 + .5);
        float tierra = smoothstep(.3, .72, textureLod(uCostas, uv, 1.).r);
        float luz = smoothstep(-.12, .96, dot(n, uLuz));
        float canto = pow(1. - n.z, 2.4) * luz;
        float mar = .035 + .085 * luz + .22 * canto;
        f = mix(mar, .1 + .86 * luz, tierra);
        gris = mix(.34 + .3 * canto, .36 + .64 * luz, tierra);
        // El nivel: por encima el globo está vacío; justo debajo, la superficie brilla
        float bajo = p.y - uNivel - sin(p.x * .021 + uTiempo * 1.3) * 7. - sin(p.x * .009 - uTiempo * .8) * 9. - a * 26.;
        float lleno = smoothstep(-9., 9., bajo), espuma = lleno * (1. - smoothstep(0., 64., bajo)) * step(-900., uNivel);
        f = mix(.022, f, lleno) + espuma * .42;
        gris = mix(gris, 1., espuma);
        f = (f + a * .5) * mix(.62, 1., uBrillo);
        gris *= uBrillo;
    }
    // Fuera del globo sólo hay luz junto a él y donde la onda levanta los puntos; nunca tanta que estorbe al texto
    float fuera = uHalo * exp(-(max(d, 1.) - 1.) * 3.4) * .34 + max(a, 0.) * .42;
    if (d >= 1. || uBrillo <= .002) { f = fuera; gris = .2; }
    else if (fuera * .2 > f * gris) { f = fuera; gris = .2; }
    f *= smoothstep(0., 130., p.y - uVano.x) * smoothstep(0., 130., uVano.y - p.y);
    // Detrás de las letras blancas la luz baja lo justo para leerlas, y tan poco a poco que no se ve una franja
    float sombra = uSombra.w * (1. - smoothstep(uSombra.z * .5, uSombra.z * 5.2, min(abs(p.y - uSombra.x), abs(p.y - uSombra.y))));
    sombra = max(sombra, uTecho.y * (1. - smoothstep(uTecho.x * .7, uTecho.x * 2., p.y)));
    gris *= 1. - .72 * sombra;
    f *= 1. - .3 * sombra;
    f = clamp(f, 0., 1.);
    if (f < .004) { vRadio = 0.; gl_PointSize = 1.; gl_Position = vec4(2., 2., 0., 1.); return; }
    // Cada punto resbala por la pendiente de la onda
    vec2 r = clamp(vec2(altura(c - ivec2(1, 0)) - altura(c + ivec2(1, 0)), altura(c - ivec2(0, 1)) - altura(c + ivec2(0, 1))) * 3., -.7, .7) * uPaso;
    vColor = vec3(gris);
    coloca(p + vec2(r.x * uGiro.x - r.y * uGiro.y, r.x * uGiro.y + r.y * uGiro.x), uPaso * uDpr * .76 * sqrt(f));
}`;
    const FRAGMENTO = `#version 300 es
precision highp float;
in vec3 vColor;
flat in float vRadio;
uniform vec3 uMarca;
out vec4 color;
void main() {
    float d = length(gl_PointCoord - .5) * (2. * vRadio + 2.);
    float dentro = clamp(vRadio - d + .5, 0., 1.);
    // La marca lleva un cerco negro que la separa de los puntos blancos
    if (uMarca.z > 0.) { color = vec4(vColor * clamp(vRadio * .62 - d + .5, 0., 1.), dentro); return; }
    color = vec4(vColor * dentro, dentro);
}`;

    let u = null, texAltura = null;
    function preparar() {
        const programa = gl.createProgram();
        [[gl.VERTEX_SHADER, VERTICE], [gl.FRAGMENT_SHADER, FRAGMENTO]].forEach(([tipo, fuente]) => {
            const s = gl.createShader(tipo);
            gl.shaderSource(s, fuente); gl.compileShader(s); gl.attachShader(programa, s);
        });
        gl.linkProgram(programa);
        if (!gl.getProgramParameter(programa, gl.LINK_STATUS)) { console.error(gl.getProgramInfoLog(programa)); return false; }
        gl.useProgram(programa);
        u = {};
        for (let i = 0, n = gl.getProgramParameter(programa, gl.ACTIVE_UNIFORMS); i < n; i++) {
            const { name } = gl.getActiveUniform(programa, i);
            u[name] = gl.getUniformLocation(programa, name);
        }
        gl.bindVertexArray(gl.createVertexArray());
        gl.enable(gl.BLEND);

        const { ancho, alto } = window.Costas;
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
        gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, ancho, alto, 0, gl.RED, gl.UNSIGNED_BYTE, window.Mundo.costas());
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texAltura = gl.createTexture());
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
        gl.uniform1i(u.uAltura, 0); gl.uniform1i(u.uCostas, 1);
        gl.uniform2f(u.uGiro, COS, SEN);
        return true;
    }

    // ---------- la trama y su onda : la tensión los une como la superficie del agua ----------
    let W = 0, H = 0, vh = 0, paso = 9, cols = 0, filas = 0, movil = false;
    let altura, vel, px, py, visibles, viva = 0, plana = true;
    function medir() {
        const w = canvas.clientWidth, h = canvas.clientHeight;
        if (!w || !h) return;
        W = w; H = h; vh = window.innerHeight; movil = W <= 900;
        paso = window.Mundo.paso(W);
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        cols = Math.ceil((W * COS + H * SEN) / paso / 2) * 2 + 4;
        filas = Math.ceil((W * SEN + H * COS) / paso / 2) * 2 + 4;
        const n = cols * filas, lista = [];
        altura = new Float32Array(n); vel = new Float32Array(n); px = new Float32Array(n); py = new Float32Array(n);
        for (let j = 1; j < filas - 1; j++) for (let i = 1; i < cols - 1; i++) {
            const gx = (i + 0.5 - cols / 2) * paso, gy = (j + 0.5 - filas / 2) * paso, k = j * cols + i;
            px[k] = W / 2 + gx * COS - gy * SEN;
            py[k] = H / 2 + gx * SEN + gy * COS;
            if (px[k] > -40 && px[k] < W + 40 && py[k] > -40 && py[k] < H + 40) lista.push(k);
        }
        visibles = Int32Array.from(lista);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.uniform2f(u.uTam, W, H);
        gl.uniform1f(u.uDpr, dpr);
        gl.uniform1f(u.uPaso, paso);
        gl.uniform2i(u.uTrama, cols, filas);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.R32F, cols, filas, 0, gl.RED, gl.FLOAT, altura);
    }

    const TENSION = 2600, RETORNO = 15, FRENO = 2.3, PASO_T = 1 / 120;
    const raton = { x: 0, y: 0, ax: 0, ay: 0, dentro: false, impulso: 0 };
    function empujar(x0, y0, x1, y1, radio, fuerza) {
        const dx = x1 - x0, dy = y1 - y0, l2 = dx * dx + dy * dy || 1, r2 = radio * radio;
        for (let n = 0; n < visibles.length; n++) {
            const k = visibles[n], s = clamp(((px[k] - x0) * dx + (py[k] - y0) * dy) / l2);
            const ex = px[k] - x0 - dx * s, ey = py[k] - y0 - dy * s, d2 = ex * ex + ey * ey;
            if (d2 < r2) { const f = 1 - d2 / r2; vel[k] += fuerza * f * f; }
        }
    }
    function avanzar(dt) {
        for (let n = 0; n < visibles.length; n++) {
            const k = visibles[n], a = altura[k];
            const lap = altura[k - 1] + altura[k + 1] + altura[k - cols] + altura[k + cols] - 4 * a;
            vel[k] += (TENSION * lap - RETORNO * a - FRENO * vel[k]) * dt;
        }
        for (let n = 0; n < visibles.length; n++) { const k = visibles[n]; altura[k] += vel[k] * dt; }
    }

    // ---------- qué trozo de pantalla queda libre ----------
    // Secciones con fondo propio por encima de los puntos. El globo arranca antes de que el resto de la página se
    // haya leído: hasta entonces sólo existe la portada (ver «situar»)
    let tapas = [], perfil = null, contacto = null, hueco = null, huecoFinal = null;
    function situar() {
        tapas = [...document.querySelectorAll('#afr-mind, #red, #timeline, #visual, #juegos')];
        perfil = document.getElementById('about');
        contacto = document.getElementById('contact');
        hueco = perfil.querySelector('.globo-hueco');
        huecoFinal = contacto.querySelector('.globo-hueco');
    }
    const vano = [0, 0];
    function mirarVano() {
        let a = -400, b = vh + 400;
        for (const tapa of tapas) {
            const r = tapa.getBoundingClientRect();
            if (r.bottom <= 0 || r.top >= vh) continue;
            if (r.top <= 0) a = Math.max(a, r.bottom);
            if (r.bottom >= vh) b = Math.min(b, r.top);
        }
        vano[0] = a; vano[1] = b;
        return b - a > 20;
    }

    // ---------- dónde está y cuánta luz tiene ----------
    const meta = { x: 0, y: 0, r: 1, brillo: 0, giro: 0 };
    const base = { x: 0, y: 0, r: 1, brillo: 0, giro: 0 };
    const LEJOS = { top: 1e6, bottom: 1e6, left: 0, width: 0, height: 0 };
    let propio = 0, vueltas = null, marca = 0, listo = false, libre = false, enPortada = true;
    let corteY = 0, corteG = 0, sombra = [0, 0, 1, 0];
    function apuntar() {
        libre = mirarVano();
        const caja = e => (e ? e.getBoundingClientRect() : LEJOS);
        const p = caja(perfil), c = caja(contacto), h = caja(hueco), f = caja(huecoFinal), fin = hero.getBoundingClientRect().bottom;
        enPortada = fin > 0;
        const enContacto = suave(vh * 0.95, vh * 0.3, c.top), enPerfil = suave(vh * 0.1, vh * 0.55, p.bottom);

        // Portada: detrás del nombre, creciendo mientras se abre, y después a la derecha de la cabecera
        const fase = conIntro ? portada.fase || 0 : 1, corte = conIntro && portada.corte || null, abierto = corte ? corte.abierto : 0;
        const centro = portada.mundo ? portada.mundo.y : Math.max(vh, hero.querySelector('.hero-stage').offsetHeight) / 2;
        const nombre = {
            x: W / 2, y: corte ? mix(centro, corte.y, clamp(abierto * 6)) : centro,
            r: mix(Math.min(vh * 0.335, W * 0.64), Math.min(vh * 0.5, W * 0.95), corte ? corte.crece : 0), brillo: 1,
        };
        const cabecera = movil
            ? { x: W * 0.5, y: Math.max(fin, caja(ficha).bottom + 34 + W * 0.66), r: W * 0.66, brillo: 1 }
            : { x: W * 0.87, y: vh * 0.5, r: Math.min(vh * 0.335, W * 0.2), brillo: 1 };
        corteY = corte ? corte.y : 0;
        corteG = corte ? (corte.abajo - corte.arriba) / 2 : 0;
        sombra = corte ? [corte.y - corteG - corte.letra, corte.y + corteG + corte.letra, corte.letra, 1 - fase] : [0, 0, 1, 0];

        const fondo = { x: W * 0.86, y: vh * 0.5, r: vh * 0.42, brillo: movil ? 0 : 0.2 };
        // En el móvil ocupa su hueco del perfil y sube con él; en escritorio espera quieto a la derecha
        const inicio = movil && h.width
            ? { x: h.left + h.width / 2, y: h.top + h.height / 2, r: h.width / 2, brillo: 1 }
            : { x: W * 0.845, y: vh * 0.53, r: Math.min(vh * 0.41, W * 0.24), brillo: 1 };
        const cierre = movil
            ? { x: f.left + f.width / 2, y: f.top + f.height / 2, r: f.width / 2, brillo: 1 }
            : { x: W * 0.8, y: vh * 0.53, r: Math.min(vh * 0.36, W * 0.2), brillo: 1 };
        // De la cabecera al perfil crece mientras la portada se va
        const llega = suave(vh, vh * 0.15, fin);
        for (const k of ['x', 'y', 'r', 'brillo']) {
            const arriba = mix(mix(nombre[k], cabecera[k], fase), inicio[k], llega);
            meta[k] = mix(mix(fondo[k], arriba, enPerfil), cierre[k], enContacto);
        }
        // Se enciende cuando la recomendación ya se ha ido: detrás de un texto va siempre con poca luz
        meta.brillo = mix(mix(fondo.brillo, 1, enPerfil), 1, suave(vh * 0.5, vh * 0.2, c.top));
        // En el móvil no hay viaje entre un sitio y otro: asoma bajo la cabecera, se va con ella y vuelve en su hueco
        if (movil) {
            const arriba = fin > vh * 0.12;
            const s = enContacto > 0 ? cierre : inicio;
            for (const k of ['x', 'y', 'r']) meta[k] = arriba ? mix(nombre[k], cabecera[k], fase) : s[k];
            meta.brillo = arriba ? suave(vh * 0.12, vh * 0.5, fin) : enContacto > 0 ? enContacto : enPerfil * suave(vh * 0.12, -vh * 0.1, fin);
            if (arriba && fase > 0) vano[1] = Math.min(vano[1], mix(vh + 400, fin + 100, fase));
        }

        // Da una vuelta entera durante la portada y llega al perfil con Europa y África a la vista; luego sigue
        const y = window.scrollY, llegada = perfil ? (movil && h.width ? h.top + h.height / 2 - vh / 2 : p.top) + y : hero.offsetHeight;
        let giro = DE_FRENTE + (quieto ? 0 : y < llegada ? (y / Math.max(1, llegada) - 1) * Math.PI * 2 : (y - llegada) * 0.0011) + propio;
        // En el contacto gira por el camino corto hasta tener Granada de frente
        if (enContacto > 0) {
            if (vueltas === null) vueltas = Math.round((giro - DE_FRENTE) / (Math.PI * 2));
            giro = mix(giro, DE_FRENTE + vueltas * Math.PI * 2, enContacto);
        } else vueltas = null;
        meta.giro = giro;
        // En la portada Granada espera a que el nombre se aparte: el punto rojo de «Abierto a nuevas oportunidades» es el mismo
        marca = Math.max(enContacto, enPerfil * (conIntro ? suave(0.7, 1, fase) : 1));
        if (!listo) { Object.assign(base, meta); listo = true; }
    }
    // Más abajo de la portada la rueda mueve la meta y el globo la sigue con un poco de inercia. En la portada va
    // pegado a la escena, que ya trae su suavizado: los hemisferios tienen que ir a la vez que las letras
    let moviendo = false;
    function seguir(dt) {
        const e = quieto ? 1 : 1 - Math.exp(-dt * 7.5), pegado = movil || (enPortada && (portada.fase || 0) < 1 && conIntro) ? 1 : e;
        moviendo = Math.abs(meta.x - base.x) + Math.abs(meta.y - base.y) + Math.abs(meta.r - base.r) > 0.3 || Math.abs(meta.brillo - base.brillo) > 0.003 || Math.abs(meta.giro - base.giro) > 0.004;
        for (const k of ['x', 'y', 'r']) base[k] += (meta[k] - base[k]) * pegado;
        base.brillo += (meta.brillo - base.brillo) * e;
        base.giro += (meta.giro - base.giro) * e;
    }

    // ---------- nacer ----------
    // Releva al globo de la carga (mismo sitio, tamaño y giro), crece y termina la vuelta hasta su postura. Si no ha
    // habido carga, se llena en su sitio
    let vida = 1, llenado = 1, cuna = null;
    const cargando = () => root.classList.contains('cargando') && vida === 1 && !cuna;
    const salida = x => 1 - Math.pow(1 - clamp(x), 4);
    portada.visto = 1;
    portada.nacer = () => {
        apuntar();
        const m = portada.mundo, giro = m.ahora();
        // Siempre hacia delante y nunca menos de un cuarto de vuelta
        while (meta.giro - giro < 1.5) { meta.giro += Math.PI * 2; propio += Math.PI * 2; }
        while (meta.giro - giro > 1.5 + Math.PI * 2) { meta.giro -= Math.PI * 2; propio -= Math.PI * 2; }
        Object.assign(base, meta);
        cuna = { x: W / 2, y: m.y, r: m.r, brillo: 1, giro };
        vida = 0; portada.visto = 0;
        altura.fill(0); vel.fill(0);
        pintar(cuna);
        empujar(W / 2, m.y, W / 2, m.y, m.r * 1.1, 9);
        viva = 4;
        despertar();
    };

    // ---------- pintar ----------
    let tiempo = 0, vacio = true;
    function pintar(g, luz = LUZ, halo = g.brillo * 0.55, conMarca = marca) {
        const suelto = luz !== LUZ;                 // prestado: ni corte ni nombre
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        vacio = false;
        if (!plana) { gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, 0, cols, filas, gl.RED, gl.FLOAT, altura); plana = viva <= 0; }
        gl.uniform3f(u.uGlobo, g.x, g.y, g.r);
        gl.uniform2f(u.uRota, g.giro, INCLINACION);
        gl.uniform3f(u.uLuz, luz[0], luz[1], luz[2]);
        gl.uniform1f(u.uBrillo, g.brillo);
        gl.uniform1f(u.uNivel, llenado < 1 ? g.y + window.Mundo.nivel(g.r, llenado) : -1000);
        gl.uniform2f(u.uCorte, suelto || !enPortada ? 0 : corteY, suelto || !enPortada ? 0 : corteG);
        if (suelto || !enPortada) gl.uniform4f(u.uSombra, 0, 0, 1, 0); else gl.uniform4f(u.uSombra, sombra[0], sombra[1], sombra[2], sombra[3] * portada.visto);
        gl.uniform2f(u.uTecho, techoAlto, enPortada ? techo : 0);
        gl.uniform1f(u.uHalo, halo);
        gl.uniform1f(u.uTiempo, tiempo);
        gl.uniform2f(u.uVano, vano[0], vano[1]);
        gl.uniform3f(u.uMarca, 0, 0, 0);
        // Los puntos se funden unos con otros: manda el más claro
        gl.blendEquation(gl.MAX);
        gl.drawArrays(gl.POINTS, 0, cols * filas);
        if (conMarca > 0.02 && g.brillo > 0.4) {
            const m = window.Mundo.granada(g.giro), my = g.y + m.y * g.r;
            const borde = suave(0, 130, my - vano[0]) * suave(0, 130, vano[1] - my);
            const radio = 8.5 * suave(0.12, 0.4, m.z) * suave(0.5, 1, conMarca) * borde;
            if (radio > 0.5) {
                gl.blendEquation(gl.FUNC_ADD);
                gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
                gl.uniform3f(u.uMarca, g.x + m.x * g.r, my, radio);
                gl.drawArrays(gl.POINTS, 0, 1);
            }
        }
    }
    function borrar() {
        if (vacio) return;
        gl.clearColor(0, 0, 0, 0);
        gl.clear(gl.COLOR_BUFFER_BIT);
        vacio = true;
    }

    // ---------- bucle ----------
    let cuadro = 0, ultimo = -1, pintado = 0, prestado = false, resto = 0, sucio = true;
    function mover(dt) {
        tiempo += dt;
        if (raton.dentro && (raton.x !== raton.ax || raton.y !== raton.ay)) {
            const largo = Math.hypot(raton.x - raton.ax, raton.y - raton.ay);
            empujar(raton.ax, raton.ay, raton.x, raton.y, 64, Math.min(5, 1 + largo * 0.1));
            raton.ax = raton.x; raton.ay = raton.y;
            viva = 3.5;
        }
        if (raton.impulso) { empujar(raton.x, raton.y, raton.x, raton.y, 90, raton.impulso); raton.impulso = 0; viva = 3.5; }
        if (viva <= 0) return;
        viva -= dt; plana = false;
        resto = Math.min(resto + dt, 0.026);
        while (resto >= PASO_T) { avanzar(PASO_T); resto -= PASO_T; }
        if (viva <= 0) { altura.fill(0); vel.fill(0); }
    }
    // Al partirse el nombre, los dos bordes del corte empujan los puntos hacia fuera
    let abiertoAntes = 0, abiertoPintado = 0;
    function empujarCorte(dt) {
        const corte = portada.corte;
        if (!corte || !enPortada) return;
        const v = clamp((corte.abierto - abiertoAntes) / Math.max(dt, 0.008), -4, 4);
        abiertoAntes = corte.abierto;
        if (Math.abs(v) < 0.05) return;
        empujar(0, corte.arriba, W, corte.arriba, 60, v * dt * 24);
        empujar(0, corte.abajo, W, corte.abajo, 60, v * dt * 24);
        viva = Math.max(viva, 2.5);
    }
    const barra = document.querySelector('.navbar'), techoAlto = barra ? barra.offsetHeight : 0;
    let techo = 1;
    function latido(t) {
        cuadro = 0;
        // La hora del fotograma sólo se compara consigo misma
        const dt = ultimo < 0 ? 1 / 60 : clamp((t - ultimo) / 1000, 0, 0.05);
        ultimo = t;
        if (cargando()) { ultimo = -1; return; }        // detrás del telón no se gasta nada
        if (sucio || moviendo) { apuntar(); sucio = false; }
        if (!libre) { borrar(); ultimo = -1; return; }
        if (!quieto) { propio += dt * 0.055; meta.giro += dt * 0.055 * (vueltas === null ? 1 : 0); empujarCorte(dt); mover(dt); }
        seguir(dt);
        // Al esconderse la barra, la luz vuelve hasta el borde
        const metaTecho = barra && barra.style.transform !== 'translateY(-100%)' ? 1 : 0;
        techo += (metaTecho - techo) * Math.min(1, dt * 5);
        if (llenado < 1) llenado = Math.min(1, llenado + dt / 1.15);
        let g = base;
        if (cuna) {
            vida = Math.min(1, vida + dt / 2.3);
            const crece = salida(vida * 1.3), rueda = salida(vida);
            g = { x: mix(cuna.x, base.x, crece), y: mix(cuna.y, base.y, crece), r: mix(cuna.r, base.r, crece), brillo: 1, giro: mix(cuna.giro, base.giro, rueda) };
            portada.visto = suave(0.08, 0.5, vida);     // la sombra entra con el nombre
            if (vida >= 1) cuna = null;
        }
        // En calma sólo gira, muy despacio: basta con la mitad de fotogramas. Prestado, lo pinta la escena
        const activo = viva > 0 || moviendo || cuna || llenado < 1 || abiertoAntes !== abiertoPintado;
        if (!prestado && (activo || quieto || t - pintado > 31)) { pintar(g); pintado = t; abiertoPintado = abiertoAntes; }
        if (!quieto || moviendo) pedir();
    }
    function pedir() { if (!cuadro && !document.hidden) cuadro = requestAnimationFrame(latido); }
    const despertar = portada.despertar = () => { sucio = true; pedir(); };
    portada.pintar = () => { apuntar(); pintar(meta); };

    // ---------- entrada ----------
    function alMover(e) {
        const y = e.clientY, dentro = libre && y > vano[0] && y < vano[1];
        if (!raton.dentro) { raton.ax = e.clientX; raton.ay = y; }
        raton.x = e.clientX; raton.y = y; raton.dentro = dentro;
    }
    const soltarRaton = () => { raton.dentro = false; };

    if (!preparar()) { canvas.remove(); return nada; }
    medir();
    apuntar();
    // Sin carga previa (se vuelve a la portada en la misma visita), se llena al llegar
    if (conIntro && !quieto && !root.classList.contains('cargando') && window.scrollY < 10) llenado = 0;
    const leida = () => { situar(); despertar(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', leida); else leida();
    if (!quieto) {
        window.addEventListener('pointermove', alMover, { passive: true });
        window.addEventListener('pointerdown', e => { alMover(e); if (raton.dentro) raton.impulso = 8; }, { passive: true });
        window.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') soltarRaton(); }, { passive: true });
        window.addEventListener('pointercancel', soltarRaton, { passive: true });
        document.documentElement.addEventListener('pointerleave', soltarRaton);
    }
    window.addEventListener('scroll', despertar, { passive: true });
    document.addEventListener('visibilitychange', () => { ultimo = -1; despertar(); });
    new ResizeObserver(() => { medir(); despertar(); }).observe(canvas);
    window.addEventListener('resize', () => { vh = window.innerHeight; despertar(); });
    // Las escenas cambian de alto al arrancar y mueven todo lo de abajo
    new ResizeObserver(despertar).observe(document.body);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(cuadro); cuadro = -1; });
    canvas.addEventListener('webglcontextrestored', () => { cuadro = 0; if (preparar()) { medir(); despertar(); } });
    pedir();

    return {
        inclinacion: INCLINACION,
        base,
        // La escena de tecnologías pone sitio, giro, luz y halo en cada fotograma
        prestar(estado) { prestado = true; if (cuadro !== -1) pintar(estado, estado.luz, estado.halo, 0); },
        soltar() { if (prestado) { prestado = false; despertar(); } },
    };
})();
