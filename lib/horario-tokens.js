// Conector del horario para Claude: acceso con OAuth 2.1 (código + PKCE) sin guardar nada. Todo lo
// que se emite va firmado con SESSION_SECRET y lleva su tipo en la firma, así un código no sirve
// como token, ni la cookie de la web como ninguno de los dos.
//
// Al no guardarse, un token no se puede anular suelto: deja de valer al caducar, al borrar la
// cuenta o al cambiar SESSION_SECRET (que además cierra todas las sesiones).
import { createHash, createHmac, randomBytes, timingSafeEqual } from 'node:crypto';

export const MCP_PATH = '/horario/mcp';
export const SCOPE = 'horario';
const SECONDS = { ticket: 600, code: 60, access: 60 * 60, refresh: 60 * 60 * 24 * 180 };

function sign(kind, payload) {
    const secret = process.env.SESSION_SECRET;
    if (!secret || secret.length < 32) throw new Error('SESSION_SECRET no está configurado correctamente');
    return createHmac('sha256', secret).update(`horario-mcp.${kind}.${payload}`).digest();
}

export function seal(kind, data) {
    const seconds = SECONDS[kind];
    const payload = Buffer.from(JSON.stringify({
        ...data,
        n: randomBytes(6).toString('base64url'),
        ...(seconds ? { exp: Date.now() + seconds * 1000 } : {})
    })).toString('base64url');
    return `${payload}.${sign(kind, payload).toString('base64url')}`;
}

export function open(kind, token) {
    const [payload, signature, extra] = String(token || '').split('.');
    if (!payload || !signature || extra !== undefined) return null;
    const received = Buffer.from(signature, 'base64url');
    const expected = sign(kind, payload);
    if (received.length !== expected.length || !timingSafeEqual(received, expected)) return null;
    try {
        const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
        return SECONDS[kind] && !(data.exp > Date.now()) ? null : data;
    } catch {
        return null;
    }
}

// Direcciones a las que se puede devolver el código: Claude (web y apps) y, para Claude Code, el
// propio ordenador en cualquier puerto. Ninguna otra app puede pedir acceso.
const CALLBACKS = new Set(['https://claude.ai/api/mcp/auth_callback', 'https://claude.com/api/mcp/auth_callback']);

export function isAllowedRedirect(uri) {
    if (CALLBACKS.has(uri)) return true;
    try {
        const url = new URL(uri);
        return url.protocol === 'http:' && ['localhost', '127.0.0.1'].includes(url.hostname)
            && url.pathname === '/callback' && !url.search && !url.hash && !url.username;
    } catch {
        return false;
    }
}

export const matchesChallenge = (verifier, challenge) => /^[\w.~-]{43,128}$/.test(String(verifier || ''))
    && createHash('sha256').update(verifier).digest('base64url') === challenge;

// Cuenta de la sesión web que autoriza. El administrador no tiene horario propio.
export function accountOf(session) {
    if (!session || session.role === 'admin') return null;
    if (session.role === 'user') return { role: 'user', uid: session.uid, username: session.username };
    return { role: 'owner', username: session.username };
}

// El nombre del propietario sale de las variables de entorno: si cambia, sus tokens dejan de valer
export function isCurrentAccount(account) {
    if (account?.role === 'user') return Number.isInteger(account.uid) && account.uid > 0;
    return account?.role === 'owner' && account.username === (process.env.HORARIO_USERNAME || 'horario');
}

export function issueTokens(account, audience) {
    return {
        access_token: seal('access', { account, aud: audience }),
        token_type: 'Bearer',
        expires_in: SECONDS.access,
        refresh_token: seal('refresh', { account, aud: audience }),
        scope: SCOPE
    };
}

export function originOf(request) {
    const host = String(request.headers['x-forwarded-host'] || request.headers.host || '').split(',')[0].trim();
    return `${/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host) ? 'http' : 'https'}://${host}`;
}

export const audienceOf = request => `${originOf(request)}${MCP_PATH}`;
