// Dibuja el globo de la carga (mundo.js), que gira y se llena de tinta como un líquido, y la cifra. Vive en un hilo
// aparte para que no dé tirones mientras la página se lee y se coloca. carga.js le va diciendo hasta dónde puede
// llenarse; entre aviso y aviso sigue subiendo cada vez más despacio, y sólo se completa cuando todo está listo. Si el
// navegador no deja dibujar desde un hilo, carga.js lo usa en la propia página.
(() => {
    const clamp = x => Math.min(1, Math.max(0, x)), suave = x => { x = clamp(x); return x * x * (3 - 2 * x); };
    const reloj = () => performance.timeOrigin + performance.now();      // la misma hora en el hilo y en la página
    const crear = (lienzo, cifra, { r, paso, dpr, desde, giro, cuerpo }, avisar) => {
        const lado = lienzo.width / dpr, ctx = lienzo.getContext('2d'), num = cifra.getContext('2d'), M = self.Mundo;
        num.font = `400 ${cuerpo * dpr}px Georgia, Gelasio, 'Times New Roman', serif`;
        if ('letterSpacing' in num) num.letterSpacing = `${-cuerpo * dpr * 0.05}px`;
        num.textBaseline = 'alphabetic';
        let puesta = -1;
        const RAPIDO = 1 / 900;                         // como mucho, el globo entero en 900 ms
        let hasta = 0.12, v = 0, antes = 0, fin = 0;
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
            M.dibujar(ctx, { r, paso, giro: g, nivel, tiempo: t / 1000, tinta: true });
            const n = Math.min(100, Math.round(v * 100));
            if (n !== puesta) { puesta = n; num.clearRect(0, 0, cifra.width, cifra.height); num.fillText(String(n), cuerpo * dpr * 0.02, cuerpo * dpr * 0.8); }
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
        if (data.lienzo) { self.importScripts(...data.piezas); avance = crear(data.lienzo, data.cifra, data, () => self.postMessage('hecha')); self.requestAnimationFrame(() => self.postMessage('sale')); }
        else if (avance) avance(data.hasta);
    };
})();
