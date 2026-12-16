import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';

Object.assign(process.env, {
    SESSION_SECRET: 'a-test-session-secret-that-is-longer-than-thirty-two-characters',
    HORARIO_USERNAME: 'pedro',
    HORARIO_PASSWORD: 'horario-password',
    WORKER_API_URL: 'https://worker.test',
    WORKER_INTERNAL_TOKEN: 'internal'
});
const { horarioAuth } = await import('../lib/auth.js');
const { isAllowedRedirect, issueTokens, open, seal } = await import('../lib/horario-tokens.js');
const { default: mcp } = await import('../api/horario-mcp.js');
const { default: oauth } = await import('../api/horario-oauth.js');

const HOST = 'www.pedrogomez.dev';
const AUDIENCE = `https://${HOST}/horario/mcp`;
const CALLBACK = 'https://claude.ai/api/mcp/auth_callback';
const OWNER = { role: 'owner', username: 'pedro' };
const event = (id, start, end) => ({ id, title: id, day: 2, start: start * 60, end: end * 60, color: 'ink', place: '', notes: '' });

// El Worker, en memoria: un documento por cuenta
const store = {};
globalThis.fetch = async (url, options) => {
    const { pathname, searchParams } = new URL(url);
    if (pathname === '/horario/access') return Response.json({ blocked: false });
    const id = searchParams.get('id');
    if (id === 'u:404') return Response.json({ error: 'La cuenta no existe' }, { status: 404 });
    if (options.method === 'PUT') store[id] = JSON.parse(options.body).data;
    return Response.json({ data: store[id] ?? null });
};
const reset = () => {
    store.main = JSON.stringify({ events: [event('fijo', 17, 18)], weeks: { '2026-12-14': { events: [event('plan', 9, 10)] } } });
    store['u:7'] = JSON.stringify({ events: [event('de-ana', 9, 10)] });
};

async function run(handler, request) {
    const response = {
        headers: {},
        setHeader(name, value) { this.headers[name.toLowerCase()] = value; },
        status(code) { this.code = code; return this; },
        json(value) { this.body = value; return this; },
        send(value) { this.body = value; return this; },
        end() { return this; },
        redirect(code, location) { this.code = code; this.location = location; return this; }
    };
    await handler({ method: 'POST', query: {}, ...request, headers: { host: HOST, ...request.headers } }, response);
    return response;
}
const call = (token, method, params) => run(mcp, {
    headers: token ? { authorization: `Bearer ${token}` } : {},
    body: { jsonrpc: '2.0', id: 1, method, params }
});
const tool = async (token, name, args) => (await call(token, 'tools/call', { name, arguments: args })).body.result;
const tokenFor = account => issueTokens(account, AUDIENCE).access_token;

const VERIFIER = 'v'.repeat(50);
const CHALLENGE = createHash('sha256').update(VERIFIER).digest('base64url');
const cookie = (username, extra) => ({ cookie: `__Host-pg_horario=${horarioAuth.createSession(username, extra)}` });
const register = uris => run(oauth, { query: { op: 'register' }, body: { redirect_uris: uris } });
const ask = async (extra = {}, headers = cookie('pedro', { role: 'owner' })) => {
    const { client_id } = (await register([CALLBACK])).body;
    const query = { op: 'authorize', client_id, redirect_uri: CALLBACK, response_type: 'code', code_challenge: CHALLENGE, code_challenge_method: 'S256', state: 'abc', resource: AUDIENCE, ...extra };
    return { client_id, page: await run(oauth, { method: 'GET', query, headers }) };
};
const ticketOf = page => /name="ticket" value="([^"]+)"/.exec(page.body)[1];
const exchange = body => run(oauth, { query: { op: 'token' }, body });

test('without a token the connector says where to get one', async () => {
    const response = await call(null, 'initialize', {});
    assert.equal(response.code, 401);
    assert.match(response.headers['www-authenticate'], /resource_metadata="https:\/\/www\.pedrogomez\.dev\/\.well-known\/oauth-protected-resource\/horario\/mcp"/);
    const metadata = await run(oauth, { method: 'GET', query: { op: 'resource' } });
    assert.equal(metadata.body.resource, AUDIENCE);
});

test('only Claude can receive a code', async () => {
    assert.equal(isAllowedRedirect(CALLBACK), true);
    assert.equal(isAllowedRedirect('http://localhost:3118/callback'), true);
    for (const uri of ['https://claude.ai.evil.test/api/mcp/auth_callback', 'https://evil.test/callback', 'http://localhost.evil.test/callback',
        'http://evil@localhost/callback', 'https://claude.ai/otra', 'javascript:alert(1)', '']) assert.equal(isAllowedRedirect(uri), false, uri);
    assert.equal((await register(['https://evil.test/callback'])).code, 400);

    const { page } = await ask({ redirect_uri: 'https://evil.test/callback' });
    assert.equal(page.code, 400);
    assert.equal(page.location, undefined);
});

