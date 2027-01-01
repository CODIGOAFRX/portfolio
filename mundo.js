// El globo de puntos, en números: lo que comparten la carga (carga.js y carga-hilo.js), que lo dibuja con un
// lienzo 2D, y globo.js, que lo dibuja con WebGL. Tienen que dar los mismos puntos: al acabar la carga uno
// releva al otro en el mismo sitio. Si cambia la luz o el tamaño de los puntos aquí, cambia también el
// sombreador de la noche en trama.js. Necesita costas.js.
(raiz => {
    const PASO_T = Math.PI / 6, COS = Math.cos(PASO_T), SEN = Math.sin(PASO_T);
    const INCLINACION = 0.36;                   // la cámara mira el hemisferio norte
    const LUZ = [-0.46, 0.5, 0.735];            // de arriba a la izquierda
    const GRANADA = [-3.6 * Math.PI / 180, 37.18 * Math.PI / 180];
    const ROJO = '#f03a2f', GRANO = '#8e1610';  // el papel rojo y su grano
    const CI = Math.cos(INCLINACION), SI = Math.sin(INCLINACION);
    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const suave = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

    // La máscara de tierra y mar: un byte por celda (0 mar, 255 tierra)
    let mapa = null;
    function costas() {
        if (mapa) return mapa;
        const { ancho, alto, datos } = raiz.Costas, bin = atob(datos);
        mapa = new Uint8Array(ancho * alto);
        for (let j = 0, k = 0; j < alto; j++) for (let i = 0, v = 0; i < ancho; v ^= 255) {
            let n = 0, d = 0, b;
            do { b = bin.charCodeAt(k++); n |= (b & 127) << d; d += 7; } while (b & 128);
            if (v) mapa.fill(255, j * ancho + i, j * ancho + i + n);
            i += n;
        }
        return mapa;
    }
    // La misma muestra que saca la gráfica: la mitad de resolución, interpolada
    let media = null;
    function tierra(u, v) {
        const { ancho, alto } = raiz.Costas, w = ancho / 2, h = alto / 2;
        if (!media) {
            const m = costas();
            media = new Float32Array(w * h);
            for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const a = 2 * j * ancho + 2 * i; media[j * w + i] = (m[a] + m[a + 1] + m[a + ancho] + m[a + ancho + 1]) / 1020; }
        }
        const x = u * w - 0.5, y = clamp(v * h - 0.5, 0, h - 1), i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j;
        const a = ((i % w) + w) % w, b = (a + 1) % w, j2 = Math.min(h - 1, j + 1);
        return (media[j * w + a] * (1 - fx) + media[j * w + b] * fx) * (1 - fy) + (media[j2 * w + a] * (1 - fx) + media[j2 * w + b] * fx) * fy;
    }

    raiz.Mundo = {
        COS, SEN, INCLINACION, LUZ, ROJO, GRANO, costas,
        VUELTA: 0.55,                           // radianes por segundo mientras carga
        // En pantallas muy grandes los puntos crecen: así nunca hay más de los que se mueven con soltura
        paso: (ancho, alto = raiz.innerHeight || 900) => (ancho <= 900 ? 6.5 : Math.max(9, Math.sqrt(ancho * alto / 24000))),
        // Los sitios de la trama alrededor del centro de la pantalla, los mismos para la carga y para la página
        reticula(ancho, alto, paso, poner) {
            const n = Math.ceil((ancho + alto) * 0.72 / paso) + 4, mx = ancho / 2 + 30, my = alto / 2 + 30;
            for (let j = -n; j < n; j++) for (let i = -n; i < n; i++) {
                const gx = (i + 0.5) * paso, gy = (j + 0.5) * paso, x = gx * COS - gy * SEN, y = gx * SEN + gy * COS;
                if (x > -mx && x < mx && y > -my && y < my) poner(x, y);
            }
        },
        // Tamaño del globo en la carga: pequeño, para que después crezca
        radio: (ancho, alto) => Math.round(Math.min(alto * 0.19, ancho * 0.3)),
        // Altura del líquido que lo llena, desde el centro (v de 0 a 1)
        nivel: (r, v) => (v >= 1 ? -1000 : r + 40 - (2 * r + 90) * v),
        // Dónde cae Granada (relativo al centro, en radios) y cuánto mira hacia nosotros
        granada(giro) {
            const lon = GRANADA[0] + giro, cl = Math.cos(GRANADA[1]), y = Math.sin(GRANADA[1]), z = cl * Math.cos(lon);
            return { x: cl * Math.sin(lon), y: -(y * CI - z * SI), z: y * SI + z * CI };
        },
        // Dibuja el globo con el origen del lienzo en su centro. Cada punto es del gris que le toca: se agrupan
        // en unos pocos trazos, de más oscuro a más claro, para que donde se pisan mande el más claro.
        // En tinta (la carga) va en negro sobre el papel rojo: los más pequeños son del color del grano
        dibujar(ctx, { r, paso, giro, nivel = -1000, tiempo = 0, halo = 0.55, tonos: TONOS = 14, tinta = false }) {
            const n = Math.ceil(r * 1.9 / paso), trazos = Array.from({ length: TONOS + 1 }, () => new Path2D());
            for (let j = -n; j < n; j++) for (let i = -n; i < n; i++) {
                const gx = (i + 0.5) * paso, gy = (j + 0.5) * paso, x = gx * COS - gy * SEN, y = gx * SEN + gy * COS;
                const qx = x / r, qy = y / r, d = Math.hypot(qx, qy);
                if (d > (tinta ? 1 : 1.85)) continue;
                let f = 0, gris = 0.2;
                const fuera = halo * Math.exp(-(Math.max(d, 1) - 1) * 3.4) * 0.34;
                if (d < 1) {
                    const nx = qx, ny = -qy, nz = Math.sqrt(1 - d * d), sy = ny * CI + nz * SI, sz = nz * CI - ny * SI;
                    const u = (Math.atan2(nx, sz) - giro) / (Math.PI * 2) + 0.5, v = Math.asin(clamp(sy, -1, 1)) / Math.PI + 0.5;
                    const t = suave(0.3, 0.72, tierra(u, v)), luz = suave(-0.12, 0.96, nx * LUZ[0] + ny * LUZ[1] + nz * LUZ[2]);
                    const canto = Math.pow(1 - nz, 2.4) * luz, mar = 0.035 + 0.085 * luz + 0.22 * canto;
                    f = mar + (0.1 + 0.86 * luz - mar) * t;
                    gris = 0.34 + 0.3 * canto; gris += (0.36 + 0.64 * luz - gris) * t;
                    const bajo = y - nivel - Math.sin(x * 0.021 + tiempo * 1.3) * 7 - Math.sin(x * 0.009 - tiempo * 0.8) * 9;
                    const lleno = suave(-9, 9, bajo), espuma = nivel > -900 ? lleno * (1 - suave(0, 64, bajo)) : 0;
                    const hueco = tinta ? 0.03 + 0.4 * Math.pow(1 - nz, 3) : 0.022;     // vacío, en tinta se ve su canto
                    f = hueco + (f - hueco) * lleno + espuma * 0.42;
                    gris += (1 - gris) * espuma;
                }
                if (!tinta && (d >= 1 || fuera * 0.2 > f * gris)) { f = fuera; gris = 0.2; }
                if (f < 0.004) continue;
                const R = paso * 0.76 * Math.sqrt(Math.min(1, f)), p = trazos[Math.round((tinta ? suave(0.1, 0.24, R / paso) : gris) * TONOS)];
                p.moveTo(x + R, y); p.arc(x, y, R, 0, Math.PI * 2);
            }
            trazos.forEach((p, k) => {
                const c = k / TONOS, v = n => Math.round(tinta ? n * (1 - c) : c * 255);
                ctx.fillStyle = `rgb(${v(142)},${v(22)},${v(16)})`;
                ctx.fill(p);
            });
        },
    };
})(self);
