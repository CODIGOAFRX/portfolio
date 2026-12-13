export const paso = 1 / 240
export const limitar = (x, a, b) => Math.min(b, Math.max(a, x))
const vuelta = Math.PI * 2
export const normalizar = a => a - vuelta * Math.round(a / vuelta)
export const longitud = p => p.infinita ? Infinity : p.cotas.at(-1)[0]

// Cada salto define el ancho y la altura del despegue, la longitud de la
// recepción, el desnivel neto y el llano disponible hasta la siguiente subida.
const rampas = {
  s:[11, 3.5, 15, -3, 10], a:[15, 5.4, 22, 0, 7],  b:[14, 5, 23, -2, 8], c:[17, 7, 24, 2, 6],
  d:[13, 4, 17, -1, 5],   e:[16, 7.5, 28, -2, 6], f:[16, 8, 24, 3, 5],
  g:[14, 7, 30, -4, 3],   h:[19, 9.5, 32, 1, 2], i:[13, 5.6, 18, 1, 1],
  j:[20, 10.5, 35, -4, 3], k:[17, 9, 29, 4, 1], l:[15, 8.5, 32, -1, 4],
  m:[22, 5, 22, 3, 6],    n:[18, 4, 29, -5, 8], o:[12, 4.2, 16, 0, 1],
  x:[14, 7, 33, -8, 11],  y:[20, 10, 26, 6, 6], w:[10, 2, 9, -2, 2],
}

function montana(cotas, [subida,alto,bajada,delta,recta]) {
  const [x,y] = cotas.at(-1)
  cotas.push([x+subida,y+alto], [x+subida+bajada,y+delta], [x+subida+bajada+recta,y+delta])
}

function circuito(nombre,nivel,letras,metas) {
  const cotas = [[0,0],[12,0]]
  for (const letra of letras) montana(cotas,rampas[letra])
  const [x,y] = cotas.at(-1)
  cotas.push([x+20,y])
  return {nombre,nivel,cotas,metas}
}

export const pistas = [
  circuito('Sierra Dorada','Fácil','sbacbadca',[400,1600,3200]),
  circuito('Valle del Pino','Fácil','bdbabemacba',[600,2000,3800]),
  circuito('Cañón Rojo','Media','ebcfnxydeagafc',[750,2200,4400]),
  circuito('Costa Brava','Media','dffnbciewwagihca',[850,2400,5000]),
  circuito('Dunas de Fuego','Media','geiibnehchfeigxy',[1000,2800,5700]),
  circuito('Cumbre Polar','Difícil','gkhciemhjckbgjxk',[1250,3500,6800]),
  circuito('Volcán Negro','Difícil','ifglbooehjxykaliehg',[1450,3800,7600]),
  circuito('Colmillo de Hielo','Difícil','lhxgkfgiijxyekhgjodfjl',[1600,4200,8700]),
  {nombre:'Infinito',nivel:'Infinito',infinita:true,metas:[],cotas:[[0,0],[12,0]]}
]

// El generador avanza solo al entrar en otra montaña. Una semilla se puede
// reutilizar para entrenar la misma secuencia sin almacenar la pista completa.
function ampliar(p,x) {
  const c=p.cotas
  if (c.at(-1)[0] >= x+300) return
  const azar = () => {
    p.generador = (Math.imul(1664525,p.generador)+1013904223) >>> 0
    return p.generador / 4294967296
  }
  while (c.at(-1)[0] < x+300) {
    const [fin,y]=c.at(-1)
    const dificultad=Math.min(1,fin/1200)
    const subida=13+azar()*6
    const alto=subida*(.33+azar()*(.09+.13*dificultad))
    const delta=limitar((azar()-.5)*(4+4*dificultad)-y*.17,-4,Math.min(alto*.5,4))
    const bajada=alto*2+10+azar()*7-delta
    montana(c,[subida,alto,bajada,delta,2+azar()*6])
  }
  while(c[3][0]<x-180) c.splice(0,3)
}

// Hermite cúbico con tangentes nulas en las crestas y fondos. La misma
// función da el suelo visible y su derivada analítica para los contactos.
export function altura(p,x,derivada=false) {
  const puntos=p.cotas
  let i=0, j=puntos.length-1
  if(x<=puntos[0][0]) return derivada ? 0 : puntos[0][1]
  if(x>=puntos[j][0]) return derivada ? 0 : puntos[j][1]
  while(j-i>1) {
    const m=(i+j)>>1
    if(puntos[m][0]>x) j=m
    else i=m
  }
  const ancho=puntos[j][0]-puntos[i][0], desnivel=puntos[j][1]-puntos[i][1]
  const u=(x-puntos[i][0])/ancho
  return derivada ? desnivel*6*u*(1-u)/ancho : puntos[i][1]+desnivel*u*u*(3-2*u)
}

