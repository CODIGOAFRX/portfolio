// Dibuja el globo de la carga (mundo.js): gira y se llena de puntos como un líquido. Vive en un hilo aparte para
// que no dé tirones mientras la página se lee y se coloca. carga.js le va diciendo hasta dónde puede llenarse;
// entre aviso y aviso sigue subiendo cada vez más despacio, y sólo se completa cuando todo está listo. Si el
// navegador no deja dibujar desde un hilo, carga.js lo usa en la propia página.
(() => {
    const clamp = x => Math.min(1, Math.max(0, x)), suave = x => { x = clamp(x); return x * x * (3 - 2 * x); };
    const reloj = () => performance.timeOrigin + performance.now();      // la misma hora en el hilo y en la página
    const crear = (lienzo, { r, paso, dpr, desde, giro }, avisar) => {
        const lado = lienzo.width / dpr, ctx = lienzo.getContext('2d'), M = self.Mundo;
        const RAPIDO = 1 / 900;                         // como mucho, el globo entero en 900 ms
        let hasta = 0.12, v = 0, antes = 0, marca = 0, fin = 0;
        function cuadro(t) {
            const dt = antes ? Math.min(Math.max(t - antes, 0), 50) : 16;
            antes = t;
            const meta = hasta >= 1 ? 1.02 : hasta + (1 - hasta) * 0.12;
            v += Math.min((meta - v) * (hasta >= 1 ? 0.012 : 0.0035) * dt, RAPIDO * dt);
            if (hasta >= 1) v = Math.min(1.02, v + dt * 0.0003);
            const ahora = reloj(), g = giro + (ahora - desde) / 1000 * M.VUELTA, nivel = M.nivel(r, v);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, lado, lado);
            ctx.translate(lado / 2, lado / 2);
            M.dibujar(ctx, { r, paso, giro: g, nivel, tiempo: t / 1000 });
            // Granada, el único rojo: asoma cuando el nivel la cubre y el globo la enseña
            const s = M.granada(g), visible = s.y * r > nivel + 20 && s.z > 0.15;
            marca += ((visible ? 1 : 0) - marca) * Math.min(1, dt * 0.014);
            const R = 8.5 * suave(marca) * suave((s.z - 0.12) / 0.28);
            if (R > 0.5) {
                for (const [k, color] of [[1, '#000000'], [0.62, '#e5322d']]) { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(s.x * r, s.y * r, R * k, 0, Math.PI * 2); ctx.fill(); }
            }
            if (v >= 1.0195 && ++fin === 2) avisar();
            // Sigue girando hasta que la página lo releva
            self.requestAnimationFrame(cuadro);
        }
        self.requestAnimationFrame(cuadro);
        return valor => { hasta = Math.max(hasta, valor); };
    };
    if (typeof document !== 'undefined') { self.DibujarCarga = crear; return; }
    let avance = null;
    self.onmessage = ({ data }) => {
        if (data.lienzo) { self.importScripts(...data.piezas); avance = crear(data.lienzo, data, () => self.postMessage('hecha')); self.requestAnimationFrame(() => self.postMessage('sale')); }
        else if (avance) avance(data.hasta);
    };
})();
