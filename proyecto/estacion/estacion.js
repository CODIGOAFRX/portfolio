// La línea se dibuja al bajar y las pantallas cambian con el paso que se está leyendo. Todo sale de la posición del scroll.
document.documentElement.classList.add('con-js');
const via = document.querySelector('.via'), rail = document.querySelector('.rail'), paradas = [...document.querySelectorAll('.parada')], pasos = [...document.querySelectorAll('.paso')], mirador = document.querySelector('.mirador'), vistas = [...mirador.querySelectorAll('img')];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
let pedido = 0, antes = -1;

// El plano se va montando pieza a pieza, en el orden del recorrido.
for (const plano of document.querySelectorAll('.plano svg')) [...plano.children].filter((e) => e.tagName !== 'defs').sort((a, b) => a.getBBox().x - b.getBBox().x).forEach((e, i) => { e.classList.add('t-stagger-line'); e.style.transitionDelay = `${i * 45}ms`; });
// Cada cifra de las reglas, en su casilla. Quien usa un lector de pantalla oye el número entero.
for (const dt of document.querySelectorAll('.reglas dt')) {
  const texto = dt.textContent;
  if (!/\d/.test(texto)) continue;
  const voz = Object.assign(document.createElement('span'), { className: 'solo-voz', textContent: texto }), grupo = Object.assign(document.createElement('span'), { className: 't-digit-group' });
  grupo.setAttribute('aria-hidden', 'true');
  [...texto].forEach((c, i) => { const s = Object.assign(document.createElement('span'), { className: 't-digit', textContent: c === ' ' ? '\u00a0' : c }); s.style.setProperty('--digit-i', i); grupo.append(s); });
  dt.replaceChildren(voz, grupo);
}
let bloques = [...document.querySelectorAll('.t-stagger:not(.is-shown), .t-digit-group')];
// Safari en iPhone sólo aplica :active si hay alguien escuchando el toque.
document.addEventListener('touchstart', () => {}, { passive: true });

function pintar() {
  pedido = 0;
  const r = rail.getBoundingClientRect(), linea = innerHeight * 0.62;
  rail.style.setProperty('--avance', quieto.matches ? 1 : Math.min(Math.max((linea - r.top) / r.height, 0.02), 1));
  for (const p of paradas) p.classList.toggle('llega', quieto.matches || p.getBoundingClientRect().top + 90 < linea);
  // Lo que ya ha aparecido se queda: al subir sólo se recoge la línea.
  bloques = bloques.filter((b) => { const llega = quieto.matches || b.getBoundingClientRect().top < innerHeight * 0.8; if (llega) b.classList.add(b.matches('.t-digit-group') ? 'is-animating' : 'is-shown'); return !llega; });
  const medio = innerHeight / 2, i = pasos.reduce((m, p, k) => { const b = p.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - medio); return d < m[1] ? [k, d] : m; }, [0, Infinity])[0];
  if (i === antes) return;
  antes = i;
  pasos.forEach((p, k) => p.classList.toggle('ahora', k === i));
  vistas.forEach((v, k) => { v.classList.toggle('sale', k === i); v.classList.toggle('antes', k < i); });
  mirador.style.setProperty('--color', pasos[i].dataset.color);
}
const pedir = () => { pedido ||= requestAnimationFrame(pintar); };
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
new ResizeObserver(pedir).observe(via);
pintar();
