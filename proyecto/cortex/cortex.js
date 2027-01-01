// Landing de Córtex. La trama (trama.js) está detrás de toda la página y el scroll la lleva de una figura a otra.
import { avance, acabar } from './carga.js?v=20270104';
import { crearTrama, girar, zonaEn } from './trama.js?v=20270104';

const raiz = document.documentElement;
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
document.addEventListener('touchstart', () => {}, { passive: true });

/* ---------- Recetas de transitions.dev ---------- */
function cambiarTexto(e, texto) {
  if ((e.meta ?? e.textContent) === texto) return;
  e.meta = texto;
  clearTimeout(e.cambio);
  if (quieto.matches) { e.textContent = texto; return; }
  e.classList.add('is-exit');
  e.cambio = setTimeout(() => {
    e.textContent = texto;
    e.classList.replace('is-exit', 'is-enter-start');
    void e.offsetWidth;
    e.classList.remove('is-enter-start');
  }, 150);
}
function cambiarCifra(grupo, texto) {
  const antes = grupo.valor ?? grupo.textContent;
  if (antes === texto) return;
  grupo.valor = texto;
  grupo.classList.remove('is-animating');
  grupo.replaceChildren(...[...texto].map((c, i) => {
    const d = Object.assign(document.createElement('span'), { className: 't-digit', textContent: c });
    const hueco = Object.assign(document.createElement('span'), { className: 't-digit-slot' });
    hueco.dataset.stagger = i + 1;
    hueco.append(Object.assign(document.createElement('span'), { className: 't-digit-old', textContent: antes[i] ?? '' }), d);
    return hueco;
  }));
  void grupo.offsetHeight;
  grupo.classList.add('is-animating');
}

/* ---------- La trama y sus actos ---------- */
const trama = await crearTrama($('#trama'), quieto, avance).catch(() => null);
if (trama) raiz.classList.add('con-trama');
const pelicula = $('.pelicula'), escenario = $('.escenario'), barra = $('.barra'), etiqueta = $('#zona');
const actos = $$('.acto').map((el) => ({ el, tramo: el.dataset.acto.split(' ').map(Number), ve: el.classList.contains('is-shown') }));
const nombres = $$('#documentos li');
const celdas = $$('.acto--casos tbody tr').flatMap((tr) => [...tr.querySelectorAll('td')].map((td, c) => ({ td, c, falla: td.dataset.sin === 'falla', a: 0 })));
const claros = $$('[data-claro]').map((el) => ({ el, acto: actos.find((a) => a.el.contains(el)), titulo: /^H[12]$/.test(el.tagName) && document.createRange(), peso: 0 }));
for (const c of claros) if (c.titulo) c.titulo.selectNodeContents(c.el);
const letrasDePagina = $$('[data-letra]').map((el) => ({ el, letra: el.dataset.letra, comilla: el.classList.contains('comilla'), peso: 0 }));
const franjas = $$('[data-franja]');
const CIRCULAR = 2;
const tope = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const tramo = (s, a, b) => { const t = tope((s - a) / (b - a)); return t * t * (3 - 2 * t); };
const mezcla = (a, b, t) => a + (b - a) * t;

const e = { x: 0, y: 0, escala: 1, cerebro: 1, giro: girar(0, 0), luz: new Float32Array(8).fill(1), entra: 0, caida: 0, mapa: 0, discos: 0, letras: [], claros: 0, barra: 70, fila: [0, 0, 0, 1], foco: [0, 0, 0] };
let s = -1, citaBuena = true, mirada = -1, senalada = -1, fila = null, llenado = 0, filaX = 0, filaY = 0, mx = 0, my = 0;
let abierto = false, hasta = 0, pedido = 0, antes = 0, pantalla = 1, conCircular = null;

function despertar(ms = 2600) {
  hasta = Math.max(hasta, performance.now() + ms);
  if (trama && !pedido) { antes = performance.now(); pedido = requestAnimationFrame(latir); }
}

