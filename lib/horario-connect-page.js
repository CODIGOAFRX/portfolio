// Páginas del conector: el permiso («¿dejas que Claude…?») y la vuelta a Claude. Misma estructura que
// el acceso (lib/horario-login-page.js).
import { ASSET_VERSION, escapeHtml } from './horario-page.js';

function page(title, body, head = '') {
    return `<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="robots" content="noindex, nofollow">
    <meta name="referrer" content="same-origin">
    <title>${title} / Horario</title>
${head}    <link rel="icon" href="/horario/icon.svg" type="image/svg+xml">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="/horario/horario.css?v=${ASSET_VERSION}">
    <link rel="stylesheet" href="/horario/conectar.css?v=${ASSET_VERSION}">
    <link rel="stylesheet" href="/horario/transiciones.css?v=${ASSET_VERSION}">
</head>
<body class="connect">
    <main class="connect-main">
${body}
    </main>
</body>
</html>`;
}

export function renderConsentPage({ username, host, ticket }) {
    return page('Conectar con Claude', `        <h1>Conectar tu horario con Claude.</h1>
        <p>Has entrado como <b>${escapeHtml(username)}</b>. Claude podrá:</p>
        <ul>
            <li>Ver las tareas de cada día, con su hora, lugar y notas.</li>
            <li>Marcar tareas como hechas o pendientes.</li>
        </ul>
        <p>No podrá crear, mover ni borrar tareas, ni ver tu contraseña.</p>
        <form method="post" action="/horario/oauth/authorize">
            <input type="hidden" name="ticket" value="${escapeHtml(ticket)}">
            <button type="submit" class="btn btn-primary" name="decision" value="allow">Permitir</button>
            <button type="submit" class="btn btn-quiet" name="decision" value="deny">Cancelar</button>
        </form>
        <p class="connect-host">Al terminar volverás a ${escapeHtml(host)}.</p>`);
}

// Se vuelve con una página y no con una redirección: la política `form-action 'self'` de la web
// (vercel.json) hace que algunos navegadores bloqueen que un formulario acabe en otro dominio.
export function renderReturnPage(url) {
    const href = escapeHtml(url);
    return page('Volviendo a Claude', `        <h1>Volviendo a Claude.</h1>
        <p>Si no se abre solo, <a href="${href}">vuelve a Claude</a>.</p>`, `    <meta http-equiv="refresh" content="0;url=${href}">\n`);
}

export function renderConnectError(message) {
    return page('No se ha podido conectar', `        <h1>No se ha podido conectar.</h1>
        <p>${escapeHtml(message)}</p>`);
}
