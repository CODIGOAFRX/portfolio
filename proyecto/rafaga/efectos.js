import * as T from './three.module.js'
import { altura } from './motor.js'
import { fondo } from './terreno.js'

const azar = Math.random
const signo = () => azar() * 2 - 1
const unidad = v => Math.min(1, Math.max(0, v))
const paletas = [
  [0xffce88, 0x95623c], [0xccae79, 0x645036], [0xf19859, 0x993e21],
  [0xffdb9f, 0x94613c], [0xffc674, 0xb65826], [0xe3f6ff, 0xe7fbff],
  [0x88746c, 0x503b38], [0xceeeff, 0xd7faff], [0xefbc7c, 0x965136]
].map(par => par.map(color => new T.Color(color)))
const luz = new T.Color(0xffdf8f), brasa = new T.Color(0xff7319)
const hielo = new T.Color(0xe4f6ff), ceniza = new T.Color(0xc8bcad)

// Dos máscaras pequeñas compartidas por todas las instancias. El relieve de la
// nube se obtiene sumando tres escalas de ruido a la distancia radial.
function textura(nube) {
  const n = nube ? 96 : 32
  const pixeles = new Uint8Array(n * n * 4)
  const campo = Float32Array.from({length:64*64},signo)
  const suavizar = t => t*t*(3-2*t)
  const mezcla = (a,b,t) => a+(b-a)*t
  function ondular(x,y) {
    x += 32
    y += 32
    const i = Math.floor(y)*64 + Math.floor(x)
    const u = suavizar(x%1), v = suavizar(y%1)
    return mezcla(mezcla(campo[i],campo[i+1],u),mezcla(campo[i+64],campo[i+65],u),v)
  }
  for (let i=0; i<n*n; i++) {
    const x = (i%n+.5)*2/n-1, y = (Math.floor(i/n)+.5)*2/n-1
    const r = Math.hypot(x,y)
    const ruido = nube ? .25*ondular(5*x,5*y)+.15*ondular(12*x,12*y)+.08*ondular(25*x,25*y) : 0
    const v = nube ? unidad(.79+.18*y+ruido) : 1
    const alfa = nube ? unidad(1-r+ruido)**1.55 * unidad((1-r)*5)
      : unidad(1-r)**3*.5 + unidad(2.4-r*7)*.5
    pixeles[i*4] = pixeles[i*4+1] = pixeles[i*4+2] = v*255
    pixeles[i*4+3] = alfa*255
  }
  const tex = new T.DataTexture(pixeles,n,n)
  tex.magFilter = tex.minFilter = T.LinearFilter
  tex.needsUpdate = true
  return tex
}

// Cuadriláteros orientados en espacio de cámara. Las medidas se expresan
// en metros para conservar la perspectiva al cambiar el zoom y el encuadre.
function particulas(scene, numero, nube) {
  const geo = new T.InstancedBufferGeometry()
  const plano = new T.PlaneGeometry(1,1)
  geo.index = plano.index
  geo.setAttribute('position', plano.attributes.position)
  geo.setAttribute('uv', plano.attributes.uv)
  function atributo(nombre, ancho) {
    const a = new T.InstancedBufferAttribute(new Float32Array(ancho*numero),ancho)
    a.setUsage(T.DynamicDrawUsage)
    geo.setAttribute(nombre,a)
    return a
  }
  const pos = atributo('centro',3)
  const dim = atributo('forma',4)
  const rgb = atributo('tinte',4)
  const material = new T.ShaderMaterial({
    uniforms:{ imagen:{value:textura(nube)} },
    transparent:true, depthWrite:false,
    vertexShader:`
      attribute vec3 centro;
      attribute vec4 forma;
      attribute vec4 tinte;
      varying vec4 colorV;
      varying vec2 uvV;
      void main() {
        vec4 p=modelViewMatrix*vec4(centro,1.);
        p.xy+=mat2(forma.z,forma.w,-forma.w,forma.z)*(position.xy*forma.xy);
        gl_Position=projectionMatrix*p;
        colorV=tinte;
        uvV=uv;
      }`,
    fragmentShader:`
      uniform sampler2D imagen;
      varying vec4 colorV;
      varying vec2 uvV;
      void main(){
        gl_FragColor=texture2D(imagen,uvV)*colorV;
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`
  })
  const mesh = new T.Mesh(geo,material)
  mesh.frustumCulled = false
  mesh.renderOrder = nube ? 1 : 2
  scene.add(mesh)
  geo.instanceCount = 0
  let usados = 0
  function dibujar(p,w,h,ang,color,alfa,brillo) {
    if (usados>=numero || alfa<=0) return
    pos.setXYZ(usados,p.x,p.y,p.z)
    dim.setXYZW(usados,w,h,Math.cos(ang),Math.sin(ang))
    rgb.setXYZW(usados,color.r*brillo,color.g*brillo,color.b*brillo,alfa)
    usados++
  }
  function publicar() {
    geo.instanceCount = usados
    mesh.visible = usados>0
    if (usados) pos.needsUpdate = dim.needsUpdate = rgb.needsUpdate = true
    usados = 0
  }
  return {dibujar,publicar}
}

