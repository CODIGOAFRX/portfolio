/** El backend de Leads dentro de un Web Worker: PHP 8.3 en WebAssembly con SQLite en memoria. */
import { loadPHPRuntime, PHP } from '@php-wasm/universal';
import * as cargador from '@php-asyncify';

const RAIZ = '/app', BD = `${RAIZ}/demo.sqlite`;
const contar = (paso, parte) => postMessage({ paso, parte });
let php, turno = Promise.resolve();

/** Descarga un .gz contando los bytes y lo deja descomprimido. */
async function bajar(url, desde, hasta) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`No se ha podido descargar ${url}`);
  const total = Number(new URL(url, location).searchParams.get('b')) || 1;
  let van = 0;
  const cuenta = new TransformStream({ transform(trozo, c) { van += trozo.byteLength; contar('descarga', desde + (hasta - desde) * Math.min(van / total, 1)); c.enqueue(trozo); } });
  return new Response(r.body.pipeThrough(cuenta).pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}

async function arrancar({ motor, codigo }) {
  const [wasm, zip] = await Promise.all([bajar(motor, 0, 0.85), bajar(codigo, 0, 0.85)]);
  contar('arranca', 0.88);
  const id = await loadPHPRuntime(cargador, { processId: 1, instantiateWasm(info, listo) { WebAssembly.instantiate(wasm, info).then(({ instance, module }) => listo(instance, module)); return {}; } });
  php = new PHP(id);
  php.mkdir(RAIZ);
  php.writeFile('/codigo.zip', new Uint8Array(zip));
  const clave = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(48))));
  await correr(`$z = new ZipArchive(); $z->open('/codigo.zip'); $z->extractTo('${RAIZ}'); $z->close(); unlink('/codigo.zip'); @mkdir('${RAIZ}/backend/storage/logs', 0777, true);`);
  php.writeFile(`${RAIZ}/backend/.env`, [`DB_DSN=sqlite:${BD}`, `JWT_SECRET=${clave}`, 'ADMIN_EMAIL=admin@example.com', 'ADMIN_PASSWORD=AdminLocal2026', 'MAIL_TRANSPORT=log', 'APP_DEBUG=0'].join('\n'));
  contar('datos', 0.93);
  await correr(`$argv = ['demo.php']; require '${RAIZ}/backend/bin/demo.php';`);
}

async function correr(codigo) {
  const r = await php.run({ code: `<?php ${codigo}` });
  if (r.exitCode !== 0) throw new Error(r.errors || r.text);
  return r;
}

async function atender({ metodo, ruta, cabeceras, cuerpo }) {
  const consulta = ruta.split('?')[1] ?? '', servidor = { REQUEST_METHOD: metodo, REQUEST_URI: ruta, QUERY_STRING: consulta, REMOTE_ADDR: '127.0.0.1' };
  for (const [k, v] of Object.entries(cabeceras)) servidor[`HTTP_${k.toUpperCase().replaceAll('-', '_')}`] = v;
  const r = await php.run({ method: metodo, relativeUri: ruta, headers: cabeceras, body: cuerpo ? new Uint8Array(cuerpo) : undefined, $_SERVER: servidor, code: `<?php parse_str($_SERVER['QUERY_STRING'], $_GET); require '${RAIZ}/backend/public/index.php';` });
  if (r.errors) console.warn(r.errors);
  return { estado: r.httpStatusCode, cabeceras: Object.entries(r.headers).flatMap(([k, v]) => [].concat(v).map((x) => [k, x])), cuerpo: r.bytes };
}

// PHP atiende las peticiones de una en una, como haría un servidor con un solo proceso.
onmessage = ({ data: { id, tipo, ...lo } }) => {
  turno = turno.then(async () => {
    try { postMessage({ id, bien: tipo === 'arrancar' ? await arrancar(lo) ?? true : await atender(lo) }); } catch (e) { postMessage({ id, mal: String(e?.message ?? e).slice(0, 500) }); }
  });
};
