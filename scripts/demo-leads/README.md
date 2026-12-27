# Demo de Leads

Construye `/proyecto/leads/demo/`: la aplicación de verdad (la interfaz React y el backend PHP de `../apileads`)
ejecutándose entera en el navegador de quien la visita, con datos inventados. No hay servidor ni base de datos.

- **PHP 8.3 compilado a WebAssembly** ([WordPress Playground](https://github.com/WordPress/wordpress-playground), GPL-2.0 o posterior) dentro de un Web Worker, con SQLite en memoria.
- `src/red.js` cambia `fetch('/api/…')` por una llamada a ese PHP. La aplicación no sabe que está en una demo.
- Los datos salen de `backend/bin/demo.php`. Al recargar, todo vuelve a empezar.
- No sale nada fuera: los correos van a un registro en memoria y los enlaces de WhatsApp y teléfono están desactivados.
- Las tipografías comerciales de la escuela se cambian por Archivo (OFL).

`npm install` y `npm run build` (necesita `../apileads` con `frontend/node_modules`). El código de esta carpeta se
publica con la licencia GPL-2.0 o posterior, la misma que el PHP que usa.
