import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const index = read('index.html');
const script = read('script.js');
const styles = read('styles.css');

test('Juegos precede a Otros proyectos y permite jugar y consultar el código', () => {
    assert.match(index, /href="#juegos">Juegos<\/a>\s*<a href="#projects"/);
    const section = index.match(/<section id="juegos"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.ok(section && index.indexOf(section) < index.indexOf('<section id="projects"'));
    assert.ok(section.includes('href="/proyectos/EscapAF/"'));
    assert.ok(section.includes('href="https://github.com/CODIGOAFRX/EscapAF"'));
    assert.ok(section.includes('href="/proyecto/neon-gambit/"'));
    assert.ok(section.includes('href="https://github.com/CODIGOAFRX/neon-gambit"'));
    assert.ok(section.includes('href="/proyecto/protocolo-polo-norte/"'));
    assert.ok(section.includes('href="https://github.com/CODIGOAFRX/protocolo-polo-norte"'));
    assert.deepEqual([...index.matchAll(/class="section-label[^"]*"[^>]*>(\d+) \//g)].map(m => Number(m[1])),
        [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
});

test('the public interfaces do not contain arrow glyphs that iOS can render as emoji', () => {
    const visibleInterface = [index, script, read('login.html'), read('admin.js')].join('\n');
    assert.doesNotMatch(visibleInterface, /[\u2190-\u2199\u21b4-\u21b5\u2b06-\u2b07\u279c-\u27a4]/u);
});

test('the dot globe is a fixed page-level layer instead of a hero-only decoration', () => {
    const heroMarkup = index.match(/<section id="hero"[\s\S]*?<\/section>/)?.[0] ?? '';

    assert.match(index, /<canvas class="globo" aria-hidden="true"><\/canvas>[\s\S]*?<main>/);
    assert.doesNotMatch(heroMarkup, /class="globo"/);
    assert.match(styles, /\.globo\s*{[^}]*position:\s*fixed;[^}]*z-index:\s*1;[^}]*pointer-events:\s*none;/);
    assert.match(styles, /\.content-wrapper\s*{[\s\S]*?z-index:\s*2;/);
    // Las costas, las cuentas compartidas, la carga, la portada y el globo, antes que las escenas que lo toman prestado
    const orden = ['costas.js', 'mundo.js', 'carga.js', 'trama.js', 'cerebro.js', 'intro.js', 'globo.js', 'scenes.js'].map(f => index.indexOf(`src="${f}?v=`));
    assert.ok(orden.every((at, n) => at > 0 && (!n || at > orden[n - 1])));
});

test('the dot globe knows every section that covers it and rests when it cannot be seen', () => {
    const globo = read('globo.js');
    for (const id of globo.match(/tapas = \[\.\.\.document\.querySelectorAll\('([^']+)'/)[1].split(', ')) assert.match(index, new RegExp(`<section id="${id.slice(1)}"`));
    assert.match(globo, /if \(!libre\) { borrar\(\); ultimo = -1; return; }/);
    assert.match(globo, /prefers-reduced-motion: reduce/);
    assert.match(globo, /!document\.hidden/);
});

test('the loading globe hands over to the page globe with the same light, tilt and dot size', () => {
    const mundo = read('mundo.js'), globo = read('globo.js'), trama = read('trama.js');
    // Las dos versiones (lienzo 2D y sombreador) usan las mismas constantes
    for (const n of ['0.085', '0.86', '0.34', '0.36', '0.64', '0.72', '0.96', '0.76']) {
        assert.ok(mundo.includes(n), `mundo.js: ${n}`);
        assert.ok(trama.includes(n.slice(1)), `trama.js: ${n}`);
    }
    assert.match(globo, /const { INCLINACION, LUZ } = window\.Mundo;/);
    // La página y la carga reparten los puntos con la misma retícula
    for (const f of ['trama.js', 'carga.js']) assert.match(read(f), /window\.Mundo\.reticula\(/, f);
    assert.match(read('carga.js'), /try { portada\.nacer\(\); } catch/);
    // Granada mirando de frente queda en el hemisferio norte y a la vista
    globalThis.self = globalThis;
    (0, eval)(read('costas.js')); (0, eval)(mundo);
    const g = globalThis.Mundo.granada(0.14);
    assert.ok(g.z > 0.8 && g.y < 0 && Math.abs(g.x) < 0.15);
    assert.equal(globalThis.Mundo.costas().length, 512 * 256);
});

test('the profile figure matches the products on the page and Horizonte sits between Alhambra and Palimpsesto', () => {
    const productos = index.slice(index.indexOf('<section id="production"'), index.indexOf('<section id="visual"'));
    const total = (productos.match(/<article/g) || []).length;
    assert.match(index, new RegExp(`class="proof-products"><strong>${total}</strong>`), `hay ${total} productos en la sección`);
    const orden = ['alhambra', 'horizonte', 'palimpsesto', 'catabasis'].map(id => index.indexOf(`<article id="${id}"`));
    assert.ok(orden.every((at, n) => at > 0 && (!n || at > orden[n - 1])));
});

test('the timeline carries real dates and starts with the current job; AI leads the stack', () => {
    const etapas = [...index.matchAll(/class="trayecto-etapa" data-desde="(\d{4}-\d{2})" data-hasta="(hoy|\d{4}-\d{2})" data-tipo="(trabajo|estudio)"/g)];
    assert.equal(etapas.length, 4);
    assert.equal(etapas[0][2], 'hoy');
    for (const [, desde, hasta] of etapas) assert.ok(hasta === 'hoy' || desde < hasta);
    assert.match(index.match(/class="tech-blueprint-label">([^<]+)</)[1], /^IA/);
});

test('the page stays dark and only project cards bring back the paper colours', () => {
    assert.match(styles, /:root\s*{[^}]*--bg-color:\s*#000000;[^}]*--text-primary:\s*#ffffff;/);
    assert.match(index, /<meta name="theme-color" content="#000000">/);
    assert.deepEqual([...index.matchAll(/class="lamina-num">(L\u00e1mina [IVX]+)</g)].map(m => m[1]), ['L\u00e1mina I', 'L\u00e1mina II']);
});

test('the brain scene has one turn per trade and the hero is as tall as the scroll it needs', () => {
    const intro = read('intro.js'), cerebro = read('cerebro.js');
    const oficios = (intro.match(/{ nombre: '/g) || []).length;
    assert.equal((cerebro.match(/{ zonas: \[/g) || []).length, oficios);
    // Cada zona del cerebro pertenece a un oficio y sólo a uno
    const zonas = [...cerebro.matchAll(/zonas: \[(\d), (\d)\]/g)].flatMap(m => [+m[1], +m[2]]).sort();
    assert.deepEqual(zonas, [0, 1, 2, 3, 4, 5, 6, 7]);
    const recorrido = Number(intro.match(/RECORRIDO = ([\d.]+)/)[1]);
    assert.equal(Number(styles.match(/100lvh \+ (\d+)lvh/)[1]), Math.round(recorrido * 100));
});

test('the intro and the thread scene follow the scroll position and never play on their own', () => {
    for (const file of ['intro.js', 'hilo.js']) {
        const source = read(file);
        assert.doesNotMatch(source, /setTimeout|setInterval|\.animate\(/, `${file} must not start timed animations`);
        assert.match(source, /getBoundingClientRect\(\)/, `${file} must read the scroll position`);
    }
    assert.match(index, /<section id="red" class="hilo"/);
    assert.doesNotMatch(index, /galaxy/);
    assert.match(index, /<script src="hilo\.js\?v=[^"]+" defer><\/script>/);
});
