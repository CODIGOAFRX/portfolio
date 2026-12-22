// El rollo de la pianola: una sesión de ejemplo que avanza y retrocede con el scroll.
const lienzo = document.getElementById("rollo");
const frase = document.getElementById("frase");
const seccion = document.querySelector(".pianola");
const nombres = document.querySelectorAll(".rollo li");
const quieto = matchMedia("(prefers-reduced-motion: reduce)");
// Un carácter por celda: p piensa, l lee, e escribe, x ejecuta, n navega, d delega.
const TRAMOS = [
  ["llplllpllnlp", "Lee el proyecto para situarse."],
  ["pnnlpddplp", "Consulta la documentación y encarga una búsqueda a otro agente."],
  ["eepeeeleepee", "Escribe el cambio."],
  ["xxpxlpxlpx", "Ejecuta las pruebas y algo falla."],
  ["lpeexlpeexpeex", "Corrige y prueba, corrige y prueba."],
  ["xxxp", "Todo pasa. Ha terminado y te espera."],
];
const CARRIL = { p: 0, l: 1, e: 2, x: 3, n: 4, d: 5 };
const notas = TRAMOS.flatMap(([t, f]) => [...t].map((c) => [CARRIL[c], f]));
let pedido = false;

function pintar() {
  pedido = false;
  const an = lienzo.clientWidth;
  const al = lienzo.clientHeight;
  const dpr = devicePixelRatio || 1;
  if (lienzo.width !== Math.round(an * dpr) || lienzo.height !== Math.round(al * dpr)) { lienzo.width = Math.round(an * dpr); lienzo.height = Math.round(al * dpr); }
  const r = seccion.getBoundingClientRect();
  const avance = quieto.matches ? 1 : Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
  const van = Math.max(1, Math.round(4 + avance * 1.06 * (notas.length - 4)));
  const c = lienzo.getContext("2d");
  c.setTransform(dpr, 0, 0, dpr, 0, 0);
  c.clearRect(0, 0, an, al);
  const paso = an / notas.length;
  const alto = al / 6;
  c.fillStyle = "#30343d";
  for (let y = 0; y < 6; y++) for (let x = 0; x < notas.length; x++) c.fillRect(x * paso + paso / 2 - 1.5, y * alto + alto / 2 - 1.5, 3, 3);
  const fin = Math.min(van, notas.length) - 1;
  for (let i = 0; i <= fin; i++) {
    c.fillStyle = i === fin ? "#e8e9ec" : "#d97757";
    c.fillRect(i * paso + 1, notas[i][0] * alto + 3, Math.max(2, paso - 2), alto - 6);
  }
  nombres.forEach((n, i) => n.classList.toggle("suena", i === notas[fin][0]));
  if (frase.textContent !== notas[fin][1]) frase.textContent = notas[fin][1];
}
const pedir = () => { if (!pedido) { pedido = true; requestAnimationFrame(pintar); } };
addEventListener("scroll", pedir, { passive: true });
addEventListener("resize", pedir);
quieto.addEventListener("change", pedir);
pintar();
