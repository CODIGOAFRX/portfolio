'use strict';
const $ = (s, en = document) => en.querySelector(s);
const crear = (etiqueta, props = {}, ...hijos) => {
  const e = Object.assign(document.createElement(etiqueta), props);
  e.append(...hijos);
  return e;
};
const icono = d => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', d); s.append(p);
  return s;
};

/* ---------- Vídeo ---------- */
const video = $('#video'), reproducir = $('.reproducir');
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
video.controls = false;
reproducir.hidden = false;
function verVideo() {
  video.focus({ preventScroll: true });
  video.play().catch(() => { video.controls = true; reproducir.hidden = true; });
}
reproducir.addEventListener('click', verVideo);
video.addEventListener('play', () => { video.controls = true; reproducir.hidden = true; pararRack(); });
video.addEventListener('ended', () => { video.controls = false; reproducir.hidden = false; video.load(); });
$('[data-ver-demo]').addEventListener('click', e => {
  e.preventDefault();
  video.scrollIntoView({ behavior: quieto.matches ? 'auto' : 'smooth', block: 'center' });
  verVideo();
});

/* ---------- Secuenciador ---------- */
const rack = $('[data-rack]');
const PLAY = 'M6 4Q6 2 8 3l13 8q1 1 0 2L8 21q-2 1-2-1Z', STOP = 'M5 5h14v14H5Z';
const botonPlay = crear('button', { type: 'button', className: 'rack-play' });
const onda = crear('canvas', { className: 'rack-onda', width: 320, height: 64 });
onda.setAttribute('aria-hidden', 'true');
const tempo = crear('input', { type: 'range', min: 70, max: 150, value: 100, id: 'tempo' });
const valorTempo = crear('output', { htmlFor: 'tempo', textContent: '100 BPM' });
const reiniciar = crear('button', { type: 'button', className: 'rack-reinicio', textContent: 'Restablecer' });

function pintarPlay() {
  const texto = motor.sonando ? 'Detener' : 'Reproducir';
  botonPlay.replaceChildren(icono(motor.sonando ? STOP : PLAY), texto);
  rack.classList.toggle('sonando', motor.sonando);
}
function pintarTempo() {
  valorTempo.value = tempo.value + ' BPM';
  tempo.style.setProperty('--lleno', (tempo.value - 70) / 80 * 100 + '%');
}

const celdas = [];
function botonMudo(nombre, fila, alternar) {
  const b = crear('button', { type: 'button', className: 'rack-mudo' }, crear('i'), nombre);
  const pintar = () => { b.setAttribute('aria-pressed', String(!fila.muda)); b.parentElement?.classList.toggle('muda', fila.muda); };
  b.setAttribute('aria-label', nombre + ', canal activo');
  b.addEventListener('click', () => { alternar(); pintar(); });
  fila.pintar = pintar;
  queueMicrotask(pintar);
  return b;
}

const rejilla = crear('div', { className: 'rack-filas' });
filas.forEach((f, i) => {
  const pasos = crear('div', { className: 'rack-pasos' });
  pasos.setAttribute('role', 'group');
  pasos.setAttribute('aria-label', 'Pasos de ' + f.nombre);
  celdas[i] = f.pasos.map((on, j) => {
    const b = crear('button', { type: 'button', tabIndex: i || j ? -1 : 0 });
    b.setAttribute('aria-label', `${f.nombre}, paso ${j + 1}`);
    b.setAttribute('aria-pressed', String(on));
    b.dataset.f = i; b.dataset.p = j;
    pasos.append(b);
    return b;
  });
  const fila = crear('div', { className: 'rack-fila' + (f.inicial.length ? '' : ' rack-vacia') });
  fila.append(botonMudo(f.nombre, f, () => { f.muda = !f.muda; }), pasos);
  rejilla.append(fila);
});
// Bajo, piano y melodía: se ven como notas, igual que en la aplicación.
pistas.forEach(p => {
  const notas = crear('div', { className: 'rack-notas' });
  notas.setAttribute('aria-hidden', 'true');
  const alturas = p.notas.map(n => n[2]), alta = Math.max(...alturas), baja = Math.min(...alturas);
  for (const [t, , n, seg] of p.notas) {
    const i = crear('i');
    i.style.cssText = `left:${t / 16 * 100}%;width:${seg / .6 / 16 * 100}%;top:${14 + (alta - n) / Math.max(1, alta - baja) * 66}%`;
    notas.append(i);
  }
  notas.append(crear('b'));
  const fila = crear('div', { className: 'rack-fila rack-pista' });
  fila.append(botonMudo(p.nombre, p, () => motor.silenciar(p)), notas);
  rejilla.append(fila);
});

