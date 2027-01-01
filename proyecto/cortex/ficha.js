// La ficha de Córtex en la portada: el ratón aparta los puntos del cerebro. Los puntos salen del mismo SVG que se ve
// sin JavaScript, y sólo se dibuja mientras algo se mueve.
(() => {
  const caja = document.querySelector('[data-cerebro]');
  if (!caja || !matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
  const ficha = caja.closest('article'), img = caja.querySelector('img');
  let p = null, lienzo, q, w = 0, k = 1, pedido = 0, antes = 0, x = 0, y = 0, dentro = false, cargando = false;
  async function preparar() {
    if (cargando) return; cargando = true;
    const t = await (await fetch(img.src)).text(), n = [...t.matchAll(/cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g)];
    p = new Float32Array(n.length * 7); // sitio, radio, desvío y velocidad
    n.forEach((m, i) => p.set([+m[1], +m[2], +m[3], 0, 0, 0, 0], i * 7));
    lienzo = document.createElement('canvas'); q = lienzo.getContext('2d'); caja.append(lienzo); medir();
    new ResizeObserver(medir).observe(caja);
  }
  function medir() {
    const d = Math.min(devicePixelRatio || 1, 2); w = caja.clientWidth; k = w / 1000;
    lienzo.width = Math.round(w * 1.24 * d); lienzo.height = Math.round(w * .893 * 1.24 * d);
    q.setTransform(d * k, 0, 0, d * k, d * w * .12, d * w * .893 * .12); pintar(); img.style.visibility = 'hidden';
  }
  function pintar() {
    q.clearRect(-130, -130, 1300, 1200); q.beginPath();
    for (let i = 0; i < p.length; i += 7) { const a = p[i] + p[i + 3], b = p[i + 1] + p[i + 4], r = p[i + 2]; q.moveTo(a + r, b); q.arc(a, b, r, 0, 7); }
    q.fill();
  }
  function latir(t) {
    pedido = 0;
    const dt = Math.min(.033, (t - antes) / 1000 || .016); antes = t;
    const r = caja.getBoundingClientRect(), mx = (x - r.left) / k, my = (y - r.top) / k, R = 190, roce = Math.exp(-6.5 * dt); let vivo = false;
    for (let i = 0; i < p.length; i += 7) {
      let fx = -100 * p[i + 3], fy = -100 * p[i + 4];
      if (dentro) { const dx = p[i] + p[i + 3] - mx, dy = p[i + 1] + p[i + 4] - my, d2 = dx * dx + dy * dy; if (d2 < R * R) { const d = Math.sqrt(d2) || 1, f = (1 - d / R) ** 2 * 7600; fx += dx / d * f; fy += dy / d * f; } }
      p[i + 5] = (p[i + 5] + fx * dt) * roce; p[i + 6] = (p[i + 6] + fy * dt) * roce; p[i + 3] += p[i + 5] * dt; p[i + 4] += p[i + 6] * dt;
      if (Math.abs(p[i + 5]) + Math.abs(p[i + 6]) > 2 || Math.abs(p[i + 3]) + Math.abs(p[i + 4]) > .4) vivo = true;
    }
    pintar();
    if (vivo) despertar();
  }
  function despertar() { if (p && !pedido) { if (performance.now() - antes > 100) antes = performance.now(); pedido = requestAnimationFrame(latir); } }
  ficha.addEventListener('pointerenter', preparar, { once: true });
  ficha.addEventListener('pointermove', (e) => { x = e.clientX; y = e.clientY; dentro = true; despertar(); }, { passive: true });
  ficha.addEventListener('pointerleave', () => { dentro = false; despertar(); });
})();
