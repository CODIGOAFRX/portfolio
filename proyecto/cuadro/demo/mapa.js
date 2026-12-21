// Dibuja la foto que da el detector. Cada segundo se vuelve a pedir y solo se cambia lo que ha cambiado.
import { CADA, estado, ordena } from "./fuente.js";

const ANCHO = 184, ALTO = 54, HUECO_Y = 18, MARGEN = 24, CABEZA = 46;
const BASES = new Set(["PostgreSQL", "MySQL", "MariaDB", "MongoDB", "Redis"]);
const $ = (id) => document.getElementById(id);
const nodosDom = new Map(), enlacesDom = new Map(), regionesDom = new Map();
/** Separación entre columnas: se estrecha si así cabe el mapa entero. */
let huecoX = 88;
let elegido = null, foto = null, fichaPintada = "", avisosPintados = "", escenasPintadas = "", tareaPintada = "";
/** Lo que se está a punto de apagar o reiniciar, a la espera de confirmación. */
let pendiente = null, fallo = null;

const el = (tag, props = {}, ...hijos) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...hijos);
  return e;
};
const icono = (caja, d) => {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
  s.setAttribute("viewBox", caja);
  s.setAttribute("aria-hidden", "true");
  p.setAttribute("d", d);
  s.append(p);
  return s;
};
const plural = (n, uno, varios) => `${n} ${n === 1 ? uno : varios}`;
const lista = new Intl.ListFormat("es", { type: "conjunction" });
const numero = (a, b) => a - b;

function hace(t) {
  const s = Math.max(0, foto.ahora - t);
  if (s < 60) return `${s} s`;
  if (s < 3600) return `${Math.floor(s / 60)} min`;
  if (s < 86400) return `${Math.floor(s / 3600)} h ${Math.floor((s % 3600) / 60)} min`;
  return plural(Math.floor(s / 86400), "día", "días");
}

/** Columna de cada nodo: a cuántos saltos está de la entrada del proyecto. */
function columnas(nodos, enlaces) {
  const col = new Map();
  const servicios = nodos.filter((n) => !BASES.has(n.tecnologia));
  const llamado = new Set(enlaces.map((e) => e.a));
  const usa = (id) => enlaces.filter((e) => e.de === id).map((e) => e.a);
  let ola = servicios.filter((n) => !llamado.has(n.id)).map((n) => n.id);
  if (!ola.length && servicios.length) ola = [servicios[0].id];
  for (let c = 0; ola.length; c++) {
    ola.forEach((id) => col.set(id, c));
    ola = [...new Set(ola.flatMap(usa))].filter((id) => !col.has(id));
  }
  // Las bases de datos cierran el mapa por la derecha.
  const ultima = Math.max(-1, ...servicios.map((n) => col.get(n.id) ?? 0)) + 1;
  for (const n of nodos) if (BASES.has(n.tecnologia)) col.set(n.id, ultima);
  for (const n of servicios) {
    if (!col.has(n.id)) col.set(n.id, 0);
    // A quien nadie ha llamado aún se le acerca a lo que usa.
    const destinos = usa(n.id).map((id) => col.get(id));
    if (!llamado.has(n.id) && destinos.length) col.set(n.id, Math.max(0, Math.min(...destinos) - 1));
  }
  return col;
}

function colocaJusto(foto) {
  let r;
  for (huecoX of [88, 72, 56, 44]) if ((r = coloca(foto)).ancho <= $("lienzo").clientWidth) return r;
  huecoX = 72;
  return coloca(foto);
}

/** En una pantalla estrecha el mapa se pone de pie: una lista por orden, con los cables a la izquierda. */
const estrecho = () => $("lienzo").clientWidth < 640;