function latir(t) {
  pedido = 0;
  const dt = Math.min(0.05, Math.max(0.001, (t - antes) / 1000)); antes = t;
  const hacia = (v) => quieto.matches ? 1 : 1 - Math.exp(-dt * v);
  const caja = pelicula.getBoundingClientRect(), w = trama.ancho, h = escenario.clientHeight;
  const meta = -caja.top / h;
  // El recorrido sigue al scroll con un poco de retraso: la rueda del ratón va a saltos y la trama no.
  s = s < 0 || Math.abs(meta - s) > 3 ? meta : Math.abs(meta - s) < 0.0006 ? meta : s + (meta - s) * hacia(15);
  const dentro = caja.bottom > 0, alta = barra.offsetHeight;
  // Al irse la escena, el texto se corta justo debajo de la barra, como en el resto de secciones.
  e.barra = alta;
  const corte = dentro && caja.bottom < h ? `inset(${alta + h - caja.bottom}px 0 0)` : '';
  if (escenario.style.clipPath !== corte) escenario.style.clipPath = corte;
  if (abierto) e.entra = Math.min(1, e.entra + (quieto.matches ? 1 : dt / 1.5));

  /* Textos */
  for (const a of actos) {
    const ve = s >= a.tramo[0] && s < a.tramo[1];
    if (ve === a.ve) continue;
    a.ve = ve;
    a.el.classList.toggle('is-shown', ve); a.el.classList.toggle('is-hiding', !ve);
    clearTimeout(a.reloj); if (!ve) a.reloj = setTimeout(() => a.el.classList.remove('is-hiding'), 200);
  }

  /* El cerebro */
  const estrecha = w <= 1000, retrato = estrecha && h > w;
  const k0 = quieto.matches ? 0 : tramo(s, .35, 1.25);
  e.cerebro = dentro ? Math.max(1 - tramo(s, 2.15, 2.65), tramo(s, 3.4, 3.9)) * (1 - tramo(s, 4.95, 5.35)) : 0;
  const grande = retrato ? Math.min(w * .42, h * .188) : Math.min(w * .298, h * .54);
  e.escala = grande * mezcla(1, retrato ? 1.1 : 1.03, k0);
  e.x = w * (retrato ? .5 : mezcla(.715, .7, k0));
  e.y = h * (retrato ? mezcla(.475, .73, k0) : mezcla(.5, .54, k0)) + Math.min(0, caja.bottom - h);
  const vaiven = quieto.matches ? 0 : 1;
  mx += ((trama.raton.dentro ? trama.raton.x / w - .5 : 0) - mx) * hacia(4); my += ((trama.raton.dentro ? trama.raton.y / h - .5 : 0) - my) * hacia(4);
  const yaw = Math.PI - .5 - k0 * 2.1 * Math.PI + (quieto.matches ? 0 : tramo(s, 3.3, 4.9) * .5) + mx * 1.1 * vaiven + (1 - e.entra) * 1.4;
  e.giro = girar(yaw, .16 + my * .5 * vaiven);
  e.mapa = tramo(s, .7, 1.1) * (1 - tramo(s, 2.1, 2.5)) + tramo(s, 3.4, 3.8) * .8;
  e.caida = dentro ? tope((s - 4.15) / .75) : 0;
  for (let i = 0; i < 8; i++) {
    const leido = s > 1.05 + i * .11;
    nombres[i].classList.toggle('leido', leido);
    const m = s > 3.3 ? 1 : (leido ? 1 : .1) + (mirada === i || senalada === i ? .55 : 0);
    e.luz[i] += (m - e.luz[i]) * hacia(8);
  }

  /* Las letras: las de la película y las que van en su sitio de la página */
  e.letras = [];
  const sitio = retrato ? { x: w * .1, y: h * .5, w: w * .8, h: h * .42 } : { x: w * .5, y: h * .17, w: w * .44, h: h * .68 };
  const si = tramo(s, 2.3, 2.8) * (1 - tramo(s, 3.35, 3.75)), duda = tramo(s, 5.15, 5.65) * (1 - tramo(s, 6.25, 6.7));
  if (dentro && si > 0) e.letras.push({ letra: 'SÍ', ...sitio, peso: si });
  if (dentro && duda > 0) e.letras.push({ letra: '?', ...sitio, peso: duda });
  for (const l of letrasDePagina) {
    const r = l.el.getBoundingClientRect(), cerca = r.bottom > -60 && r.top < h + 60;
    // Las comillas se juntan de una vez; el rótulo del final, a medida que llega.
    const quiere = !cerca ? 0 : l.comilla ? +(citaBuena && r.top + r.height * .4 < h) : tope((h * 1.02 - r.top) / (h * .5));
    l.peso += (quiere - l.peso) * hacia(l.comilla ? 5 : 9);
    if (cerca && l.peso > .003) e.letras.push({ letra: l.letra, x: r.left, y: r.top, w: r.width, h: r.height, peso: l.peso });
  }

  /* Los treinta y dos resultados */
  e.discos = caja.bottom > -50 ? tramo(s, 6.35, 6.95) : 0;
  if (e.discos > 0) {
    let aciertos = 0, arreglado = null;
    celdas.forEach((c, i) => {
      const bien = !c.falla || s > 7.55 + c.c * .075;
      if (bien) aciertos++;
      if (c.bien !== bien) { c.bien = bien; c.td.dataset.nota = bien ? 'acierta' : 'falla'; if (bien && c.falla && e.entra === 1) arreglado = c.td; }
      c.a += ((bien ? 1 : 0) - c.a) * hacia(7);
      const r = c.td.firstElementChild.getBoundingClientRect();
      trama.plano.discos.set([r.left + r.width / 2, r.top + r.height / 2, Math.max(r.width * .68, trama.paso * 2.1), c.a], i * 4);
    });
    // Una onda por columna que se arregla, no una por acierto.
    if (arreglado) { const r = arreglado.getBoundingClientRect(); trama.onda(r.left + r.width / 2, h * .55, .3); }
    cambiarCifra($('.marcador .t-digit-group'), String(aciertos));
    const con = aciertos > 19 && (aciertos === 32 || conCircular === true);
    if (con !== conCircular) {
      conCircular = con;
      cambiarTexto($('#con'), con ? 'con la circular' : 'sin la circular');

      cambiarTexto($('#explica'), con ? 'Mismos modelos y mismas preguntas, con un documento más. Antes de cambiar de modelo, mira qué le das a leer.' : 'Los tres modelos fallan los mismos casos. El equipo falla uno más, porque ChatGPT cambió una respuesta de Claude que estaba bien.');
    }
  }

  /* Dónde cambia el papel. En la película la línea sube con el scroll; después va con cada sección. */
  const fr = trama.plano.franjas; fr.fill(-1);
  const linea = mezcla(h + Math.min(330, trama.alto * .36), -2, tramo(s, 4.75, 5.4));
  fr[0] = Math.min(linea, caja.bottom); fr[1] = caja.bottom;
  franjas.forEach((f, i) => { const r = f.getBoundingClientRect(); fr[2 + i * 2] = r.top; fr[3 + i * 2] = i === franjas.length - 1 ? 1e5 : r.bottom; });
  const borde = Math.min(300, trama.alto * .34) * .3;
  let negra = false; for (let i = 0; i < 6; i += 2) if (fr[i + 1] > fr[i] && fr[i] - borde <= 35 && fr[i + 1] + borde > 35) negra = true;
  if (negra !== barra.classList.contains('vuelta')) { barra.classList.toggle('vuelta', negra); }

  /* Huecos para el texto */
  let n = 0;
  for (const c of claros) {
    const quiere = (!c.acto || c.acto.ve) ? 1 : 0;
    c.peso += (quiere - c.peso) * hacia(quiere ? 9 : 6);
    if (c.peso < .01 || n >= trama.MAX_CLAROS) continue;
    // En los títulos el hueco sigue a cada línea; en los párrafos basta la caja.
    for (const r of c.titulo ? c.titulo.getClientRects() : [c.el.getBoundingClientRect()]) {
      if (n >= trama.MAX_CLAROS || r.bottom < -40 || r.top > trama.alto + 40 || !r.width) continue;
      trama.plano.claros.set([r.left, r.top, r.width, r.height], n * 4); trama.plano.pesos[n++] = c.peso;
    }
  }
  e.claros = n;

  /* La fila bajo el ratón */
  llenado += ((fila ? 1 : 0) - llenado) * hacia(fila ? 7 : 10);
  if (fila) { const r = fila.getBoundingClientRect(); e.fila = [r.left, r.top, r.width, r.height]; e.foco = [filaX, filaY, 0]; }
  e.foco[2] = llenado < .004 ? 0 : llenado;

  trama.pintar(e, dt);
  const quietos = Math.abs(meta - s) < 0.0006 && e.entra >= 1;
  if (!quietos || t < hasta) pedido = requestAnimationFrame(latir);
}

