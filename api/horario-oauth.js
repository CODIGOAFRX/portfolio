import { horarioAuth, isSameOrigin } from '../lib/auth.js';
import { clientIp, isIpBlocked } from '../lib/horario-accounts.js';
import { renderConnectError, renderConsentPage, renderReturnPage } from '../lib/horario-connect-page.js';
import { renderHorarioLoginPage } from '../lib/horario-login-page.js';
import { SCOPE, accountOf, audienceOf, isAllowedRedirect, isCurrentAccount, issueTokens, matchesChallenge, open, originOf, seal } from '../lib/horario-tokens.js';

// Acceso de Claude al horario (OAuth 2.1 con registro dinámico y PKCE). vercel.json trae aquí cada
// dirección con su `op`:
//   resource  → /.well-known/oauth-protected-resource/horario/mcp
//   server    → /.well-known/oauth-authorization-server
//   register  → /horario/oauth/register
//   authorize → /horario/oauth/authorize (con la sesión normal del horario; sin ella, el acceso)
//   token     → /horario/oauth/token
// Es una sola función para no acercarse al máximo de funciones del plan de Vercel.
const OPS = { resource, server, register, authorize, token };

export default async function handler(request, response) {
    response.setHeader('Cache-Control', 'no-store');
    const op = Object.hasOwn(OPS, request.query?.op || '') ? OPS[request.query.op] : null;
    if (!op) return response.status(404).json({ error: 'not_found' });
    try {
        return await op(request, response);
    } catch {
        return response.status(503).json({ error: 'temporarily_unavailable' });
    }
}

function only(method, request, response) {
    if (request.method === method) return false;
    response.setHeader('Allow', method);
    response.status(405).end();
    return true;
}

function bodyOf(request) {
    if (typeof request.body !== 'string') return request.body || {};
    try {
        return JSON.parse(request.body);
    } catch {
        return Object.fromEntries(new URLSearchParams(request.body));
    }
}

function resource(request, response) {
    if (only('GET', request, response)) return;
    response.status(200).json({
        resource: audienceOf(request),
        authorization_servers: [originOf(request)],
        scopes_supported: [SCOPE],
        bearer_methods_supported: ['header'],
        resource_name: 'Horario'
    });
}

function server(request, response) {
    if (only('GET', request, response)) return;
    const origin = originOf(request);
    response.status(200).json({
        issuer: origin,
        authorization_endpoint: `${origin}/horario/oauth/authorize`,
        token_endpoint: `${origin}/horario/oauth/token`,
        registration_endpoint: `${origin}/horario/oauth/register`,
        response_types_supported: ['code'],
        grant_types_supported: ['authorization_code', 'refresh_token'],
        token_endpoint_auth_methods_supported: ['none'],
        code_challenge_methods_supported: ['S256'],
        scopes_supported: [SCOPE]
    });
}

// El identificador de cliente es la propia lista de direcciones de vuelta, firmada: no hay nada que guardar
function register(request, response) {
    if (only('POST', request, response)) return;
    const body = bodyOf(request);
    const uris = Array.isArray(body.redirect_uris) ? body.redirect_uris.map(String) : [];
    if (!uris.length || uris.length > 5 || !uris.every(isAllowedRedirect)) {
        return response.status(400).json({ error: 'invalid_redirect_uri', error_description: 'Este conector solo admite Claude.' });
    }
    response.status(201).json({
        client_id: seal('client', { uris }),
        client_id_issued_at: Math.floor(Date.now() / 1000),
        client_name: 'Claude',
        redirect_uris: uris,
        grant_types: ['authorization_code', 'refresh_token'],
        response_types: ['code'],
        token_endpoint_auth_method: 'none'
    });
}

