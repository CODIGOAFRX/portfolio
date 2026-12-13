import { pistas, paso, salida, avanzar, recolocar, longitud, combo, limitar, altura } from './motor.js'
import { escena } from './dibujo.js'
import { crearAudio } from './audio.js'

const $ = s => document.querySelector(s)
const menu=$('#menu'), carrera=$('#carrera'), panel=$('#panel'), taller=$('#taller')
const canvas=$('#mundo'), audio=crearAudio()
const teclas={KeyD:'gas',ArrowRight:'gas',KeyA:'freno',ArrowLeft:'freno'}
const pulsaciones=new Map(), mandos={}
const pedales=[...document.querySelectorAll('[data-accion]')]
const numero=n=>Math.floor(n).toLocaleString('es-ES')
const crono=t=>Math.floor(t/60)+':'+(Math.floor(t*100)%6000/100).toFixed(2).padStart(5,'0').replace('.',',')
const ultima=pistas.length-1
const camaras=['Dinámica','Persecución','Lateral']
const acabados=[
  ['Naranja MX',0xff5008],['Azul eléctrico',0x199aff],['Lima',0xb7f020],
  ['Fucsia',0xf1287a],['Violeta',0x8447ff],['Blanco polar',0xf8faff]
]
const clave='rafaga-3d-v1'
let video, bici, pausa=false, fin=false, pendiente=0, ultimo=0, caida=0
let indice=0, seleccion=0, ambiente=0, camara=0, color=0, angulo=-.48, arrastre=null
let marcas=[], sonido=true, duracion=0
try {
  const d=JSON.parse(localStorage.getItem(clave))
  if(Array.isArray(d?.marcas)) marcas=d.marcas.map(m=>
    [m?.puntos,m?.distancia,m?.tiempo].every(Number.isFinite)?m:null)
  if(Number.isInteger(d?.color)&&acabados[d.color]) color=d.color
  if(Number.isInteger(d?.camara)&&camaras[d.camara]) camara=d.camara
  sonido=d?.sonido!==false
} catch { /* Los récords duran la sesión si el navegador bloquea el almacenamiento. */ }
function guardar(){
  try { localStorage.setItem(clave,JSON.stringify({marcas,sonido,camara,color})) } catch {}
}
function icono(id, simbolo, texto) {
  $(id+' use').setAttribute('href','#'+simbolo)
  $(id).setAttribute('aria-label',texto)
  $(id).title=texto
}
function altavoz() {
  audio.silenciar(!sonido)
  icono('#sonido',sonido?'audio':'mudo',sonido?'Silenciar':'Activar sonido')
}
altavoz()
$('#sonido').onclick=()=>{
  sonido=!sonido
  altavoz()
  audio.activar()
  guardar()
  audio.efecto('clic')
}
$('#ampliar').hidden=!document.fullscreenEnabled
$('#ampliar').onclick=async()=>{
  try {
    if(document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch { $('#ampliar').hidden=true }
}
document.onfullscreenchange=()=>icono('#ampliar',document.fullscreenElement?'salir':'pantalla',
  document.fullscreenElement?'Salir de pantalla completa':'Pantalla completa')

function medalla(puntos,p) {
  return ['Sin medalla','Bronce','Plata','Oro'][p.metas.filter(n=>puntos>=n).length]
}

const tarjetas=pistas.slice(0,ultima).map((p,i)=>{
  const el=document.createElement('button')
  el.className='pista'
  el.style.setProperty('--foto','url("/proyecto/rafaga/vista'+(i>>1)+'.webp")')
  el.style.setProperty('--pos',i%2?'100%':'0%')
  el.innerHTML='<em>0'+(i+1)+'</em><span>'+p.nombre+'<small>'+p.nivel+' · '+longitud(p)+' m</small><small></small></span><i></i>'
  el.onclick=()=>{ seleccionar(i); audio.activar(); audio.efecto('clic') }
  $('#circuitos').append(el)
  return el
})
function seleccionar(i) {
  seleccion=i
  const pagina=Math.floor(i/4)
  $('#cuenta').textContent=pagina?'05 – 08':'01 – 04'
  tarjetas.forEach((el,j)=>{
    el.setAttribute('aria-pressed',j===i)
    el.hidden=Math.floor(j/4)!==pagina
    el.querySelector('small:last-child').textContent=marcas[j]?
      medalla(marcas[j].puntos,pistas[j])+' · '+numero(marcas[j].puntos)+' pts':''
  })
  $('#infinito').title=marcas[ultima]?'Mejor distancia · '+numero(marcas[ultima].distancia)+' m':'Una sola vida y una pista nueva en cada intento'
  $('#jugar').setAttribute('aria-label','Jugar en '+pistas[i].nombre)
}
seleccionar(0)
function pasar() {
  seleccionar(seleccion<4?4:0)
  audio.activar()
  audio.efecto('clic')
}
$('#prev').onclick=$('#next').onclick=pasar
let inicioGesto=0
$('#circuitos').ontouchstart=e=>{ inicioGesto=e.touches[0].clientX }
$('#circuitos').ontouchend=e=>{
  if(Math.abs(e.changedTouches[0].clientX-inicioGesto)>54) { e.preventDefault(); pasar() }
}

function mostrar(titulo,ayuda,acciones,resumen='') {
  soltar()
  $('#titulo').textContent=titulo
  $('#ayuda').hidden=!ayuda
  $('#resultado').hidden=!resumen
  $('#resultado').innerHTML=resumen
  const caja=$('#opciones')
  caja.replaceChildren()
  acciones.forEach(([texto,fn],i)=>{
    const boton=document.createElement('button')
    boton.textContent=texto
    if(!i) boton.className='primario'
    boton.onclick=()=>{ panel.close(); fn() }
    caja.append(boton)
  })
  panel.showModal()
  caja.firstChild.focus({preventScroll:true})
  panel.scrollTop=0
}
function preparar() {
  try {
    video??=escena(canvas)
    video.limpiar()
    video.personalizar(acabados[color][1])
  } catch(error) {
    console.error(error)
    mostrar('No hay imagen 3D',false,[['Volver',inicio]],'<p>Activa WebGL 2 y la aceleración gráfica del navegador y vuelve a abrir el juego.</p>')
    return false
  }
  audio.activar()
  menu.hidden=true
  carrera.hidden=false
  return true
}
function inicio() {
  bici=null
  pausa=fin=false
  arrastre=null
  audio.actualizar(null,0)
  seleccionar(seleccion)
  menu.hidden=false
  carrera.hidden=taller.hidden=$('#pausa').hidden=$('#vista').hidden=true
  $('#jugar').focus({preventScroll:true})
}

const pinturas=acabados.map(([nombre,hex],i)=>{
  const btn=document.createElement('button')
  btn.style.setProperty('--color','#'+hex.toString(16).padStart(6,'0'))
  btn.setAttribute('aria-label',nombre)
  btn.onclick=()=>{ aplicar(i); audio.efecto('clic') }
  $('#pinturas').append(btn)
  return btn
})
function aplicar(i) {
  color=i
  pinturas.forEach((el,j)=>el.setAttribute('aria-pressed',j===color))
  $('#acabado').textContent=acabados[i][0]
  video.personalizar(acabados[i][1])
  guardar()
}
$('#garaje').onclick=()=>{
  if(!preparar()) return
  $('#hud').hidden=true
  taller.hidden=false
  aplicar(color)
  audio.efecto('clic')
}
$('#listo').onclick=inicio
canvas.onpointerdown=e=>{
  if(taller.hidden) return
  canvas.setPointerCapture(e.pointerId)
  arrastre={x:e.clientX,angulo}
}
canvas.onpointermove=e=>{ if(arrastre) angulo=arrastre.angulo+(e.clientX-arrastre.x)*.012 }
canvas.onlostpointercapture=()=>{ arrastre=null }

function jugar(i=seleccion,semilla) {
  if(!preparar()) return
  soltar()
  indice=i
  if(i<ultima) seleccion=i
  pausa=fin=false
  bici=salida(pistas[i],semilla)
  ambiente=bici.pista.infinita?bici.pista.semilla%8:i
  caida=pendiente=duracion=0
  vaciarVideo()
  $('#hud').hidden=$('#pausa').hidden=$('#vista').hidden=false
  $('#nombre').textContent=bici.pista.nombre
  $('#aviso').replaceChildren()
  $('#vista').title='Cámara · '+camaras[camara]
  audio.efecto('salida')
}
$('#jugar').onclick=()=>jugar()
$('#infinito').onclick=()=>jugar(ultima)
$('#controles').onclick=()=>mostrar('Controles',true,[['Jugar',()=>jugar()],['Volver',inicio]])
$('#vista').onclick=()=>{
  camara=(camara+1)%camaras.length
  $('#vista').title='Cámara · '+camaras[camara]
  if(!repeticion) mensaje(camaras[camara],'Cámara',.78)
  guardar()
}

function continuar() { pausa=false; ultimo=performance.now() }
function pausar() {
  if(!bici || pausa || fin || repeticion) return
  pausa=true
  audio.actualizar(null,0)
  const opciones=[['Continuar',continuar],['Reiniciar',()=>jugar(indice)],['Circuitos',inicio]]
  if(guardados>45) opciones.splice(1,0,['Ver repetición',repetir])
  mostrar('Pausa',true,opciones)
}
$('#pausa').onclick=pausar
panel.oncancel=e=>{
  e.preventDefault()
  panel.close()
  if(pausa) continuar()
  else inicio()
}

function resultado() {
  const {puntos,x,tiempo,fallos,pista}=bici, r=marcas[indice]
  let texto
  const opciones=[]
  if(pista.infinita) {
    texto='<strong>'+numero(x)+' m · '+numero(puntos)+' pts</strong>'+
      'Mejor distancia · '+numero(r.distancia)+' m<br>Mejor puntuación · '+numero(r.puntos)+' pts'
    opciones.push(['Nueva ruta',()=>jugar(indice)],['Repetir esta ruta',()=>jugar(indice,pista.semilla)])
  } else {
    const siguiente=pista.metas.find(n=>puntos<n)
    texto='<strong>'+numero(puntos)+' pts · '+crono(tiempo)+'</strong>'+
      pista.nombre+' · '+fallos+(fallos===1?' caída':' caídas')+'<br>'+
      medalla(puntos,pista)+(siguiente?' · Siguiente a '+numero(siguiente)+' pts':'')+
      '<br>Récord · '+numero(r.puntos)+' pts<br>Mejor tiempo · '+crono(r.tiempo)
    if(indice<ultima-1) opciones.push(['Siguiente circuito',()=>jugar(indice+1)])
    else opciones.push(['Modo infinito',()=>jugar(ultima)])
    opciones.push(['Repetir',()=>jugar(indice)])
  }
  if(guardados>45) opciones.push(['Ver repetición',repetir])
  opciones.push(['Circuitos',inicio])
  mostrar(pista.infinita?'Fin de la ruta':'¡Meta!',false,opciones,texto)
}
function terminar() {
  fin=true
  audio.actualizar(null,0)
  const {puntos,x,tiempo}=bici, r=marcas[indice]
  marcas[indice]={puntos:Math.max(puntos,r?.puntos??0),tiempo:Math.min(tiempo,r?.tiempo??Infinity),
    distancia:Math.max(Math.floor(x),r?.distancia??0)}
  guardar()
  if(!bici.pista.infinita) audio.efecto('meta')
  resultado()
}

// Últimos seis segundos de la carrera a 40 Hz, sin acumular memoria en Infinito.
const muestras=Array.from({length:240},()=>({}))
const campos=['x','y','vx','vy','ang','giro','rueda','aire','tiempo','trasera','delantera','compresion']
let guardados=0, tick=0, repeticion=null
function vaciarVideo() { guardados=tick=0; repeticion=null }
function grabar() {
  if(!bici.arranque || ++tick%6) return
  const m=muestras[guardados++%muestras.length]
  for(const k of campos) m[k]=bici[k]
  m.gas=bici.gas; m.freno=bici.freno
}
function repetir() {
  pausa=false
  $('#hud').hidden=$('#pausa').hidden=true
  $('#salir-repeticion').hidden=false
  video.limpiar()
  repeticion={cursor:Math.max(0,guardados-muestras.length),moto:{...bici,estado:'carrera'}}
}
function salirRepeticion() {
  repeticion=null
  video.limpiar()
  $('#hud').hidden=$('#pausa').hidden=false
  $('#salir-repeticion').hidden=true
  if(fin) resultado()
  else pausar()
}
$('#salir-repeticion').onclick=salirRepeticion
function reproducir(dt) {
  const {cursor,moto}=repeticion, j=Math.floor(cursor)
  if(j>=guardados-1) return salirRepeticion()
  const a=muestras[j%muestras.length],b=muestras[(j+1)%muestras.length]
  for(const k of campos) moto[k]=a[k]+(b[k]-a[k])*(cursor-j)
  moto.gas=a.gas; moto.freno=a.freno
  video.pintar(moto,dt*.55,ambiente,0,camara)
  repeticion.cursor+=dt*22
}

function mensaje(texto,sub='',t=1) {
  duracion=t
  const caja=$('#aviso')
  caja.textContent=texto
  if(sub) {
    const small=document.createElement('small')
    small.textContent=sub
    caja.append(small)
  }
}
function evento(tipo,suma,fino) {
  if(tipo==='caida') {
    audio.efecto('caida')
    video.golpe(bici,14)
    mensaje('¡Caída!',bici.pista.infinita?'Fin del intento':'Vuelta al último control',1.45)
  } else if(tipo==='salto') {
    video.golpe(bici,bici.impacto)
    audio.efecto('salto',limitar(bici.impacto/9,.35,1.45))
    if(bici.vueltas) audio.efecto('combo')
    mensaje(combo(bici) || (fino?'¡Limpio!':'Salto'),
      '+'+numero(suma)+' pts'+(bici.cadena>1?' · Racha de '+bici.cadena:fino?' · Perfecto':''),.88)
  } else if(tipo==='control') {
    audio.efecto('control')
    if(duracion<=0) mensaje('Punto de control','',.58)
  } else if(tipo==='vuelo') audio.efecto('vuelo')
}
function texto(sel,t) {
  const el=$(sel)
  if(el.textContent!==t) el.textContent=t
}
const perfil=$('#perfil').getContext('2d')
function mostrarPerfil(b) {
  const nivel=altura(b.pista,b.x)
  perfil.clearRect(0,0,510,100)
  perfil.beginPath()
  for(let px=0;px<=510;px+=3) {
    const h=altura(b.pista,b.x+(px-64)/5.5)
    perfil.lineTo(px,limitar(58+(nivel-h)*3.3,8,90))
  }
  perfil.strokeStyle='#fffae7'
  perfil.lineWidth=4
  perfil.stroke()
  perfil.lineTo(510,100)
  perfil.lineTo(0,100)
  perfil.fillStyle='#0615218a'
  perfil.fill()
  perfil.beginPath()
  perfil.arc(64,58-(b.y-nivel)*3.3,10,0,Math.PI*2)
  perfil.fillStyle='#ff570b'
  perfil.fill()
  perfil.stroke()
}
function hud() {
  const b=bici, largo=longitud(b.pista)
  mostrarPerfil(b)
  texto('#puntos',numero(b.puntos)+' pts')
  texto('#distancia',numero(Math.max(0,Math.min(b.x,largo)))+' m')
  const tramo=b.pista.infinita?(b.x%100)/100:Math.min(1,b.x/largo)
  $('#progreso i').style.width=(tramo*100).toFixed(2)+'%'
  const v=Math.round(b.vx*3.6)
  texto('#velocidad span',String(v))
  $('#velocidad i').style.setProperty('--gas',limitar(v,3,100)+'%')
  texto('#tiempo',b.pista.infinita?'Récord · '+numero(Math.max(b.x,marcas[indice]?.distancia??0))+' m':crono(b.tiempo))
  const parado=!b.arranque || (!b.vx && !b.aire)
  const tactil=matchMedia('(pointer: coarse)').matches
  texto('#salida',parado?(tactil?'Mantén pulsado el gas':'Mantén D o la flecha derecha'):'')
  if(b.estado==='carrera' && b.aire>.25 && combo(b)) {
    if($('#aviso').firstChild?.textContent!==combo(b)) mensaje(combo(b),'En el aire',.4)
    duracion=.4
  } else if(duracion<=0 && $('#aviso').firstChild) $('#aviso').replaceChildren()
}

function actualizar() {
  for(const btn of pedales) {
    const key=btn.dataset.accion
    mandos[key]=[...pulsaciones.values()].includes(key)
    btn.classList.toggle('pulsado',mandos[key])
  }
}
function soltar() { pulsaciones.clear(); actualizar() }
function liberar(id) { pulsaciones.delete(id); actualizar() }
for(const boton of pedales) {
  boton.oncontextmenu=e=>e.preventDefault()
  boton.onpointerdown=e=>{
    e.preventDefault()
    boton.setPointerCapture(e.pointerId)
    pulsaciones.set(e.pointerId,boton.dataset.accion)
    actualizar()
  }
  boton.onlostpointercapture=boton.onpointercancel=boton.onpointerup=e=>liberar(e.pointerId)
}

window.onkeydown=e=>{
  if(e.ctrlKey||e.altKey||e.metaKey||panel.open||e.repeat) return
  if(repeticion) {
    if(e.code==='Escape') salirRepeticion()
    return
  }
  if(!taller.hidden) {
    if(e.code==='Escape') inicio()
    return
  }
  if(!bici) {
    if(e.code==='Enter' && document.activeElement===document.body) jugar()
    return
  }
  if(e.code==='Escape') { e.preventDefault(); pausar(); return }
  if(teclas[e.code]) {
    e.preventDefault()
    pulsaciones.set(e.code,teclas[e.code])
    actualizar()
  }
}
window.onkeyup=e=>liberar(e.code)
window.onblur=pausar
document.onvisibilitychange=()=>{ if(document.hidden) pausar() }

function cuadro(t) {
  const dt=limitar((t-ultimo)*.001,0,.08)
  ultimo=t
  if(!taller.hidden) {
    if(!arrastre && !matchMedia('(prefers-reduced-motion: reduce)').matches) angulo+=dt*.33
    video.garaje(angulo)
  } else if(repeticion) reproducir(dt)
  else if(bici && !pausa && !fin) {
    duracion-=dt
    if(bici.estado==='caida') {
      caida+=dt
      if(caida>1.45 && !bici.pista.infinita) {
        recolocar(bici)
        video.limpiar()
        vaciarVideo()
        caida=pendiente=duracion=0
      }
    } else {
      pendiente+=dt
      while(pendiente>=paso && bici.estado==='carrera') {
        avanzar(bici,mandos,evento)
        grabar()
        pendiente-=paso
      }
    }
    hud()
    video.pintar(bici,dt,ambiente,caida,camara)
    audio.actualizar(bici,dt)
    if(bici.estado==='meta'||(bici.pista.infinita&&caida>1.45)) terminar()
  }
  requestAnimationFrame(cuadro)
}
requestAnimationFrame(cuadro)
