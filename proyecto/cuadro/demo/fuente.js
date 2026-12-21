// Portátil inventado para la demo web: responde como el detector de verdad, sin tocar ningún equipo.
const casa = "C:\\Users\\ana\\proyectos\\";
const ahora = () => Math.floor(Date.now() / 1000);
const dormir = (ms) => new Promise((r) => setTimeout(r, ms));
export const CADA = 250;

const P = "tienda", H = 3600;
// id, nombre, tecnología, proyecto, puerto, usa, segundos que tarda en arrancar, origen
const lista = [
  ["bd", "PostgreSQL", "PostgreSQL", P, 5432, [], 0.7],
  ["cache", "cache", "Redis", P, 6379, [], 0.5, "Docker"],
  ["pagos", "pagos", "Python", P, 8083, ["bd"], 0.9],
  ["catalogo", "catalogo", ".NET", P, 8082, ["bd", "cache"], 1.1],
  ["pedidos", "pedidos", "Java", P, 8081, ["bd", "pagos"], 1.7],
  ["api", "api", "Node.js", P, 3000, ["pedidos", "catalogo", "pagos", "cache"], 0.8],
  ["web", "web", "Vite", P, 5173, ["api"], 0.6],
  ["panel", "panel", "Grafana", "metricas", 3001, ["series"], 0.8, "Docker"],
  ["series", "series", "Prometheus", "metricas", 9090, [], 0.9, "Docker"],
  ["blog", "blog", "Astro", "blog", 4321, [], 0.8],
];
const programa = { PostgreSQL: "postgres.exe", Python: "python.exe", ".NET": "dotnet.exe", Java: "java.exe", "Node.js": "node.exe", Vite: "node.exe", Astro: "node.exe" };
const rama = { tienda: "rebajas-enero", metricas: "main", blog: "main" };
let pid = 4100;
const inicio = ahora();
const nodos = lista.map(([id, nombre, tecnologia, proyecto, puerto, usa, tarda, origen]) => ({
  id, tipo: "servicio", nombre, tecnologia, proyecto, rama: rama[proyecto], origen: origen ?? null,
  carpeta: casa + proyecto + (origen || id === "bd" || id === proyecto ? "" : `\\${id}`),
  puertos: [puerto], pid: origen ? 0 : (pid += 212), usa, tarda, vivo: proyecto !== P,
  desde: inicio - 5 * H, visto: inicio - 14 * H,
}));
const nodo = (id) => nodos.find((n) => n.id === id);
// Como si Cuadro ya los hubiera visto funcionar ayer: así cada uno tiene su sitio desde el principio.
const vistos = new Map(nodos.flatMap((n) => n.usa.map((id) => [`${n.id}>${id}`, inicio - 14 * H])));
let escenas = [{ nombre: P, piezas: lista.filter((x) => x[3] === P).map((x) => x[0]) }];
let tarea = null, aviso = null;

function enlaces() {
  const t = ahora(), sale = [];
  for (const n of nodos) for (const id of n.usa) {
    const a = nodo(id), clave = `${n.id}>${id}`;
    const breve = n.id === "web"; // las llamadas del navegador abren y cierran
    const abierta = n.vivo && a.vivo && !(n.proyecto === "metricas") && (!breve || Math.floor(Date.now() / 900) % 3 === 0);
    if (n.vivo && a.vivo && (abierta || !vistos.has(clave))) vistos.set(clave, t);
    if (!vistos.has(clave)) continue;
    const base = ["PostgreSQL", "Redis"].includes(a.tecnologia);
    sale.push({ de: n.id, a: id, puerto: a.puertos[0], abiertas: abierta ? (base ? 10 : 2) : 0, visto: n.proyecto === "metricas" ? 0 : vistos.get(clave), roto: n.vivo && !a.vivo, declarado: n.proyecto === "metricas" });
  }
  for (const [id, abiertas] of [["web", 3], ["blog", 1]]) if (nodo(id).vivo) sale.push({ de: "chrome", a: id, puerto: nodo(id).puertos[0], abiertas, visto: t, roto: false, declarado: false });
  return sale;
}

export async function estado() {
  const t = ahora();
  for (const n of nodos) if (n.vivo) n.visto = t;
  const todos = nodos.map(({ usa, tarda, ...n }) => ({ ...n, apagable: n.vivo, encendible: !n.vivo }));
  if (nodo("web").vivo || nodo("blog").vivo) todos.push({ id: "chrome", tipo: "cliente", nombre: "Chrome", tecnologia: "Cliente", proyecto: null, rama: null, carpeta: null, puertos: [], pid: 9120, desde: inicio - 2 * H, vivo: true, visto: t, origen: null, apagable: false, encendible: false });
  return structuredClone({ ahora: t, nodos: todos, enlaces: enlaces(), otros: [{ nombre: "Spotify", puertos: [57621] }, { nombre: "svchost", puertos: [135, 5040, 7680] }], escenas, tarea, aviso });
}

