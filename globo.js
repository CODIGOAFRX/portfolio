// El globo de puntos: la Tierra de verdad, con las costas de costas.js, impresa en semitono. Es uno solo para toda
// la página y vive en la trama de trama.js, que lo dibuja y mueve los puntos con el ratón, el scroll y las ondas:
//  - Nace en el sitio exacto donde lo deja la carga (carga.js), pequeño, para que detrás mande el nombre.
//  - Con el corte de la intro (intro.js avisa por window.Portada) se parte en dos hemisferios y vuelve a juntarse del
//    mismo tamaño: nunca crece detrás del nombre.
//  - Con la cabecera colocada pasa pequeño a la derecha, y al bajar crece un poco y se queda así.
//  - Después acompaña de fondo, con menos luz; la escena de tecnologías (scenes.js) lo toma prestado para que
//    amanezca en él, y en el contacto se queda mirando a Granada, marcada en rojo.
//
// Los puntos encogen hasta desaparecer antes de llegar a una sección que los tapa, así que nunca hay un corte. Sin
// WebGL 2 no hay globo y la página queda igual de completa; con movimiento reducido no gira.
window.Globo = (() => {
    const { INCLINACION, LUZ } = window.Mundo;
    const portada = window.Portada = window.Portada || {};
    const nada = { inclinacion: INCLINACION, base: null, prestar() {}, soltar() {} };
    const canvas = document.querySelector('canvas.globo');
    const hero = document.getElementById('hero');
    if (!canvas || !hero) return nada;
    const root = document.documentElement;
    const conIntro = hero.classList.contains('intro-on'), ficha = hero.querySelector('.hero-ficha');
    const quieto = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const trama = window.Trama ? window.Trama(canvas, quieto) : null;
    if (!trama) { canvas.remove(); return nada; }
    const cerebro = window.Cerebro(trama);
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const mix = (a, b, t) => a + (b - a) * t;
    const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    const DE_FRENTE = 0.14;                     // giro con el que Granada queda a la vista, algo a la izquierda

    let W = 0, H = 0, vh = 0, movil = false;
    function medir() {
        trama.medir();
        W = trama.W; H = trama.H; vh = window.innerHeight; movil = W <= 900;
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

        // Portada: pequeño detrás del nombre y, del mismo tamaño, a la derecha de la cabecera
        const fase = conIntro ? portada.fase || 0 : 1, corte = conIntro && portada.corte || null, abierto = corte ? corte.abierto : 0;
        const centro = portada.mundo ? portada.mundo.y : Math.max(vh, hero.querySelector('.hero-stage').offsetHeight) / 2;
        const chico = Math.min(vh * 0.235, W * 0.43), suyo = Math.min(vh * 0.34, W * 0.2);      // en la portada y en el resto de la página
        const nombre = {
            x: W / 2, y: corte ? mix(centro, corte.y, clamp(abierto * 6)) : centro,
            r: chico, brillo: 1,
        };
        const cabecera = movil
            ? { x: W * 0.5, y: caja(ficha).bottom + 40 + chico, r: chico, brillo: 1 }
            : { x: W * 0.83, y: vh * 0.47, r: chico, brillo: 1 };
        corteY = corte ? corte.y : 0;
        corteG = corte ? (corte.abajo - corte.arriba) / 2 : 0;
        sombra = corte ? [corte.y - corteG - corte.letra, corte.y + corteG + corte.letra, corte.letra, 1 - suave(0.55, 1, fase)] : [0, 0, 1, 0];

        const fondo = { x: W * 0.84, y: vh * 0.5, r: suyo, brillo: movil ? 0 : 0.2 };
        // En el móvil ocupa su hueco del perfil y sube con él; en escritorio espera quieto a la derecha
        const inicio = movil && h.width
            ? { x: h.left + h.width / 2, y: h.top + h.height / 2, r: h.width / 2, brillo: 1 }
            : { x: W * 0.83, y: vh * 0.52, r: suyo, brillo: 1 };
        const cierre = movil
            ? { x: f.left + f.width / 2, y: f.top + f.height / 2, r: f.width / 2, brillo: 1 }
            : { x: W * 0.8, y: vh * 0.53, r: suyo, brillo: 1 };
        // De la cabecera al perfil crece un poco mientras la portada se va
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
    // Releva al globo de la carga (mismo sitio, tamaño y giro, en negro sobre rojo). La noche sale de su centro y se
    // come el papel mientras él crece un poco y termina la vuelta. Si no ha habido carga, se llena en su sitio
    let vida = 1, llenado = 1, cuna = null, noche = null;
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
        vida = 0; portada.visto = 0; raton.dentro = false;
        noche = [W / 2, m.y, 0];
        trama.calma();
        pintar(cuna);
        despertar();
    };

    // ---------- pintar ----------
    let tiempo = 0, vacio = true;
    function pintar(g, luz = LUZ, halo = g.brillo * 0.55, conMarca = marca, solo = 0) {
        const suelto = luz !== LUZ;                 // prestado: ni corte ni nombre
        const libreDeNombre = suelto || !enPortada, rojo = libreDeNombre ? null : portada.rojo;
        let granada = null;
        if (conMarca > 0.02 && g.brillo > 0.4 && !noche) {
            const m = window.Mundo.granada(g.giro), my = g.y + m.y * g.r;
            const borde = suave(0, 130, my - vano[0]) * suave(0, 130, vano[1] - my);
            granada = [g.x + m.x * g.r, my, 8.5 * suave(0.12, 0.4, m.z) * suave(0.5, 1, conMarca) * borde];
        }
        vacio = false;
        trama.pintar({
            globo: g, luz, halo, solo, tiempo, vano, marca: granada,
            nivel: llenado < 1 ? g.y + window.Mundo.nivel(g.r, llenado) : -1000,
            corte: libreDeNombre ? [0, 0] : [corteY, corteG],
            sombra: libreDeNombre ? [0, 0, 1, 0] : [sombra[0], sombra[1], sombra[2], sombra[3] * portada.visto],
            techo: [techoAlto, enPortada ? techo : 0],
            circulo: noche, franja: rojo && rojo.franja, zona: noche ? clamp(noche[2] * 0.5, 6, 260) : rojo ? rojo.zona : 1,
            cerebro: rojo && rojo.franja ? cerebro.poner(rojo, paso, W, Math.max(vh, rojo.alto), ensayo) : null,
        });
    }
    function borrar() {
        if (vacio) return;
        trama.borrar();
        vacio = true;
    }

    // ---------- bucle ----------
    let cuadro = 0, ultimo = -1, pintado = 0, prestado = false, sucio = true, paso = 1 / 60, ensayo = false;
    const raton = trama.raton;
    // Al partirse el nombre, los dos bordes del corte empujan los puntos hacia fuera
    let abiertoAntes = 0, abiertoPintado = 0;
    function empujarCorte(dt) {
        const corte = portada.corte;
        if (!corte || !enPortada) return;
        const v = clamp((corte.abierto - abiertoAntes) / Math.max(dt, 0.008), -4, 4);
        abiertoAntes = corte.abierto;
        if (Math.abs(v) < 0.05) return;
        trama.empujar(corte.arriba, -v * dt * 2600);
        trama.empujar(corte.abajo, v * dt * 2600);
    }
    const barra = document.querySelector('.navbar'), techoAlto = barra ? barra.offsetHeight : 0;
    let techo = 1, tocado = true;
    function latido(t) {
        cuadro = 0;
        // La hora del fotograma sólo se compara consigo misma
        const dt = ultimo < 0 ? 1 / 60 : clamp((t - ultimo) / 1000, 0, 0.05);
        ultimo = t;
        if (cargando()) { ultimo = -1; return; }        // detrás del telón no se gasta nada
        if (sucio || moviendo) { apuntar(); sucio = false; }
        if (!libre) { borrar(); ultimo = -1; return; }
        if (!quieto) { propio += dt * 0.055; meta.giro += dt * 0.055 * (vueltas === null ? 1 : 0); empujarCorte(dt); tiempo += dt; trama.mover(dt); }
        paso = dt;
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
            portada.visto = suave(0.3, 0.7, vida);      // la sombra entra con el nombre
            // La noche: despacio dentro del globo y deprisa por el resto de la pantalla
            const avanza = clamp(vida / 0.62);
            noche = avanza < 1 ? [g.x, g.y, Math.pow(avanza * avanza * (3 - 2 * avanza), 1.5) * (Math.hypot(W, H) / 2 + 300)] : null;
            if (vida >= 1) cuna = null;
        }
        // En calma sólo gira, muy despacio: basta con la mitad de fotogramas. Prestado, lo pinta la escena
        // (y en pleno rojo, con todo quieto, no hay nada que repintar)
        const rojo = enPortada && portada.rojo, lleno = rojo && rojo.franja && rojo.franja[0] < -rojo.zona && rojo.franja[1] > H + rojo.zona;
        const activo = trama.viva || moviendo || cuna || llenado < 1 || abiertoAntes !== abiertoPintado || (rojo && rojo.franja && (cerebro.vivo || tocado));
        tocado = false;
        if (!prestado && (activo || quieto || (!lleno && t - pintado > 31))) { pintar(g); pintado = t; abiertoPintado = abiertoAntes; }
        if (!quieto || moviendo) pedir();
    }
    function pedir() { if (!cuadro && !document.hidden) cuadro = requestAnimationFrame(latido); }
    const despertar = portada.despertar = () => { sucio = tocado = true; pedir(); };
    // El ensayo de la carga: pinta la escena tal y como quedará y espera a que la gráfica la termine
    portada.pintar = () => { apuntar(); ensayo = true; pintar(meta); ensayo = false; trama.terminar(); };
    portada.trama = trama.lista;
    trama.lista.then(despertar);

    // ---------- entrada ----------
    let hora = 0;
    function alMover(e) {
        const x = e.clientX, y = e.clientY, dt = Math.max(8, e.timeStamp - hora) / 1000;
        if (raton.dentro && dt < 0.12) { raton.vx = mix(raton.vx, (x - raton.x) / dt, 0.5); raton.vy = mix(raton.vy, (y - raton.y) / dt, 0.5); }
        hora = e.timeStamp; raton.x = x; raton.y = y;
        raton.dentro = libre && !cuna && y > vano[0] && y < vano[1];
        if (raton.dentro) { trama.calentar(); pedir(); }
    }
    const soltarRaton = () => { if (raton.dentro) { raton.dentro = false; trama.calentar(); pedir(); } };

    medir();
    apuntar();
    // Sin carga previa (se vuelve a la portada en la misma visita), se llena al llegar
    if (conIntro && !quieto && !root.classList.contains('cargando') && window.scrollY < 10) llenado = 0;
    const leida = () => { situar(); despertar(); };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', leida); else leida();
    if (!quieto) {
        window.addEventListener('pointermove', alMover, { passive: true });
        window.addEventListener('pointerdown', e => { alMover(e); if (raton.dentro && !e.target.closest('a, button, input, select, textarea')) trama.onda(e.clientX, e.clientY, 0.8); }, { passive: true });
        window.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') soltarRaton(); }, { passive: true });
        window.addEventListener('pointercancel', soltarRaton, { passive: true });
        document.documentElement.addEventListener('pointerleave', soltarRaton);
    }
    let altura = window.scrollY;
    window.addEventListener('scroll', () => { const y = window.scrollY; if (libre && !root.classList.contains('cargando')) trama.tirar(y - altura); altura = y; despertar(); }, { passive: true });
    document.addEventListener('visibilitychange', () => { ultimo = -1; despertar(); });
    new ResizeObserver(() => { medir(); despertar(); }).observe(canvas);
    window.addEventListener('resize', () => { vh = window.innerHeight; despertar(); });
    // Las escenas cambian de alto al arrancar y mueven todo lo de abajo
    new ResizeObserver(despertar).observe(document.body);
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); cancelAnimationFrame(cuadro); cuadro = -1; });
    canvas.addEventListener('webglcontextrestored', () => { cuadro = 0; if (trama.revivir()) { trama.lista.then(despertar); despertar(); } });
    pedir();

    return {
        inclinacion: INCLINACION,
        base,
        // La escena de tecnologías pone sitio, giro, luz y halo en cada fotograma, y cuánto se queda solo el globo:
        // sin trama alrededor, para que las órbitas se lean
        prestar(estado) { prestado = true; if (cuadro !== -1) pintar(estado, estado.luz, estado.halo, 0, estado.solo); },
        soltar() { if (prestado) { prestado = false; despertar(); } },
    };
})();
