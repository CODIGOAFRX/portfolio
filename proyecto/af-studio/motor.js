'use strict';
// Motor del secuenciador de la página. synth(), los volúmenes y las notas de Medianoche son los de
// studio/engine.js, patterns.js y session.js del repo AFStudio: si cambian allí, hay que traerlos.
const rate = 44100, tau = 2 * Math.PI;
const ondas = new Map();

function synth(id, note = 60, seconds = .36) {
  const k = Math.floor(id / 3), v = id % 3, drum = k < 3;
  const key = drum ? id : [id, note, seconds.toFixed(3)].join('/');
  if (ondas.has(key)) return ondas.get(key);
  const tail = [.62, .35, v === 1 ? .44 : .12, .055, v === 2 ? .55 : .23, .28][k];
  const a = new Float32Array(Math.ceil(rate * (drum ? tail : seconds + tail)));
  const f = 440 * 2 ** ((note - 69) / 12);
  const { sin, exp, tanh, min, max, imul } = Math;
  let seed = 737, prev = 0;
  for (let i = 0; i < a.length; i++) {
    const t = i / rate, p = t * f * tau;
    seed = (imul(seed, 1664525) + 1013904223) >>> 0;
    const noise = seed / 2147483648 - 1, h = noise - prev;
    prev = noise;
    let x = 0;
    if (k === 0) {
      const phase = tau * ([49, 57, 43][v] * t + 2.6 * (1 - exp(-54 * t)) + .37 * (1 - exp(-530 * t)));
      x = .94 * tanh(1.7 * sin(phase) * exp(-[9, 15, 7][v] * t)) + .12 * noise * exp(-230 * t);
    } else if (k === 1) {
      const clap = v === 2 && t < .033 ? t % .011 : t - (v === 2 ? .033 : 0);
      x = (v === 2 ? .06 : .52) * sin(tau * (185 * t + .54 * (1 - exp(-80 * t)))) * exp(-32 * t)
        + (.52 * noise + .20 * h) * exp(-(v === 1 ? 15 : 21) * clap);
    } else if (k === 2) {
      x = .29 * h * exp(-(v === 1 ? 12 : 54) * t) * (v === 2 ? min(t * 160, 1) : 1);
    } else {
      const env = min(t / (id === 14 ? .09 : .006), 1) * exp(-5 * max(0, t - seconds) / tail);
      if (k === 3) x = .76 * tanh(sin(p) + [.36, .06, .65][v] * sin(2 * p) * exp(-5 * t) + (v === 2 ? .38 : .12) * sin(3 * p) * exp(-8 * t));
      if (k === 4) x = .28 * (sin(p + .52 * sin(p * (v === 1 ? 3.01 : 2)) * exp(-5 * t)) + .39 * sin(p * 1.005) + .24 * sin(2 * p)) * exp(-(v === 2 ? .21 : 1.75) * t);
      if (k === 5) x = .43 * (sin(p + 1.4 * sin((v === 2 ? 3.47 : 2) * p) * exp(-9 * t)) + .22 * sin(2.007 * p)) * exp(-(v === 1 ? 6 : 2.5) * t);
      x *= env;
    }
    a[i] = x * min(1, (a.length - i) / 120);
  }
  ondas.set(key, a);
  return a;
}

// Filas del patrón: [nombre, sonido, volumen, pasos con golpe].
const filas = [
  ['Kick', 0, .87, [0, 7, 10, 14]],
  ['Clap', 5, .4, [4, 12]],
  ['Hat', 6, .48, [0, 2, 4, 6, 8, 10, 12, 14]],
  ['Snare', 3, .8, [4, 12]],
  ['Open Hat', 7, .29, [15]],
  ['Shaker', 8, .22, [3, 5, 7, 11, 13]],
  ['Rim', 4, .65, []],
  ['Sub Kick', 2, .65, []],
  ['Pluck', 16, .65, []],
].map(([nombre, sonido, vol, golpes]) => ({
  nombre, sonido, vol, muda: false, inicial: golpes,
  pasos: Array.from({ length: 16 }, (_, i) => golpes.includes(i)),
}));