async function enciende(id) {
  const n = nodo(id);
  if (!n.vivo) {
    await dormir(n.tarda * 1000);
    Object.assign(n, { vivo: true, desde: ahora(), pid: n.origen ? 0 : (pid += 212) });
  }
}
async function apaga(id) {
  await dormir(260);
  nodo(id).vivo = false;
}

function empieza(texto, total, f) {
  if (tarea) throw new Error("Espera a que termine lo que está en marcha");
  tarea = { texto, hechas: 0, total };
  aviso = null;
  f().then((t) => { aviso = { texto: t, error: false, registro: null, cuando: ahora() }; tarea = null; });
}

/** Grupos de encendido: primero lo que no necesita a nadie. */
function grupos(ids) {
  const nivel = (id) => 1 + Math.max(-1, ...nodo(id).usa.filter((x) => ids.includes(x)).map(nivel));
  return [...Map.groupBy(ids, nivel)].sort((a, b) => a[0] - b[0]).map((g) => g[1]);
}

export async function ordena(ruta, { id, nombre }) {
  const n = id && nodo(id);
  const e = nombre && escenas.find((x) => x.nombre === nombre);
  const cuenta = (p) => p.then(() => { tarea.hechas++; });
  switch (ruta) {
    case "plan": {
      if (n.origen) return { contenedor: true, procesos: [] };
      const exe = programa[n.tecnologia];
      // Las webs se lanzan con npm: se cierra también lo que hay por encima.
      const arriba = exe === "node.exe" ? [{ exe, pid: n.pid - 8 }, { exe: "cmd.exe", pid: n.pid - 4 }] : [];
      return { contenedor: false, procesos: [...arriba, { exe, pid: n.pid }] };
    }
    case "apagar":
      return empieza(`Apagando ${n.nombre}`, 1, () => apaga(id).then(() => `${n.nombre} se ha cerrado.`));
    case "encender":
      return empieza(`Encendiendo ${n.nombre}`, 1, () => enciende(id).then(() => `${n.nombre} está en marcha.`));
    case "reiniciar":
      return empieza(`Reiniciando ${n.nombre}`, 1, async () => { await apaga(id); await enciende(id); return `${n.nombre} está en marcha.`; });
    case "escena/guardar": {
      const piezas = nodos.filter((x) => x.proyecto === nombre && x.vivo).map((x) => x.id);
      escenas = [...escenas.filter((x) => x !== e), { nombre, piezas }];
      aviso = { texto: `Escena ${nombre} guardada con ${piezas.length} servicios.`, error: false, registro: null, cuando: ahora() };
      return;
    }
    case "escena/borrar":
      escenas = escenas.filter((x) => x !== e);
      return;
    case "escena/encender": {
      const t = Date.now();
      return empieza(`Encendiendo ${nombre}`, e.piezas.length, async () => {
        for (const g of grupos(e.piezas)) await Promise.all(g.map((x) => cuenta(enciende(x))));
        return `${nombre} está en marcha: ${e.piezas.length} servicios en ${Math.max(1, Math.round((Date.now() - t) / 1000))} s.`;
      });
    }
    case "escena/apagar":
      return empieza(`Apagando ${nombre}`, e.piezas.length, async () => {
        for (const g of grupos(e.piezas).reverse()) await Promise.all(g.map((x) => cuenta(apaga(x))));
        return `${nombre} está apagada.`;
      });
  }
}

// Dentro de la página del proyecto, el interruptor grande maneja la tienda y esta le cuenta cómo va.
if (parent !== window) {
  document.documentElement.classList.add("incrustada");
  let antes = "";
  setInterval(() => {
    const suyos = nodos.filter((n) => n.proyecto === P);
    const d = { cuadro: "estado", vivos: suyos.filter((n) => n.vivo).length, total: suyos.length, ocupado: !!tarea };
    const firma = JSON.stringify(d);
    if (firma !== antes) parent.postMessage(d, location.origin);
    antes = firma;
  }, 120);
  addEventListener("message", (e) => {
    if (e.origin !== location.origin || e.source !== parent || tarea) return;
    if (!escenas.some((x) => x.nombre === P)) escenas.push({ nombre: P, piezas: nodos.filter((n) => n.proyecto === P).map((n) => n.id) });
    if (e.data?.cuadro === "encender") ordena("escena/encender", { nombre: P });
    if (e.data?.cuadro === "apagar") ordena("escena/apagar", { nombre: P });
  });
}