/* ---------- Modo rojo y modo oscuro: la trama cruza la página desde el botón ---------- */
const modo = $('#modo'), tema = $('meta[name=theme-color]');
function colores() {
  if (!trama) return;
  const rojo = { papel: '#f03a2f', punto: '#000000', grano: '#8e1610', claro: false }, negro = { papel: '#000000', punto: '#f4402f', grano: '#6b1a13', claro: true };
  if (raiz.dataset.modo === 'oscuro') trama.color(negro, rojo); else trama.color(rojo, negro);
  despertar();
}
function ponerModo(m, guardar) {
  raiz.dataset.modo = m;
  tema.content = m === 'oscuro' ? '#000000' : '#f03a2f';
  cambiarTexto(modo.firstElementChild, m === 'oscuro' ? 'Modo rojo' : 'Modo oscuro');
  if (guardar) try { if (m === 'oscuro') localStorage.setItem('cortex-modo', m); else localStorage.removeItem('cortex-modo'); } catch { /* sin permiso para guardar */ }
  colores();
}
let cruzando = false;
function cruzar(m) {
  if (quieto.matches) { ponerModo(m, true); return; }
  if (cruzando) return;
  cruzando = true;
  const c = document.createElement('canvas'); c.id = 'telon'; document.body.append(c);
  const w = innerWidth, h = innerHeight, q = c.getContext('2d'), p = Math.max(20, w / 62);
  c.width = w; c.height = h; q.fillStyle = m === 'oscuro' ? '#000' : '#f03a2f';
  const b = modo.getBoundingClientRect(), ox = b.left + b.width / 2, oy = b.top + b.height / 2, lejos = Math.hypot(Math.max(ox, w - ox), Math.max(oy, h - oy));
  const sitios = [], n = Math.ceil((w + h) / p);
  for (let j = -n; j < n; j++) for (let i = 0; i < 2 * n; i++) { const x = (i * .866 - j * .5) * p, y = (i * .5 + j * .866) * p; if (x > -p && x < w + p && y > -p && y < h + p) sitios.push([x, y, Math.hypot(x - ox, y - oy) / lejos]); }
  let t0 = 0, puesto = false;
  const pinta = (t) => {
    t0 ||= t; const v = (t - t0) / 1000;
    if (v > .62 && !puesto) { puesto = true; ponerModo(m, true); }
    q.clearRect(0, 0, w, h); q.beginPath();
    for (const [x, y, d] of sitios) {
      const a = tope((v - d * .38) / .24), z = tope((v - .68 - d * .38) / .26), r = p * .74 * (a * a * (3 - 2 * a)) * (1 - z * z);
      if (r > .2) { q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); }
    }
    q.fill();
    if (v < 1.34) requestAnimationFrame(pinta); else { c.remove(); cruzando = false; }
  };
  requestAnimationFrame(pinta);
}
modo.addEventListener('click', () => cruzar(raiz.dataset.modo === 'oscuro' ? 'rojo' : 'oscuro'));
addEventListener('storage', (ev) => { if (ev.key === 'cortex-modo') ponerModo(ev.newValue === 'oscuro' ? 'oscuro' : 'rojo'); });

