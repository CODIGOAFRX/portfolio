// Página «Ahora» del horario (/horario/ahora): lo que toca a esta hora y el botón de hecho. Solo se
// sirve con sesión (api/horario-page.js); la pinta horario/ahora.js con los datos de /api/horario.
import { ASSET_VERSION, ICON_TAGS, escapeHtml } from './horario-page.js';

// Se añade a la pantalla de inicio como app propia, que abre directamente aquí
const AHORA_ICON_TAGS = ICON_TAGS
    .replace('/horario/iconos/horario.webmanifest', '/horario/iconos/ahora.webmanifest')
    .replace('name="apple-mobile-web-app-title" content="Horario"', 'name="apple-mobile-web-app-title" content="Ahora"');

export function renderHorarioAhoraPage({ account = '' } = {}) {
    return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="robots" content="noindex, nofollow">
    <meta name="theme-color" content="#0a0a0a">
    <title>Ahora / Horario de Pedro Gómez</title>
${AHORA_ICON_TAGS}
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/horario/horario.css?v=${ASSET_VERSION}">
    <link rel="stylesheet" href="/horario/ahora.css?v=${ASSET_VERSION}">
    <link rel="stylesheet" href="/horario/transiciones.css?v=${ASSET_VERSION}">
    <script src="/horario/ahora.js?v=${ASSET_VERSION}" type="module"></script>
</head>
<body class="ahora" data-account="${escapeHtml(account)}">
    <main class="focus is-loading" id="focus">
        <div class="focus-top">
            <span id="date"></span>
            <a href="/horario">Horario</a>
        </div>
        <div class="focus-main">
            <p class="focus-label"><b id="label">Ahora</b><span id="clock"></span></p>
            <h1 class="focus-title" id="title"></h1>
            <p class="focus-when" id="when" hidden></p>
            <p class="focus-notes" id="notes" hidden></p>
            <div class="focus-bar" id="bar" aria-hidden="true" hidden></div>
            <p class="focus-status" id="status" hidden></p>
            <button type="button" class="focus-done" id="done" hidden>Hecho</button>
            <a class="focus-done" id="plan" href="/horario" hidden>Organizar el día</a>
        </div>
        <p class="focus-offline" id="offline" role="status" hidden></p>
    </main>

    <section class="day" id="day" aria-labelledby="day-title" hidden>
        <header class="day-head">
            <h2 id="day-title">Hoy</h2>
            <p id="count"></p>
        </header>
        <ol class="day-list" id="list"></ol>
    </section>

    <div class="toast" id="toast" role="status" aria-live="polite" hidden>
        <span id="toast-text"></span>
        <button type="button" class="toast-action" id="toast-action"></button>
    </div>
</body>
</html>`;
}
