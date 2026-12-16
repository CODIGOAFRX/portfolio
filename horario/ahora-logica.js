// Lógica de «Ahora» (/horario/ahora), sin DOM para poder probarla: qué tareas hay hoy, cuál toca
// según la hora y cómo se apunta lo hecho en el documento del horario (lib/horario-schedule.js).

const DAY_MINUTES = 1440;

// Lunes de la semana de una fecha, en hora local: 'AAAA-MM-DD' (la clave de schedule.weeks)
export function weekKey(date) {
    const monday = new Date(date.getFullYear(), date.getMonth(), date.getDate() - (date.getDay() + 6) % 7);
    return `${monday.getFullYear()}-${String(monday.getMonth() + 1).padStart(2, '0')}-${String(monday.getDate()).padStart(2, '0')}`;
}

export const dayIndex = date => (date.getDay() + 6) % 7;
export const minuteOf = date => date.getHours() * 60 + date.getMinutes();

// Las tareas de un día, por hora. Lo añadido esa semana va encima de la semana tipo, igual que en
// la rejilla: si se pisan, manda lo de esa semana y lo fijo se queda de fondo (salvo que ya esté hecho).
export function tasksFor(schedule, date) {
    const day = dayIndex(date);
    const week = schedule?.weeks?.[weekKey(date)] || {};
    const done = new Set((week.done || []).map(item => item.id));
    const hidden = new Set(week.hidden || []);
    const own = (week.events || []).filter(event => event.day === day);
    const fixed = (schedule?.events || []).filter(event => event.day === day && !hidden.has(event.id)
        && (done.has(event.id) || !own.some(other => other.start < event.end && event.start < other.end)));

    return [...own, ...fixed]
        .map(event => ({ ...event, done: done.has(event.id) }))
        .sort((a, b) => a.start - b.start || a.end - b.end);
}

// La tarea que toca: la de esta hora; si ya está hecha, la siguiente; y si no queda ninguna por
// delante, lo que se quedó sin hacer. kind: now | next | late | done | empty
export function pick(tasks, minute) {
    if (!tasks.length) return { kind: 'empty', task: null };
    const pending = tasks.filter(task => !task.done);
    const now = pending.find(task => task.start <= minute && minute < task.end);
    if (now) return { kind: 'now', task: now };
    const next = pending.find(task => task.start > minute);
    if (next) return { kind: 'next', task: next };
    return pending.length ? { kind: 'late', task: pending[0] } : { kind: 'done', task: null };
}

// Cuánto va de una tarea, de 0 a 1
export function progress(task, minute) {
    return Math.min(1, Math.max(0, (minute - task.start) / (task.end - task.start)));
}

// Una marca pendiente de guardar: la semana, si está hecha y una foto de la tarea
export function markOf(task, date, done) {
    const { id, title, day, start, end } = task;
    return { week: weekKey(date), done, task: { id, title, day, start, end } };
}

// Aplica las marcas sobre un horario sin tocar nada más. Así se pueden repetir sobre la versión más
// reciente del servidor y no se pisa lo que se haya editado a la vez en otro dispositivo.
export function applyMarks(schedule, marks) {
    const weeks = { ...(schedule.weeks || {}) };
    for (const { week: key, done, task } of marks) {
        const week = weeks[key] || { events: [], hidden: [], done: [] };
        const rest = (week.done || []).filter(item => item.id !== task.id);
        weeks[key] = { ...week, done: done ? [...rest, task] : rest };
    }
    return { ...schedule, weeks };
}

export function clock(minutes) {
    const value = minutes % DAY_MINUTES;
    return `${String(Math.floor(value / 60)).padStart(2, '0')}:${String(value % 60).padStart(2, '0')}`;
}

export function span(minutes) {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    if (!h) return `${m} min`;
    return m ? `${h} h ${m} min` : `${h} h`;
}