/* ---------- El ratón y el dedo ---------- */
function etiquetar(i, x, y) {
  if (i < 0) { etiqueta.dataset.show = 'false'; return; }
  const texto = etiqueta.firstElementChild, salia = etiqueta.dataset.show === 'true', nuevo = nombres[i].textContent;
  if (texto.textContent !== nuevo) { texto.textContent = nuevo; etiqueta.ancho = Math.ceil(texto.scrollWidth + 24); }
  if (!salia) etiqueta.style.transition = 'none';
  etiqueta.style.width = `${etiqueta.ancho}px`;
  etiqueta.style.setProperty('--tt-x', `${tope(x + 20, 8, trama.ancho - etiqueta.ancho - 8)}px`); etiqueta.style.setProperty('--tt-y', `${Math.max(78, y - 50)}px`);
  if (!salia) { void etiqueta.offsetWidth; etiqueta.style.transition = ''; }
  etiqueta.dataset.show = 'true';
}
function marcar(i) { if (i === mirada) return; mirada = i; nombres.forEach((li, k) => li.classList.toggle('mirado', k === i)); }
if (trama) {
  const raton = trama.raton;
  let cuando = 0;
  addEventListener('pointermove', (ev) => {
    const ahora = ev.timeStamp, dt = Math.max(8, ahora - cuando) / 1000;
    if (raton.dentro && dt < .12) { raton.vx = mezcla(raton.vx, (ev.clientX - raton.x) / dt, .5); raton.vy = mezcla(raton.vy, (ev.clientY - raton.y) / dt, .5); }
    cuando = ahora; raton.x = ev.clientX; raton.y = ev.clientY; raton.dentro = true;
    // El cerebro dice qué documento hay bajo el ratón
    const visible = e.cerebro > .9 && s < 2.1 && ev.pointerType === 'mouse' && !ev.target.closest?.('a, button, .barra, li');
    const i = visible ? zonaEn(ev.clientX, ev.clientY, e) : -1;
    marcar(ev.target.closest?.('#documentos li') ? nombres.indexOf(ev.target.closest('li')) : i); etiquetar(i, ev.clientX, ev.clientY);
    const f = ev.pointerType === 'mouse' ? ev.target.closest?.('.fila') ?? null : null;
    if (f !== fila) { fila?.classList.remove('llena'); if (f) { filaX = ev.clientX; filaY = ev.clientY; llenado = 0; f.classList.add('llena'); } fila = f; }
    despertar();
  }, { passive: true });
  const fuera = () => { raton.dentro = false; marcar(-1); etiquetar(-1); fila?.classList.remove('llena'); fila = null; despertar(); };
  document.addEventListener('pointerleave', fuera);
  addEventListener('blur', fuera);
  addEventListener('pointerup', (ev) => { if (ev.pointerType !== 'mouse') fuera(); });
  addEventListener('pointercancel', fuera);
  addEventListener('pointerdown', (ev) => { if (ev.target.closest('a, button, textarea, .barra')) return; trama.onda(ev.clientX, ev.clientY); despertar(); });
  let alto = scrollY;
  addEventListener('scroll', () => { trama.tirar(scrollY - alto); alto = scrollY; etiquetar(-1); despertar(); }, { passive: true });
  new ResizeObserver(() => { trama.medir(); despertar(); }).observe($('#trama'));
  // Con el teclado: si el foco cae en un acto que no se ve, la página va hasta él.
  escenario.addEventListener('focusin', (ev) => { const a = actos.find((x) => x.el.contains(ev.target)); if (a && !a.ve) scrollTo({ top: pelicula.offsetTop + Math.max(0, a.tramo[0] + .1) * escenario.clientHeight }); });
  trama.medir();
}
ponerModo(raiz.dataset.modo);

