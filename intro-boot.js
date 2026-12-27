// Se carga en <head> para preparar la intro antes del primer pintado (sin parpadeo).
// Si intro.js no llega a arrancar, la cabecera vuelve a su estado normal.
(function () {
    try {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        var root = document.documentElement;
        root.classList.add('has-intro');
        var comprobar = function () {
            if (!root.classList.contains('intro-ready')) root.classList.remove('has-intro');
        };
        // Al acabar de leerse la página, intro.js ya ha tenido que arrancar. Un tope por si la red se atasca:
        // contar sólo segundos quitaba la intro en los equipos lentos.
        document.addEventListener('DOMContentLoaded', comprobar);
        setTimeout(comprobar, 8000);
    } catch (error) { /* sin intro */ }
})();
