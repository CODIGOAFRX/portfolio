import { createRoot } from 'react-dom/client';
import '@leads/styles/index.css';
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

/** Entra con la cuenta de cada papel y vuelve a montar la aplicación desde el principio. */
async function entrar(rol) {
  const esta = ++vuelta;
  // Primero se desmonta la de antes: si le quedara algo a medias, al contestarle borraría la sesión nueva.
  raiz.render(null);
  botones.forEach((b) => b.setAttribute('aria-pressed', b.dataset.rol === rol));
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
  await arrancar({ motor: __MOTOR__, codigo: __CODIGO__ }, (paso, parte) => { $('#telon-texto').textContent = PASOS[paso]; $('#avance').style.transform = `scaleX(${parte})`; });
  await entrar(new URLSearchParams(location.search).get('vista') === 'admin' ? 'admin' : 'comercial');
  botones.forEach((b) => { b.disabled = false; });
  $('#telon').remove();
} catch (e) {
  console.error(e);
  $('#telon').dataset.mal = '';
  $('#telon-texto').textContent = 'La demo no ha podido arrancar en este navegador.';
  $('.telon-nota').textContent = 'Prueba con la última versión de Chrome, Edge, Firefox o Safari.';
}
