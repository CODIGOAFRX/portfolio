// Cargar el vídeo únicamente cuando la tarjeta entra en pantalla.
(() => {
    const video = document.querySelector('#riesgoaf video');
    const button = document.querySelector('#riesgoaf .raf-play');
    if (!video || !button || !window.IntersectionObserver) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let auto = !reduced.matches && !navigator.connection?.saveData;
    const toggle = () => {
        auto = false;
        if (video.paused) video.play().catch(() => { video.controls = true; button.hidden = true; });
        else video.pause();
    };
    const sync = () => {
        button.toggleAttribute('data-playing', !video.paused);
        button.textContent = video.paused
            ? (video.ended ? 'Volver a ver la simulación' : 'Reproducir simulación')
            : 'Pausar simulación';
    };
    button.addEventListener('click', toggle);
    video.addEventListener('click', () => { if (!video.controls) toggle(); });
    for (const event of ['play', 'pause', 'ended']) video.addEventListener(event, sync);
    new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) video.pause();
        else if (auto && !video.ended && entry.intersectionRatio >= 0.6 && !reduced.matches) {
            video.play().catch(() => { auto = false; });
        }
    }, { threshold: [0, 0.6] }).observe(video);
    video.controls = false;
    button.hidden = false;
})();