// Bajo, acordes y melodía de la sesión: cuatro compases. Nota: [pulso, sonido, altura, segundos, ganancia].
const raices = [33, 29, 36, 31], acordes = [[57, 60, 64, 71], [53, 57, 60, 64], [55, 60, 64, 71], [55, 59, 62, 69]];
const pistas = [
  { nombre: 'Bajo', vol: .55, pan: 0, muda: false, notas: [] },
  { nombre: 'Piano eléctrico', vol: .61, pan: -.16, muda: false, notas: [] },
  { nombre: 'Melodía', vol: .49, pan: .21, muda: false, notas: [] },
];
for (let m = 0; m < 4; m++) {
  const t = m * 4;
  for (const [j, l, n] of [[0, 1.33, 0], [1.75, .48, 12], [2.5, .7, 0], [3.5, .36, 7]]) pistas[0].notas.push([t + j, 9, raices[m] + n, l * .6, 1]);
  acordes[m].forEach((n, j) => pistas[1].notas.push([t + j * .034, 12, n, 1.39, .75], [t + 2.75 + j * .018, 12, n, .48, .54]));
  if (m) for (const [j, n] of [[0, 2], [.75, 1], [1.5, 0], [2, 1], [3.25, 3]]) pistas[2].notas.push([t + j, 15, acordes[m][n] + 12, j === 2 ? .55 : .29, .9 - j * .06]);
}

const motor = {
  bpm: 100, sonando: false, ctx: null, paso: 0, hora: 0, cola: [],
  preparar() {
    if (this.ctx) return;
    const ac = this.ctx = new AudioContext({ latencyHint: 'interactive' });
    const limite = ac.createDynamicsCompressor();
    limite.threshold.value = -6; limite.ratio.value = 8; limite.attack.value = .002; limite.release.value = .14; limite.knee.value = 6;
    this.salida = ac.createGain();
    this.salida.gain.value = .88;
    this.medidor = ac.createAnalyser();
    this.medidor.fftSize = 1024;
    this.salida.connect(limite).connect(this.medidor).connect(ac.destination);
    this.bateria = ac.createGain();
    this.bateria.gain.value = .63;
    this.bateria.connect(this.salida);
    for (const p of pistas) {
      p.canal = ac.createGain();
      p.canal.gain.value = p.muda ? 0 : p.vol;
      const pan = ac.createStereoPanner();
      pan.pan.value = p.pan;
      p.canal.connect(pan).connect(this.salida);
    }
    this.buffers = new Map();
  },
  golpe(destino, sonido, nota, segundos, ganancia, cuando) {
    const datos = synth(sonido, nota, segundos);
    if (!this.buffers.has(datos)) {
      const b = this.ctx.createBuffer(1, datos.length, rate);
      b.copyToChannel(datos, 0);
      this.buffers.set(datos, b);
    }
    const fuente = this.ctx.createBufferSource(), g = this.ctx.createGain();
    fuente.buffer = this.buffers.get(datos);
    g.gain.value = ganancia;
    fuente.connect(g).connect(destino);
    fuente.start(Math.max(cuando, this.ctx.currentTime));
    fuente.onended = () => g.disconnect();
  },
  // Programa con un poco de adelanto para que el tempo no dependa del hilo de la página.
  programar() {
    const pulso = 60 / this.bpm;
    while (this.hora < this.ctx.currentTime + .18) {
      const s = this.paso % 16;
      for (const f of filas) if (f.pasos[s] && !f.muda) this.golpe(this.bateria, f.sonido, 60, .132, f.vol, this.hora);
      const desde = this.paso / 4;
      for (const p of pistas) for (const [t, id, n, seg, g] of p.notas) {
        if (t >= desde && t < desde + .25) this.golpe(p.canal, id, n, seg, g, this.hora + (t - desde) * pulso);
      }
      this.cola.push([this.hora, this.paso]);
      this.hora += pulso / 4;
      this.paso = (this.paso + 1) % 64;
    }
  },
  async empezar() {
    this.preparar();
    await this.ctx.resume();
    if (this.sonando) return;
    this.sonando = true;
    this.paso = 0; this.cola = [];
    this.salida.gain.setValueAtTime(.88, this.ctx.currentTime);
    this.hora = this.ctx.currentTime + .06;
    this.programar();
    this.reloj = setInterval(() => this.programar(), 40);
  },
  parar() {
    if (!this.sonando) return;
    this.sonando = false;
    clearInterval(this.reloj);
    this.salida.gain.setTargetAtTime(0, this.ctx.currentTime, .03);
    setTimeout(() => { if (!this.sonando) this.ctx.suspend(); }, 250);
  },
  // Último paso que ya se ha oído, o -1 si está parado.
  pasoActual() {
    if (!this.sonando) return -1;
    while (this.cola.length > 1 && this.cola[1][0] <= this.ctx.currentTime) this.cola.shift();
    return this.cola.length && this.cola[0][0] <= this.ctx.currentTime ? this.cola[0][1] : -1;
  },
  silenciar(p) {
    p.muda = !p.muda;
    if (p.canal) p.canal.gain.setTargetAtTime(p.muda ? 0 : p.vol, this.ctx.currentTime, .01);
  },
};