function colocaDePie({ nodos, enlaces }) {
  const sitio = new Map(), regiones = [], M = 12, CABLES = 46;
  const total = $("lienzo").clientWidth, ancho = total - 2 * M - CABLES - M;
  const grupos = Map.groupBy(nodos, (n) => (n.tipo === "cliente" ? "\0" : n.proyecto ?? ""));
  const orden = [...grupos].sort(([a, x], [b, y]) => (b === "\0") - (a === "\0") || !a - !b || y.length - x.length || a.localeCompare(b));
  let y = M;
  for (const [proyecto, suyos] of orden) {
    const ids = new Set(suyos.map((n) => n.id));
    const col = columnas(suyos, enlaces.filter((e) => ids.has(e.de) && ids.has(e.a)));
    suyos.sort((a, b) => col.get(a.id) - col.get(b.id) || Math.min(...a.puertos, 1e6) - Math.min(...b.puertos, 1e6));
    const cabeza = proyecto === "\0" ? 0 : CABEZA;
    suyos.forEach((n, i) => sitio.set(n.id, { x: M + CABLES, y: y + cabeza + i * (ALTO + 10), ancho }));
    const alto = cabeza + suyos.length * (ALTO + 10) + 2;
    if (cabeza) regiones.push({ proyecto, rama: suyos.find((n) => n.rama)?.rama, x: M, y, ancho: total - 2 * M, alto });
    y += alto + M;
  }
  return { sitio, regiones, ancho: total, alto: y, dePie: true };
}

function trazoDePie(a, b) {
  const baja = b.y > a.y ? 1 : -1, y1 = a.y + ALTO / 2 + 7 * baja, y2 = b.y + ALTO / 2 - 7 * baja;
  const x = a.x - Math.min(56, 14 + Math.abs(y2 - y1) / 7);
  return `M${a.x} ${y1}C${x} ${y1} ${x} ${y2} ${b.x - 1} ${y2}`;
}

/** De izquierda a derecha; entre vecinos de columna o hacia atrás, un arco por la derecha. */
function trazo(a, b) {
  const x1 = a.x + ANCHO, y1 = a.y + ALTO / 2, y2 = b.y + ALTO / 2;
  if (b.x > a.x) {
    const c = (b.x - x1) / 2;
    return `M${x1} ${y1}C${x1 + c} ${y1} ${b.x - c} ${y2} ${b.x - 1} ${y2}`;
  }
  const x2 = b.x + ANCHO, sale = y1 + (y2 > y1 ? 9 : -9), entra = y2 + (y2 > y1 ? -9 : 9);
  const c = Math.max(x1, x2) + Math.min(huecoX - 14, 18 + Math.abs(y2 - y1) / 5);
  return `M${x1} ${sale}C${c} ${sale} ${c} ${entra} ${x2 + 1} ${entra}`;
}

function coloca({ nodos, enlaces }) {
  const sitio = new Map(), regiones = [];
  const clientes = nodos.filter((n) => n.tipo === "cliente");
  const grupos = Map.groupBy(nodos.filter((n) => n.tipo !== "cliente"), (n) => n.proyecto ?? "");
  // Primero los proyectos con más piezas; lo que no es de ningún proyecto, al final.
  const orden = [...grupos].sort(([a, x], [b, y]) => !a - !b || y.length - x.length || a.localeCompare(b));
  const x0 = MARGEN + (clientes.length ? ANCHO + huecoX : 0);
  let y = MARGEN, derecha = 0;
  for (const [proyecto, suyos] of orden) {
    const ids = new Set(suyos.map((n) => n.id));
    const dentro = enlaces.filter((e) => ids.has(e.de) && ids.has(e.a));
    const col = columnas(suyos, dentro);
    const porColumna = [];
    for (const n of suyos) (porColumna[col.get(n.id)] ??= []).push(n);
    const cols = porColumna.filter(Boolean);
    const sueltos = dentro.length === 0;
    const filas = sueltos ? 1 : Math.max(...cols.map((c) => c.length));
    const alto = CABEZA + filas * (ALTO + HUECO_Y) - HUECO_Y + MARGEN;
    const puerto = (n) => Math.min(...n.puertos, 1e6);
    if (sueltos) {
      suyos.sort((a, b) => puerto(a) - puerto(b));
      suyos.forEach((n, i) => sitio.set(n.id, { x: x0 + MARGEN + i * (ANCHO + HUECO_Y), y: y + CABEZA }));
    } else {
      cols.forEach((c, i) => {
        c.sort((a, b) => puerto(a) - puerto(b) || a.nombre.localeCompare(b.nombre));
        const libre = (filas - c.length) * (ALTO + HUECO_Y) / 2;
        c.forEach((n, j) => sitio.set(n.id, { x: x0 + MARGEN + i * (ANCHO + huecoX), y: y + CABEZA + libre + j * (ALTO + HUECO_Y) }));
      });
    }
    const fin = Math.max(x0 + 2 * ANCHO, ...suyos.map((n) => sitio.get(n.id).x + ANCHO + MARGEN));
    regiones.push({ proyecto, rama: suyos.find((n) => n.rama)?.rama, x: x0, y, ancho: fin - x0, alto });
    derecha = Math.max(derecha, fin);
    y += alto + MARGEN;
  }
  // Cada cliente, a la altura de lo que usa y sin pisarse.
  const altura = (c) => Math.min(...enlaces.filter((e) => e.de === c.id && sitio.has(e.a)).map((e) => sitio.get(e.a).y), y);
  let libre = MARGEN + CABEZA;
  for (const [c, h] of clientes.map((c) => [c, altura(c)]).sort((a, b) => a[1] - b[1])) {
    const cy = Math.max(libre, h);
    sitio.set(c.id, { x: MARGEN, y: cy });
    libre = cy + ALTO + HUECO_Y;
  }
  return { sitio, regiones, ancho: derecha + MARGEN, alto: Math.max(y, libre) };
}

