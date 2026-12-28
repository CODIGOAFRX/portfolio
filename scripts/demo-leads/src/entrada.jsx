import { createRoot } from 'react-dom/client';
import '@leads/styles/index.css';
import '@leads/styles/transiciones.css';
import { despedir, mirar } from '@leads/lib/transiciones.js';
import './demo.css';
import App from '@leads/App.jsx';
import { authApi } from '@leads/api/endpoints.js';
import { clearSession, saveSession } from '@leads/auth/session.js';
import { arrancar, enReposo } from './red.js';

const $ = (s) => document.querySelector(s);
const PASOS = { descarga: 'Descargando la aplicación', arranca: 'Arrancando el servidor en tu navegador', datos: 'Inventando leads' };
const CUENTAS = { comercial: ['marta@estaciondiseno.es', 'DemoLocal2026'], admin: ['admin@example.com', 'AdminLocal2026'] };
const raiz = createRoot($('#root'));
const botones = [...document.querySelectorAll('[data-rol]')];
let vuelta = 0;

/** La pastilla se coloca en el papel elegido; la primera vez y al cambiar de ancho, sin viaje. */
const pastilla = $('.demo-pastilla');
function mover(animar) {
  const b = botones.find((x) => x.getAttribute('aria-pressed') === 'true');
  if (!animar) pastilla.style.transition = 'none';
  pastilla.style.transform = `translateX(${b.offsetLeft}px)`;
  pastilla.style.width = `${b.offsetWidth}px`;
  if (!animar) { void pastilla.offsetWidth; pastilla.style.transition = ''; }
}
mover(false);
document.fonts.ready.then(() => mover(false));
addEventListener('resize', () => mover(false));

/** El texto de la carga sale hacia arriba y el siguiente entra desde abajo. */
let diciendo = PASOS.descarga;
function decir(texto) {
  if (texto === diciendo) return;
  diciendo = texto;
  const el = $('#telon-texto');
  el.classList.add('is-exit');
  setTimeout(() => { el.textContent = diciendo; el.classList.remove('is-exit'); el.classList.add('is-enter-start'); void el.offsetHeight; el.classList.remove('is-enter-start'); }, 150);
}

/** Entra con la cuenta de cada papel y vuelve a montar la aplicación desde el principio. */
async function entrar(rol) {
  const esta = ++vuelta;
  // Primero se desmonta la de antes: si le quedara algo a medias, al contestarle borraría la sesión nueva.
  raiz.render(null);
  botones.forEach((b) => b.setAttribute('aria-pressed', b.dataset.rol === rol));
  mover(true);
  await new Promise((r) => { setTimeout(r); });
  await enReposo();
  const sesion = await authApi.login(...CUENTAS[rol]);
  if (esta !== vuelta) return;
  saveSession(sesion, false);
  raiz.render(<App key={esta} />);
}

$('#reiniciar').addEventListener('click', () => { clearSession(); location.reload(); });
botones.forEach((b) => b.addEventListener('click', () => entrar(b.dataset.rol)));

try {
  await arrancar({ motor: __MOTOR__, codigo: __CODIGO__ }, (paso, parte) => { decir(PASOS[paso]); $('#avance').style.transform = `scaleX(${parte})`; });
  await entrar(new URLSearchParams(location.search).get('vista') === 'admin' ? 'admin' : 'comercial');
  botones.forEach((b) => { b.disabled = false; });
  $('#telon').remove();
} catch (e) {
  console.error(e);
  $('#telon').dataset.mal = '';
  decir('La demo no ha podido arrancar en este navegador.');
  $('.telon-nota').textContent = 'Prueba con la última versión de Chrome, Edge, Firefox o Safari.';
}

// Lo mismo que hace main.jsx en la aplicación.
mirar();
despedir('.ed-overlay');
despedir('.ed-toast', '--toast-close');
