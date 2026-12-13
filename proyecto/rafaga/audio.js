// Monocilíndrico de cuatro tiempos. A 6000 rpm hay 50 explosiones por segundo.
// Se sintetizan varios ciclos desiguales para que la combustión no suene a nota sostenida.
function muestras(ctx) {
  const hz = 44100, ciclos = 89, longitud = hz / 50
  const cilindro = ctx.createBuffer(1, ciclos * longitud, hz)
  const salida = cilindro.getChannelData(0)
  const aire = ctx.createBuffer(2, 3 * hz, hz)
  const piedras = ctx.createBuffer(1, 2 * hz, hz)
  const ruido = () => Math.random() * 2 - 1
  let inicio = 0
  for (let i = 1; i <= ciclos; i++) {
    const fin = Math.round(longitud * (i + (i === ciclos ? 0 : .025 * ruido())))
    const potencia = .88 + .12 * ruido()
    let soplo = 0
    for (let j = inicio; j < fin; j++) {
      const fase = (j - inicio) / (fin - inicio)
      const a = fase * 2 * Math.PI
      soplo += (ruido() - soplo) * .32
      const presion = Math.sin(a * 2) * .52 + Math.sin(a * 3) * .34 + Math.sin(a) * .36
      const escape = (Math.sin(a * 6) + .55 * Math.sin(a * 10) + soplo * 1.35) * Math.exp(-fase * 8)
      const admision = Math.sin(a * 4) * Math.exp(-Math.abs(fase - .61) * 21)
      salida[j] = Math.tanh(potencia * (presion + escape - admision * .52))
    }
    inicio = fin
  }
  for (let i = 0; i < 2; i++) {
    const canal = aire.getChannelData(i)
    for (let j = 0; j < canal.length; j++) canal[j] = ruido()
  }
  const tierra = piedras.getChannelData(0)
  let golpe = 0
  for (let i = 0; i < tierra.length; i++) {
    golpe = Math.random() < .005 ? Math.random() : golpe * .982
    tierra[i] = ruido() * (.13 + golpe)
  }
  return {cilindro, aire, piedras}
}

