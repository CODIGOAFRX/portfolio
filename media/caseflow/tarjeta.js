// Tarjeta de CaseFlow: Mateo resuelve un caso al ritmo del scroll, hacia delante y hacia atrás.
const card = document.getElementById('caseflow');
const track = card.querySelector('.caseflow-recorrido');
const steps = [...card.querySelectorAll('.caseflow-pasos li')];
const calm = window.matchMedia('(prefers-reduced-motion: reduce)');

function mark(progress) {
    // Hay un paso en cada parada del recorrido: el primero al empezar y el último en la campana.
    const current = Math.min(Math.floor(progress * (steps.length - 1) + 0.2), steps.length - 1);
    steps.forEach((step, i) => {
        step.toggleAttribute('data-hecho', i < current || progress > 0.985);
        if (i === current && progress <= 0.985) step.setAttribute('aria-current', 'step'); else step.removeAttribute('aria-current');
    });
}

function progress() {
    const box = track.getBoundingClientRect();
    return Math.min(Math.max(-box.top / (box.height - window.innerHeight), 0), 1);
}

async function start() {
    const place = card.querySelector('.caseflow-oficina');
    const video = document.createElement('video');
    Object.assign(video, { muted: true, playsInline: true, preload: 'auto', width: 1280, height: 960, poster: '/media/caseflow/oficina.webp?v=3' });
    video.setAttribute('aria-label', place.querySelector('img').alt);
    video.disablePictureInPicture = true;
    // Entero en memoria: así se puede saltar a cualquier fotograma sin pedir trozos al servidor.
    const reply = await fetch('/media/caseflow/recorrido.mp4?v=3');
    if (!reply.ok) throw new Error(String(reply.status));
    video.src = URL.createObjectURL(await reply.blob());
    await new Promise((ready, fail) => { video.onloadeddata = ready; video.onerror = fail; });
    place.replaceChildren(video);

    let shown = -1, visible = false, frame = 0;
    const tick = () => {
        frame = 0;
        const p = progress();
        shown += (p - shown) * (shown < 0 ? 1 : 0.22);
        if (Math.abs(p - shown) < 0.001) shown = p;
        // No se pide otro fotograma hasta que llega el anterior: si no, los móviles se atascan.
        if (!video.seeking) video.currentTime = shown * (video.duration - 0.04);
        mark(shown);
        if (visible) frame = requestAnimationFrame(tick);
    };
    new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && !frame) frame = requestAnimationFrame(tick);
    }).observe(track);
}

const still = () => { card.dataset.fija = ''; mark(1); };

if (calm.matches) still();
else new IntersectionObserver(([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    start().catch(still);
}, { rootMargin: '900px' }).observe(card);
