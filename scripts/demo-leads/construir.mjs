// node construir.mjs → ../../proyecto/leads/demo
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { gzipSync } from 'node:zlib';

const aqui = fileURLToPath(new URL('.', import.meta.url)), leads = resolve(aqui, '../../../apileads'), destino = resolve(aqui, '../../proyecto/leads/demo');
const suyo = createRequire(join(leads, 'frontend/package.json')), traer = (n) => import(pathToFileURL(suyo.resolve(n)).href);
const { build } = await traer('vite'), react = (await traer('@vitejs/plugin-react')).default;

// El backend, de la rama que se despliega: ya viene sin herramientas de pruebas.
const obra = mkdtempSync(join(tmpdir(), 'demo-leads-')), git = (...a) => execFileSync('git', ['-C', leads, ...a], { maxBuffer: 1 << 28 });
writeFileSync(join(obra, 'b.tar'), git('archive', 'origin/produccion', 'backend'));
execFileSync('tar', ['-xf', 'b.tar'], { cwd: obra });
mkdirSync(join(obra, 'backend/bin'), { recursive: true });
writeFileSync(join(obra, 'backend/bin/demo.php'), git('show', 'origin/main:backend/bin/demo.php'));
// Los dossieres pesan 5 MB y son de la escuela: en la demo va uno de una línea.
const PDF = '%PDF-1.4\n1 0 obj<</Type/Catalog/Pages 2 0 R>>endobj\n2 0 obj<</Type/Pages/Kids[3 0 R]/Count 1>>endobj\n3 0 obj<</Type/Page/Parent 2 0 R/MediaBox[0 0 420 595]/Contents 4 0 R/Resources<</Font<</F<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold>>>>>>>>endobj\n4 0 obj<</Length 58>>stream\nBT /F 24 Tf 60 300 Td (Dossier de ejemplo) Tj ET          \nendstream endobj\ntrailer<</Root 1 0 R>>\n%%EOF';
const correos = join(obra, 'backend/database/correos');
for (const f of readdirSync(correos)) {
  if (f.endsWith('.pdf')) writeFileSync(join(correos, f), PDF);
  else writeFileSync(join(correos, f), readFileSync(join(correos, f), 'utf8').replace(/\b(\+34 ?)?[679]\d{2}([ .]?\d{2,3}){2,3}\b/g, '600 00 00 00'));
}
for (const f of ['.env', 'composer.lock']) rmSync(join(obra, 'backend', f), { force: true });

rmSync(destino, { recursive: true, force: true });
mkdirSync(destino, { recursive: true });
/** Guarda comprimido (gzip, con extensión .bin para que ningún servidor lo toque) y devuelve su dirección, con el tamaño para la barra de progreso. */
const guardar = (nombre, datos) => { const gz = gzipSync(datos, { level: 9 }), h = createHash('sha256').update(gz).digest('hex').slice(0, 10), f = `${nombre}-${h}.bin`; writeFileSync(join(destino, f), gz); return `/proyecto/leads/demo/${f}?b=${gz.length}`; };
// Un zip sin comprimir por dentro: ya lo comprime el .gz de fuera.
execFileSync(process.platform === 'win32' ? 'C:/Windows/System32/tar.exe' : 'zip', process.platform === 'win32' ? ['-a', '-cf', 'codigo.zip', '--options', 'zip:compression=store', 'backend'] : ['-qr0', 'codigo.zip', 'backend'], { cwd: obra });
const php = join(aqui, 'node_modules/@php-wasm/web-8-3/asyncify');
const motor = guardar('php', readFileSync(join(php, '8_3_37/php_8_3.wasm'))), codigo = guardar('backend', readFileSync(join(obra, 'codigo.zip')));
rmSync(obra, { recursive: true, force: true });

const alias = { '@leads': join(leads, 'frontend/src'), '@php-asyncify': join(php, 'php_8_3.js'), react: join(leads, 'frontend/node_modules/react'), 'react-dom': join(leads, 'frontend/node_modules/react-dom') };
const AVISOS = [
  [/toast\.error\('Modo pruebas:[^']*'\)/, "toast.ok('Correo preparado. En esta demo no sale de verdad.')"],
  [/<Alert tone="error">\s*Modo pruebas:[\s\S]*?<\/Alert>/, '<Alert tone="info">En esta demo el correo no sale. En la escuela se envía desde el buzón de cada comercial.</Alert>'],
];
const arreglos = { name: 'demo', enforce: 'pre', transform(texto, id) {
  if (/styles[\\/]index\.css$/.test(id)) return texto.replace(/@font-face\s*\{[^}]*\}/g, '');
  // La aplicación avisa a la comercial de que falta configurar el servidor de correo. En la demo se dice de otra manera.
  if (/[\\/]frontend[\\/]src[\\/].*\.jsx?$/.test(id) && /MAIL_TRANSPORT=log/.test(texto)) return AVISOS.reduce((t, [de, a]) => t.replace(de, a), texto);
  // El motor se descarga aparte y comprimido: que no lo empaquete también Vite.
  if (/asyncify[\\/]php_8_3\.js$/.test(id)) return texto.replace(/const dependencyFilename = new URL\([^)]*\)\s*\.href;/, "const dependencyFilename = '';");
} };
await build({ root: aqui, configFile: false, base: '/proyecto/leads/demo/', plugins: [arreglos, react()], resolve: { alias }, define: { __MOTOR__: JSON.stringify(motor), __CODIGO__: JSON.stringify(codigo) }, worker: { format: 'es', plugins: () => [arreglos] }, logLevel: 'warn', build: { outDir: destino, emptyOutDir: false, target: 'es2023', modulePreload: { polyfill: false }, assetsInlineLimit: 0, chunkSizeWarningLimit: 2000 } });
writeFileSync(join(destino, 'LICENCIAS.txt'), `Esta demo ejecuta PHP 8.3 compilado a WebAssembly por el proyecto WordPress Playground (GPL-2.0 o posterior).
Código: https://github.com/WordPress/wordpress-playground (paquetes @php-wasm/universal y @php-wasm/web-8-3, 3.1.72)
Código de la demo, con la misma licencia: https://github.com/CODIGOAFRX/portfolio/tree/main/scripts/demo-leads
PhpSpreadsheet y php-jwt: licencias MIT y BSD-3. Tipografía Archivo: SIL Open Font License 1.1.
`);
if (existsSync(join(leads, 'frontend/public/favicon.png'))) cpSync(join(leads, 'frontend/public/favicon.png'), resolve(destino, '../favicon.png'));
console.log(motor, codigo);
