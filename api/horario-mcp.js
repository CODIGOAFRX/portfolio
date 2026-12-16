import { applyMarks, clock, markOf, tasksFor } from '../horario/ahora-logica.js';
import { scheduleIdFor } from '../lib/horario-accounts.js';
import { normalizeSchedule } from '../lib/horario-schedule.js';
import { audienceOf, isCurrentAccount, open, originOf } from '../lib/horario-tokens.js';
import { callWorker } from '../lib/worker-api.js';

// Conector del horario para Claude (MCP por HTTP, sin estado): /horario/mcp. Lo usa el widget del
// iPhone. Dos herramientas: leer las tareas de unos días y marcar una como hecha. El acceso lo da
// api/horario-oauth.js y cada cuenta solo llega a su horario.
const PROTOCOLS = ['2025-11-25', '2025-06-18', '2025-03-26'];
const TIME_ZONE = 'Europe/Madrid'; // para «hoy» cuando no se dice la fecha: el servidor va en UTC

const DATE = { type: 'string', pattern: '^\\d{4}-\\d{2}-\\d{2}$', description: 'Fecha AAAA-MM-DD en la hora local de la persona.' };
const TASK = {
    type: 'object',
    properties: {
        id: { type: 'string' },
        title: { type: 'string' },
        start: { type: 'string', description: 'HH:MM' },
        end: { type: 'string', description: 'HH:MM; 24:00 es medianoche' },
        place: { type: 'string' },
        notes: { type: 'string' },
        done: { type: 'boolean' }
    },
    required: ['id', 'title', 'start', 'end', 'place', 'notes', 'done']
};

const TOOLS = [{
    name: 'get_tasks',
    title: 'Ver las tareas del horario',
    description: 'Tareas del horario de la persona, por hora, para uno o varios días seguidos. Incluye las ya hechas.',
    inputSchema: {
        type: 'object',
        properties: {
            date: { ...DATE, description: `${DATE.description} Si falta, hoy.` },
            days: { type: 'integer', minimum: 1, maximum: 7, description: 'Cuántos días desde esa fecha. Por defecto, 1.' }
        },
        additionalProperties: false
    },
    outputSchema: {
        type: 'object',
        properties: {
            days: {
                type: 'array',
                items: { type: 'object', properties: { date: { type: 'string' }, tasks: { type: 'array', items: TASK } }, required: ['date', 'tasks'] }
            }
        },
        required: ['days']
    },
    annotations: { title: 'Ver las tareas del horario', readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }
}, {
    name: 'set_task_done',
    title: 'Marcar una tarea como hecha',
    description: 'Marca una tarea de un día como hecha, o como pendiente con done=false. No cambia nada más del horario.',
    inputSchema: {
        type: 'object',
        properties: { date: DATE, id: { type: 'string', description: 'El id que da get_tasks.' }, done: { type: 'boolean' } },
        required: ['date', 'id', 'done'],
        additionalProperties: false
    },
    outputSchema: { type: 'object', properties: { date: { type: 'string' }, task: TASK }, required: ['date', 'task'] },
    annotations: { title: 'Marcar una tarea como hecha', readOnlyHint: false, destructiveHint: false, idempotentHint: true, openWorldHint: false }
}];

class ToolError extends Error {}
class AccessError extends Error {}

function parseDate(value) {
    const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(value));
    const date = match && new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]));
    if (!date || isoDate(date) !== value) throw new ToolError('La fecha debe ser un día real con el formato AAAA-MM-DD.');
    return date;
}