export function crearAudio() {
  let ctx, banco, master, conduccion, motor, viento, suelo
  let mudo = false, enMarcha = false, rpm = 1800, marcha = 0, corte = 0, gasPrevio = false
  const ajustar = (param, valor, tau = .035) => param.setTargetAtTime(valor, ctx.currentTime, tau)
  const unidad = v => Math.min(1, Math.max(0, v))

  function volumen(destino, valor) {
    const nodo = ctx.createGain()
    nodo.gain.value = valor
    nodo.connect(destino)
    return nodo
  }

  function filtro(tipo, frecuencia, q) {
    const f = ctx.createBiquadFilter()
    f.type = tipo
    f.frequency.value = frecuencia
    f.Q.value = q
    return f
  }

  function bucle(buffer, tipo, frecuencia, q) {
    const fuente = ctx.createBufferSource()
    fuente.buffer = buffer
    fuente.loop = true
    const color = filtro(tipo, frecuencia, q)
    const nivel = volumen(conduccion, 0)
    fuente.connect(color).connect(nivel)
    fuente.start()
    return {tono: fuente.playbackRate, color: color.frequency, nivel: nivel.gain}
  }

  function activar() {
    const Contexto = globalThis.AudioContext || globalThis.webkitAudioContext
    if (mudo || !Contexto) return
    try {
      if (!ctx) {
        ctx = new Contexto({latencyHint: 'interactive'})
        banco = muestras(ctx)
        const compresor = ctx.createDynamicsCompressor()
        compresor.threshold.value = -12
        compresor.knee.value = 8
        compresor.ratio.value = 5
        compresor.attack.value = .003
        compresor.release.value = .15
        compresor.connect(ctx.destination)
        master = volumen(compresor, .86)
        const graves = filtro('highpass', 38, .68)
        graves.connect(master)
        conduccion = volumen(graves, 0)
        motor = bucle(banco.cilindro, 'lowpass', 620, 1)
        viento = bucle(banco.aire, 'lowpass', 500, .64)
        suelo = bucle(banco.piedras, 'bandpass', 550, .8)
      }
      if (ctx.state !== 'running') ctx.resume().catch(() => {})
    } catch {
      ctx?.close().catch(() => {})
      ctx = null
    }
  }

  function silenciar(valor) {
    mudo = valor
    if (ctx) ajustar(master.gain, mudo ? 0 : .86, .008)
    if (mudo) actualizar(null)
  }

  // Los transitorios usan el reloj del dispositivo, incluso entre dos fotogramas.
  function pulso(tipo, de, a, duracion, nivel, espera = 0) {
    const t = ctx.currentTime + espera
    const amp = volumen(master, 0)
    amp.gain.setValueAtTime(0, t)
    amp.gain.linearRampToValueAtTime(nivel, t + .004)
    amp.gain.exponentialRampToValueAtTime(.0001, t + duracion)
    let fuente, frecuencia
    if (tipo === 'ruido') {
      fuente = ctx.createBufferSource()
      fuente.buffer = banco.aire
      const banda = filtro('bandpass', de, .75)
      fuente.connect(banda).connect(amp)
      frecuencia = banda.frequency
    } else {
      fuente = ctx.createOscillator()
      fuente.type = tipo
      fuente.connect(amp)
      frecuencia = fuente.frequency
    }
    frecuencia.setValueAtTime(de, t)
    frecuencia.exponentialRampToValueAtTime(a, t + duracion * .72)
    fuente.start(t)
    fuente.stop(t + duracion)
  }

  function efecto(nombre, intensidad = 1) {
    if (mudo || !ctx) return
    const fuerza = Math.min(1.45, Math.max(.25, intensidad))
    switch (nombre) {
      case 'clic':
        pulso('triangle', 880, 490, .078, .12)
        pulso('ruido', 4500, 1300, .05, .13)
        break
      case 'salida':
        pulso('triangle', 294, 294, .22, .13)
        pulso('triangle', 587, 587, .32, .14, .09)
        break
      case 'vuelo':
        pulso('ruido', 420, 2100, .38, .23 * fuerza)
        break
      case 'salto':
        pulso('sine', 145, 39, .3, .26 * fuerza)
        pulso('ruido', 1800, 200, .3, .26 * fuerza)
        pulso('ruido', 940, 350, .21, .19 * fuerza, .045)
        break
      case 'combo':
      case 'control':
      case 'meta': {
        const notas = nombre === 'meta' ? [392, 494, 587, 784, 1175]
          : nombre === 'combo' ? [659, 988, 1319] : [587, 784]
        notas.forEach((hz, i) => {
          const espera = (nombre === 'meta' ? .113 : .065) * i
          pulso('triangle', hz, hz, .33, .13, espera)
          pulso('sine', hz * 2, hz * 2, .19, .035, espera)
        })
        break
      }
      case 'caida':
        pulso('triangle', 195, 40, .49, .36)
        pulso('ruido', 1300, 180, .75, .58)
        pulso('ruido', 3200, 450, .6, .35, .15)
        pulso('triangle', 328, 120, .25, .17, .18)
        break
    }
  }

  // Velocidades de cambio en m/s. La histéresis evita los cambios en cadena en una cuesta.
  const cambios = [7, 12, 17, 22, 28]
  function actualizar(b, dt = 0) {
    if (!ctx) return
    if (mudo || !b?.arranque || b.estado !== 'carrera') {
      if (enMarcha) ajustar(conduccion.gain, 0, .014)
      enMarcha = false
      return
    }
    const v = Math.abs(b.vx), rapidez = unidad(v / 25)
    const gas = b.gas && !b.freno
    if (!enMarcha) {
      marcha = cambios.findIndex(tope => v < tope)
      if (marcha < 0) marcha = cambios.length - 1
      rpm = 1800
      corte = 0
      ajustar(conduccion.gain, 1)
      enMarcha = true
    }
    corte = Math.max(0, corte - dt)
    if (!b.aire && !corte) {
      if (v > cambios[marcha] && marcha < cambios.length - 1) {
        marcha++
        corte = .08
        pulso('ruido', 1140, 340, .095, .14)
      } else if (marcha && v < cambios[marcha - 1] * .72) {
        marcha--
      }
    }
    if (gasPrevio && !gas && rpm > 7000 && !b.aire) {
      pulso('ruido', 680, 190, .12, .23)
      pulso('sine', 158, 70, .092, .09)
    }
    gasPrevio = gas
    const carga = gas && !corte
    const objetivo = b.aire ? (carga ? 11100 : 2500)
      : Math.max(carga ? 3950 : 1750, v * 9050 / cambios[marcha] + (carga ? 1000 : 0))
    rpm += (Math.min(11100, objetivo) - rpm) * (1 - Math.exp(-dt * (carga ? 10 : 5)))
    const vibracion = Math.sin(b.tiempo * 37) * 65 + Math.sin(b.tiempo * 73) * 28
    const limitador = rpm > 10800 && Math.sin(b.tiempo * 87) > .3
    ajustar(motor.tono, (rpm + vibracion) / 6000, .022)
    ajustar(motor.color, (carga ? 620 : 230) + rpm * .085)
    ajustar(motor.nivel, limitador || corte ? .09 : carga ? .205 : .115, .014)
    ajustar(viento.nivel, rapidez ** 1.6 * (b.aire ? .49 : .32), .09)
    ajustar(viento.color, 280 + 890 * rapidez, .12)
    ajustar(suelo.tono, .46 + rapidez * 1.28)
    ajustar(suelo.color, b.freno ? 1750 : 430 + rapidez * 520)
    ajustar(suelo.nivel, b.aire ? 0 : Math.sqrt(rapidez) * (b.freno ? .72 : .38), .018)
  }

  return {activar, silenciar, actualizar, efecto}
}
