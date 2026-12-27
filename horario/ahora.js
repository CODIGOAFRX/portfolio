// «Ahora» (/horario/ahora): qué toca a esta hora y un botón para darlo por hecho. Lee y guarda el
// mismo horario que /horario, así que lo marcado aquí sale tachado allí y cuenta en el registro.
//
// Cada marca se guarda primero en el dispositivo y luego se aplica sobre la versión más reciente
// del servidor (leer, marcar, guardar), para no pisar lo que se esté editando en otro sitio.
import { applyMarks, clock, markOf, minuteOf, pick, progress, span, tasksFor } from './ahora-logica.js';
import { repintarFilas } from './transiciones.js';

const ACCOUNT = document.body.dataset.account || '';
const COPY_KEY = `horario:v1:${ACCOUNT}`;        // la copia local de app.js
const MARKS_KEY = `horario:ahora:v1:${ACCOUNT}`; // marcas sin enviar
const REFRESH_MS = 60_000;

const $ = id => document.getElementById(id);

const copy = readJson(COPY_KEY);
const state = {
    schedule: copy?.schedule || null,
    marks: readJson(MARKS_KEY) || [],
    failed: false
};
let busy = false;
let again = false;
let toastTimer = 0;

function readJson(key) {
    try {
        return JSON.parse(localStorage.getItem(key));
    } catch {
        return null;
    }
}

function writeJson(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Sin almacenamiento local, las marcas siguen yendo al servidor.
    }
}

// ---------------------------------------------------------------- sincronización

async function request(options = {}) {
    const response = await fetch('/api/horario', { credentials: 'same-origin', cache: 'no-store', ...options });
    if (response.status === 401) {
        location.replace('/horario/ahora'); // sin sesión, esa misma dirección sirve el acceso
        throw new Error('sesión');
    }
    if (!response.ok) throw new Error(String(response.status));
    return response.json();
}

async function sync() {
    if (busy) {
        again = true;
        return;
    }
    busy = true;
    try {
        const sending = [...state.marks];
        const { schedule: remote } = await request();
        // Si en este navegador quedaron cambios del horario sin subir, se parte de ellos (como app.js)
        const before = localStorage.getItem(COPY_KEY);
        const saved = readJson(COPY_KEY);
        const base = (saved?.dirty && saved.schedule) || remote || { version: 1, settings: { startHour: 7, endHour: 23 }, events: [], weeks: {} };
        const next = applyMarks(base, sending);

        if (saved?.dirty || sending.length) {
            await request({
                method: 'PUT',
                keepalive: JSON.stringify(next).length < 60_000,
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ schedule: next })
            });
        }
        state.marks = state.marks.filter(mark => !sending.includes(mark));
        writeJson(MARKS_KEY, state.marks);
        state.schedule = next;
        if (localStorage.getItem(COPY_KEY) === before) writeJson(COPY_KEY, { schedule: next, dirty: false });
        state.failed = false;
    } catch {
        state.failed = true;
    } finally {
        busy = false;
        render();
        if (again) {
            again = false;
            sync();
        }
    }
}

function mark(task, done) {
    state.marks = [...state.marks, markOf(task, new Date(), done)];
    writeJson(MARKS_KEY, state.marks);
    render();
    toast(done ? `«${task.title}» hecha` : `«${task.title}» vuelve a estar pendiente`, () => mark(task, !done));
    sync();
}

// ---------------------------------------------------------------- pintado

function text(id, value) {
    const node = $(id);
    node.textContent = value || '';
    node.hidden = !value;
}

const LABELS = { now: 'Ahora', next: 'Siguiente', late: 'Sin hacer', done: 'Hoy', empty: 'Hoy' };

function statusOf(kind, task, minute) {
    if (kind === 'now') return `Quedan ${span(task.end - minute)}`;
    if (kind === 'next') return `Empieza en ${span(task.start - minute)}`;
    if (kind === 'late') return `Terminaba a las ${clock(task.end)}`;
    return '';
}

