// El interruptor de la portada maneja la demo de abajo y refleja cómo está de verdad.
const palanca = document.getElementById("palanca");
const estado = document.getElementById("estado");
const pista = document.getElementById("pista");
const demo = document.getElementById("demo");
const etiqueta = document.querySelector(".magneto label");

palanca.addEventListener("change", () => {
  demo.contentWindow.postMessage({ cuadro: palanca.checked ? "encender" : "apagar" }, location.origin);
  // En una pantalla pequeña la demo queda por debajo: hay que llevar hasta ella.
  const { top } = demo.getBoundingClientRect();
  if (palanca.checked && top > innerHeight * 0.6) demo.scrollIntoView({ block: innerWidth < 640 ? "start" : "nearest" });
});

addEventListener("message", ({ origin, source, data }) => {
  if (origin !== location.origin || source !== demo.contentWindow || data?.cuadro !== "estado") return;
  const { vivos, total, ocupado } = data;
  palanca.disabled = ocupado;
  if (!ocupado) palanca.checked = vivos === total;
  etiqueta.textContent = palanca.checked ? "Apagar la tienda" : "Encender la tienda";
  estado.textContent = vivos ? `${vivos} de ${total} servicios en marcha` : "Todo apagado";
  if (vivos === total && !ocupado) pista.textContent = "Ahora pulsa «pagos» en el mapa y apágalo: verás quién se queda sin servicio.";
});