// Metros, segundos y radianes. La inercia se expresa por unidad de masa.
const radio=.355, eje=.38, semibatalla=.76
const gravedad=16, inercia=.59, extension=.07, tope=.15
const rigidez=gravedad/(2*extension), amortiguacion=13

export function salida(pista,semilla=Math.floor(Math.random()*4294967296)) {
  if (pista.infinita) {
    pista={...pista,cotas:[[0,0],[12,0]],semilla,generador:semilla}
    ampliar(pista,0)
  }
  return {
    pista,x:0,y:eje+radio,vx:0,vy:0,ang:0,giro:0,aire:0,rueda:0,tiempo:0,
    fallos:0,puntos:0,cadena:0,marca:0,arranque:false,guardado:0,control:null,
    vueltas:0,compresion:0,estado:'carrera',trasera:0,delantera:0,impacto:0,
    gas:false,freno:false,baseGiro:0,enSuelo:0
  }
}

export function recolocar(b) {
  const {pista,tiempo,fallos,control,marca,guardado}=b
  if(pista.infinita) return
  Object.assign(b,salida(pista),control,{tiempo,fallos,marca,control,guardado,puntos:guardado})
}

function guardarControl(b,emitir) {
  const {x,y,vx,vy,ang,giro,trasera,delantera,rueda}=b
  b.marca=x
  b.guardado=b.puntos
  b.control={x,y,vx,vy,ang,giro,trasera,delantera,rueda}
  emitir('control')
}

// Las dos ruedas son contactos independientes sobre el mismo sólido. El
// amortiguador reacciona a la velocidad en el eje, incluida la rotación.
function apoyo(b,offset,s,c) {
  const rx=offset*c+eje*s, ry=offset*s-eje*c
  const x=b.x+rx, y=b.y+ry
  const pendiente=altura(b.pista,x,true)
  const ny=1/Math.sqrt(1+pendiente*pendiente), nx=-pendiente*ny
  const brazo=rx*ny-ry*nx
  const vn=b.vx*nx+b.vy*ny+brazo*b.giro
  const profundidad=radio-(y-altura(b.pista,x))*ny
  const proyeccion=Math.max(.35,c*ny-s*nx)
  const compresion=profundidad/proyeccion
  const contacto=compresion>=-extension
  let fuerza=0
  if (contacto) {
    fuerza=Math.max(0,rigidez*(extension+compresion)-amortiguacion*vn)
    // Tope mecánico. El impulso elimina la penetración sin devolver
    // artificialmente toda la energía de un aterrizaje violento.
    if(compresion>tope) {
      const masaEfectiva=1/(1+brazo*brazo/inercia)
      const limite=(compresion-tope)*30
      fuerza=Math.max(fuerza,(limite-vn)*masaEfectiva/paso*.65)
    }
  }
  return {nx,ny,brazo,vn,contacto,fuerza,compresion:limitar(compresion,-extension,tope)}
}

function golpe(b,s,c,dx,dy,r) {
  const x=b.x+dx*c-dy*s
  return b.y+dx*s+dy*c-r<=altura(b.pista,x)
}

function caer(b,emitir) {
  b.impacto=Math.max(b.impacto,Math.abs(b.vy),Math.abs(b.giro)*.9)
  b.estado='caida'
  b.fallos++
  b.cadena=0
  emitir('caida')
}

function aterrizar(b,error,emitir) {
  if (b.aire>.32) {
    // Una vuelta puede terminar sobre una bajada: se cuentan los pasos
    // entre las dos posturas de apoyo, sin cambiar la orientación real.
    b.vueltas=Math.round(b.ang/vuelta)-b.baseGiro
    const n=Math.abs(b.vueltas)
    const fino=error<.28 && Math.abs(b.giro)<3
    b.cadena=n && fino ? Math.min(5,b.cadena+1) : 0
    const suma=Math.round((b.aire*32 + n*320 + (fino ? 50 : 0)) *
      (1+Math.max(0,n-1)*.5)*(1+Math.max(0,b.cadena-1)*.25))
    b.puntos+=suma
    emitir('salto',suma,fino)
  }
  b.aire=0
  b.vueltas=0
}