/* ---------- La comprobación ----------
   La misma regla que src/motor/juicio.blood: mayúsculas, espacios, comillas y guiones no cambian lo que dice una frase. */
const fuente = document.getElementById('fuente');
const frase = document.getElementById('frase');
const comprobada = document.getElementById('comprobada');
const TEXTO = fuente.textContent;
function igualar(t) {
  let s = ''; const de = [];
  let hueco = false;
  for (let i = 0; i < t.length; i++) {
    const c = t[i].toLowerCase();
    if ('«»“”"\'‘’*_`'.includes(c)) continue;
    if (/\s/.test(c)) { hueco = true; continue; }
    if (hueco && s) { s += ' '; de.push(i); }
    hueco = false;
    s += '–—−'.includes(c) ? '-' : c; de.push(i);
  }
  const limpio = s.replace(/[.,; ]+$/, '');
  return { s: limpio, de: de.slice(0, limpio.length) };
}
const original = igualar(TEXTO);
function comprobar() {
  const trozos = frase.value.replace(/\[…\]|\[\.\.\.\]|\.\.\./g, '…').split('…').map((x) => igualar(x).s).filter(Boolean);
  let desde = 0, letras = 0, esta = trozos.length > 0;
  const marcas = [];
  for (const x of trozos) {
    const i = original.s.indexOf(x, desde);
    if (i < 0) { esta = false; break; }
    desde = i + x.length; letras += [...x].length;
    marcas.push([original.de[i], original.de[desde - 1] + 1]);
  }
  const corta = esta && letras < 12;
  if (corta) esta = false;
  if (citaBuena && !esta) agitar();
  citaBuena = esta; frase.closest('.cita').dataset.nota = esta ? 'acierta' : 'falla'; despertar();
  cambiarTexto(comprobada, esta ? 'Está en el documento' : corta || !trozos.length ? 'Demasiado corta para contar' : 'Esa frase no está en el documento');
  fuente.replaceChildren();
  let k = 0;
  if (esta) for (const [a, b] of marcas) { const m = document.createElement('mark'); m.textContent = TEXTO.slice(a, b); fuente.append(TEXTO.slice(k, a), m); k = b; }
  fuente.append(TEXTO.slice(k));
}

