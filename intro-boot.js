// Se carga en <head> para preparar la intro antes del primer pintado (sin parpadeo).
// Si intro.js no llega a arrancar, la cabecera vuelve a su estado normal.
(function () {
    // Las tipografías de las tarjetas se piden ya: cada una que llega tarde obliga a recolocar texto
    try { document.fonts.forEach(function (f) { f.load().catch(function () {}); }); } catch (error) { /* llegarán solas */ }
    try {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        var root = document.documentElement;
        root.classList.add('has-intro');
        // La carga (carga.js) sale al llegar y al recargar, no al volver a la portada ni con un enlace a una sección
        var vista = false, nav = performance.getEntriesByType('navigation')[0], tipo = nav ? nav.type : '';
        try { vista = sessionStorage.getItem('portada-vista') === '1'; } catch (error) { /* sin almacenamiento */ }
        if (!location.hash && tipo !== 'back_forward' && (!vista || tipo === 'reload')) root.classList.add('cargando');
        var comprobar = function () {
            if (!root.classList.contains('intro-ready')) root.classList.remove('has-intro');
        };
        // Al acabar de leerse la página, intro.js ya ha tenido que arrancar. Un tope por si la red se atasca:
        // contar sólo segundos quitaba la intro en los equipos lentos.
        document.addEventListener('DOMContentLoaded', comprobar);
        setTimeout(comprobar, 8000);
    } catch (error) { /* sin intro */ }
})();
