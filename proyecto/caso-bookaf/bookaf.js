// BookAF · caso de estudio (/proyecto/caso-bookaf/)
// Sin dependencias: entrada con zoom ligado al scroll y recorrido paso a paso en El Corro.
(() => {
    const root = document.documentElement;
    root.classList.replace('no-js', 'js');
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion = !reduce.matches;
    if (motion) root.classList.add('motion');

    const clamp = (value, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const ease = (t) => 1 - Math.pow(1 - t, 3);

    const reveals = document.querySelectorAll('.reveal');
    if (motion && 'IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('is-in');
                revealObserver.unobserve(entry.target);
            }
        }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' });
        reveals.forEach((el) => revealObserver.observe(el));
    }

    // Entrada con zoom en la interfaz
    const dive = document.querySelector('[data-scene="dive"]');
    const stage = dive?.querySelector('.dive-stage');
    const frame = dive?.querySelector('.dive-frame');
    const slot = dive?.querySelector('.hero-slot');
    const copy = dive?.querySelector('.hero-copy');
    const shots = dive ? [...dive.querySelectorAll('.dive-shot')] : [];
    const captions = dive ? [...dive.querySelectorAll('.dive-caption')] : [];
    const tabs = dive ? [...dive.querySelectorAll('.dive-tabs span')] : [];
    const ZOOM_END = 0.28;
    let geometry = null;
    let screenIndex = 0;
    let lastProgress = -1;

    function measureDive() {
        if (!frame || !slot || !stage) return;
        const stageBox = stage.getBoundingClientRect();
        const slotBox = slot.getBoundingClientRect();
        const bar = 36;
        const top = 60;
        const margin = window.innerWidth < 860 ? 16 : 28;
        const availableW = stageBox.width - margin * 2;
        const availableH = window.innerHeight - top - margin * 2;
        const fullW = Math.round(Math.min(availableW, (availableH - bar) * 1.6));
        const fullH = Math.round(bar + fullW / 1.6);
        geometry = {
            fullW,
            start: { x: Math.round(slotBox.left - stageBox.left), y: Math.round(slotBox.top - stageBox.top), scale: slotBox.width / fullW },
            end: {
                x: Math.round((stageBox.width - fullW) / 2),
                y: Math.round(window.innerWidth < 860 ? top + (window.innerHeight - top - fullH - 140) / 2 : top + (window.innerHeight - top - fullH) / 2),
                scale: 1,
            },
        };
        frame.style.width = `${fullW}px`;
        lastProgress = -1;
    }

    function setScreen(index) {
        if (index === screenIndex) return;
        screenIndex = index;
        shots.forEach((shot, i) => shot.classList.toggle('is-active', i === index));
        captions.forEach((cap, i) => cap.classList.toggle('is-active', i === index));
        tabs.forEach((tab, i) => tab.classList.toggle('is-active', i === index));
    }

    function renderDive() {
        if (!geometry) return;
        const box = dive.getBoundingClientRect();
        const travel = Math.max(1, box.height - window.innerHeight);
        const p = motion ? clamp(-box.top / travel) : 0;
        if (p === lastProgress) return;
        lastProgress = p;
        const t = ease(clamp(p / ZOOM_END));
        const { start, end } = geometry;
        if (t >= 0.995) {
            // Al llegar a tamaño completo se quita transform por completo (left/top enteros):
            // así Chromium desactiva la textura GPU estirada y renderiza texto y SVG a nitidez nativa.
            frame.style.left = `${end.x}px`;
            frame.style.top = `${end.y}px`;
            frame.style.transform = 'none';
        } else {
            const x = Math.round(start.x + (end.x - start.x) * t);
            const y = Math.round(start.y + (end.y - start.y) * t);
            const scale = start.scale + (end.scale - start.scale) * t;
            frame.style.left = '0px';
            frame.style.top = '0px';
            frame.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
        }
        if (copy) {
            const fade = clamp(p / 0.14);
            copy.style.opacity = String(1 - fade);
            copy.style.transform = `translate(${Math.round(-44 * fade)}px, 0)`;
            copy.style.visibility = fade >= 1 ? 'hidden' : 'visible';
        }
        dive.classList.toggle('is-inside', t > 0.96);
        const inside = clamp((p - ZOOM_END) / (1 - ZOOM_END));
        setScreen(p < ZOOM_END ? 0 : Math.min(shots.length - 1, Math.floor(inside * shots.length)));
    }

    let frameRequest = 0;
    let diveVisible = false;
    function loop() {
        frameRequest = 0;
        if (diveVisible) {
            renderDive();
            frameRequest = requestAnimationFrame(loop);
        }
    }
    if (dive) {
        measureDive();
        renderDive();
    }
    if (motion && dive && 'IntersectionObserver' in window) {
        new IntersectionObserver(([entry]) => {
            diveVisible = entry.isIntersecting;
            if (diveVisible && !frameRequest) frameRequest = requestAnimationFrame(loop);
        }).observe(dive);
    }
    let resizeTimer = 0;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => { measureDive(); renderDive(); }, 120);
    });
    document.fonts?.ready.then(() => { measureDive(); renderDive(); });

    // Recorrido en El Corro paso a paso
    const META = [
        {
            board: '01 / 05 · ENTRADA E IDEMPOTENCIA',
            state: 'REST / CLAIM',
            dom: '0 dependencias',
            trace: 'REST > SubmitOrderUseCase > IdempotencyStore.claim · HTTP 201 / Replay 200',
            stamps: [
                { v: 'REST', s: 'on' },
                { v: 'SubmitOrder', s: 'on' },
                { v: 'en espera', s: 'off' },
                { v: 'Idempotency', s: 'on' },
                { v: 'Store · OK', s: 'on' },
            ],
        },
        {
            board: '02 / 05 · RIESGO PRE-TRADE Y FAT-FINGER',
            state: '422 · FAT_FINGER',
            dom: 'FAT_FINGER',
            trace: 'PreTradeRiskPolicy > desviacion +19,9 % (> 5 %) > HTTP 422 ProblemDetail FAT_FINGER',
            stamps: [
                { v: 'REST', s: 'err' },
                { v: 'SubmitOrder', s: 'err' },
                { v: 'FAT_FINGER', s: 'err' },
                { v: 'Accounts', s: 'on' },
                { v: 'sin escribir', s: 'off' },
            ],
        },
        {
            board: '03 / 05 · CASACIÓN PRECIO-TIEMPO Y LULD',
            state: 'HALTED · ±10 %',
            dom: 'LULD ±10 %',
            trace: 'OrderBook.match(FIFO) > VolatilityCircuitBreaker(±10 % / 30 s) > 409 MARKET_HALTED',
            stamps: [
                { v: 'REST / CAOS', s: 'on' },
                { v: 'ManageChaos', s: 'on' },
                { v: 'LULD 15 s', s: 'on' },
                { v: 'OrderBook', s: 'on' },
                { v: 'HALTED', s: 'on' },
            ],
        },
        {
            board: '04 / 05 · DOBLE PARTIDA Y HASH SHA-256',
            state: 'Δ = 0,00 · OK',
            dom: 'ΣD − ΣC = 0',
            trace: 'DoubleEntryLedger > ΣDebito - ΣCredito = 0,00 EUR · prevHash > hash SHA-256',
            stamps: [
                { v: 'REST', s: 'on' },
                { v: 'SubmitOrder', s: 'on' },
                { v: 'DoubleEntry', s: 'on' },
                { v: 'LedgerRepo', s: 'on' },
                { v: 'SHA-256 OK', s: 'on' },
            ],
        },
        {
            board: '05 / 05 · OUTBOX, SSE Y TRAZADO EN VIVO',
            state: 'SSE · PORT.TOUCHED',
            dom: 'commit OK',
            trace: 'TransactionRunner.commit > OutboxRelay > SSE port.touched + trace.completed',
            stamps: [
                { v: 'REST / WS', s: 'on' },
                { v: 'SubmitOrder', s: 'on' },
                { v: 'Commit OK', s: 'on' },
                { v: 'EventPublisher', s: 'on' },
                { v: 'Outbox / SSE', s: 'on' },
            ],
        },
    ];
    const flow = document.getElementById('flujo');
    if (flow) {
        const steps = [...flow.querySelectorAll('.flow-step')];
        const boardEl = flow.querySelector('[data-board]');
        const stateEl = flow.querySelector('[data-state]');
        const domEl = flow.querySelector('[data-dom]');
        const traceEl = flow.querySelector('[data-trace]');
        const stampEls = [...flow.querySelectorAll('[data-st]')];
        const activate = (idx) => {
            const m = META[idx] || META[0];
            flow.dataset.step = String(idx);
            if (boardEl) boardEl.textContent = m.board;
            if (stateEl) stateEl.textContent = m.state;
            if (domEl) domEl.textContent = m.dom;
            if (traceEl) traceEl.textContent = m.trace;
            stampEls.forEach((el, i) => {
                const st = m.stamps[i];
                if (!st) return;
                el.classList.toggle('is-on', st.s === 'on');
                el.classList.toggle('is-err', st.s === 'err');
                const valEl = el.querySelector(`[data-st-v="${i}"]`);
                if (valEl) valEl.textContent = st.v;
            });
            steps.forEach((s, i) => s.classList.toggle('is-active', i === idx));
        };
        if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver((entries) => {
                for (const entry of entries) {
                    if (!entry.isIntersecting) continue;
                    activate(Number(entry.target.dataset.step));
                }
            }, { rootMargin: '-42% 0px -42% 0px' });
            steps.forEach((s) => obs.observe(s));
        }
    }
})();