function render() {
    const now = new Date();
    const minute = minuteOf(now);
    $('date').textContent = now.toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long' });
    $('clock').textContent = clock(minute);
    $('offline').hidden = !state.failed;
    $('offline').textContent = state.marks.length
        ? 'Sin conexión. Lo que marques se guarda aquí y se envía al volver.'
        : 'Sin conexión. Es la última copia de tu horario.';

    // Primera visita en este dispositivo: todavía no se sabe qué hay
    $('focus').classList.toggle('is-loading', !state.schedule);
    if (!state.schedule) {
        $('offline').textContent = 'No se ha podido leer el horario. Se vuelve a intentar cada minuto.';
        return;
    }

    const tasks = tasksFor(applyMarks(state.schedule, state.marks), now);
    const { kind, task } = pick(tasks, minute);
    const count = tasks.filter(item => item.done).length;

    $('focus').dataset.kind = kind;
    $('label').textContent = LABELS[kind];
    $('title').textContent = task ? task.title : kind === 'done' ? 'Todo hecho.' : 'No hay nada para hoy.';
    $('title').classList.toggle('is-long', Boolean(task) && task.title.length > 28);
    text('when', task ? [`${clock(task.start)} – ${clock(task.end)}`, task.place].filter(Boolean).join(' · ') : '');
    text('notes', task?.notes);
    text('status', task ? statusOf(kind, task, minute) : kind === 'done' ? 'No queda ninguna tarea para hoy.' : 'Añade lo que vas a hacer y aparecerá aquí.');
    $('bar').hidden = kind !== 'now';
    if (kind === 'now') $('bar').style.setProperty('--p', progress(task, minute));
    $('done').hidden = !task;
    $('done').onclick = task ? () => mark(task, true) : null;
    $('plan').hidden = kind !== 'empty';

    $('day').hidden = !tasks.length;
    $('count').textContent = `${count} de ${tasks.length} ${tasks.length === 1 ? 'hecha' : 'hechas'}`;
    renderList(tasks, task, minute);
}

// Se reutilizan las filas para no perder el foco del teclado cada vez que pasa un minuto
function renderList(tasks, current, minute) {
    const list = $('list');
    const rows = new Map([...list.children].map(row => [row.dataset.id, row]));
    const alive = tasks.map(task => {
        const row = rows.get(task.id) || createRow(task.id);
        const late = !task.done && task.end <= minute;
        row.classList.toggle('is-done', task.done);
        row.classList.toggle('is-current', task.id === current?.id);
        if (task.id === current?.id) row.setAttribute('aria-current', 'true');
        else row.removeAttribute('aria-current');
        const button = row.firstElementChild;
        button.setAttribute('aria-checked', String(task.done));
        button.onclick = () => mark(task, !task.done);
        row.querySelector('.row-time').textContent = clock(task.start);
        row.querySelector('.row-title').textContent = task.title;
        row.querySelector('.row-tag').textContent = late ? 'Sin hacer' : '';
        return row;
    });
    repintarFilas(list, () => {
        for (const [id, row] of rows) if (!tasks.some(task => task.id === id)) row.remove();
        alive.forEach((row, i) => { if (list.children[i] !== row) list.insertBefore(row, list.children[i] || null); });
    });
}

function createRow(id) {
    const row = document.createElement('li');
    row.dataset.id = row.dataset.fila = id;
    row.innerHTML = `<button type="button" class="row" role="checkbox">
        <span class="row-box" aria-hidden="true"><svg viewBox="0 0 20 20"><path d="M4.5 10.5 8.5 14.5 15.5 6"/></svg></span>
        <span class="row-time"></span><span class="row-title"></span><span class="row-tag"></span>
    </button>`;
    return row;
}

function toast(message, undo) {
    clearTimeout(toastTimer);
    $('toast-text').textContent = message;
    $('toast-action').textContent = 'Deshacer';
    $('toast-action').onclick = undo;
    $('toast').hidden = false;
    toastTimer = setTimeout(() => { $('toast').hidden = true; }, 5000);
}

// ---------------------------------------------------------------- inicio

// El cambio de tarea llega al empezar cada minuto, no hasta un minuto tarde
function tick() {
    render();
    setTimeout(tick, REFRESH_MS - Date.now() % REFRESH_MS + 50);
}

tick();
sync();
setInterval(() => { if (document.visibilityState === 'visible') sync(); }, REFRESH_MS);
document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible') return;
    render();
    sync();
});
addEventListener('online', sync);
