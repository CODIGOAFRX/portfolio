// La carga: la tinta contraria se llena de puntos hasta que es el papel de la página. Avanza con lo que se prepara de verdad.
const raiz = document.documentElement;
const lienzo = document.getElementById('carga');
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
let meta = 0, visto = 0, antes = 0, fin = null, acabado = false;
const w = innerWidth, h = innerHeight, d = Math.min(devicePixelRatio || 1, 2), q = lienzo.getContext('2d');
const oscuro = raiz.dataset.modo === 'oscuro', fondo = oscuro ? '#f03a2f' : '#000', tinta = oscuro ? '#000' : '#f03a2f';
lienzo.width = w * d; lienzo.height = h * d; q.scale(d, d);
const p = Math.max(15, Math.sqrt(w * h / 2600)), ox = w * (w > 1000 ? .7 : .5), oy = h * .5, lejos = Math.hypot(Math.max(ox, w - ox), oy), sitios = [];
for (let n = Math.ceil((w + h) / p), j = -n; j < n; j++) for (let i = -n; i < n; i++) {
  const x = w / 2 + (i * .866 - j * .5) * p, y = h / 2 + (i * .5 + j * .866) * p;
  if (x > -p && x < w + p && y > -p && y < h + p) sitios.push([x, y, Math.hypot(x - ox, y - oy) / lejos * .55 + Math.random() * .1]);
}
const cuerpo = Math.min(w * .34, h * .44);
function pintar(t) {
  const dt = Math.min(.05, (t - (antes || t)) / 1000); antes = t;
  // Nunca más deprisa de lo que se puede ver, ni por delante de lo que hay hecho.
  visto = Math.min(meta, visto + dt * (quieto ? 9 : 1.25));
  q.globalCompositeOperation = 'source-over'; q.fillStyle = fondo; q.fillRect(0, 0, w, h);
  q.fillStyle = tinta; q.beginPath();
  for (const [x, y, k] of sitios) { const a = Math.min(1, Math.max(0, (visto - k) / .35)), r = p * (.07 + .68 * a * a * (3 - 2 * a)); q.moveTo(x + r, y); q.arc(x, y, r, 0, 7); }
  q.fill();
  // La cifra va siempre en la tinta contraria a la que tenga debajo.
  q.globalCompositeOperation = 'difference'; q.fillStyle = '#f03a2f'; q.textBaseline = 'alphabetic';
  q.font = `400 ${cuerpo}px Georgia, Gelasio, serif`; q.letterSpacing = `${-cuerpo * .05}px`; q.fillText(String(Math.round(visto * 100)), Math.max(18, w * .03), h - cuerpo * .2);
  lienzo.setAttribute('aria-valuenow', Math.round(visto * 100));
  if (acabado && visto >= 1) { raiz.classList.remove('cargando'); fin?.(); return; }
  requestAnimationFrame(pintar);
}
if (raiz.classList.contains('cargando')) requestAnimationFrame(pintar);

export const avance = (v) => { meta = Math.min(.97, meta + v); };
export const acabar = () => new Promise((ok) => { fin = ok; meta = 1; acabado = true; if (!raiz.classList.contains('cargando')) ok(); });