function agitar() {
  const caja = frase.parentElement;
  caja.classList.remove('is-shaking'); void caja.offsetWidth; caja.classList.add('is-shaking');
  const r = frase.getBoundingClientRect();
  trama?.onda(r.left + r.width / 2, r.top + r.height / 2, .7);
}
const grupo = $('.t-tabs'), pastilla = $('.t-tabs-pill'), pestanas = $$('.t-tab');
function llevar(b, anima) {
  if (!anima) pastilla.style.transition = 'none';
  pastilla.style.opacity = b ? 1 : 0;
  if (b) { pastilla.style.transform = `translateX(${b.offsetLeft}px)`; pastilla.style.width = `${b.offsetWidth}px`; }
  if (!anima) { void pastilla.offsetWidth; pastilla.style.transition = ''; }
}
const elegida = () => pestanas.find((b) => b.getAttribute('aria-pressed') === 'true');
// La pestaña marcada es la que coincide con lo escrito; si escribes otra cosa, ninguna.
function revisar(anima = true) { for (const b of pestanas) b.setAttribute('aria-pressed', b.dataset.cita === frase.value); llevar(elegida(), anima); comprobar(); }
pestanas.forEach((b) => b.addEventListener('click', () => { frase.value = b.dataset.cita; revisar(); }));
frase.addEventListener('input', () => revisar());
new ResizeObserver(() => llevar(elegida(), false)).observe(grupo);
revisar(false);

/* ---------- La carga ----------
   Todo lo que daba un tirón a mitad de página se prepara aquí: los dibujos, las imágenes y la demo. */
const conTope = (p, ms) => Promise.race([p, new Promise((r) => setTimeout(r, ms))]).catch(() => {});
const marco = $('.ventana');
const demo = matchMedia('(min-width: 1161px)').matches && new Promise((ok) => {
  marco.addEventListener('load', async () => {
    // La demo está lista cuando ya ha escrito su primera pantalla.
    for (let i = 0; i < 60 && !marco.contentDocument?.querySelector('#access')?.childElementCount; i++) await new Promise((r) => setTimeout(r, 50));
    ok();
  }, { once: true });
  marco.src = marco.dataset.src;
});
const fotos = $$('main img').filter((i) => getComputedStyle(i).display !== 'none').map((i) => { i.loading = 'eager'; return i.decode(); });
await Promise.all([
  conTope(Promise.allSettled(fotos), 3500).then(() => avance(.1)),
  conTope(demo || Promise.resolve(), 5000).then(() => avance(.15)),
]);
if (trama) {
  // La primera vez que se pinta una sección da un tirón: se visitan todas detrás del telón y se vuelve al sitio.
  const aqui = scrollY;
  const espera = () => new Promise((r) => { const t = setTimeout(r, 250); requestAnimationFrame(() => requestAnimationFrame(() => { clearTimeout(t); r(); })); });
  const paradas = [pelicula.offsetTop + escenario.clientHeight * 7.2, ...$$('.demo, .citas, .fiar, .ademas, .descarga').flatMap((x) => [x.offsetTop, x.offsetTop + x.offsetHeight - innerHeight])];
  for (const y of paradas) { scrollTo({ top: y, behavior: 'instant' }); await espera(); }
  scrollTo({ top: aqui, behavior: 'instant' });
  s = -1; await espera(); trama.terminar();
}
await acabar();
abierto = true; e.entra = .1;$('#carga').remove(); despertar();
// Si la ventana crece después, la demo también tiene que aparecer.
if (!demo) matchMedia('(min-width: 1161px)').addEventListener('change', () => { marco.src ||= marco.dataset.src; }, { once: true });
