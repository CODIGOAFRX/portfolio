// La P de Pedro, el logo de la carga: un solo trazo (sube por el palo, da la vuelta a la barriga y vuelve)
// sobre la misma trama de puntos del fondo de la portada. La usan el hilo que dibuja la carga
// (carga-hilo.js) y puntos.js, que la recibe punto por punto para convertirla en el fondo.
(raiz => {
    const PASO = 13, COS = Math.cos(Math.PI / 6), SEN = Math.sin(Math.PI / 6);   // los de puntos.js
    // Eje del trazo, en alturas de letra y con el origen en el centro
    const X = -0.23, ARRIBA = -0.395, ABAJO = -0.005, CX = 0.07, R = (ABAJO - ARRIBA) / 2, CY = ARRIBA + R, GROSOR = 0.108;
    const palo = 0.395 + 0.395, recta = CX - X, curva = Math.PI * R, LARGO = palo + recta * 2 + curva;
    const recorta = (x, a, b) => Math.min(b, Math.max(a, x));

    // Sitio del eje a una fracción s del trazo
    const eje = s => {
        let q = recorta(s, 0, 1) * LARGO;
        if (q < palo) return [X, 0.395 - q];
        if ((q -= palo) < recta) return [X + q, ARRIBA];
        if ((q -= recta) < curva) { const a = -Math.PI / 2 + q / R; return [CX + Math.cos(a) * R, CY + Math.sin(a) * R]; }
        return [CX - (q - curva), ABAJO];
    };
    // Para un punto de la pantalla (relativo al centro): cuánto lo llena la letra (0-1) y a qué altura del trazo cae
    const mirar = (px, py, alto) => {
        const x = px / alto, y = py / alto;
        let d = Infinity, s = 0;
        const prueba = (dist, q) => { if (dist < d) { d = dist; s = q; } };
        const yp = recorta(y, ARRIBA, 0.395); prueba(Math.hypot(x - X, y - yp), 0.395 - yp);
        const x1 = recorta(x, X, CX); prueba(Math.hypot(x - x1, y - ARRIBA), palo + x1 - X);
        if (x > CX) { const a = Math.atan2(y - CY, x - CX); prueba(Math.abs(Math.hypot(x - CX, y - CY) - R), palo + recta + (a + Math.PI / 2) * R); }
        prueba(Math.hypot(x - x1, y - ABAJO), palo + recta + curva + CX - x1);
        const dentro = (GROSOR - d) / GROSOR;
        // Puntos gordos en el eje y más finos hacia el borde, con la luz viniendo de arriba a la derecha
        return dentro <= 0 ? { f: 0, s: 0 } : { f: recorta(0.2 + dentro * 1.15 + (x - y) * 0.22, 0.12, 0.93), s: s / LARGO };
    };
    raiz.LetraP = {
        eje, mirar,
        alto: (ancho, altoPantalla) => recorta(Math.min(altoPantalla * 0.5, ancho * 0.78), 230, 460),
        radio: f => 0.76 * Math.sqrt(Math.max(0, f - 0.012)) * PASO,
        // Los puntos de la trama que caen en la letra, ordenados según el trazo
        puntos(alto) {
            const n = Math.ceil(alto / PASO), lista = [];
            for (let j = -n; j < n; j++) for (let i = -n; i < n; i++) {
                const gx = (i + 0.5) * PASO, gy = (j + 0.5) * PASO, x = gx * COS - gy * SEN, y = gx * SEN + gy * COS;
                const { f, s } = mirar(x, y, alto);
                if (f > 0) lista.push({ x, y, f, s });
            }
            return lista.sort((a, b) => a.s - b.s);
        },
    };
})(self);