/** Reutiliza los elementos que siguen, crea los nuevos y quita los que sobran. */
function empareja(dom, padre, datos, clave, crea, pinta) {
  const quedan = new Set();
  for (const d of datos) {
    const k = clave(d);
    quedan.add(k);
    let e = dom.get(k);
    if (!e) {
      e = crea(d);
      dom.set(k, e);
      padre.append(e);
    }
    pinta(e, d);
  }
  for (const [k, e] of dom) if (!quedan.has(k)) { e.remove(); dom.delete(k); }
}
const pon = (e, props) => { for (const k in props) if (e[k] !== props[k]) e[k] = props[k]; };

const caido = (n) => !n.vivo && foto.enlaces.some((e) => e.a === n.id && e.roto);
function subtitulo(n) {
  if (!n.vivo) return `Apagado hace ${hace(n.visto)}`;
  if (n.tipo === "cliente") return "Usa tus servicios";
  const p = [...n.puertos].sort(numero);
  if (!p.length && n.origen) return `${n.tecnologia} · ${n.origen}`;
  return [n.tecnologia !== n.nombre && n.tecnologia, p.length && `:${p[0]}${p.length > 1 ? ` y ${p.length - 1} más` : ""}`].filter(Boolean).join(" · ");
}

function elige(id) {
  if (id !== elegido) pendiente = null;
  elegido = id;
  pinta();
}

