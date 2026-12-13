import test from 'node:test'
import assert from 'node:assert/strict'
import { avanzar, altura, combo, longitud, paso, pistas, recolocar, salida } from '../proyecto/rafaga/motor.js'

const gas = () => ({gas:true})
const libre = b => ({gas:!b.aire})

function hasta(b, destino, control) {
  for (let i=0; i<120/paso && b.estado==='carrera'; i++) {
    let cumplido = false
    avanzar(b,control(b),(tipo,suma,fino)=>{
      if(tipo===destino) cumplido={figura:combo(b),suma,fino}
    })
    if(cumplido) return cumplido
  }
  assert.fail('No se alcanzó '+destino+' en '+b.pista.nombre+' a '+b.x+' m')
}

test('El gas carga la suspensión trasera y el freno la delantera',()=>{
  const b=salida(pistas[0])
  for(let i=0;i<.4/paso;i++) avanzar(b,gas())
  assert.ok(b.vx>0 && b.trasera>b.delantera)
  for(let i=0;i<.16/paso;i++) avanzar(b,{freno:true})
  assert.ok(b.vx>0 && b.trasera<b.delantera)
  for(let i=0;i<.6/paso;i++) avanzar(b,{freno:true})
  assert.equal(b.vx,0)
  avanzar(b,gas())
  assert.ok(b.vx>0)
})

for (const [accion,giro,t] of [['gas','Backflip',.96],['freno','Frontflip',1.06]]) {
  test(accion+' en el aire permite un '+giro+' y solo puntúa al aterrizar',()=>{
    const b=salida(pistas[0])
    hasta(b,'vuelo',gas)
    while(b.estado==='carrera' && b.aire && b.aire<t) avanzar(b,{[accion]:true})
    assert.equal(b.puntos,0)
    assert.equal(Math.sign(b.giro),accion==='gas'?1:-1)
    const salto=hasta(b,'salto',()=>({}))
    assert.equal(salto.figura,giro)
    assert.ok(b.puntos>=300)
    assert.equal(b.fallos,0)
  })
}

test('En pleno vuelo ni la pista ni los mandos alteran la trayectoria balística',()=>{
  const b=salida(pistas[0])
  hasta(b,'vuelo',gas)
  const copias=[b,{...b},{...b}]
  const ordenes=[{},gas(),{freno:true}]
  for(let i=0;i<.65/paso;i++) {
    copias.forEach((m,j)=>avanzar(m,ordenes[j]))
    assert.ok(copias.every(m=>m.aire && m.x===b.x && m.y===b.y && m.vy===b.vy))
  }
  assert.ok(copias[1].ang>b.ang && copias[2].ang<b.ang)
})

test('Sin par inicial y sin pulsar, la inclinación permanece intacta hasta el contacto',()=>{
  const b=salida(pistas[0])
  Object.assign(b,{arranque:true,x:20,y:14,ang:1.75,vx:12})
  for(let i=0;i<.7/paso;i++) avanzar(b,{})
  assert.equal(b.giro,0)
  assert.equal(b.ang,1.75)
})

test('Media vuelta no se corrige sola y el casco choca antes de que las ruedas se apoyen',()=>{
  const b=salida(pistas[0])
  hasta(b,'vuelo',gas)
  hasta(b,'caida',b=>({gas:b.aire<.53}))
  assert.equal(b.puntos,0)
  assert.ok(Math.abs(Math.PI-b.ang)<.3)
  assert.equal(b.trasera,-.07)
  assert.equal(b.delantera,-.07)
  assert.equal(b.estado,'caida')
})

test('Se pueden enlazar aterrizajes limpios y llevar el multiplicador al siguiente salto',()=>{
  const b=salida(pistas[0])
  const primerSalto=hasta(b,'salto',b=>({gas:b.aire<.96}))
  assert.equal(primerSalto.fino,true)
  const segundoSalto=hasta(b,'salto',b=>({gas:b.aire<.94}))
  assert.equal(segundoSalto.fino,true)
  assert.equal(b.cadena,2)
  assert.ok(segundoSalto.suma>primerSalto.suma)
})

test('Cañón Rojo permite un doble backflip desde su gran desnivel',()=>{
  const b=salida(pistas[2])
  const inicio=b.pista.cotas.find(([x,y],i,puntos)=>puntos[i-1]?.[1]-y===15)[0]-33
  let doble
  for(let i=0;i<60/paso && b.estado==='carrera';i++) {
    avanzar(b,{gas:!b.aire || (b.x>inicio-6 && b.x<inicio+40 && b.aire<1.9)},(evento,suma)=>{
      if(evento==='salto' && b.vueltas===2) doble={suma,figura:combo(b)}
    })
  }
  assert.equal(b.estado,'meta')
  assert.equal(doble?.figura,'2× Backflip')
  assert.ok(doble.suma>900)
})

test('Una caída restaura el progreso y los puntos del último control y permite terminar',()=>{
  const b=salida(pistas[0])
  hasta(b,'control',libre)
  const {puntos,x,vx}=b
  hasta(b,'caida',b=>({gas:b.aire<.47}))
  recolocar(b)
  assert.equal(b.fallos,1)
  assert.equal(b.puntos,puntos)
  assert.equal(b.x,x)
  assert.equal(b.vx,vx)
  assert.equal(b.estado,'carrera')
  hasta(b,'meta',libre)
})

for(const pista of pistas.filter(p=>!p.infinita)) {
  test(pista.nombre+' se puede terminar soltando ambos botones en cada salto',()=>{
    const b = salida(pista)
    let anterior = 0
    hasta(b,'meta',b=>{
      assert.ok(b.marca-anterior<130)
      anterior=b.marca
      return libre(b)
    })
    assert.ok(b.x>=longitud(pista))
    assert.ok(b.x-b.marca<130)
    assert.equal(b.fallos,0)
  })
}

test('Infinito genera un tramo de más de tres kilómetros sin retener el historial',()=>{
  const pista=pistas.find(p=>p.infinita)
  const b=salida(pista,1357)
  const original=salida(pista,1357)
  assert.equal(longitud(b.pista),Infinity)
  assert.deepEqual(b.pista.cotas,original.pista.cotas)
  assert.notDeepEqual(b.pista.cotas,salida(pista,2468).pista.cotas)
  const primeraCresta=b.pista.cotas[2][0]
  assert.equal(Math.abs(altura(b.pista,primeraCresta,true)),0)
  const horizonte=b.pista.cotas.at(-2)
  for(let i=0;i<220/paso;i++){
    avanzar(b,libre(b))
    const cotas=b.pista.cotas
    assert.ok(cotas.at(-1)[0]-b.x>250)
    assert.ok(cotas.length<50)
    if(b.x<horizonte[0]+120) assert.equal(altura(b.pista,horizonte[0]),horizonte[1])
  }
  assert.ok(b.x>3000 && b.pista.cotas[0][0]>2000 && b.puntos>=Math.floor(b.x))
  assert.equal(b.estado,'carrera')
  assert.equal(original.pista.cotas[0][0],0)
  hasta(b,'caida',b=>({gas:b.aire<.47}))
  recolocar(b)
  assert.equal(b.estado,'caida')
})
