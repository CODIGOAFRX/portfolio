// Carga inicial: la P de Pedro se escribe con puntos mientras la página se prepara de verdad.
// Cada tramo del trazo espera a algo real: la portada, el resto de la página, las tipografías y, al final, un
// ensayo de la escena detrás del telón, para que la primera pasada con el scroll ya vaya fluida. Con todo
// listo, los puntos de la P se abren en onda y se convierten en el fondo de la portada (puntos.js).
// intro-boot.js decide si toca: no sale con movimiento reducido, con un enlace a una sección ni al volver
// a la portada en la misma visita. Pase lo que pase, a los 8 segundos se quita.
(() => {
    const root = document.documentElement;
    const telon = document.querySelector('.carga');
    if (!root.classList.contains('cargando') || !telon) return;
    const portada = window.Portada = window.Portada || {};
    const version = document.currentScript.src.split('?')[1] || '';
    const trama = telon.querySelector('.carga-trama');
    const alto = portada.letra = window.LetraP.alto(trama.clientWidth, trama.clientHeight);
    const dpr = Math.min(window.devicePixelRatio || 1, 2), lado = Math.ceil(alto * 1.25);
    const nuevo = () => {
        const c = document.createElement('canvas');
        c.width = c.height = lado * dpr;
        c.style.width = c.style.height = `${lado}px`;
        return trama.appendChild(c);
    };
    // La silueta sale ya en el primer pintado; el hilo tarda un poco más en arrancar
    const silueta = nuevo().getContext('2d'), lienzo = nuevo();
    silueta.setTransform(dpr, 0, 0, dpr, lado * dpr / 2, lado * dpr / 2);
    silueta.fillStyle = '#292929';
    silueta.beginPath();
    for (const p of window.LetraP.puntos(alto)) { const r = window.LetraP.radio(p.f) * 0.62; silueta.moveTo(p.x + r, p.y); silueta.arc(p.x, p.y, r, 0, Math.PI * 2); }
    silueta.fill();

    let hilo = null, avance = null, hasta = 0, acabada = false;
    const dibujada = new Promise(listo => {
        const enPagina = () => {
            const s = document.createElement('script');
            s.src = `carga-hilo.js?${version}`;
            s.onload = () => { avance = window.DibujarCarga(lienzo, { alto, dpr }, listo); avance(hasta); };
            s.onerror = listo;
            document.head.appendChild(s);
        };
        if (!lienzo.transferControlToOffscreen || !window.Worker) return enPagina();
        try {
            hilo = new Worker(`carga-hilo.js?${version}`);
            const fuera = lienzo.transferControlToOffscreen();
            hilo.onmessage = listo;
            hilo.onerror = listo;
            hilo.postMessage({ lienzo: fuera, alto, dpr, letra: `letra.js?${version}` }, [fuera]);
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
            avanzar(0.8 + 0.12 * (i + 1) / VISITAS.length);
        }
        window.scrollTo(0, 0);
        visitando = false;
        await cuadro();
    }

    async function preparar() {
        await cuando('DOMContentLoaded', document, () => document.readyState !== 'loading');
        avanzar(0.6);
        await Promise.race([Promise.all([cuando('load', window, () => document.readyState === 'complete'), document.fonts ? document.fonts.ready : 0]), pausa(4000)]);
        avanzar(0.8);
        if (window.scrollY < 10) {
            await visitar();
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
        // Si el navegador ha vuelto a mitad de página, el telón se va sin más
        if (window.scrollY > 10 || !portada.nacer) {
            root.classList.add('carga-fuera');
            root.classList.remove('cargando');
            setTimeout(() => { telon.remove(); root.classList.remove('carga-fuera'); }, 450);
        } else {
            // La misma P, ya dibujada por el fondo: el cambio no se nota y desde ahí se abre
            root.classList.add('naciendo');
            portada.nacer();
            requestAnimationFrame(() => { root.classList.remove('cargando'); telon.remove(); });
            setTimeout(() => root.classList.remove('naciendo'), 2600);
        }
        if (hilo) hilo.terminate();
    }
    avanzar(0.12);
    portada.avanzar = avanzar;
    preparar().then(abrir, abrir);
    setTimeout(abrir, Math.max(1500, 8000 - performance.now()));
})();
