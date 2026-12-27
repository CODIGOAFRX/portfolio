// Escenas con scroll de la portada (la intro vive en intro.js y el hilo de «Lo que sé, conectado» en hilo.js):
//  - Trayectoria: Formación entra por la izquierda y Experiencia por la derecha hasta
//    juntarse. En escritorio la sección se queda fija mientras ocurre y un buen tramo
//    después, así la inercia del scroll no se la salta.
//  - Proyectos: una línea roja cruza el título de «En producción» y la cabecera se abre por
//    ahí en dos hojas; debajo esperan los proyectos. Al subir, las hojas se cierran.
//  - Tecnologías: amanece en el globo de la página y cada categoría es una órbita.
// Sin JS o con movimiento reducido todo queda como una página normal.
(() => {
    // La Trilogía AF · estado de progreso (nodos hexagonales, swipe móvil y saltos por clic/hash)
    const trilogia = document.querySelector('[data-trilogia]');
    let setTriProgress = null;
    let jumpToTriCard = null;
    let syncTriHash = null;
    if (trilogia) {
        const viewport = trilogia.querySelector('[data-tri-viewport]');
        const cards = [...trilogia.querySelectorAll('[data-tri-card]')];
        const nodes = [...trilogia.querySelectorAll('[data-tri-go]')];
        const numEl = trilogia.querySelector('[data-tri-num]');
        let activeIdx = -1;

        setTriProgress = (p) => {
            const clamped = Math.min(1, Math.max(0, p));
            trilogia.style.setProperty('--tri-p', clamped.toFixed(4));
            const idx = Math.min(cards.length - 1, Math.round(clamped * (cards.length - 1)));
            if (idx === activeIdx) return;
            activeIdx = idx;
            if (numEl) numEl.textContent = String(idx + 1).padStart(2, '0');
            nodes.forEach((btn, i) => {
                btn.classList.toggle('is-active', i === idx);
                btn.classList.toggle('is-passed', i < idx);
                if (i === idx) btn.setAttribute('aria-current', 'step');
                else btn.removeAttribute('aria-current');
            });
        };
        setTriProgress(0);

        // En móvil (<= 900px) el carrusel es swipe nativo: sincroniza el indicador al deslizar
        if (viewport) {
            viewport.addEventListener('scroll', () => {
                if (window.innerWidth > 900) return;
                const maxScroll = Math.max(1, viewport.scrollWidth - viewport.clientWidth);
                setTriProgress(viewport.scrollLeft / maxScroll);
            }, { passive: true });
        }

        const triAbsoluteTop = () => {
            const prod = document.getElementById('production');
            const spacer = prod && prod.classList.contains('portal-on') && !prod.classList.contains('portal-done')
                ? prod.querySelector('.portal-spacer')
                : null;
            return trilogia.getBoundingClientRect().top + window.scrollY + (spacer ? spacer.offsetHeight : 0);
        };

        jumpToTriCard = (idx, smoothScroll = true) => {
            const card = cards[idx];
            if (!card) return;
            const behavior = smoothScroll && !window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'auto';
            if (trilogia.classList.contains('tri-sticky') && window.innerWidth > 900) {
                const top = triAbsoluteTop();
                const travel = Math.max(0, trilogia.offsetHeight - window.innerHeight);
                const frac = cards.length > 1 ? idx / (cards.length - 1) : 0;
                window.scrollTo({ top: Math.round(top + travel * frac), behavior });
            } else if (viewport && window.innerWidth <= 900) {
                const rectTop = triAbsoluteTop() - 72;
                window.scrollTo({ top: Math.max(0, Math.round(rectTop)), behavior });
                viewport.scrollTo({ left: card.offsetLeft, behavior });
            } else {
                card.scrollIntoView({ behavior, block: 'center' });
            }
        };

        nodes.forEach((btn, i) => btn.addEventListener('click', () => jumpToTriCard(i, true)));

        // Compatibilidad con enlaces del navbar y de vuelta (#trilogia-af, #bookaf, #sagaaf, #payaf)
        const HASH_MAP = { '#trilogia-af': 0, '#bookaf': 0, '#sagaaf': 1, '#payaf': 2 };
        document.addEventListener('click', (e) => {
            const link = e.target.closest && e.target.closest('a[href^="#"]');
            if (!link) return;
            const idx = HASH_MAP[link.getAttribute('href')];
            if (idx === undefined) return;
            e.preventDefault();
            e.stopImmediatePropagation();
            jumpToTriCard(idx, true);
        }, true);
        syncTriHash = () => {
            const idx = HASH_MAP[window.location.hash];
            if (idx !== undefined) requestAnimationFrame(() => jumpToTriCard(idx, false));
        };
        window.addEventListener('hashchange', syncTriHash);
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        if (syncTriHash) window.addEventListener('load', syncTriHash, { once: true });
        return;
    }

    const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
    const mix = (a, b, t) => a + (b - a) * t;
    const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

    // ---------- Trayectoria ----------
    function timelineScene(section) {
        const header = section.querySelector('.timeline-header');
        const grid = section.querySelector('.timeline-grid');
        const cols = [...section.querySelectorAll('.timeline-col')];
        if (!header || !grid || !cols.length) return null;
        section.classList.add('tl-scene');
        let pin = false;
        let current = 0;

        const setVars = (el, c) => {
            el.style.setProperty('--tl-c', c.toFixed(4));
            el.style.setProperty('--tl-o', clamp(c * 1.8).toFixed(3));
        };

        const measure = () => {
            section.classList.remove('tl-pin');
            const height = grid.getBoundingClientRect().bottom - header.getBoundingClientRect().top;
            // Fijarla sólo si cabe entera en pantalla (escritorio con las columnas lado a lado)
            pin = window.innerWidth > 1024 && height <= window.innerHeight * 0.9;
            section.classList.toggle('tl-pin', pin);
            cols.forEach(col => { col.style.removeProperty('--tl-c'); col.style.removeProperty('--tl-o'); col.shown = undefined; });
            section.style.removeProperty('--tl-c');
            section.style.removeProperty('--tl-o');
            section.style.removeProperty('--tl-h');
            current = -1;
        };

        const update = () => {
            const vh = window.innerHeight;
            if (pin) {
                // s = 0 cuando la sección asoma por abajo, 1 cuando queda fija
                const s = (vh - section.getBoundingClientRect().top) / vh;
                const target = smooth(0.25, 1.0, s);
                current = current < 0 ? target : current + (target - current) * 0.2;
                if (Math.abs(target - current) < 0.001) current = target;
                setVars(section, current);
                section.style.setProperty('--tl-h', smooth(0.55, 1, current).toFixed(3));
                return current !== target;
            }
            // Columnas apiladas: cada una entra cuando llega a la pantalla
            const headerOn = header.getBoundingClientRect().top < vh * 0.9;
            section.style.setProperty('--tl-h', headerOn ? '1' : '0');
            cols.forEach(col => {
                const on = col.getBoundingClientRect().top < vh * 0.85;
                if (on !== col.shown) { col.shown = on; setVars(col, on ? 1 : 0); }
            });
            return false;
        };

        measure();
        return { measure, update };
    }

    // ---------- Portal de proyectos: el corte ----------
    // La cabecera de «En producción» ocupa la pantalla como una hoja. Una línea roja subraya
    // la última línea del título y la hoja se abre por ahí: la mitad de arriba
    // sube, la de abajo baja y cada una se lleva su filo rojo. Debajo esperan los proyectos,
    // fijos. Es el gesto de la intro (el nombre que se abre), aquí en horizontal y sin zoom.
    function portalScene(section) {
        const scene = section.querySelector('.portal-scene');
        const overlay = section.querySelector('.portal-overlay');
        const alta = section.querySelector('.portal-zoom');
        const cases = section.querySelector('.portal-cases');
        const spacer = section.querySelector('.portal-spacer');
        const h2 = section.querySelector('.production-heading h2');
        if (!scene || !overlay || !alta || !cases || !spacer || !h2) return null;
        section.classList.add('portal-on');

        // La hoja de abajo es una copia de la cabecera, sólo para la vista
        const baja = alta.cloneNode(true);
        baja.setAttribute('aria-hidden', 'true');
        baja.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
        alta.classList.add('portal-hoja-alta');
        baja.classList.add('portal-hoja-baja');
        overlay.appendChild(baja);
        const filos = [alta, baja].map(() => {
            const filo = document.createElement('span');
            filo.className = 'portal-filo';
            filo.setAttribute('aria-hidden', 'true');
            overlay.appendChild(filo);
            return filo;
        });

        let cut = 0, vh = 0, spacerH = 0;
        let current = -1;
        let drawnAt = -2;

        const measure = () => {
            const wasDone = section.classList.contains('portal-done');
            section.classList.remove('portal-done');
            alta.style.transform = baja.style.transform = cases.style.transform = '';
            spacerH = spacer.offsetHeight || Math.round(window.innerHeight * 1.15);
            const zr = overlay.getBoundingClientRect(), hr = h2.getBoundingClientRect();
            // Línea base de la última línea del título, medida con un marcador sin tamaño
            const marca = document.createElement('span');
            marca.style.cssText = 'display:inline-block;width:0;height:0;vertical-align:baseline';
            h2.appendChild(marca);
            const base = marca.getBoundingClientRect().top;
            marca.remove();
            vh = zr.height;
            // El corte va justo bajo el texto: la línea roja lo subraya antes de abrirlo
            cut = Math.round((base || hr.bottom) - zr.top + parseFloat(getComputedStyle(h2).fontSize) * 0.09);
            overlay.style.setProperty('--corte', `${cut}px`);
            if (wasDone) section.classList.add('portal-done');
            drawnAt = -2;
            current = -1;
        };

        const draw = p => {
            // Primero la línea cruza la hoja; después las dos mitades se separan
            const linea = smooth(0, 0.2, p);
            const t = clamp((p - 0.16) / 0.84);
            const o = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
            const up = -o * (cut + 2), down = o * (vh - cut + 2);
            alta.style.transform = `translate3d(0,${up.toFixed(1)}px,0)`;
            baja.style.transform = `translate3d(0,${down.toFixed(1)}px,0)`;
            filos[0].style.transform = `translate3d(0,${up.toFixed(1)}px,0) scaleX(${linea.toFixed(4)})`;
            filos[1].style.transform = `translate3d(0,${down.toFixed(1)}px,0) scaleX(${linea.toFixed(4)})`;
            cases.style.transform = p > 0 && p < 1 ? `scale(${(1 + 0.04 * (1 - o)).toFixed(4)})` : '';
            section.classList.toggle('portal-done', p >= 0.999);
        };

        const update = () => {
            if (!vh || !spacerH) return false;
            const r = scene.getBoundingClientRect();
            const target = clamp(-r.top / spacerH);
            current = current < 0 ? target : current + (target - current) * 0.25;
            // Fuera del tramo fijo no se arrastra el suavizado: la escena ya se mueve con la página
            if (Math.abs(target - current) < 0.0005 || target <= 0 || target >= 1) current = target;
            if (current !== drawnAt) { draw(current); drawnAt = current; }
            return current !== target;
        };

        measure();
        return { measure, update };
    }

    // ---------- Tecnologías: amanecer sobre el globo y órbitas ----------
    // Toma prestado el globo de fondo de la página (script.js) en el punto exacto en el que
    // está, lo trae al centro, amanece en él como las fases de la luna y su luz tiñe la
    // pantalla de blanco. Después cada categoría es una órbita con sus tecnologías como
    // satélites, y el scroll las activa una a una. Al final devuelve el globo a su sitio.
    function orbitScene(section) {
        const G = window.WireGlobe;
        const shell = document.querySelector('.page-globe');
        const stage = section.querySelector('.orbit-stage');
        const panel = stage && stage.querySelector('.content-wrapper');
        const rows = [...section.querySelectorAll('.tech-blueprint-row')];
        if (!G || !shell || !stage || !panel || rows.length < 2) return null;

        // Tecnologías de cada categoría, tal y como están en la lista (sin la frase tras el <br>)
        const cats = rows.map(row => {
            const data = row.querySelector('.tech-blueprint-data');
            const tmp = document.createElement('span');
            tmp.innerHTML = data ? data.innerHTML.split(/<br\s*\/?>/i)[0] : '';
            return { row, techs: tmp.textContent.split('·').map(t => t.replace(/\s+/g, ' ').trim()).filter(Boolean) };
        });
        const N = cats.length;
        // Órbitas: radio (en radios del globo), inclinación y nodo en grados, sentido de giro
        const INCL = [68, 16, 52, 30, 78, 22, 60];
        const NODE = [12, 140, 255, 62, 200, 320, 108];
        const orbits = cats.map((cat, k) => ({
            rho: 1.34 + k * 0.125,
            incl: INCL[k % INCL.length] * Math.PI / 180,
            node: NODE[k % NODE.length] * Math.PI / 180,
            dir: k % 2 ? -1 : 1,
            phase: k * 0.9,
            techs: cat.techs,
        }));

        section.classList.add('orbit-on');

        // Controles: que se entienda que esto avanza con el scroll y que se pueda saltar de una
        // categoría a otra con botones o pulsando la propia categoría
        const goTo = i => {
            const r = section.getBoundingClientRect();
            const p = 0.21 + ((clamp(i, 0, N - 1) + 0.5) / N) * 0.64;
            window.scrollTo({ top: window.scrollY + r.top + p * (r.height - vh), behavior: 'smooth' });
        };
        const label = panel.querySelector('.section-label');
        const head = document.createElement('div');
        head.className = 'orbit-head';
        label.replaceWith(head);
        const nav = document.createElement('div');
        nav.className = 'orbit-nav';
        const button = (text, aria, onClick) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 'orbit-btn';
            b.textContent = text;
            b.setAttribute('aria-label', aria);
            b.addEventListener('click', onClick);
            return b;
        };
        const prev = button('↑', 'Categoría anterior', () => goTo(active - 1));
        const next = button('↓', 'Categoría siguiente', () => goTo(active + 1));
        const count = document.createElement('span');
        count.className = 'orbit-count';
        count.setAttribute('aria-live', 'polite');
        nav.append(count, prev, next);
        head.append(label, nav);
        const progress = document.createElement('div');
        progress.className = 'orbit-progress';
        progress.setAttribute('aria-hidden', 'true');
        const ticks = cats.map(() => progress.appendChild(document.createElement('i')));
        const hint = document.createElement('p');
        hint.className = 'orbit-hint';
        hint.textContent = 'Desliza o elige una categoría';
        const foot = document.createElement('div');
        foot.className = 'orbit-foot';
        foot.append(progress, hint);
        panel.querySelector('.tech-grid-blueprint').after(foot);
        cats.forEach((cat, i) => {
            const old = cat.row.querySelector('.tech-blueprint-label');
            const b = document.createElement('button');
            b.type = 'button';
            b.className = old.className;
            b.textContent = old.textContent;
            b.setAttribute('aria-expanded', 'false');
            b.addEventListener('click', () => goTo(i));
            old.replaceWith(b);
            cat.button = b;
        });

        const canvas = document.createElement('canvas');
        canvas.className = 'orbit-canvas';
        canvas.setAttribute('aria-hidden', 'true');
        stage.insertBefore(canvas, panel);
        const ctx = canvas.getContext('2d');
        // El globo se pinta aparte y se compone con su opacidad, igual que el globo de fondo
        const layer = document.createElement('canvas');
        const lctx = layer.getContext('2d');

        let vw = 0, vh = 0, dpr = 1;
        let current = -1;
        let active = -1;
        let edge = '';
        const start = performance.now();

        const measure = () => {
            vw = stage.clientWidth;
            vh = stage.clientHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width = layer.width = Math.round(vw * dpr);
            canvas.height = layer.height = Math.round(vh * dpr);
            current = -1;
            edge = '';
        };

        // Punto de una órbita: círculo inclinado alrededor del globo, visto con la misma
        // inclinación de cámara que el globo. z > 0 queda delante del globo.
        const orbitPoint = (o, theta, cx, cy, R) => {
            const x = o.rho * Math.cos(theta), z = o.rho * Math.sin(theta);
            const y1 = -z * Math.sin(o.incl), z1 = z * Math.cos(o.incl);
            const x2 = x * Math.cos(o.node) + z1 * Math.sin(o.node);
            const z2 = -x * Math.sin(o.node) + z1 * Math.cos(o.node);
            const ty = y1 * Math.cos(G.tilt) - z2 * Math.sin(G.tilt);
            const tz = y1 * Math.sin(G.tilt) + z2 * Math.cos(G.tilt);
            return { x: cx + x2 * R, y: cy - ty * R, z: tz };
        };

        // Parte iluminada del disco, como las fases de la luna: f = 0 nueva, 1 llena
        const litPath = (c, x, y, r, f) => {
            c.beginPath();
            if (f >= 0.999) { c.arc(x, y, r, 0, Math.PI * 2); return; }
            c.moveTo(x, y - r);
            c.arc(x, y, r, -Math.PI / 2, Math.PI / 2, false);
            c.ellipse(x, y, Math.max(r * Math.abs(Math.cos(Math.PI * f)), 0.01), r, 0, Math.PI / 2, -Math.PI / 2, f < 0.5);
            c.closePath();
        };

        const fill = color => {
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.fillStyle = color;
            ctx.fillRect(0, 0, canvas.width, canvas.height);
        };

        const draw = p => {
            const l = G.live;
            if (!l || !l.size) return;
            const mobile = vw <= 768;
            // El globo tal y como está en el fondo de la página, y su sitio en la escena
            const live = { x: l.x, y: l.y, r: 0.445 * l.size * l.scale, line: l.scale, opacity: l.opacity };
            const R = mobile ? Math.min(vw * 0.2, vh * 0.12) : Math.min(vh * 0.2, vw * 0.13);
            const home = { x: vw * (mobile ? 0.5 : 0.68), y: vh * (mobile ? 0.3 : 0.5), r: R };

            const enter = smooth(0, 0.07, p);
            // La salida termina antes del final del tramo fijo: al soltarse ya no queda nada por hacer
            const exit = smooth(0.9, 0.98, p);
            const lit = smooth(0.065, 0.135, p);
            const flood = smooth(0.115, 0.2, p);
            const k = enter * (1 - exit);
            const gx = mix(live.x, home.x, k), gy = mix(live.y, home.y, k), gr = mix(live.r, home.r, k);
            const line = mix(live.line, 1, k);
            const opacity = mix(live.opacity, 1, k);
            const rotation = l.rotation + Math.sin(Math.PI * p) * 0.9;

            // Fondo: noche y la luz del globo derramándose hasta cubrir la pantalla
            fill('#111111');
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            if (lit > 0 && flood < 1) {
                const halo = ctx.createRadialGradient(gx, gy, gr * 0.9, gx, gy, gr * 2.4);
                halo.addColorStop(0, `rgba(255, 255, 255, ${0.22 * lit})`);
                halo.addColorStop(1, 'rgba(255, 255, 255, 0)');
                ctx.fillStyle = halo;
                ctx.fillRect(0, 0, vw, vh);
            }
            if (flood > 0) {
                const far = Math.hypot(Math.max(gx, vw - gx), Math.max(gy, vh - gy));
                const inner = gr + (far * 1.05 - gr) * flood;
                const feather = gr * 1.6 * (1 - flood) + 1;
                const light = ctx.createRadialGradient(gx, gy, 0, gx, gy, inner + feather);
                light.addColorStop(0, '#ffffff');
                light.addColorStop(inner / (inner + feather), '#ffffff');
                light.addColorStop(1, 'rgba(255, 255, 255, 0)');
                ctx.fillStyle = light;
                ctx.fillRect(0, 0, vw, vh);
            }

            // Órbitas: se trazan tras el amanecer y se activan una por categoría
            const orbitsIn = smooth(0.15, 0.26, p) * (1 - exit);
            const cp = (p - 0.21) / 0.64 * N;
            const finale = smooth(0.85, 0.89, p);
            const spin = p * Math.PI * 1.2 + (performance.now() - start) / 1000 * 0.05;
            const segs = 120;
            const strokes = [];
            orbits.forEach((o, i) => {
                const drawn = smooth(i / N * 0.5, i / N * 0.5 + 0.5, orbitsIn);
                if (drawn <= 0) return;
                const emph = Math.max(smooth(i - 0.12, i + 0.12, cp) * (1 - smooth(i + 0.88, i + 1.12, cp)), 0.55 * finale);
                const pts = [];
                const n = Math.max(2, Math.round(segs * drawn));
                for (let s = 0; s <= n; s++) pts.push(orbitPoint(o, o.phase + (s / segs) * Math.PI * 2, gx, gy, gr));
                strokes.push({ o, pts, emph, drawn });
            });
            const strokeOrbits = front => {
                for (const { pts, emph, drawn } of strokes) {
                    ctx.lineWidth = 1 + 0.6 * emph;
                    const alpha = (0.14 + 0.76 * emph) * (front ? 1 : 0.45) * Math.min(1, drawn * 1.5);
                    ctx.strokeStyle = `rgba(17, 17, 17, ${alpha.toFixed(3)})`;
                    ctx.beginPath();
                    for (let s = 1, seguido = false; s < pts.length; s++) {
                        const a = pts[s - 1], b = pts[s];
                        if ((a.z + b.z >= 0) !== front) { seguido = false; continue; }
                        if (!seguido) ctx.moveTo(a.x, a.y);
                        ctx.lineTo(b.x, b.y);
                        seguido = true;
                    }
                    ctx.stroke();
                }
            };
            strokeOrbits(false);

            // Globo: cara nocturna con las líneas claras y cara de día con las oscuras
            lctx.setTransform(1, 0, 0, 1, 0, 0);
            lctx.clearRect(0, 0, layer.width, layer.height);
            lctx.setTransform(dpr, 0, 0, dpr, 0, 0);
            const opts = { centerX: gx, centerY: gy, radius: gr, rotation, lineScale: line };
            if (lit < 1) G.draw(lctx, { ...opts, theme: 1 });
            if (lit > 0) {
                lctx.save();
                litPath(lctx, gx, gy, gr, lit);
                lctx.clip();
                lctx.fillStyle = `rgba(255, 255, 255, ${1 - exit})`;
                lctx.fillRect(gx - gr - 2, gy - gr - 2, gr * 2 + 4, gr * 2 + 4);
                G.draw(lctx, { ...opts, theme: mix(0, l.theme, exit) });
                lctx.restore();
            }
            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.globalAlpha = opacity;
            // Sólo el trozo del globo, no la pantalla entera
            const lado = Math.ceil((gr + 4) * 2 * dpr), lx = Math.floor((gx - gr - 4) * dpr), ly = Math.floor((gy - gr - 4) * dpr);
            ctx.drawImage(layer, lx, ly, lado, lado, lx, ly, lado, lado);
            ctx.globalAlpha = 1;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            strokeOrbits(true);

            // Satélites: las tecnologías de cada órbita; la activa lleva sus nombres
            const fontSize = mobile ? 10.5 : 12;
            ctx.font = `${fontSize}px "Courier New", Courier, monospace`;
            ctx.textBaseline = 'middle';
            for (const { o, emph, drawn } of strokes) {
                const count = o.techs.length;
                o.techs.forEach((tech, j) => {
                    const theta = o.phase + o.dir * spin + (j / count) * Math.PI * 2;
                    const around = (((theta - o.phase) % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
                    if (around > drawn * Math.PI * 2) return; // la órbita aún no ha llegado ahí
                    const pt = orbitPoint(o, theta, gx, gy, gr);
                    // Detrás del globo y dentro de su disco: tapado por la esfera
                    if (pt.z < 0 && Math.hypot(pt.x - gx, pt.y - gy) < gr * 1.02) return;
                    const depth = pt.z >= 0 ? 1 : 0.4;
                    const lead = j === 0 && emph > 0.5;
                    const alpha = (0.25 + 0.75 * emph) * depth * Math.min(1, drawn * 1.5);
                    ctx.fillStyle = lead ? `rgba(229, 50, 45, ${alpha.toFixed(3)})` : `rgba(17, 17, 17, ${alpha.toFixed(3)})`;
                    ctx.beginPath();
                    ctx.arc(pt.x, pt.y, 1.8 + 1.6 * emph, 0, Math.PI * 2);
                    ctx.fill();
                    const labelAlpha = emph * (1 - finale) * depth;
                    if (labelAlpha > 0.02) {
                        const dx = pt.x - gx, dy = pt.y - gy, d = Math.hypot(dx, dy) || 1;
                        // Hacia fuera del globo; si no cabe en pantalla, al otro lado del satélite
                        const width = ctx.measureText(tech).width;
                        let right = dx >= 0;
                        if (right && pt.x + 13 + width > vw - 6) right = false;
                        else if (!right && pt.x - 13 - width < 6) right = true;
                        ctx.textAlign = right ? 'left' : 'right';
                        ctx.fillStyle = `rgba(17, 17, 17, ${labelAlpha.toFixed(3)})`;
                        ctx.fillText(tech, pt.x + (right ? 9 : -9), pt.y + (dy / d) * 6);
                    }
                });
            }

            // Panel de la izquierda: la categoría activa se despliega
            const panelIn = smooth(0.18, 0.23, p) * (1 - smooth(0.88, 0.92, p));
            stage.style.setProperty('--orbit-panel', panelIn.toFixed(3));
            // Sólo se puede pulsar cuando el panel se ve
            section.classList.toggle('orbit-interactive', panelIn > 0.6);
            const idx = clamp(Math.floor(cp), 0, N - 1);
            if (idx !== active) {
                active = idx;
                cats.forEach((cat, i) => {
                    cat.row.classList.toggle('is-active', i === idx);
                    cat.button.setAttribute('aria-expanded', String(i === idx));
                });
                ticks.forEach((tick, i) => tick.classList.toggle('is-on', i <= idx));
                count.textContent = `${String(idx + 1).padStart(2, '0')} / ${String(N).padStart(2, '0')}`;
                prev.disabled = idx === 0;
                next.disabled = idx === N - 1;
            }
        };

        const update = () => {
            const r = section.getBoundingClientRect();
            const target = clamp(-r.top / Math.max(1, r.height - vh));
            current = current < 0 ? target : current + (target - current) * 0.2;
            // Fuera del tramo fijo el escenario ya se mueve con la página: si el globo siguiera
            // dibujándose en él subiría con la sección y luego saltaría a su sitio. Se devuelve ya.
            if (Math.abs(target - current) < 0.0005 || target <= 0 || target >= 1) current = target;
            const inside = current > 0 && current < 1;
            shell.classList.toggle('is-borrowed', inside);
            // Mientras dura la noche el globo de fondo debe seguir en su tema oscuro (script.js)
            section.dataset.night = current < 0.12 ? '1' : '';
            if (inside) {
                draw(current);
                edge = '';
            } else if (current >= 1 && edge !== 'end') {
                // Ya de día: el globo vuelve a ser el de fondo
                fill('#ffffff');
                stage.style.setProperty('--orbit-panel', '0');
                section.classList.remove('orbit-interactive');
                edge = 'end';
            } else if (current <= 0 && edge !== 'start') {
                fill('#111111');
                stage.style.setProperty('--orbit-panel', '0');
                section.classList.remove('orbit-interactive');
                edge = 'start';
            }
            // Mientras está fijada se redibuja siempre: el globo sigue girando solo
            return inside || current !== target;
        };

        measure();
        return { measure, update };
    }

    // ---------- bucle común ----------
    // Bóveda: el cielo de la lámina gira alrededor de la Polar mientras la lámina cruza la pantalla,
    // como en la app, donde girar el cielo es mover las horas. El portal mueve su contenido con
    // transform, así que hace falta la posición real en pantalla: una animación de scroll de CSS
    // no la ve.
    function bovedaScene(figure) {
        const sky = figure.querySelector('.boveda-cielo');
        let last = Infinity;
        return {
            measure() {},
            update() {
                const r = figure.getBoundingClientRect();
                const vh = window.innerHeight;
                const p = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
                // Visto desde abajo, el cielo boreal gira en sentido antihorario: al bajar, pasan las horas.
                const deg = 22 - 44 * p;
                if (Math.abs(deg - last) > 0.01) {
                    sky.style.transform = `rotate(${deg.toFixed(2)}deg)`;
                    last = deg;
                }
                return false;
            },
        };
    }

    // Avance de un elemento que cruza la pantalla: 0 cuando asoma por abajo, 1 cuando se va por arriba
    const crossing = el => {
        const r = el.getBoundingClientRect();
        const vh = window.innerHeight;
        return Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
    };
    const settle = x => 1 - (1 - Math.min(1, Math.max(0, x))) ** 4;

    // Alhambra: el scroll mueve el sol, de la primera luz al día, mientras la escena está fija
    function alhambraScene(card) {
        const days = card.querySelectorAll('.alhambra-dia');
        const title = card.querySelector('.alhambra-titulo');
        let last = -1;
        return {
            measure() {},
            update() {
                const r = card.getBoundingClientRect();
                // En móvil la escena es más alta que la pantalla y se queda fija. En escritorio comparte fila con
                // Palimpsesto, y el sol avanza mientras la pareja cruza la pantalla.
                const fija = r.height > window.innerHeight * 1.5;
                const p = fija ? Math.min(1, Math.max(0, -r.top / (r.height - window.innerHeight))) : smooth(0.22, 0.62, crossing(card));
                if (Math.abs(p - last) < 0.002) return false;
                last = p;
                const light = p * p * (3 - 2 * p);
                days.forEach(d => { d.style.opacity = light.toFixed(3); });
                title.style.transform = `translate3d(-50%, ${(-p * 9).toFixed(2)}%, 0)`;
                return false;
            },
        };
    }

    // Palimpsesto: la cortina pasa de 1956 a hoy mientras el mapa cruza la pantalla, como la que se
    // arrastra en la app
    function cortinaScene(maps) {
        let last = -1;
        return {
            measure() {},
            update() {
                const cut = 86 - 72 * smooth(0.15, 0.75, crossing(maps));
                if (Math.abs(cut - last) > 0.05) {
                    maps.style.setProperty('--corte', `${cut.toFixed(2)}%`);
                    last = cut;
                }
                return false;
            },
        };
    }

    // Sphaera: como en su portada, el brazo del compás da la vuelta dejando el círculo y dentro se abre
    // la luz de Fludd; al seguir bajando, todo se queda abierto
    function compasScene(disc) {
        let last = -1;
        return {
            measure() {},
            update() {
                const p = crossing(disc);
                if (Math.abs(p - last) < 0.0005) return false;
                last = p;
                const turn = smooth(0.08, 0.42, p);
                const open = settle((p - 0.44) / 0.2);
                disc.style.setProperty('--giro', `${(360 * turn).toFixed(2)}deg`);
                disc.style.setProperty('--traza', (1 - turn).toFixed(4));
                disc.style.setProperty('--brazo', (smooth(0, 0.08, p) * (1 - smooth(0.42, 0.48, p))).toFixed(3));
                disc.style.setProperty('--abre', `${(50 * open).toFixed(2)}%`);
                disc.style.setProperty('--pz', (1.2 - 0.2 * open).toFixed(4));
                return false;
            },
        };
    }

    // Disección: como en el primer acto de su web, el cuerpo pierde la piel, las venas, el músculo y las
    // vísceras mientras cruza la pantalla; un bisturí marca la línea del corte que está en marcha
    function capasScene(stackEl) {
        const layers = [...stackEl.querySelectorAll('img')].slice(1);
        const blade = stackEl.querySelector('.diseccion-bisturi');
        let last = -1;
        return {
            measure() {},
            update() {
                const p = crossing(stackEl);
                if (Math.abs(p - last) < 0.0005) return false;
                last = p;
                // Cuatro cortes entre el 20 % y el 70 % del cruce: la figura entera se ve abrirse
                const start = 0.2, span = 0.125;
                let cut = 0, cutting = 0;
                layers.forEach((img, i) => {
                    const r = clamp((p - start - i * span) / (span * 0.85));
                    img.style.setProperty('--r', r.toFixed(4));
                    if (r > 0 && r < 1) { cut = r; cutting = 1; }
                });
                blade.style.setProperty('--corte', cut.toFixed(4));
                blade.style.setProperty('--cortando', cutting);
                return false;
            },
        };
    }

    // Trazado: como en sus láminas, el compás pincha en A y traza dos arcos, luego en B otros dos, y la
    // regla une los cortes con la mediatriz en rojo. El compás se dibuja con la aguja en el centro y la
    // mina sobre el arco que está trazando
    function mediatrizScene(fig) {
        const svg = fig.querySelector('svg');
        const patas = [...svg.querySelectorAll('.trazado-pata')];
        const charnela = svg.querySelector('.trazado-charnela');
        const R = 320, L = 260, G = Math.PI / 180;
        const arcos = [[[250, 400], -58.62, -18.62], [[250, 400], 58.62, 18.62], [[750, 400], -121.38, -161.38], [[750, 400], 121.38, 161.38]];
        const tramos = arcos.map((_, k) => [0.16 + k * 0.1, 0.24 + k * 0.1]);
        const pata = (a, b, w0, w1) => {
            const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l;
            const p = (q, w, s) => `${(q[0] + nx * w * s / 2).toFixed(1)} ${(q[1] + ny * w * s / 2).toFixed(1)}`;
            return `M${p(a, w0, 1)}L${p(b, w1, 1)}L${p(b, w1, -1)}L${p(a, w0, -1)}Z`;
        };
        let last = -1;
        return {
            measure() {},
            update() {
                const p = crossing(fig);
                if (Math.abs(p - last) < 0.0005) return false;
                last = p;
                let c = arcos[0][0], g = arcos[0][1];
                tramos.forEach(([t0, t1], k) => {
                    const q = clamp((p - t0) / (t1 - t0));
                    fig.style.setProperty(`--a${k}`, q.toFixed(4));
                    if (p >= t0) { c = arcos[k][0]; g = arcos[k][1] + (arcos[k][2] - arcos[k][1]) * q; }
                });
                fig.style.setProperty('--linea', smooth(0.58, 0.7, p).toFixed(4));
                fig.style.setProperty('--compas', p > 0.1 && p < 0.56 ? 1 : 0);
                const P = [c[0] + R * Math.cos(g * G), c[1] + R * Math.sin(g * G)];
                const m = [(c[0] + P[0]) / 2, (c[1] + P[1]) / 2];
                const h = Math.sqrt(L * L - (R / 2) ** 2);
                const ux = (P[0] - c[0]) / R, uy = (P[1] - c[1]) / R;
                const H = [m[0] + uy * h, m[1] - ux * h];
                patas[0].setAttribute('d', pata(H, c, 16, 3));
                patas[1].setAttribute('d', pata(H, P, 16, 5));
                charnela.setAttribute('cx', H[0].toFixed(1));
                charnela.setAttribute('cy', H[1].toFixed(1));
                return false;
            },
        };
    }

    // Nocturna: las tres capas del perfil se desplazan a distinta velocidad y el tren cruza la vía
    function ciudadScene(fig) {
        let last = -1;
        return {
            measure() {},
            update() {
                const p = crossing(fig);
                if (Math.abs(p - last) < 0.0005) return false;
                last = p;
                fig.style.setProperty('--p', p.toFixed(4));
                return false;
            },
        };
    }

    // Milenario: el árbol se enciende de la raíz a la copa con el scroll y una línea marca la altura
    function arbolScene(fig) {
        const label = fig.querySelector('.milenario-nivel b');
        let last = -1;
        return {
            measure() {},
            update() {
                const g = smooth(0.18, 0.72, crossing(fig));
                if (Math.abs(g - last) < 0.0005) return false;
                last = g;
                fig.style.setProperty('--g', g.toFixed(4));
                // el suelo está a 398 de 1030 unidades desde abajo; 8 unidades por metro
                const m = Math.round((g * 1030 - 398) / 8);
                label.textContent = `${m > 0 ? '+' : m < 0 ? '−' : ''}${Math.abs(m)} m`;
                return false;
            },
        };
    }

    // Ornamentos: el florón de torno gira con el scroll, como en el torno que lo hizo
    function floronScene(shape) {
        let last = Infinity;
        return {
            measure() {},
            update() {
                const deg = (crossing(shape) - 0.5) * 140;
                if (Math.abs(deg - last) > 0.05) {
                    shape.style.setProperty('--giro', `${deg.toFixed(2)}deg`);
                    last = deg;
                }
                return false;
            },
        };
    }

    // Poda: al cruzar la pantalla se marcan en arcilla las celdas de tres archivos y luego se sueltan en
    // cascada; la cifra baja de 254 a 210 GB y el espacio libre sube lo mismo, como en la app
    function podaScene(fig) {
        const caja = fig.querySelector('.poda-celdas');
        const cifra = fig.querySelector('[data-poda-cifra]');
        const libre = fig.querySelector('[data-poda-libre]');
        const estado = fig.querySelector('[data-poda-estado]');
        if (!caja || !cifra || !libre || !estado) return null;
        const celdas = [...caja.children];
        // Las del vídeo repetido (76-82) y las de los dos discos virtuales (141-170), de izquierda a derecha
        const marcadas = [];
        for (let i = 76; i <= 82; i++) marcadas.push(celdas[i - 1]);
        for (let i = 141; i <= 170; i++) marcadas.push(celdas[i - 1]);
        caja.classList.add('vivo');
        const GB = 44.2;
        const num = n => n.toLocaleString('es-ES', { maximumFractionDigits: n < 100 ? 1 : 0, minimumFractionDigits: n < 100 ? 1 : 0 });
        let last = -1;
        return {
            measure() {},
            update() {
                const p = crossing(fig);
                if (Math.abs(p - last) < 0.0005) return false;
                last = p;
                const marca = Math.round(smooth(0.18, 0.36, p) * marcadas.length);
                const suelta = Math.round(smooth(0.42, 0.58, p) * marcadas.length);
                marcadas.forEach((c, i) => {
                    c.classList.toggle('l', i < suelta);
                    c.classList.toggle('s', i >= suelta && i < marca);
                });
                const liberado = GB * suelta / marcadas.length;
                cifra.textContent = num(254 - liberado);
                libre.textContent = `${num(88.9 + liberado)} GB`;
                estado.textContent = suelta ? `Liberados ${num(liberado)} GB`
                    : marca ? `A soltar: ${num(GB * marca / marcadas.length)} GB · se pueden recuperar desde la Papelera`
                        : '573.281 archivos en 41.250 carpetas · 3 s';
                return false;
            },
        };
    }

    // RIPCLOUD: al cruzar la pantalla avanza la canción; la onda se rellena en rosa y el contador va de 0:00 a 1:12,
    // como el scrubber de la app
    function ripcloudScene(onda) {
        const barras = [...onda.querySelectorAll('rect')];
        const tiempo = onda.closest('.ripcloud-reproductor')?.querySelector('[data-ripcloud-tiempo]');
        if (!barras.length || !tiempo) return null;
        onda.classList.add('vivo');
        const DURACION = 72;
        let last = -1;
        return {
            measure() {},
            update() {
                const p = smooth(0.15, 0.6, crossing(onda));
                if (Math.abs(p - last) < 0.0005) return false;
                last = p;
                const hasta = Math.round(p * barras.length);
                barras.forEach((b, i) => b.classList.toggle('on', i < hasta));
                const s = Math.round(p * DURACION);
                tiempo.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
                return false;
            },
        };
    }

    // Ubuntu junto a Windows: al cruzar la pantalla, la cuerda recorre los ocho largos del croquis y cada reunión se
    // rellena al llegar; el descenso se queda discontinuo, como en la guía
    function dualScene(fig) {
        const via = fig.querySelector('.dual-via');
        const estado = fig.querySelector('[data-dual-estado]');
        if (!via || !estado) return null;
        const tramos = [...via.children].slice(0, 8);
        const pasos = [4, 6, 3, 4, 7, 5, 7, 3];
        via.classList.add('vivo');
        let last = -1;
        return {
            measure() {},
            update() {
                const p = crossing(fig);
                if (Math.abs(p - last) < 0.0005) return false;
                last = p;
                const avance = smooth(0.12, 0.62, p) * 8;
                tramos.forEach((t, i) => {
                    t.style.setProperty('--avance', clamp(avance - i + 1).toFixed(3));
                    t.classList.toggle('hecho', avance >= i + 1);
                });
                const n = Math.min(8, Math.floor(avance) + 1);
                const hechos = pasos.slice(0, Math.floor(avance)).reduce((a, b) => a + b, 0);
                estado.textContent = avance >= 8 ? 'Vía completa · 39 pasos'
                    : `Largo ${n} de 8 · ${hechos} de 39 pasos · ${tramos[n - 1].querySelector('span').textContent}`;
                return false;
            },
        };
    }

    // La Trilogía AF: scroll horizontal sticky en escritorio (> 900px) que mueve BookAF > SagaAF > PayAF
    function trilogiaScene(section) {
        const viewport = section.querySelector('[data-tri-viewport]');
        const track = section.querySelector('[data-tri-track]');
        if (!viewport || !track || !setTriProgress) return null;

        let maxShift = 0;
        let active = false;
        let current = -1;
        let drawnAt = -2;

        const measure = () => {
            active = window.innerWidth > 900;
            section.classList.toggle('tri-sticky', active);
            track.style.transform = '';
            if (!active) {
                section.style.removeProperty('--tri-height');
                maxShift = 0;
                current = -1;
                drawnAt = -2;
                return;
            }
            maxShift = Math.max(0, track.scrollWidth - viewport.clientWidth);
            // Recorrido vertical equilibrado para deslizar las 3 fichas a pantalla completa sin fatiga
            const height = Math.round(window.innerHeight + Math.max(2400, maxShift * 0.95));
            section.style.setProperty('--tri-height', `${height}px`);
            current = -1;
            drawnAt = -2;
        };

        // Mesetas breves en cada proyecto (01 BookAF, 02 SagaAF, 03 PayAF) para leer sin derivas y
        // garantizar que PayAF termine centrado al 100 % con SagaAF fuera de pantalla.
        const mapTrackProgress = (p) => {
            if (p <= 0.08) return 0;
            if (p < 0.43) return 0.5 * smooth(0.08, 0.43, p);
            if (p <= 0.57) return 0.5;
            if (p < 0.92) return 0.5 + 0.5 * smooth(0.57, 0.92, p);
            return 1;
        };

        const draw = (p) => {
            const t = mapTrackProgress(p);
            const x = Math.round(t * maxShift);
            track.style.transform = x > 0 ? `translate3d(${-x}px, 0, 0)` : 'none';
            setTriProgress(t);
        };

        const update = () => {
            if (!active || !maxShift) return false;
            const r = section.getBoundingClientRect();
            const travel = Math.max(1, section.offsetHeight - window.innerHeight);
            const target = clamp(-r.top / travel);
            current = current < 0 ? target : current + (target - current) * 0.22;
            if (Math.abs(target - current) < 0.0005 || target <= 0 || target >= 1) current = target;
            if (current !== drawnAt) {
                draw(current);
                drawnAt = current;
            }
            return current !== target;
        };

        measure();
        return { measure, update };
    }

    const scenes = [];
    const timeline = document.getElementById('timeline');
    const production = document.getElementById('production');
    const stack = document.getElementById('stack');
    const boveda = document.querySelector('.boveda-lamina');
    const alhambra = document.getElementById('alhambra');
    const maps = document.querySelector('.palimpsesto-mapas');
    const disc = document.querySelector('.sphaera-disco');
    const floron = document.querySelector('.ornamentos-floron-forma');
    const capas = document.querySelector('.diseccion-capas');
    const mediatriz = document.querySelector('.trazado-mediatriz');
    const ciudad = document.querySelector('.nocturna-ciudad');
    const podaFig = document.querySelector('.poda-ventana');
    const dualFig = document.querySelector('.dual-croquis');
    const ripcloudOnda = document.querySelector('.ripcloud-onda');
    const arbol = document.querySelector('.milenario-corte');
    [timeline && timelineScene(timeline), production && portalScene(production), stack && orbitScene(stack),
        trilogia && trilogiaScene(trilogia),
        alhambra && alhambraScene(alhambra), boveda && bovedaScene(boveda), maps && cortinaScene(maps), disc && compasScene(disc), floron && floronScene(floron),
        capas && capasScene(capas), mediatriz && mediatrizScene(mediatriz), ciudad && ciudadScene(ciudad),
        arbol && arbolScene(arbol), podaFig && podaScene(podaFig), dualFig && dualScene(dualFig),
        ripcloudOnda && ripcloudScene(ripcloudOnda)]
        .forEach(s => s && scenes.push(s));
    if (!scenes.length) return;

    let frame = 0;
    const run = () => {
        frame = 0;
        let busy = false;
        scenes.forEach(s => { busy = s.update() || busy; });
        if (busy) frame = requestAnimationFrame(run);
    };
    const wake = () => { if (!frame) frame = requestAnimationFrame(run); };
    let lastWidth = window.innerWidth;
    const remeasure = () => { scenes.forEach(s => s.measure()); wake(); };
    window.addEventListener('scroll', wake, { passive: true });
    window.addEventListener('resize', () => {
        // En móvil la barra de direcciones cambia la altura al hacer scroll: sólo el ancho manda
        const coarse = window.matchMedia('(hover: none) and (pointer: coarse)').matches;
        if (coarse && window.innerWidth === lastWidth) return;
        lastWidth = window.innerWidth;
        remeasure();
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);
    window.addEventListener('load', () => {
        remeasure();
        run();
        if (syncTriHash) requestAnimationFrame(() => { run(); syncTriHash(); });
    });
    wake();
})();
