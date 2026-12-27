/** Todo lo que la aplicación pide a /api lo contesta el PHP del worker. Y nada sale hacia fuera. */
const obrero = new Worker(new URL('./php.js', import.meta.url), { type: 'module' }), esperan = new Map();
let siguiente = 0, alAvanzar = () => {};
obrero.onmessage = ({ data }) => {
  if (data.paso) return alAvanzar(data.paso, data.parte);
  const p = esperan.get(data.id);
  esperan.delete(data.id);
  if ('mal' in data) p?.no(new Error(data.mal)); else p?.si(data.bien);
};
obrero.onerror = (e) => { for (const p of esperan.values()) p.no(new Error(e.message || 'La demo no ha podido arrancar')); esperan.clear(); };
const pedir = (mensaje, pasar = []) => new Promise((si, no) => { const id = ++siguiente; esperan.set(id, { si, no }); obrero.postMessage({ id, ...mensaje }, pasar); });

/** Espera a que no quede ninguna petición por contestar. */
export const enReposo = async () => { while (esperan.size) await new Promise((r) => { setTimeout(r, 20); }); };
export const arrancar = (que, avance) => { alAvanzar = avance; return pedir({ tipo: 'arrancar', ...que }); };

const deVerdad = window.fetch.bind(window);
window.fetch = async (entrada, opciones) => {
  const url = new URL(typeof entrada === 'string' ? entrada : entrada.url, location);
  if (url.origin !== location.origin || !url.pathname.startsWith('/api/')) return deVerdad(entrada, opciones);
  const peticion = new Request(url, { method: opciones?.method, headers: opciones?.headers, body: opciones?.body });
  const cuerpo = ['GET', 'HEAD'].includes(peticion.method) ? null : await peticion.arrayBuffer();
  const r = await pedir({ tipo: 'peticion', metodo: peticion.method, ruta: url.pathname + url.search, cabeceras: Object.fromEntries(peticion.headers), cuerpo }, cuerpo ? [cuerpo] : []);
  opciones?.signal?.throwIfAborted();
  return new Response([204, 304].includes(r.estado) ? null : r.cuerpo, { status: r.estado, headers: r.cabeceras });
};

// Los teléfonos son inventados, pero podrían ser de alguien: no se abre WhatsApp, ni el teléfono, ni el correo.
const aviso = document.querySelector('#aviso');
let reloj;
function avisar(texto) { aviso.textContent = texto; aviso.hidden = false; clearTimeout(reloj); reloj = setTimeout(() => { aviso.hidden = true; }, 4200); }
const FUERA = [[/^https:\/\/(wa\.me|api\.whatsapp\.com)/, 'Aquí se abriría WhatsApp con el mensaje ya escrito.'], [/^tel:/, 'Aquí empezaría la llamada.'], [/^mailto:/, 'Aquí se abriría tu correo.']];
const deFuera = (href) => FUERA.find(([r]) => r.test(href ?? ''))?.[1];
const frenar = (e) => { const texto = deFuera(e.target.closest?.('a[href]')?.href); if (texto) { e.preventDefault(); avisar(texto); } };
addEventListener('click', frenar, true);
addEventListener('auxclick', frenar, true);
const abrir = window.open.bind(window);
window.open = (url, ...resto) => { const texto = deFuera(String(url)); if (!texto) return abrir(url, ...resto); avisar(texto); return null; };
