// Carga inicial: sobre el papel rojo, la Tierra se llena de tinta negra mientras la página se prepara de verdad, con
// la cifra en grande. Cada tramo del nivel espera a algo real: la portada, el resto de la página, las tipografías,
// los volúmenes del cerebro (trama.js) y, al final, un ensayo de la escena detrás del telón, para que la primera
// pasada con el scroll ya vaya fluida. Con todo listo, el globo de la página (globo.js) la releva en el mismo
// sitio: la noche sale de su centro, se come el rojo y él se queda detrás del nombre.
// intro-boot.js decide si toca: no sale con movimiento reducido, con un enlace a una sección ni al volver
// a la portada en la misma visita. Pase lo que pase, a los 8 segundos se quita.
(() => {
    const root = document.documentElement;
    const telon = document.querySelector('.carga');
    if (!root.classList.contains('cargando') || !telon) return;
    const portada = window.Portada = window.Portada || {};
    const version = document.currentScript.src.split('?')[1] || '';
    const trama = telon.querySelector('.carga-trama');
    const W = trama.clientWidth, H = trama.clientHeight, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const r = window.Mundo.radio(W, H), lado = Math.ceil(r * 3.8);
    // El giro sale de la hora: así el hilo y la página saben en todo momento por dónde va
    const mundo = portada.mundo = { r, y: H / 2, paso: window.Mundo.paso(W), desde: performance.timeOrigin + performance.now(), giro: -1.1 };
    mundo.ahora = () => mundo.giro + (performance.timeOrigin + performance.now() - mundo.desde) / 1000 * window.Mundo.VUELTA;
    const nuevo = (ancho, alto, clase) => {
        const c = document.createElement('canvas');
        c.width = Math.round(ancho * dpr); c.height = Math.round(alto * dpr);
        c.style.width = `${ancho}px`; c.style.height = `${alto}px`;
        c.className = clase;
        return trama.appendChild(c);
    };
    // El papel, su grano y el globo vacío salen ya en el primer pintado; el hilo tarda un poco más en arrancar
    const papel = nuevo(W, H, 'carga-papel').getContext('2d', { alpha: false }), vacio = nuevo(lado, lado, 'carga-globo').getContext('2d'), lienzo = nuevo(lado, lado, 'carga-globo');
    papel.fillStyle = window.Mundo.ROJO; papel.fillRect(0, 0, papel.canvas.width, papel.canvas.height);
    papel.setTransform(dpr, 0, 0, dpr, W / 2 * dpr, H / 2 * dpr);
    papel.fillStyle = window.Mundo.GRANO; papel.beginPath();
    window.Mundo.reticula(W, H, mundo.paso, (x, y) => { if (Math.hypot(x, y) < r) return; const R = mundo.paso * 0.09; papel.moveTo(x + R, y); papel.arc(x, y, R, 0, Math.PI * 2); });
    papel.fill();
    vacio.setTransform(dpr, 0, 0, dpr, lado * dpr / 2, lado * dpr / 2);
    window.Mundo.dibujar(vacio, { r, paso: mundo.paso, giro: mundo.giro, nivel: r + 60, tinta: true });
    // La cifra va en su propio lienzo: se queda encima mientras llega la noche, que la borra al pasar
    const cuerpo = Math.round(Math.min(W * 0.34, window.innerHeight * 0.26)), cifra = nuevo(Math.ceil(cuerpo * 2.1), cuerpo, 'carga-cifra');
    telon.appendChild(cifra);

    const ajustes = { r, paso: mundo.paso, desde: mundo.desde, giro: mundo.giro, cuerpo };
    let hilo = null, avance = null, hasta = 0, acabada = false;
    const dibujada = new Promise(listo => {
        const enPagina = () => {
            const s = document.createElement('script');
            s.src = `carga-hilo.js?${version}`;
            s.onload = () => { avance = window.DibujarCarga(lienzo, cifra, { ...ajustes, dpr }, listo); avance(hasta); };
            s.onerror = listo;
            document.head.appendChild(s);
        };
        if (!lienzo.transferControlToOffscreen || !window.Worker) return enPagina();
        try {
            hilo = new Worker(`carga-hilo.js?${version}`);
            const fuera = lienzo.transferControlToOffscreen(), fueraCifra = cifra.transferControlToOffscreen();
            hilo.onmessage = ({ data }) => { if (data === 'hecha') listo(); else vacio.canvas.remove(); };
            hilo.onerror = listo;
            hilo.postMessage({ ...ajustes, dpr, lienzo: fuera, cifra: fueraCifra, piezas: [`costas.js?${version}`, `mundo.js?${version}`] }, [fuera, fueraCifra]);
        } catch (error) { listo(); }
    });
    const avanzar = valor => {
        hasta = Math.max(hasta, valor);
        if (hilo) hilo.postMessage({ hasta }); else if (avance) avance(hasta);
    };

    // Mientras dura, la página no se mueve por debajo
    const quieta = e => e.preventDefault();
    window.addEventListener('wheel', quieta, { passive: false });
    window.addEventListener('touchmove', quieta, { passive: false });

    const pausa = ms => new Promise(ok => setTimeout(ok, ms));
    const cuadro = () => new Promise(ok => requestAnimationFrame(ok));
    const cuando = (evento, donde, ya) => new Promise(ok => { if (ya()) ok(); else donde.addEventListener(evento, ok, { once: true }); });

    // Lo que la primera vez se atasca: las sombras de las capturas de PERA y la escena de la Alhambra (la gráfica
    // compila sus efectos) y el panel de BookAF (un SVG con cientos de textos que hay que colocar). Se visitan detrás del telón, a su
    // tamaño real, y luego ya salen hechas. Con ahorro de datos no se adelanta nada.
    const VISITAS = ['#alhambra', '.pera-showcase', '#bookaf'];     // la peor primero, por si falta tiempo
    let visitando = false;
    async function visitar() {
        const red = navigator.connection;
        if (red && red.saveData) return;
        visitando = true;
        for (let i = 0; i < VISITAS.length && !acabada && performance.now() < 6500; i++) {
            const sitio = document.querySelector(VISITAS[i]);
            if (!sitio) continue;
            // Lo que espera a aparecer con el scroll se enseña sólo mientras dura la visita (styles.css)
            sitio.classList.add('de-visita');
            const caja = sitio.getBoundingClientRect();
            window.scrollTo(0, window.scrollY + caja.top + (caja.height - window.innerHeight) / 2);
            await cuadro();
            const cerca = img => { const r = img.getBoundingClientRect(); return r.top < window.innerHeight && r.bottom > 0; };
            const fotos = [...sitio.querySelectorAll('img')].filter(cerca).map(img => { img.loading = 'eager'; return img.decode ? img.decode().catch(() => {}) : 0; });
            await Promise.race([Promise.all(fotos), pausa(700)]);
            for (let n = 0; n < 2; n++) await cuadro();
            sitio.classList.remove('de-visita');
            avanzar(0.66 + 0.12 * (i + 1) / VISITAS.length);
        }
        window.scrollTo(0, 0);
        visitando = false;
        await cuadro();
    }

    async function preparar() {
        await cuando('DOMContentLoaded', document, () => document.readyState !== 'loading');
        avanzar(0.45);
        await Promise.race([Promise.all([cuando('load', window, () => document.readyState === 'complete'), document.fonts ? document.fonts.ready : 0]), pausa(4000)]);
        avanzar(0.66);
        if (window.scrollY < 10) {
            await visitar();
            // El cerebro y las figuras se preparan en segundo plano desde el principio; aquí sólo se espera a que acaben
            if (portada.trama) await Promise.race([portada.trama, pausa(Math.max(0, 6000 - performance.now()))]);
            avanzar(0.88);
            if (portada.ensayar && performance.now() < 6500) await portada.ensayar(cuadro, () => acabada);
        }
        avanzar(1);
        await dibujada;
    }
    function abrir() {
        if (acabada) return;
        acabada = true;
        if (visitando) { window.scrollTo(0, 0); document.querySelectorAll('.de-visita').forEach(e => e.classList.remove('de-visita')); }
        window.removeEventListener('wheel', quieta);
        window.removeEventListener('touchmove', quieta);
        try { sessionStorage.setItem('portada-vista', '1'); } catch (error) { /* sin almacenamiento */ }
        // Si el navegador ha vuelto a mitad de página o el globo no puede nacer, el telón se va sin más
        let nace = window.scrollY <= 10 && !!portada.nacer;
        if (nace) try { portada.nacer(); } catch (error) { console.error(error); nace = false; }
        if (!nace) {
            root.classList.add('carga-fuera');
            root.classList.remove('cargando');
            if (portada.despertar) portada.despertar();
            setTimeout(() => { telon.remove(); root.classList.remove('carga-fuera'); }, 450);
        } else {
            // El mismo globo, ya dibujado por la página: el cambio no se nota y desde ahí crece
            root.classList.add('naciendo');
            requestAnimationFrame(() => { root.classList.remove('cargando'); trama.remove(); setTimeout(() => telon.remove(), 1500); });
            setTimeout(() => root.classList.remove('naciendo'), 2600);
        }
        if (hilo) setTimeout(() => hilo.terminate(), 100);
    }
    avanzar(0.12);
    portada.avanzar = avanzar;
    preparar().then(abrir, abrir);
    setTimeout(abrir, Math.max(1500, 8000 - performance.now()));
})();
