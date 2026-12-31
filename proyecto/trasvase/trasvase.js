// Landing de Trasvase: el mapa que se puede romper, la demo y la mudanza que mueve el scroll.
const raiz = document.documentElement;
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
raiz.classList.add('con-js');

/* ---------- El mapa ----------
   Cada cuadro es un archivo. Al quitar uno desaparece, y la siguiente pasada de comprobación lo marca. */
const lienzo = document.getElementById('mapa');
const dice = document.getElementById('mapa-dice');
const c = lienzo.getContext('2d');
const COLOR = { bien: '#5f7ee0', copiado: '#35467c', leyendo: '#fafafa', falta: '#f0584c', quitado: '#1d1d1d' };
const CARPETAS = ['Playa', 'Granada', 'Cumpleaños', 'Montaña', 'Amigos', 'Boda de Ana', 'Lisboa'];
const EXT = ['jpg', 'jpg', 'jpg', 'heic', 'mov'];
let cols = 0, filas = 0, ancho = 0, alto = 0, paso = 0, pasoY = 0, dpr = 1;
let estado = [];            // 0 copiado, 1 idéntico, 2 quitado sin que nadie lo sepa, 3 falta
let frente = 0, desde = 0, cuadro = 0, antes = 0;

const nombre = (i) => `${CARPETAS[Math.floor(i / 97) % CARPETAS.length]}\\IMG_${String(1000 + i).padStart(4, '0')}.${EXT[i % EXT.length]}`;
const miles = (n) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '.');

function medir() {
  const w = lienzo.clientWidth, h = lienzo.clientHeight;
  if (!w || !h) return;
  dpr = Math.min(devicePixelRatio || 1, 2);
  lienzo.width = Math.round(w * dpr); lienzo.height = Math.round(h * dpr);
  const grande = w < 700 ? 19 : 25;
  const nc = Math.round(w / grande), nf = Math.max(1, Math.round(h / (grande * 0.72)));
  if (nc !== cols || nf !== filas) {
    const primera = !estado.length;
    cols = nc; filas = nf;
    estado = new Array(cols * filas).fill(primera && !quieto.matches ? 0 : 1);
    frente = primera && !quieto.matches ? 0 : estado.length;
    desde = 0;
  }
  ancho = w; alto = h; paso = w / cols; pasoY = h / filas;
  pintar();
}

function pintar() {
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, ancho, alto);
  const cola = cols * 1.4;
  const grupos = new Map();
  const mete = (color, i) => { let g = grupos.get(color); if (!g) grupos.set(color, g = []); g.push(i); };
  for (let i = 0; i < estado.length; i++) {
    const e = estado[i];
    const leyendo = i < frente && i > frente - cola && frente < estado.length + cola;
    mete(e === 2 ? COLOR.quitado : e === 3 ? COLOR.falta : leyendo && frente < estado.length + cola && i >= desde ? COLOR.leyendo : e ? COLOR.bien : COLOR.copiado, i);
  }
  for (const [color, g] of grupos) {
    c.fillStyle = color;
    c.beginPath();
    for (const i of g) c.rect((i % cols) * paso, Math.floor(i / cols) * pasoY, paso - 3, pasoY - 3);
    c.fill();
  }
}

function contar(ultimo) {
  const faltan = estado.filter((e) => e === 3).length;
  const n = document.createElement('strong');
  if (!faltan) { n.textContent = `${miles(estado.length)} archivos, no falta ninguno.`; dice.replaceChildren(n, ' Quita uno y lo encuentra.'); return; }
  n.className = 'mal';
  n.textContent = faltan === 1 ? 'Falta 1:' : `Faltan ${faltan}:`;
  dice.replaceChildren(n, ` ${ultimo}${faltan > 1 ? ' y otros' : ''}`);
}

function comprobar(i) {
  desde = Math.max(0, Math.floor(i / cols) * cols - cols * 2);
  frente = desde;
  if (quieto.matches) { frente = estado.length * 2; estado = estado.map((e) => (e === 2 ? 3 : e || 1)); pintar(); contar(nombre(i)); return; }
  antes = 0;
  if (!cuadro) cuadro = requestAnimationFrame(avanza);
}

let ultimo = '';
function avanza(t) {
  cuadro = 0;
  const dt = antes ? Math.min(50, t - antes) : 16;
  antes = t;
  const previo = Math.floor(frente);
  frente += (estado.length / 1900) * dt;
  for (let i = previo; i < Math.min(frente, estado.length); i++) {
    if (estado[i] === 2) { estado[i] = 3; ultimo = nombre(i); } else if (estado[i] === 0) estado[i] = 1;
  }
  pintar();
  if (frente < estado.length + cols * 1.5) cuadro = requestAnimationFrame(avanza);
  else { frente = estado.length * 2; antes = 0; pintar(); contar(ultimo); }
}

function quitar(lista) {
  const buenos = lista.filter((i) => i >= 0 && i < estado.length && estado[i] < 2);
  if (!buenos.length) return;
  for (const i of buenos) estado[i] = 2;
  comprobar(Math.min(...buenos));
}

lienzo.addEventListener('pointerdown', (e) => {
  const r = lienzo.getBoundingClientRect();
  const i = Math.floor((e.clientY - r.top) / pasoY) * cols + Math.floor((e.clientX - r.left) / paso);
  if (estado[i] === 3) { estado[i] = 1; pintar(); contar(ultimo = nombre(estado.lastIndexOf(3))); return; }
  quitar([i]);
});
document.getElementById('quitar').addEventListener('click', () => {
  quitar(Array.from({ length: 3 }, () => Math.floor(Math.random() * estado.length)));
});
new ResizeObserver(medir).observe(lienzo);
medir();
if (!quieto.matches) cuadro = requestAnimationFrame(avanza);

/* ---------- La demo se carga al acercarse ---------- */
const marco = document.querySelector('.ventana');
const cerca = new IntersectionObserver(([e]) => {
  if (!e.isIntersecting || !matchMedia('(min-width: 1161px)').matches) return;
  marco.src = marco.dataset.src;
  cerca.disconnect();
}, { rootMargin: '700px' });
cerca.observe(marco);

/* ---------- La mudanza ---------- */
const escena = document.querySelector('.mudanza');
const pasos = [...escena.querySelectorAll('.pasos li')];
const libreC = document.getElementById('libre-c');
const libreX = document.getElementById('libre-x');
const VARS = ['--copia', '--relee', '--enlaza', '--libera'];
const suave = (x) => 1 - (1 - x) ** 3;
let pedido = false, puesto = -1;

function mover() {
  pedido = false;
  const r = escena.getBoundingClientRect();
  const p = quieto.matches ? 4 : Math.min(4, Math.max(0, (-r.top + 64) / (r.height - innerHeight + 64) * 4.35));
  if (p === puesto) return;
  puesto = p;
  const v = VARS.map((_, i) => suave(Math.min(1, Math.max(0, (p - i) / 0.85))));
  VARS.forEach((n, i) => escena.style.setProperty(n, v[i].toFixed(4)));
  escena.style.setProperty('--leyendo', v[1] > 0 && v[1] < 1 ? 1 : 0);
  const actual = Math.min(3, Math.floor(p));
  pasos.forEach((li, i) => { li.classList.toggle('va', i <= actual); li.classList.toggle('actual', i === actual); });
  libreC.textContent = (9.2 + 48.2 * v[3]).toFixed(1).replace('.', ',');
  libreX.textContent = String(Math.round(632 - 48.2 * v[0]));
}
const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(mover); } };
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
quieto.addEventListener('change', () => { puesto = -1; pedir(); medir(); });
mover();