const isoDate = date => [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(new Date());
const publicTask = task => ({
    id: task.id,
    title: task.title,
    start: clock(task.start),
    end: task.end === 1440 ? '24:00' : clock(task.end),
    place: task.place || '',
    notes: task.notes || '',
    done: task.done
});

async function storage(account, options) {
    const { response, payload } = await callWorker(`/schedule?id=${encodeURIComponent(scheduleIdFor(account))}`, options);
    if (response.status === 403 || response.status === 404) throw new AccessError();
    if (!response.ok) throw new ToolError('No se ha podido conectar con el horario. Vuelve a intentarlo.');
    return payload;
}

async function readSchedule(account) {
    const payload = await storage(account);
    return normalizeSchedule(payload?.data ? JSON.parse(payload.data) : null);
}

const RUN = {
    async get_tasks(account, args) {
        const first = parseDate(args.date ?? today());
        const count = args.days ?? 1;
        if (!Number.isInteger(count) || count < 1 || count > 7) throw new ToolError('days va de 1 a 7.');
        const schedule = await readSchedule(account);
        return {
            days: Array.from({ length: count }, (_, i) => {
                const date = new Date(first.getFullYear(), first.getMonth(), first.getDate() + i);
                return { date: isoDate(date), tasks: tasksFor(schedule, date).map(publicTask) };
            })
        };
    },

    async set_task_done(account, args) {
        const date = parseDate(args.date);
        if (typeof args.done !== 'boolean') throw new ToolError('Falta done (true o false).');
        const schedule = await readSchedule(account);
        const task = tasksFor(schedule, date).find(item => item.id === args.id);
        if (!task) throw new ToolError('Esa tarea ya no está en el horario de ese día.');
        if (task.done !== args.done) {
            const next = normalizeSchedule(applyMarks(schedule, [markOf(task, date, args.done)]));
            await storage(account, { method: 'PUT', body: { data: JSON.stringify(next) } });
        }
        return { date: args.date, task: publicTask({ ...task, done: args.done }) };
    }
};

async function answer(message, account) {
    const { id, method, params = {} } = message;
    const result = value => ({ jsonrpc: '2.0', id, result: value });
    const error = (code, text) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message: text } });

    if (message.jsonrpc !== '2.0' || typeof method !== 'string') return error(-32600, 'Invalid Request');
    if (id === undefined) return null; // notificaciones
    if (method === 'ping') return result({});
    if (method === 'tools/list') return result({ tools: TOOLS });
    if (method === 'initialize') {
        return result({
            protocolVersion: PROTOCOLS.includes(params.protocolVersion) ? params.protocolVersion : PROTOCOLS[0],
            capabilities: { tools: {} },
            serverInfo: { name: 'horario', title: 'Horario', version: '1.0.0' }
        });
    }
    if (method !== 'tools/call') return error(-32601, 'Method not found');
    if (!Object.hasOwn(RUN, params.name || '')) return error(-32602, 'Unknown tool');

    try {
        const data = await RUN[params.name](account, params.arguments || {});
        return result({ content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data });
    } catch (failure) {
        if (failure instanceof AccessError) throw failure;
        const text = failure instanceof ToolError ? failure.message : 'No se ha podido conectar con el horario. Vuelve a intentarlo.';
        return result({ content: [{ type: 'text', text }], isError: true });
    }
}

export default async function handler(request, response) {
    response.setHeader('Cache-Control', 'no-store');
    const denied = used => {
        const metadata = `${originOf(request)}/.well-known/oauth-protected-resource/horario/mcp`;
        response.setHeader('WWW-Authenticate', `Bearer ${used ? 'error="invalid_token", ' : ''}resource_metadata="${metadata}", scope="horario"`);
        return response.status(401).json({ error: used ? 'invalid_token' : 'unauthorized' });
    };

    try {
        const bearer = /^Bearer (.+)$/i.exec(String(request.headers.authorization || ''))?.[1];
        const access = open('access', bearer);
        if (!access || access.aud !== audienceOf(request) || !isCurrentAccount(access.account)) return denied(Boolean(bearer));

        if (request.method !== 'POST') {
            response.setHeader('Allow', 'POST');
            return response.status(405).end();
        }
        let body;
        try {
            body = typeof request.body === 'string' ? JSON.parse(request.body) : request.body;
        } catch {
            body = null;
        }
        if (!body || typeof body !== 'object') {
            return response.status(400).json({ jsonrpc: '2.0', id: null, error: { code: -32700, message: 'Parse error' } });
        }
        const messages = (Array.isArray(body) ? body : [body]).slice(0, 20);
        const answers = [];
        // En orden: dos marcas a la vez leerían el mismo horario y se perdería una
        for (const message of messages) {
            const reply = await answer(message && typeof message === 'object' ? message : {}, access.account);
            if (reply) answers.push(reply);
        }
        if (!answers.length) return response.status(202).end();
        return response.status(200).json(Array.isArray(body) ? answers : answers[0]);
    } catch (failure) {
        if (failure instanceof AccessError) return denied(true);
        return response.status(503).json({ error: 'temporarily_unavailable' });
    }
}