// En el propio ordenador (Claude Code) el puerto cambia en cada conexión y no cuenta
const withoutPort = uri => (uri.startsWith('http:') ? uri.replace(/:\d+\//, '/') : uri);

function returnTo(uri, params) {
    const url = new URL(uri);
    for (const [key, value] of Object.entries(params)) if (value) url.searchParams.set(key, value);
    return url.href;
}

async function authorize(request, response) {
    response.setHeader('Content-Type', 'text/html; charset=utf-8');
    const fail = (status, message) => response.status(status).send(renderConnectError(message));
    if (!['GET', 'POST'].includes(request.method)) {
        response.setHeader('Allow', 'GET, POST');
        return response.status(405).end();
    }
    if (await isIpBlocked(clientIp(request)).catch(() => false)) return fail(403, 'El acceso al horario está bloqueado desde esta conexión.');
    const session = horarioAuth.readSession(request);

    if (request.method === 'POST') {
        const body = bodyOf(request);
        const ticket = open('ticket', body.ticket);
        const account = accountOf(session);
        // El permiso solo vale para la cuenta a la que se le enseñó
        if (!isSameOrigin(request) || !ticket || !account || JSON.stringify(ticket.account) !== JSON.stringify(account)) {
            return fail(400, 'La petición ha caducado. Vuelve a Claude y conéctalo otra vez.');
        }
        const { redirect, state, challenge, client } = ticket;
        if (body.decision !== 'allow') return response.status(200).send(renderReturnPage(returnTo(redirect, { error: 'access_denied', state })));
        const code = seal('code', { account, redirect, challenge, client, aud: audienceOf(request) });
        return response.status(200).send(renderReturnPage(returnTo(redirect, { code, state })));
    }

    const query = request.query;
    const client = open('client', query.client_id);
    const redirect = String(query.redirect_uri || '');
    // Sin una dirección de vuelta de confianza no se devuelve a nadie a ninguna parte
    if (!client || !isAllowedRedirect(redirect) || !client.uris.some(uri => withoutPort(uri) === withoutPort(redirect))) {
        return fail(400, 'La petición no viene de Claude. Vuelve a conectarlo desde los conectores de Claude.');
    }
    const state = String(query.state || '');
    const back = error => response.redirect(302, returnTo(redirect, { error, state }));
    if (query.response_type !== 'code') return back('unsupported_response_type');
    if (query.code_challenge_method !== 'S256' || !/^[\w-]{43}$/.test(String(query.code_challenge || ''))) return back('invalid_request');
    if (query.resource && String(query.resource).replace(/\/$/, '') !== audienceOf(request)) return back('invalid_target');

    // Sin sesión se sirve el acceso en esta misma dirección; horario/login.js vuelve aquí al entrar
    if (!session) return response.status(200).send(renderHorarioLoginPage());
    const account = accountOf(session);
    if (!account) return fail(403, 'El administrador no tiene horario propio. Entra con tu cuenta y vuelve a conectarlo.');

    const ticket = seal('ticket', { account, redirect, state, challenge: query.code_challenge, client: query.client_id });
    return response.status(200).send(renderConsentPage({ username: account.username, host: new URL(redirect).hostname, ticket }));
}

function token(request, response) {
    if (only('POST', request, response)) return;
    const body = bodyOf(request);
    const fail = error => response.status(400).json({ error });
    const audience = audienceOf(request);
    if (body.resource && String(body.resource).replace(/\/$/, '') !== audience) return fail('invalid_target');

    if (body.grant_type === 'authorization_code') {
        const code = open('code', body.code);
        if (!code || code.aud !== audience || code.client !== body.client_id || code.redirect !== body.redirect_uri
            || !matchesChallenge(body.code_verifier, code.challenge) || !isCurrentAccount(code.account)) return fail('invalid_grant');
        return response.status(200).json(issueTokens(code.account, audience));
    }
    if (body.grant_type === 'refresh_token') {
        const refresh = open('refresh', body.refresh_token);
        if (!refresh || refresh.aud !== audience || !isCurrentAccount(refresh.account)) return fail('invalid_grant');
        return response.status(200).json(issueTokens(refresh.account, audience));
    }
    return fail('unsupported_grant_type');
}