function pinta() {
  if (!foto) return;
  if (elegido && !foto.nodos.some((n) => n.id === elegido)) elegido = null;
  const { sitio, regiones, ancho, alto, dePie } = estrecho() ? colocaDePie(foto) : colocaJusto(foto);
  const cercanos = new Set([elegido, ...foto.enlaces.flatMap((e) => (e.de === elegido ? [e.a] : e.a === elegido ? [e.de] : []))]);
  $("mapa").style.cssText = `width:${ancho}px;height:${alto}px`;
  $("mapa").classList.toggle("elegido", !!elegido);
  $("mapa").classList.toggle("de-pie", !!dePie);

  empareja(regionesDom, $("regiones"), regiones, (r) => r.proyecto,
    (r) => {
      const b = el("button", { type: "button", title: "Guarda lo que está en marcha para encenderlo todo de una vez" });
      b.addEventListener("click", () => manda("escena/guardar", { nombre: r.proyecto }));
      return el("section", { className: "region" }, el("h2", {}, el("b"), el("span")), b);
    },
    (e, r) => {
      e.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.ancho}px;height:${r.alto}px`;
      pon(e.querySelector("b"), { textContent: r.proyecto || "Sin proyecto" });
      pon(e.querySelector("span"), { textContent: r.rama ? `rama ${r.rama}` : "" });
      const guardada = foto.escenas.find((x) => x.nombre === r.proyecto);
      const manejables = foto.nodos.filter((n) => n.proyecto === r.proyecto && n.tipo === "servicio" && n.apagable).map((n) => n.id);
      pon(e.querySelector("button"), {
        textContent: guardada ? "Actualizar escena" : "Guardar escena",
        hidden: !r.proyecto || manejables.length < 2 || !!foto.tarea || manejables.every((id) => guardada?.piezas.includes(id)),
      });
    });

  empareja(enlacesDom, $("enlaces"), foto.enlaces, (e) => `${e.de}>${e.a}:${e.puerto}`,
    () => document.createElementNS("http://www.w3.org/2000/svg", "path"),
    (p, e) => {
      const a = sitio.get(e.de), b = sitio.get(e.a);
      p.setAttribute("d", (dePie ? trazoDePie : trazo)(a, b));
      p.setAttribute("class", ["enlace", e.roto ? "roto" : e.abiertas ? "abierto" : e.declarado && !e.visto && "declarado", (e.de === elegido || e.a === elegido) && "toca"].filter(Boolean).join(" "));
    });

  empareja(nodosDom, $("nodos"), foto.nodos, (n) => n.id,
    (n) => {
      const b = el("button", { type: "button" }, el("b"), el("small"), el("i"));
      b.addEventListener("click", () => elige(elegido === n.id ? null : n.id));
      return b;
    },
    (b, n) => {
      const s = sitio.get(n.id);
      pon(b, { className: ["nodo", n.tipo, n.vivo && "vivo", caido(n) && "mal", cercanos.has(n.id) && "toca"].filter(Boolean).join(" ") });
      b.style.left = `${s.x}px`;
      b.style.top = `${s.y}px`;
      b.style.width = s.ancho ? `${s.ancho}px` : "";
      b.setAttribute("aria-pressed", n.id === elegido);
      pon(b.children[0], { textContent: n.nombre, title: n.nombre });
      pon(b.children[1], { textContent: subtitulo(n) });
      pon(b.children[2], { hidden: n.tipo === "cliente" });
    });

  pintaEscenas();
  pintaTarea();
  pintaAvisos();
  pintaFicha();
  const vivos = foto.nodos.filter((n) => n.vivo && n.tipo !== "cliente").length;
  const abiertos = foto.enlaces.filter((e) => e.abiertas).length;
  pon($("resumen"), {
    textContent: `${plural(vivos, "servicio en marcha", "servicios en marcha")}, ${plural(abiertos, "enlace abierto", "enlaces abiertos")}`,
    title: foto.otros.length ? `También escuchan, sin ser de desarrollo: ${lista.format(foto.otros.map((o) => o.nombre))}` : "",
  });
  $("vacio").hidden = foto.nodos.length > 0;
}

const nombre = (id) => foto.nodos.find((n) => n.id === id).nombre;

async function manda(ruta, datos) {
  try {
    await ordena(ruta, datos);
    fallo = null;
  } catch (e) {
    fallo = e.message;
  }
  await refresca();
}

function pintaEscenas() {
  const vivos = new Set(foto.nodos.filter((n) => n.vivo).map((n) => n.id));
  const datos = foto.escenas.map((e) => ({ ...e, encendidas: e.piezas.filter((id) => vivos.has(id)).length, ocupado: !!foto.tarea }));
  const firma = JSON.stringify(datos);
  if (firma === escenasPintadas) return;
  escenasPintadas = firma;
  const caja = $("escenas");
  caja.hidden = !datos.length;
  const foco = [...caja.querySelectorAll("button")].indexOf(document.activeElement);
  caja.replaceChildren(...datos.map((e) => {
    const boton = (texto, ruta, sirve, clase = "") => el("button", {
      type: "button", className: `accion ${clase}`, textContent: texto, disabled: e.ocupado || !sirve,
      onclick: () => manda(ruta, { nombre: e.nombre }),
    });
    const borrar = el("button", { type: "button", className: "borrar", title: "Olvidar esta escena", onclick: () => manda("escena/borrar", { nombre: e.nombre }) }, icono("0 0 14 14", "M2 2l10 10M12 2 2 12"));
    borrar.setAttribute("aria-label", `Olvidar la escena ${e.nombre}`);
    const falta = e.encendidas < e.piezas.length;
    return el("div", { className: "escena" }, el("b", { textContent: e.nombre }),
      el("span", { textContent: `${e.encendidas} de ${e.piezas.length} en marcha` }),
      boton("Encender todo", "escena/encender", falta, falta ? "fuerte" : ""), boton("Apagar todo", "escena/apagar", e.encendidas > 0), borrar);
  }));
  if (foco >= 0) caja.querySelectorAll("button")[foco]?.focus();
}

function pintaTarea() {
  const t = foto.tarea, a = foto.aviso;
  // Lo que ha ido bien se retira solo; un error se queda hasta la siguiente orden.
  const aviso = fallo ? { texto: fallo, error: true } : a && (a.error || foto.ahora - a.cuando < 8) ? a : null;
  const firma = JSON.stringify([t, aviso]);
  if (firma === tareaPintada) return;
  tareaPintada = firma;
  $("tarea").replaceChildren(...(t
    ? [el("div", {}, el("span", { textContent: `${t.texto}${t.total > 1 ? `: ${t.hechas} de ${t.total}` : "…"}` }), t.total > 1 ? el("progress", { max: t.total, value: t.hechas, ariaLabel: t.texto }) : "")]
    : aviso ? [el("div", { className: aviso.error ? "error" : "" }, el("span", { textContent: aviso.texto }), aviso.registro ? el("pre", { textContent: aviso.registro, tabIndex: 0 }) : "")] : []));
}

/** Botones del panel: encender, o apagar y reiniciar enseñando antes qué se va a cerrar. */
function mandos(n) {
  if (n.tipo === "cliente") return [];
  if (!n.apagable && !n.encendible) {
    if (!n.vivo) return [];
    const texto = n.origen === "Servicio de Windows" ? "Es un servicio de Windows. Se maneja desde la aplicación Servicios."
      : n.origen ? `Corre en ${n.origen}. Cuadro solo lo enseña.` : "Cuadro no tiene permiso para manejarlo.";
    return [el("p", { className: "nota", textContent: texto })];
  }
  const boton = (texto, clase, f) => el("button", { type: "button", className: `accion ${clase}`, textContent: texto, disabled: !!foto.tarea, onclick: f });
  if (n.encendible) return [el("div", { className: "mandos" }, boton("Encender", "fuerte", () => manda("encender", { id: n.id })))];
  if (pendiente?.id === n.id) {
    const { plan, accion } = pendiente;
    const verbo = accion === "apagar" ? "Apagar" : "Reiniciar";
    return [el("div", { className: "confirma" },
      el("p", { textContent: plan.contenedor ? `Se va a detener el contenedor ${n.nombre}.` : `Se ${plan.procesos.length === 1 ? "va a cerrar este proceso" : `van a cerrar estos ${plan.procesos.length} procesos`}:` }),
      el("ul", {}, ...plan.procesos.map((p) => el("li", { textContent: `${p.exe}, PID ${p.pid}` }))),
      el("div", { className: "mandos" },
        boton(`${verbo} ${n.nombre}`, "peligro", () => { pendiente = null; manda(accion, { id: n.id }); }),
        boton("Cancelar", "", () => { pendiente = null; pintaFicha(); })))];
  }
  const pregunta = (accion) => async () => {
    try {
      pendiente = { id: n.id, accion, plan: await ordena("plan", { id: n.id }) };
      fallo = null;
    } catch (e) { fallo = e.message; }
    pinta();
    $("ficha").querySelector(".confirma button")?.focus();
  };
  return [el("div", { className: "mandos" }, boton("Apagar", "", pregunta("apagar")), boton("Reiniciar", "", pregunta("reiniciar")))];
}

$("busca").addEventListener("submit", (ev) => {
  ev.preventDefault();
  if (!foto) return;
  const p = Number($("puerto").value.trim()), sale = ev.target.querySelector("output");
  if (!Number.isInteger(p) || p < 1 || p > 65535) { sale.textContent = "Escribe un puerto entre 1 y 65535."; return; }
  const n = foto.nodos.find((x) => x.vivo && x.puertos.includes(p));
  const o = foto.otros.find((x) => x.puertos.includes(p));
  sale.textContent = n ? "" : o ? `Lo usa ${o.nombre}, que no parece de desarrollo. Cuadro no lo toca.` : "Está libre.";
  if (n) {
    elige(n.id);
    nodosDom.get(n.id).scrollIntoView({ block: "center", inline: "center" });
  }
});
$("puerto").addEventListener("input", () => { $("busca").querySelector("output").textContent = ""; });

function pintaAvisos() {
  const avisos = foto.tarea ? [] : foto.nodos.filter(caido).map((n) => {
    const quien = [...new Set(foto.enlaces.filter((e) => e.a === n.id && e.roto).map((e) => nombre(e.de)))];
    return { id: n.id, texto: `${n.nombre} se ha apagado. ${quien.length === 1 ? "Lo usa" : "Lo usan"} ${lista.format(quien)}.` };
  });
  const firma = JSON.stringify(avisos);
  if (firma === avisosPintados) return;
  avisosPintados = firma;
  $("avisos").replaceChildren(...avisos.map((a) =>
    el("button", { type: "button", onclick: () => elige(a.id) }, icono("0 0 16 16", "M8 1.8 14.8 14H1.2ZM8 6.2v3.6M8 11.8v.1"), a.texto)));
}

function pintaFicha() {
  const f = $("ficha"), n = foto.nodos.find((x) => x.id === elegido);
  f.hidden = !n;
  if (!n) { fichaPintada = ""; return; }
  const datos = [
    ["Estado", n.vivo ? "En marcha" : `Apagado hace ${hace(n.visto)}`],
    n.tecnologia !== n.nombre && ["Tipo", n.tecnologia],
    n.puertos.length && [n.puertos.length > 1 ? "Puertos" : "Puerto", [...n.puertos].sort(numero).join(", ")],
    n.proyecto && ["Proyecto", n.proyecto],
    n.rama && ["Rama", n.rama],
    n.vivo && n.desde && ["Encendido", `hace ${hace(n.desde)}`],
    n.pid && ["PID", String(n.pid)],
    n.origen && ["Corre en", n.origen],
    n.carpeta && ["Carpeta", n.carpeta.replace(/[\\/]/g, "$&\u200b")],
  ].filter(Boolean);
  const estado = (e) => (e.roto ? "No responde" : e.abiertas ? plural(e.abiertas, "conexión", "conexiones") : !e.visto ? "Según Compose" : `Visto hace ${hace(e.visto)}`);
  const bloques = [
    ["Usa", foto.enlaces.filter((e) => e.de === n.id).map((e) => [e.a, estado(e), e.roto])],
    ["Lo usan", foto.enlaces.filter((e) => e.a === n.id).map((e) => [e.de, estado(e), e.roto])],
  ];
  const firma = JSON.stringify([n.id, datos, bloques, n.apagable, n.encendible, !!foto.tarea, pendiente]);
  if (firma === fichaPintada) return;
  // Al repintar no se pierde el foco de quien navega con teclado.
  const foco = [...f.querySelectorAll("button")].indexOf(document.activeElement);
  fichaPintada = firma;
  const cerrar = el("button", { type: "button", className: "cerrar", onclick: cierra }, icono("0 0 14 14", "M2 2l10 10M12 2 2 12"));
  cerrar.setAttribute("aria-label", "Cerrar detalle");
  f.replaceChildren(
    el("header", {}, el("h2", { textContent: n.nombre }), cerrar),
    el("dl", {}, ...datos.flatMap(([k, v]) => [el("dt", { textContent: k }), el("dd", { textContent: v })])),
    ...mandos(n),
    ...bloques.flatMap(([titulo, filas]) => (filas.length ? [
      el("h3", { textContent: titulo }),
      el("ul", {}, ...filas.map(([id, t, roto]) => el("li", {}, el("button", { type: "button", onclick: () => elige(id) },
        nombre(id), el("span", { textContent: t, className: roto ? "roto" : "" }))))),
    ] : [])),
  );
  if (foco >= 0) f.querySelectorAll("button")[foco]?.focus();
}

function cierra() {
  const b = nodosDom.get(elegido);
  elige(null);
  b?.focus();
}
addEventListener("keydown", (e) => { if (e.key === "Escape" && elegido) cierra(); });

new ResizeObserver(() => pinta()).observe($("lienzo"));

async function refresca() {
  try {
    const nueva = await estado();
    if (nueva.ahora) { foto = nueva; pinta(); }
  } catch {
    $("resumen").textContent = "El detector no responde. Vuelve a abrir Cuadro.";
  }
}
async function lee() {
  await refresca();
  setTimeout(lee, CADA);
}
lee();
