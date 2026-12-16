import test from 'node:test';
import assert from 'node:assert/strict';
import { applyMarks, markOf, pick, progress, span, tasksFor, weekKey } from '../horario/ahora-logica.js';
import { normalizeSchedule } from '../lib/horario-schedule.js';
import { renderHorarioAhoraPage } from '../lib/horario-ahora-page.js';

const WEDNESDAY = new Date(2026, 11, 16, 11, 50);
const WEEK = '2026-12-14';
const event = (id, start, end, extra = {}) => ({ id, title: id, day: 2, start: start * 60, end: end * 60, color: 'ink', place: '', notes: '', ...extra });
const ids = tasks => tasks.map(task => task.id);

test('the week key is the local Monday, also on Sundays and across years', () => {
    assert.equal(weekKey(WEDNESDAY), WEEK);
    assert.equal(weekKey(new Date(2026, 11, 20, 23, 59)), WEEK);
    assert.equal(weekKey(new Date(2027, 0, 1)), '2026-12-28');
});

test('today mixes the fixed week and this week, and this week wins where they overlap', () => {
    const schedule = {
        events: [event('fijo-mañana', 8, 14), event('fijo-tarde', 17, 18), event('otro-dia', 9, 10, { day: 3 })],
        weeks: { [WEEK]: { events: [event('plan', 9, 10)], hidden: [], done: [] } }
    };
    assert.deepEqual(ids(tasksFor(schedule, WEDNESDAY)), ['plan', 'fijo-tarde']);

    schedule.weeks[WEEK].done = [{ id: 'fijo-mañana' }];
    assert.deepEqual(ids(tasksFor(schedule, WEDNESDAY)), ['fijo-mañana', 'plan', 'fijo-tarde']);
    assert.deepEqual(ids(tasksFor({ events: schedule.events, weeks: {} }, WEDNESDAY)), ['fijo-mañana', 'fijo-tarde']);
    assert.deepEqual(tasksFor(null, WEDNESDAY), []);
});

test('finishing a task moves on to the next one, and then to what was left undone', () => {
    const at = (tasks, hour) => { const { kind, task } = pick(tasks, hour * 60); return [kind, task?.id]; };
    const a = event('a', 9, 10), b = event('b', 11, 12), c = event('c', 13, 14);

    assert.deepEqual(at([a, b, c], 11), ['now', 'b']);
    assert.deepEqual(at([a, b, c], 12), ['next', 'c']);
    assert.deepEqual(at([a, { ...b, done: true }, c], 11.5), ['next', 'c']);
    assert.deepEqual(at([a, { ...b, done: true }, { ...c, done: true }], 13.5), ['late', 'a']);
    assert.deepEqual(at([a, b, c].map(task => ({ ...task, done: true })), 11), ['done', undefined]);
    assert.deepEqual(at([], 11), ['empty', undefined]);
});

test('a mark only touches what is done, survives the server clean-up and can be undone', () => {
    const schedule = normalizeSchedule({
        events: [event('a', 9, 10)],
        weeks: { [WEEK]: { events: [event('b', 11, 12)] }, '2026-12-07': { done: [event('a', 9, 10)] } }
    });
    const before = JSON.stringify(schedule);
    const marked = normalizeSchedule(applyMarks(schedule, [markOf(schedule.events[0], WEDNESDAY, true)]));

    assert.deepEqual(marked.weeks[WEEK].done, [{ id: 'a', title: 'a', day: 2, start: 540, end: 600 }]);
    assert.deepEqual(marked.weeks[WEEK].events, schedule.weeks[WEEK].events);
    assert.deepEqual(marked.weeks['2026-12-07'], schedule.weeks['2026-12-07']);
    assert.equal(JSON.stringify(schedule), before);
    assert.deepEqual(applyMarks(marked, [markOf(schedule.events[0], WEDNESDAY, false)]).weeks[WEEK].done, []);
});

test('times read as a person would say them', () => {
    assert.equal(span(45), '45 min');
    assert.equal(span(120), '2 h');
    assert.equal(span(95), '1 h 35 min');
    assert.equal(progress(event('a', 9, 10), 585), 0.75);
});

test('the page escapes the account and has its own home screen app', () => {
    const html = renderHorarioAhoraPage({ account: '"><script>' });
    assert.doesNotMatch(html, /"><script>/);
    assert.match(html, /iconos\/ahora\.webmanifest/);
    assert.match(html, /apple-mobile-web-app-title" content="Ahora"/);
    assert.match(html, /name="robots" content="noindex, nofollow"/);
});
