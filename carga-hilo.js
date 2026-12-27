// Dibuja la P de la carga (letra.js). Vive en un hilo aparte para que el trazo no dé tirones mientras la
// página se lee y se coloca. carga.js le va diciendo hasta dónde puede llegar; entre aviso y aviso sigue
// avanzando cada vez más despacio, y sólo se completa cuando todo está listo. Si el navegador no deja
// dibujar desde un hilo, carga.js lo usa en la propia página.
(() => {
    const suave = x => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
    const crear = (lienzo, { alto, dpr }, avisar) => {
        const lado = lienzo.width / dpr, ctx = lienzo.getContext('2d'), puntos = self.LetraP.puntos(alto);
        const TODO = Math.PI * 2, RAPIDO = 1 / 850;     // como mucho, la letra entera en 850 ms
        let hasta = 0.12, v = 0, antes = 0, fin = 0;
        function cuadro(t) {
            const dt = antes ? Math.min(t - antes, 50) : 16;
            antes = t;
            const meta = hasta >= 1 ? 1.06 : hasta + (1 - hasta) * 0.12;
            v += Math.min((meta - v) * (hasta >= 1 ? 0.012 : 0.0035) * dt, RAPIDO * dt);
            if (hasta >= 1) v = Math.min(1.06, v + dt * 0.0003);
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            ctx.clearRect(0, 0, lado, lado);
            ctx.translate(lado / 2, lado / 2);
            ctx.fillStyle = '#ffffff';
            ctx.beginPath();
            for (const p of puntos) {
                const k = suave((v - p.s) / 0.055);
                if (k > 0) { const r = self.LetraP.radio(p.f) * k * (1 + 0.35 * Math.sin(Math.PI * k)); ctx.moveTo(p.x + r, p.y); ctx.arc(p.x, p.y, r, 0, TODO); }
            }
            ctx.fill();
            // La punta del lápiz, el único rojo
            const punta = 9 * suave(v / 0.03) * suave((1.03 - v) / 0.04);
            if (punta > 0.2) { const [x, y] = self.LetraP.eje(v); ctx.fillStyle = '#e5322d'; ctx.beginPath(); ctx.arc(x * alto, y * alto, punta, 0, TODO); ctx.fill(); }
            if (v >= 1.0595) { if (++fin === 2) { avisar(); return; } }
            self.requestAnimationFrame(cuadro);
        }
        self.requestAnimationFrame(cuadro);
        return valor => { hasta = Math.max(hasta, valor); };
    };
    if (typeof document !== 'undefined') { self.DibujarCarga = crear; return; }
    let avance = null;
    self.onmessage = ({ data }) => {
        if (data.lienzo) { self.importScripts(data.letra); avance = crear(data.lienzo, data, () => self.postMessage('hecha')); }
        else if (avance) avance(data.hasta);
    };
})();
