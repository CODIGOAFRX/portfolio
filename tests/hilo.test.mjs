// «Lo que sé, conectado»: las palabras del muro (index.html) y lo que usa cada proyecto (hilo.js) tienen que cuadrar.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const leer = ruta => readFileSync(new URL(`../${ruta}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const index = leer('index.html');
const hilo = leer('hilo.js');

const muro = [...index.match(/<ul class="hilo-muro">([\s\S]*?)<\/ul>/)[1].matchAll(/<li>(.*?)<\/li>/g)].map(m => m[1]);
const usos = new Function(`return ${hilo.match(/const USOS = (\[[\s\S]*?\n {4}\]);/)[1]}`)();

test('cada tecnología de un proyecto está en el muro, y ninguna del muro se queda sin proyecto', () => {
    assert.equal(new Set(muro).size, muro.length, 'hay palabras repetidas en el muro');
    const usadas = new Set(usos.flatMap(u => u[2]));
    assert.deepEqual([...usadas].filter(p => !muro.includes(p)), []);
    assert.deepEqual(muro.filter(p => !usadas.has(p)), []);
});

test('cada proyecto del recorrido existe en los datos y ningún nombre se repite', () => {
    const nombres = usos.map(u => u[0]);
    assert.equal(new Set(nombres).size, nombres.length);
    const paradas = [...index.matchAll(/data-proyecto="(.*?)"/g)].map(m => m[1]);
    assert.ok(paradas.length > 0);
    assert.deepEqual(paradas.filter(p => !nombres.includes(p)), []);
});