export function avanzar(b,k,emitir=()=>{}) {
  if(b.estado!=='carrera' || (!b.arranque && !k.gas)) return
  b.arranque=true
  b.tiempo+=paso
  b.freno=!!k.freno
  b.gas=!!k.gas && !b.freno
  const p=b.pista, s=Math.sin(b.ang), c=Math.cos(b.ang)
  const a=apoyo(b,-semibatalla,s,c), d=apoyo(b,semibatalla,s,c)
  b.trasera=a.compresion
  b.delantera=d.compresion
  b.compresion=Math.max(0,b.trasera,b.delantera)/tope
  // Casco, espalda y manillar pueden tocar antes que una rueda.
  if (golpe(b,s,c,.24,.89,.18) || golpe(b,s,c,-.28,.51,.22) ||
      golpe(b,s,c,.52,.33,.13)) return caer(b,emitir)
  let ax=0,ay=-gravedad,par=0
  if(a.contacto || d.contacto) {
    const rueda=d.contacto?d:a
    const error=Math.abs(normalizar(b.ang-Math.atan2(-rueda.nx,rueda.ny)))
    if(error>1.47) return caer(b,emitir)
    if(b.aire) {
      b.impacto=Math.max(0,a.contacto?-a.vn:0,d.contacto?-d.vn:0)
      if(error>1.16 && b.impacto>3.5) return caer(b,emitir)
      aterrizar(b,error,emitir)
    }
    b.enSuelo+=paso
    ax=a.fuerza*a.nx+d.fuerza*d.nx
    ay+=a.fuerza*a.ny+d.fuerza*d.ny
    par=a.brazo*a.fuerza+d.brazo*d.fuerza
    const carga=a.fuerza+d.fuerza
    // El empuje se transmite en la dirección tangente. La tracción
    // está limitada por la carga y desaparece al descargar la rueda.
    const avance=b.vx*rueda.ny-b.vy*rueda.nx
    const demanda=b.freno ? -17 : b.gas ? 12.5 : -1.6
    const fuerza=limitar(demanda-.025*avance*Math.abs(avance),-carga*1.25,b.gas?a.fuerza*1.65:carga)
    ax+=fuerza*rueda.ny
    ay-=fuerza*rueda.nx
    par+=fuerza*.51
  } else {
    b.enSuelo=0
    b.aire+=paso
    if(b.aire===paso) {
      b.impacto=0
      b.baseGiro=Math.round(b.ang/vuelta)
      emitir('vuelo')
    }
    // Sólo hay par de reacción y resistencia al giro. Ningún término
    // depende de la inclinación, de la altura ni de la futura recepción.
    const mando=b.gas?1:b.freno?-1:0
    // Transferencia progresiva de peso al despegar. Así un pequeño
    // rebote no aplica de golpe todo el par de una voltereta.
    const transferencia=limitar((b.aire-.04)/.12,0,1)
    par=inercia*(mando*7*transferencia-b.giro)*(mando?8.7:10.5)
  }
  b.vx=Math.max(0,b.vx+ax*paso)
  b.vy+=ay*paso
  b.giro+=par/inercia*paso
  b.ang+=b.giro*paso
  if(b.aire) {
    const rotacion=b.ang-b.baseGiro*vuelta
    b.vueltas=Math.sign(rotacion)*Math.floor((Math.abs(rotacion)+.56)/vuelta)
  }
  b.rueda+=(b.aire?b.vx:Math.hypot(b.vx,b.vy))*paso/radio
  const antes=b.x
  b.x+=b.vx*paso
  b.y+=b.vy*paso
  if(p.infinita) {
    b.puntos+=Math.floor(b.x)-Math.floor(antes)
    ampliar(p,b.x)
  } else if(!b.aire) {
    if(b.x>b.marca+(b.marca?60:39) && b.x<longitud(p)-42 && b.enSuelo>.13 && a.contacto && d.contacto && Math.abs(s)<.37) guardarControl(b,emitir)
    if(b.x>=longitud(p)) {
      b.estado='meta'
      emitir('meta')
    }
  }
}

export function combo(b) {
  if(!b.vueltas) return ''
  return (Math.abs(b.vueltas)>1?Math.abs(b.vueltas)+'× ':'')+
    (b.vueltas>0?'Backflip':'Frontflip')
}
