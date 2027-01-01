// Antes de pintar nada: el modo que eligió quien visita (sin elegir, rojo, que es el de la aplicación) y el telón de la carga.
try { if (localStorage.getItem('cortex-modo') === 'oscuro') document.documentElement.dataset.modo = 'oscuro'; } catch { /* sin permiso para guardar */ }
document.documentElement.classList.add('cargando');
// Pase lo que pase, la página se ve.
setTimeout(() => document.documentElement.classList.remove('cargando'), 9000);
