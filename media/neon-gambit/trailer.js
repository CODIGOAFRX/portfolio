// El enlace al MP4 también funciona sin JavaScript. No se carga el vídeo hasta abrirlo.
(() => {
    const dialog = document.querySelector('#gambit-cine');
    if (!dialog?.showModal) return;
    const video = dialog.querySelector('video');
    const heading = dialog.querySelector('h3');
    const title = heading.textContent;
    const description = video.getAttribute('aria-label');
    document.querySelectorAll('.gambit-trailer').forEach(link => {
        link.setAttribute('aria-haspopup', 'dialog');
        link.addEventListener('click', event => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
            event.preventDefault();
            heading.textContent = link.dataset.titulo || title;
            video.setAttribute('aria-label', link.dataset.descripcion || description);
            video.poster = link.closest('article').querySelector('.gambit-escena').src;
            if (video.src !== link.href) video.src = link.href;
            dialog.showModal();
            video.play().catch(() => { /* Quedan disponibles los controles nativos. */ });
        });
    });
    dialog.addEventListener('close', () => {
        video.pause();
        video.currentTime = 0;
    });
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
})();
