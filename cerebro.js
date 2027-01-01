// Lo que se ve al abrirse el nombre (intro.js): un cerebro de puntos negros sobre rojo. Cada oficio enciende su
// zona y los puntos de esa zona construyen la figura que lo cuenta. Las zonas no son al azar: la vista para el
// frontend, la memoria para el backend, la asociación para la IA y la planificación para los sistemas multiagente.
// Aquí está sólo la coreografía; los dibujos y los sombreadores están en trama.js. Todo sale de la posición del
// scroll (rojo.s, en pantallas recorridas); lo único que tiene inercia es cómo mira hacia el ratón.
window.Cerebro = trama => {
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const mix = (a, b, t) => a + (b - a) * t;
    const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };
    const PI = Math.PI;
    // Por oficio: las zonas que se encienden y la postura con la que se ven bien
    const TURNOS = [
        { zonas: [5, 6], giro: PI - 1, alza: 0.12 },
        { zonas: [3, 7], giro: PI - 0.3, alza: 0.1 },
        { zonas: [2, 4], giro: PI + 0.35, alza: 0.42 },
        { zonas: [0, 1], giro: PI + 1, alza: 0.16 },
    ];
    const N = TURNOS.length;
    const estado = {
        x: 0, y: 0, r: 1, rFigura: 1, resto: 1, zona: 1, mapa: 0, figura: 0, cual: 0, pesoClaros: 0,
        giro: null, giroFigura: null, luces: new Float32Array(8).fill(1), activa: new Float32Array(8), origen: [0, 0], claros: new Float32Array(16),
    };
    let mx = 0, my = 0, vivo = true, antes = -1;

    // rojo: { s, inicio, turno, fin, claros, peso } (intro.js)
    return {
        get vivo() { return vivo; },
        poner(rojo, dt, W, vh, fijo) {
            const { s, inicio, turno, fin } = rojo, raton = trama.raton, movil = W <= 768;
            // En qué oficio está (k) y cuánto lleva de él (u)
            const k = clamp(Math.floor((s - inicio) / turno), 0, N - 1), u = (s - inicio) / turno - k;
            const lado = suave(inicio - 0.42, inicio + 0.02, s) * (1 - suave(fin, fin + 0.38, s));
            const r = movil ? Math.min(W * 0.43, vh * 0.215) : Math.min(W * 0.285, vh * 0.52);
            estado.r = r * mix(movil ? 1.08 : 1.14, 1, lado);
            estado.rFigura = r * (movil ? 0.86 : 0.92);
            estado.x = W * (movil ? 0.5 : mix(0.5, 0.685, lado));
            estado.y = vh * (movil ? mix(0.5, 0.35, lado) : mix(0.5, 0.515, lado));
            estado.mapa = lado;

            // La figura crece a mitad del turno y se recoge al final, cuando ya se enciende la zona siguiente
            const m = suave(0.27, 0.53, u) * (1 - suave(0.86, 1, u));
            estado.figura = m; estado.cual = k;
            estado.zona = 1 - suave(0.1, 0.85, m);
            estado.resto = 1 - suave(0, 0.55, m);

            // El ratón lo gira: cuanto más lejos del centro, más
            const e = fijo ? 1 : 1 - Math.exp(-dt * 4.5), tx = raton.dentro ? raton.x / W - 0.5 : 0, ty = raton.dentro ? raton.y / vh - 0.5 : 0;
            mx += (tx - mx) * e; my += (ty - my) * e;
            vivo = Math.abs(tx - mx) + Math.abs(ty - my) > 0.002 || Math.abs(s - antes) > 0.0005;
            antes = s;

            // Entre turno y turno el cerebro va de una postura a otra mientras está deshecho
            const a = TURNOS[k], sig = TURNOS[Math.min(N - 1, k + 1)], pasa = suave(0.5, 1.02, u);
            let giro = mix(a.giro, sig.giro, pasa) + clamp(u) * 0.16, alza = mix(a.alza, sig.alza, pasa);
            giro = mix(a.giro - 1.5, giro, suave(0.05, inicio + 0.05, k ? 9 : s));
            giro += suave(fin - 0.05, fin + 1.3, s) * 1.7;
            estado.giro = trama.girar(giro + mx * 0.9, alza + my * 0.5);
            estado.giroFigura = trama.girar(mix(0.62, -0.42, clamp((u - 0.25) / 0.75)) + mx * 0.9, 0.2 + (k === 3 ? 0.2 : 0) + my * 0.5);

            const luz = fijo ? 1 : 1 - Math.exp(-dt * 8);
            let ox = 0, oy = 0;
            for (let i = 0; i < 8; i++) {
                // Con la figura a medio recoger ya manda la zona siguiente
                const toca = (u > 0.93 && k < N - 1 ? sig : a).zonas.includes(i), meta = toca ? 1.15 : 0.12;
                if (Math.abs(meta - estado.luces[i]) > 0.01) vivo = true;
                estado.luces[i] += (meta - estado.luces[i]) * luz;
                estado.activa[i] = toca ? 1 : 0;
            }
            // Dónde cae en la pantalla la zona de la que salen los puntos (la cara que mira hacia aquí)
            const g = estado.giro;
            for (const i of a.zonas) {
                const [x, y, z] = trama.ZONAS[i], cara = g[8] >= 0 ? z : -z;
                ox += (g[0] * x + g[1] * y + g[2] * cara) / a.zonas.length; oy += (g[3] * x + g[4] * y + g[5] * cara) / a.zonas.length;
            }
            estado.origen[0] = estado.x + ox * estado.r; estado.origen[1] = estado.y - oy * estado.r;
            estado.claros.fill(0);
            rojo.claros.forEach((c, i) => { if (i < 4) estado.claros.set(c, i * 4); });
            estado.pesoClaros = rojo.peso;
            return estado;
        },
    };
};