export function crearEfectos(scene) {
  const polvo = particulas(scene,132,true)
  const ambiente = particulas(scene,280,false)
  const rocas = new T.InstancedMesh(new T.IcosahedronGeometry(1,0), new T.MeshLambertMaterial(),160)
  rocas.instanceMatrix.setUsage(T.DynamicDrawUsage)
  rocas.frustumCulled = false
  rocas.count = 0
  scene.add(rocas)
  const matriz = new T.Object3D(), color = new T.Color()
  const bolsa = n => Array.from({length:n},()=>({vida:0}))
  const nubes = bolsa(132), piedras = bolsa(160), motas = bolsa(280)
  let cursorN = 0, cursorP = 0, restoN = 0, restoP = 0, impacto = 0, tiempo = 0
  let contactoPrevio = null, caidaPrevia = false

  function limpiar() {
    for (const bolsa of [nubes,piedras,motas]) for (const p of bolsa) p.vida = 0
    rocas.count = restoN = restoP = impacto = 0
    contactoPrevio = null
    caidaPrevia = false
    polvo.publicar()
    ambiente.publicar()
  }

  function golpe(b,fuerza) {
    impacto = Math.max(impacto, unidad((fuerza ?? b.impacto ?? 8) / 17))
  }

  function emitir(pista,x,energia,piedra,estallido) {
    const p = piedra ? piedras[cursorP++%piedras.length] : nubes[cursorN++%nubes.length]
    const lado = estallido ? signo() : -1
    p.x = x + lado*.09
    p.y = altura(pista,p.x) + (piedra ? .04 : .12)
    p.z = fondo(p.x) + signo()*.12
    p.vx = lado * (.5 + azar()*energia*(piedra ? 7 : 3.5))
    p.vy = (piedra ? 1.4 : .4) + azar()*energia*(piedra ? 5 : 1.2)
    p.vz = signo() * (estallido ? 2 : 1.1)
    p.edad = 0
    p.vida = (piedra ? .42 : .6) + azar()*.54
    p.radio = piedra ? .013+azar()*.034 : (.39+azar()*.65)*(.6+energia)
    p.angulo = signo()*3
    p.velGiro = signo()*(piedra ? 16 : .96)
    p.luz = .72 + .65*azar()
    p.alfa = .34 + energia*.38
  }

  function rastro(b,dt,caida) {
    if (caida && !caidaPrevia) impacto = 1
    caidaPrevia = !!caida
    if (impacto) {
      for (let i=0; i<10+impacto*32; i++) {
        emitir(b.pista,b.x+signo()*.86,impacto,i%3!==0,true)
      }
      impacto = 0
    }
    if (b.aire || caida || b.vx<.4 || b.trasera<=-.07) {
      contactoPrevio = null
      return
    }
    const x = b.x-.76*Math.cos(b.ang)+(.38-b.trasera)*Math.sin(b.ang)
    const anterior = contactoPrevio ?? x
    contactoPrevio = x
    const energia = unidad((b.vx/23+.16)*(b.freno ? 1.65 : b.gas ? 1 : .55))
    restoN += dt * (10+energia*44)
    restoP += dt * energia * (b.freno ? 115 : 64)
    // Interpolar el punto de contacto evita huecos cuando descienden los FPS.
    for (; restoN>=1; restoN--) emitir(b.pista,x+(anterior-x)*azar(),energia,false,false)
    for (; restoP>=1; restoP--) emitir(b.pista,x+(anterior-x)*azar(),energia,true,false)
  }

  function atmosfera(b,dt,nieve,volcan) {
    const cantidad = nieve ? 280 : volcan ? 150 : 66
    for (let i=0; i<cantidad; i++) {
      const p = motas[i]
      if (!p.vida || p.x<b.x-14 || Math.abs(p.y-b.y)>12) {
        p.x = b.x+(p.vida && p.x<b.x-14 ? 26+azar()*6 : signo()*23+9)
        p.y = b.y+signo()*11.9
        p.z = fondo(p.x)-.4-azar()*13
        p.fuego = volcan && azar()<.38
        p.vy = nieve ? -1-azar()*2 : volcan ? 1+azar()*2 : .12
        p.radio = (nieve ? .055 : .045) + azar()*.062
        p.vida = 1
      }
      const fase = tiempo*1.9+i
      p.x += (Math.cos(fase)*.48-(nieve ? 1.15 : .32))*dt
      p.y += p.vy*dt
      const alfa = unidad(12-Math.abs(p.y-b.y)) * (.68+.28*Math.sin(fase))
      const tinte = nieve ? hielo : p.fuego ? brasa : volcan ? ceniza : luz
      ambiente.dibujar(p,p.radio,p.radio*(nieve ? 1.6 : 1),-.36,tinte,
        alfa*(nieve || volcan ? 1 : .59),p.fuego ? 3.8 : 1.34)
    }
  }

  function actualizar(b,dt,indice,caida) {
    dt = Math.min(.09,dt)
    tiempo += dt
    const [tonalidad,grava] = paletas[indice] || paletas[0]
    const nieve = indice===5 || indice===7
    rastro(b,dt,caida)
    for (const p of nubes) {
      if (!p.vida) continue
      const t = (p.edad+=dt)/p.vida
      if (t>=1) { p.vida=0; continue }
      p.x += p.vx*dt
      p.y += p.vy*dt
      p.z += p.vz*dt
      p.vx *= 1-dt*2.7
      p.vy *= 1-dt*1.5
      p.angulo += p.velGiro*dt
      const r = p.radio*(.28+1.6*t)
      polvo.dibujar(p,r*1.27,r,p.angulo,tonalidad,p.alfa*(1-t)**1.55,p.luz)
    }
    let vivos = 0
    for (const p of piedras) {
      if (!p.vida) continue
      const t = (p.edad+=dt)/p.vida
      p.vy -= 16*dt
      p.x += p.vx*dt
      p.y += p.vy*dt
      p.z += p.vz*dt
      if (t>=1 || p.y<altura(b.pista,p.x)-.04) { p.vida=0; continue }
      const r = p.radio*unidad((1-t)*4)
      matriz.position.set(p.x,p.y,p.z)
      matriz.rotation.set(p.angulo,p.edad*p.velGiro,p.angulo+p.edad*7)
      matriz.scale.set(r*1.45,r,r*.75)
      matriz.updateMatrix()
      rocas.setMatrixAt(vivos,matriz.matrix)
      rocas.setColorAt(vivos++,color.copy(grava).multiplyScalar(p.luz))
    }
    rocas.count = vivos
    if (vivos) rocas.instanceMatrix.needsUpdate = rocas.instanceColor.needsUpdate = true
    atmosfera(b,dt,nieve,indice===6)
    polvo.publicar()
    ambiente.publicar()
  }
  return {actualizar,golpe,limpiar}
}
