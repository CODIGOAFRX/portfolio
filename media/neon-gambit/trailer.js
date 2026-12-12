// El enlace al MP4 también funciona sin JavaScript. No se carga el vídeo hasta abrirlo.
(() => {
    const link = document.querySelector('.gambit-trailer');
    const dialog = document.querySelector('#gambit-cine');
    if (!link || !dialog?.showModal) return;
    const video = dialog.querySelector('video');
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button) return;
        event.preventDefault();
        dialog.showModal();
        if (!video.src) video.src = link.href;
        video.play().catch(() => { /* Quedan disponibles los controles nativos. */ });
    });
    dialog.addEventListener('close', () => {
        video.pause();
        video.currentTime = 0;
    });
    dialog.addEventListener('click', event => {
        if (event.target === dialog) dialog.close();
    });
})();
