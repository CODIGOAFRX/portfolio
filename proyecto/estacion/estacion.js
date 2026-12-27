// La línea se dibuja al bajar y las pantallas cambian con el paso que se está leyendo. Todo sale de la posición del scroll.
document.documentElement.classList.add('con-js');
const via = document.querySelector('.via'), rail = document.querySelector('.rail'), paradas = [...document.querySelectorAll('.parada')], pasos = [...document.querySelectorAll('.paso')], mirador = document.querySelector('.mirador'), vistas = [...mirador.querySelectorAll('img')];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
let pedido = 0, antes = -1;
function pintar() {
  pedido = 0;
  const r = rail.getBoundingClientRect(), linea = innerHeight * 0.62;
  rail.style.setProperty('--avance', quieto.matches ? 1 : Math.min(Math.max((linea - r.top) / r.height, 0.02), 1));
  for (const p of paradas) p.classList.toggle('llega', quieto.matches || p.getBoundingClientRect().top + 90 < linea);
  const medio = innerHeight / 2, i = pasos.reduce((m, p, k) => { const b = p.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - medio); return d < m[1] ? [k, d] : m; }, [0, Infinity])[0];
  if (i === antes) return;
  antes = i;
  pasos.forEach((p, k) => p.classList.toggle('ahora', k === i));
  vistas.forEach((v, k) => v.classList.toggle('sale', k === i));
  mirador.style.setProperty('--color', pasos[i].dataset.color);
}
const pedir = () => { pedido ||= requestAnimationFrame(pintar); };
addEventListener('scroll', pedir, { passive: true });
addEventListener('resize', pedir);
new ResizeObserver(pedir).observe(via);
pintar();