function ponerPaso(b, valor) {
  const f = filas[b.dataset.f];
  f.pasos[b.dataset.p] = valor;
  b.setAttribute('aria-pressed', String(valor));
}
// Se puede pintar arrastrando con el ratón; con el dedo, un toque por paso para no pisar el scroll.
let pintando = null;
rejilla.addEventListener('pointerdown', e => {
  const b = e.target.closest('[data-p]');
  if (!b || e.pointerType !== 'mouse' || e.button) return;
  pintando = !filas[b.dataset.f].pasos[b.dataset.p];
  ponerPaso(b, pintando);
});
rejilla.addEventListener('pointerover', e => {
  const b = pintando !== null && e.target.closest('[data-p]');
  if (b) ponerPaso(b, pintando);
});
addEventListener('pointerup', () => { pintando = null; });
rejilla.addEventListener('click', e => {
  const b = e.target.closest('[data-p]');
  if (!b || e.pointerType === 'mouse') return;
  ponerPaso(b, !filas[b.dataset.f].pasos[b.dataset.p]);
});
// Una sola parada de tabulador para los 144 pasos; dentro se va con las flechas.
rejilla.addEventListener('keydown', e => {
  const b = e.target.closest('[data-p]');
  const d = { ArrowLeft: [0, -1], ArrowRight: [0, 1], ArrowUp: [-1, 0], ArrowDown: [1, 0], Home: [0, -16], End: [0, 16] }[e.key];
  if (!b || !d || e.ctrlKey || e.metaKey || e.altKey) return;
  e.preventDefault();
  const visibles = celdas.filter(c => c[0].offsetParent);
  const i = visibles.indexOf(celdas[b.dataset.f]);
  const destino = visibles[Math.min(visibles.length - 1, Math.max(0, i + d[0]))][Math.min(15, Math.max(0, +b.dataset.p + d[1]))];
  destino.focus();
});
rejilla.addEventListener('focusin', e => {
  const b = e.target.closest('[data-p]');
  if (!b) return;
  for (const c of celdas.flat()) c.tabIndex = c === b ? 0 : -1;
});

let pasoPintado = -1;
const trazo = onda.getContext('2d'), muestras = new Float32Array(1024);
function cuadro() {
  const paso = motor.pasoActual();
  if (paso !== pasoPintado) {
    const antes = pasoPintado < 0 ? -1 : pasoPintado % 16, ahora = paso < 0 ? -1 : paso % 16;
    for (const c of celdas) { c[antes]?.classList.remove('ahora'); c[ahora]?.classList.add('ahora'); }
    rejilla.style.setProperty('--avance', paso < 0 ? 0 : paso / 64);
    pasoPintado = paso;
  }
  trazo.clearRect(0, 0, 320, 64);
  trazo.strokeStyle = '#ff2994';
  trazo.lineWidth = 2.5;
  trazo.beginPath();
  if (motor.sonando) motor.medidor.getFloatTimeDomainData(muestras); else muestras.fill(0);
  for (let x = 0; x <= 320; x += 2) {
    const y = 32 - muestras[Math.floor(x / 320 * 1023)] * 34;
    x ? trazo.lineTo(x, y) : trazo.moveTo(x, y);
  }
  trazo.stroke();
  if (motor.sonando) requestAnimationFrame(cuadro);
}
function pararRack() {
  if (!motor.sonando) return;
  motor.parar();
  pintarPlay();
}
botonPlay.addEventListener('click', async () => {
  if (motor.sonando) return pararRack();
  video.pause();
  await motor.empezar();
  pintarPlay();
  cuadro();
});
tempo.addEventListener('input', () => { motor.bpm = +tempo.value; pintarTempo(); });
reiniciar.addEventListener('click', () => {
  filas.forEach((f, i) => {
    f.muda = false; f.pintar();
    celdas[i].forEach((b, j) => ponerPaso(b, f.inicial.includes(j)));
  });
  pistas.forEach(p => { if (p.muda) motor.silenciar(p); p.pintar(); });
  tempo.value = motor.bpm = 100;
  pintarTempo();
});