test('the whole sign-in: permission, code, tokens and renewal', async () => {
    const { client_id, page } = await ask();
    assert.match(page.body, /Claude podrá/);
    const allowed = await run(oauth, { query: { op: 'authorize' }, headers: cookie('pedro', { role: 'owner' }), body: { ticket: ticketOf(page), decision: 'allow' } });
    const back = new URL(/url=([^"]+)"/.exec(allowed.body)[1].replaceAll('&amp;', '&'));
    assert.equal(back.origin + back.pathname, CALLBACK);
    assert.equal(back.searchParams.get('state'), 'abc');

    const body = { grant_type: 'authorization_code', code: back.searchParams.get('code'), client_id, redirect_uri: CALLBACK, code_verifier: VERIFIER };
    assert.equal((await exchange({ ...body, code_verifier: 'x'.repeat(50) })).body.error, 'invalid_grant');
    assert.equal((await exchange({ ...body, client_id: 'otro' })).body.error, 'invalid_grant');
    const tokens = (await exchange(body)).body;
    assert.deepEqual(open('access', tokens.access_token).account, OWNER);

    const renewed = (await exchange({ grant_type: 'refresh_token', refresh_token: tokens.refresh_token })).body;
    assert.equal((await call(renewed.access_token, 'ping')).code, 200);
    assert.equal((await exchange({ grant_type: 'refresh_token', refresh_token: tokens.access_token })).body.error, 'invalid_grant');
});

test('permission needs the same session that saw it, and can be refused', async () => {
    const { page } = await ask();
    const decide = (headers, decision) => run(oauth, { query: { op: 'authorize' }, headers, body: { ticket: ticketOf(page), decision } });

    assert.equal((await decide({}, 'allow')).code, 400);
    assert.equal((await decide(cookie('ana', { role: 'user', uid: 7 }), 'allow')).code, 400);
    assert.equal((await decide({ ...cookie('pedro', { role: 'owner' }), origin: 'https://evil.test' }, 'allow')).code, 400);
    assert.match((await decide(cookie('pedro', { role: 'owner' }), 'deny')).body, /error=access_denied/);
    assert.match((await ask({}, {})).page.body, /id="login-form"/);
    assert.equal((await ask({ code_challenge_method: 'plain' })).page.location, `${CALLBACK}?error=invalid_request&state=abc`);
});

test('tokens of one kind never work as another', async () => {
    const session = horarioAuth.createSession('pedro', { role: 'owner' });
    const { access_token, refresh_token } = issueTokens(OWNER, AUDIENCE);
    for (const token of [session, refresh_token, `${access_token}x`, seal('code', { account: OWNER, aud: AUDIENCE })]) {
        assert.equal((await call(token, 'tools/list')).code, 401);
    }
    assert.equal(horarioAuth.readSession({ headers: { cookie: `__Host-pg_horario=${access_token}` } }), null);
    assert.equal((await call(issueTokens(OWNER, 'https://otra.test/mcp').access_token, 'tools/list')).code, 401);
    assert.equal((await call(tokenFor({ role: 'owner', username: 'antes' }), 'tools/list')).code, 401);
    assert.equal((await call(tokenFor({ role: 'user', uid: 404, username: 'x' }), 'tools/call', { name: 'get_tasks', arguments: {} })).code, 401);
});

test('it reads the days asked for, only from that account', async () => {
    reset();
    const { structuredContent, content } = await tool(tokenFor(OWNER), 'get_tasks', { date: '2026-12-16', days: 2 });
    assert.deepEqual(structuredContent.days.map(day => [day.date, day.tasks.map(task => task.id)]), [['2026-12-16', ['plan', 'fijo']], ['2026-12-17', []]]);
    assert.deepEqual(structuredContent.days[0].tasks[0], { id: 'plan', title: 'plan', start: '09:00', end: '10:00', place: '', notes: '', done: false });
    assert.deepEqual(JSON.parse(content[0].text), structuredContent);

    const ana = await tool(tokenFor({ role: 'user', uid: 7, username: 'ana' }), 'get_tasks', { date: '2026-12-16' });
    assert.deepEqual(ana.structuredContent.days[0].tasks.map(task => task.id), ['de-ana']);
    assert.equal((await tool(tokenFor(OWNER), 'get_tasks', { date: '2026-02-30' })).isError, true);
});

test('marking a task as done changes only that, and can be undone', async () => {
    reset();
    const token = tokenFor(OWNER);
    const { structuredContent } = await tool(token, 'set_task_done', { date: '2026-12-16', id: 'plan', done: true });
    assert.equal(structuredContent.task.done, true);
    const saved = JSON.parse(store.main);
    assert.deepEqual(saved.weeks['2026-12-14'].done.map(item => item.id), ['plan']);
    assert.deepEqual([saved.events.length, saved.weeks['2026-12-14'].events.length], [1, 1]);

    await tool(token, 'set_task_done', { date: '2026-12-16', id: 'plan', done: false });
    assert.deepEqual(JSON.parse(store.main).weeks['2026-12-14'].done, []);
    assert.equal((await tool(token, 'set_task_done', { date: '2026-12-17', id: 'plan', done: true })).isError, true);
});

test('each tool says whether it only reads', async () => {
    const { tools } = (await call(tokenFor(OWNER), 'tools/list')).body.result;
    assert.deepEqual(tools.map(item => [item.name, item.annotations.readOnlyHint, item.annotations.destructiveHint]), [['get_tasks', true, false], ['set_task_done', false, false]]);
});
