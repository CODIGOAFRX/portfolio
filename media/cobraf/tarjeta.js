// Tarjeta de CobrAF: el mismo campo de píxeles de la app, con pagos que se pueden marcar.
// Carga el módulo de la propia app; si no llega, se queda la imagen fija.
const card = document.getElementById('cobraf');
const place = card.querySelector('.cobraf-campo');
const rows = [...card.querySelectorAll('[data-pago]')];
const money = euros => `${new Intl.NumberFormat('es-ES', { useGrouping: 'always' }).format(euros)}\u00a0€`;
let campo = null;

function draw(animate) {
    const sum = { paid: 1600, open: 800, late: 0 };
    for (const row of rows) sum[row.dataset.cobrado ? 'paid' : row.dataset.estado] += Number(row.dataset.pago);
    card.querySelector('[data-total]').textContent = money(sum.open + sum.late);
    for (const key of ['paid', 'open', 'late']) card.querySelector(`[data-suma="${key}"]`).textContent = money(sum[key]);
    campo?.set({ paid: sum.paid * 100, open: sum.open * 100, late: sum.late * 100 }, animate);
}

for (const row of rows) {
    const button = row.querySelector('button'), state = row.querySelector('em'), before = state.textContent;
    button.hidden = false;
    button.addEventListener('click', () => {
        if (row.dataset.cobrado) delete row.dataset.cobrado; else row.dataset.cobrado = 'si';
        button.textContent = row.dataset.cobrado ? 'Deshacer' : 'Ya cobrado';
        button.setAttribute('aria-label', `${button.textContent}: ${row.querySelector('b').textContent}, ${row.querySelector('span').textContent}`);
        state.textContent = row.dataset.cobrado ? 'Cobrado hoy' : before;
        draw(true);
    });
}

// Sólo cuando la tarjeta se acerca: son miles de píxeles que no hacen falta al abrir la portada.
new IntersectionObserver(async ([entry], observer) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    try {
        const { Campo } = await import('/proyecto/cobraf/campo.js');
        const canvas = document.createElement('canvas');
        canvas.setAttribute('role', 'img');
        place.replaceChildren(canvas);
        campo = new Campo(canvas);
        draw(false);
    } catch { /* se queda la imagen */ }
}, { rootMargin: '600px' }).observe(card);