const etiquetaTempo = crear('label', { className: 'rack-tempo', htmlFor: 'tempo' }, crear('span', { textContent: 'Tempo' }), tempo, valorTempo);
rack.replaceChildren(crear('div', { className: 'rack-barra' }, botonPlay, onda, etiquetaTempo, reiniciar), rejilla);
pintarPlay(); pintarTempo(); cuadro();
// La música se para al salir de la sección: el botón de detener ya no estaría a mano.
new IntersectionObserver(([e]) => { if (!e.isIntersecting) pararRack(); }).observe(rack);
// Los sonidos se calculan por tandas al acercarse, para que el primer play responda al momento.
const pendientes = [...filas.map(f => [f.sonido, 60, .132]), ...pistas.flatMap(p => p.notas.map(([, id, n, seg]) => [id, n, seg]))];
const enCalma = window.requestIdleCallback ?? (f => setTimeout(() => f({ timeRemaining: () => 8 }), 30));
new IntersectionObserver(([e], ob) => {
  if (!e.isIntersecting) return;
  ob.disconnect();
  enCalma(function tanda(plazo) {
    do synth(...pendientes.pop()); while (pendientes.length && plazo.timeRemaining() > 6);
    if (pendientes.length) enCalma(tanda);
  });
}, { rootMargin: '600px' }).observe(rack);
document.addEventListener('visibilitychange', () => { if (document.hidden) pararRack(); });

/* ---------- Tabla de atajos ---------- */
const cuadros = $('[data-cuadros]'), lectura = $('[data-lectura]');
const estados = ['Pendiente', 'Funciona', 'A medias'];
cuadros.append(...atajos.map(([, , , estado], i) => {
  const c = crear('i', { className: 'c' + estado });
  c.dataset.i = i;
  return c;
}));
function leer(e) {
  const c = e.target.closest('[data-i]');
  if (!c) return;
  const [area, teclas, accion, estado] = atajos[c.dataset.i];
  $('.elegido', cuadros)?.classList.remove('elegido');
  c.classList.add('elegido');
  lectura.replaceChildren(crear('kbd', { textContent: teclas }), ` ${accion} `, crear('span', { textContent: `${areasAtajos[area]}. ${estados[estado]}.` }));
}
cuadros.addEventListener('pointerover', leer);
cuadros.addEventListener('click', leer);

/* ---------- Capturas ampliadas ---------- */
const visor = $('.visor');
for (const a of document.querySelectorAll('[data-ampliar]')) a.addEventListener('click', e => {
  if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
  e.preventDefault();
  const foto = $('img', a);
  $('img', visor)?.remove();
  visor.append(crear('img', { src: a.href, alt: foto.alt, width: foto.getAttribute('width'), height: foto.getAttribute('height') }));
  visor.showModal();
});
$('[data-cerrar]').addEventListener('click', () => visor.close());
// closedby="any" aún no está en todos los navegadores: cerrar también al pulsar el fondo.
visor.addEventListener('click', e => { if (e.target === visor) visor.close(); });
