import * as T from './three.module.js'
import { altura, limitar } from './motor.js'
import { crearTerreno, fondo, rumbo, paleta } from './terreno.js'
import { crearMoto } from './moto.js'
import { crearEfectos } from './efectos.js'

function sombraContacto() {
  const c=document.createElement('canvas')
  c.width=c.height=64
  const g=c.getContext('2d')
  const grad=g.createRadialGradient(32,32,1,32,32,32)
  grad.addColorStop(0,'#000000bb')
  grad.addColorStop(.48,'#00000062')
  grad.addColorStop(1,'#00000000')
  g.fillStyle=grad
  g.fillRect(0,0,64,64)
  const material=new T.MeshBasicMaterial({transparent:true,map:new T.CanvasTexture(c),depthWrite:false})
  return new T.Mesh(new T.PlaneGeometry(3,1.14).rotateX(-Math.PI/2),material)
}

export function escena(canvas) {
  const render=new T.WebGLRenderer({canvas,antialias:true,powerPreference:'high-performance'})
  const mundo=new T.Scene(), cam=new T.PerspectiveCamera(42,1,.1,152)
  render.shadowMap.enabled=true
  render.shadowMap.type=T.PCFShadowMap
  const sol=new T.DirectionalLight(0xffe6bb,4.2)
  sol.castShadow=true
  Object.assign(sol.shadow.camera,{top:9,bottom:-9,left:-9,right:9,near:1,far:48})
  sol.shadow.camera.updateProjectionMatrix()
  sol.shadow.mapSize.set(1024,1024)
  sol.shadow.normalBias=.018
  sol.shadow.bias=-.0002
  sol.shadow.radius=2
  const relleno=new T.HemisphereLight(0xfff9f0,0xa89087,1.58)
  const borde=new T.DirectionalLight(0xfff6d5,1.8)
  borde.position.set(4,4,7)
  const moto=crearMoto(), mancha=sombraContacto()
  mundo.add(sol,sol.target,relleno,borde,moto.grupo,mancha)
  const terreno=crearTerreno(mundo)
  const particulas=crearEfectos(mundo)
  const fondos=new Map()
  const reducido=matchMedia('(prefers-reduced-motion: reduce)').matches
  let indice,anterior,altoCam,radioCam,acimut,elevacion,sacudida=0,ancho,alto
  const destino=new T.Vector3()
  function cambiar(i) {
    indice=i
    const tema=paleta(i)
    const par=i>>1
    if(!fondos.has(par)) {
      const t=new T.TextureLoader().load('/proyecto/rafaga/vista'+par+'.webp')
      t.colorSpace=T.SRGBColorSpace
      fondos.set(par,t)
    }
    mundo.background=fondos.get(par)
    mundo.fog=new T.FogExp2(tema.niebla,.023)
    sol.color.set(tema.sol)
    relleno.color.set(tema.cielo)
    borde.color.set(0xfff2e7)
    borde.intensity=i===6 ? 1.15 : 1.5
    relleno.intensity=i===5?1.1:1.37
  }
  function ajustar() {
    ancho=innerWidth; alto=innerHeight
    cam.aspect=ancho/alto
    cam.updateProjectionMatrix()
    render.setPixelRatio(Math.min(2,devicePixelRatio,Math.sqrt(2350000/(ancho*alto))))
    render.setSize(ancho,alto,false)
  }
  ajustar()
  function limpiar() {
    anterior=null
    particulas.limpiar()
    sacudida=0
  }
  function golpe(b,fuerza) {
    if(!reducido) sacudida=Math.min(.13,fuerza*.009)
    particulas.golpe(b,fuerza)
  }
  function pintar(b,dt,i,caida,modo=0) {
    if(ancho!==innerWidth || alto!==innerHeight) ajustar()
    if(indice!==i) cambiar(i)
    terreno(b,i)
    const {x,y,pista}=b, z=fondo(x), suelo=altura(pista,x)
    moto.grupo.position.set(x,y,z)
    moto.grupo.rotation.set(0,rumbo(x),b.ang,'YXZ')
    moto.actualizar(b,dt,caida)
    particulas.actualizar(b,dt,i,caida)
    mancha.position.set(x,suelo+.038,z)
    mancha.rotation.set(0,rumbo(x),Math.atan(altura(pista,x,true)),'YXZ')
    mancha.material.opacity=limitar(1-(y-suelo-.73)*.57,0,1)
    sol.target.position.set(x,y,z)
    sol.position.set(x+11,y+10,z-8)

    const frio=anterior!==b
    anterior=b
    const seguir=(v,meta,vel)=>frio?meta:T.MathUtils.lerp(v,meta,1-Math.exp(-vel*dt))
    const vertical=cam.aspect<1
    const velocidad=limitar(b.vx/19,0,1.2)
    const rodando=b.arranque || b.x>0
    const detalle=modo===1, lateral=modo===2
    const giroCam=lateral?0:detalle?-.77:rodando?-.32:.59
    const delante=altura(pista,x+4*velocidad)
    const salto=limitar(y-suelo-.75,0,10)
    // La cámara anticipa la recepción sin rotar con el piloto.
    const lejos=detalle?7.2:lateral?12.4:10.4
    const distancia=rodando?(lejos-3*(1-velocidad)) + salto*.85 : 5.65
    radioCam=seguir(radioCam,Math.max(distancia,vertical?6.55/cam.aspect:0),3.7)
    acimut=seguir(acimut,giroCam,2.5)
    elevacion=seguir(elevacion,lateral?.13:rodando?.235:.185,3)
    const objetivoY=y+radioCam*.078+(delante-y+.74)*.21
    altoCam=limitar(seguir(altoCam,objetivoY,7.8),y-radioCam*.095,y+radioCam*.17)
    const avance=radioCam*(vertical?.069:Math.min(cam.aspect,2)*.084)*(rodando?1:.73)
    destino.set(x+avance,altoCam,z)
    sacudida*=Math.exp(-dt*13)
    destino.y+=sacudida*Math.sin(b.tiempo*91)
    cam.position.set(x+avance+radioCam*Math.sin(acimut),altoCam+radioCam*elevacion,z+radioCam*Math.cos(acimut))
    cam.lookAt(destino)
    // Conservar un margen del panorama para el movimiento de paralaje.
    const t=mundo.background
    const u=Math.min(.91,cam.aspect*.47),v=Math.min(.47,.47*2/cam.aspect)
    t.repeat.set(u,v)
    t.offset.set((1-u)*(.52+.28*Math.sin(x*.006)-.13*acimut),
      (1-i%2)*.5+(.5-v)*.55+limitar((altoCam-y)*.003,-.012,.012))
    render.render(mundo,cam)
  }
  const sala=new T.Scene()
  const luz=new T.DirectionalLight(0xffedce,3.8)
  luz.position.set(6,7,5)
  luz.castShadow=true
  Object.assign(luz.shadow.camera,{top:2,bottom:-2,left:-2,right:2,near:3,far:16})
  luz.shadow.camera.updateProjectionMatrix()
  luz.shadow.normalBias=.007
  luz.shadow.radius=3
  const contra=new T.DirectionalLight(0xa6e9ff,4.2)
  contra.position.set(-5,5,-5)
  sala.add(luz,contra,new T.HemisphereLight(0xffffff,0x92745e,1.3))
  sala.background=new T.Color(0x0b1c28)
  sala.fog=new T.Fog(0x0b1c28,6,14)
  const suelo=new T.Mesh(new T.PlaneGeometry(90,90), new T.MeshStandardMaterial({color:0x142330}))
  suelo.rotation.x=-Math.PI*.5
  suelo.position.y=-.83
  const base=new T.Mesh(new T.CylinderGeometry(1.7,1.8,.1,80),new T.MeshStandardMaterial({color:0x36434c}))
  base.position.y=-.79
  base.receiveShadow=true
  const aro=new T.Mesh(new T.TorusGeometry(1.63,.011,5,96),new T.MeshBasicMaterial({color:0xff6a20}))
  aro.rotation.x=Math.PI*.5
  aro.position.y=-.732
  const apoyo=sombraContacto()
  apoyo.position.y=-.735
  const rejilla=new T.GridHelper(40,40,0x547080,0x314654)
  rejilla.position.y=-.825
  sala.add(suelo,base,aro,apoyo,rejilla)
  function garaje(angulo) {
    if(ancho!==innerWidth || alto!==innerHeight) ajustar()
    if(moto.grupo.parent!==sala) sala.add(moto.grupo)
    moto.grupo.position.set(0,0,0)
    moto.grupo.rotation.set(0,angulo,0)
    apoyo.rotation.y=angulo
    moto.actualizar({},.1,0)
    const r=Math.max(alto<560?4.1:4.7,3.64/cam.aspect)
    sala.fog.near=r+1.4
    sala.fog.far=r+9
    cam.position.set(0,r*.26,r)
    cam.lookAt(0,cam.aspect<1?.1:-.045,0)
    render.render(sala,cam)
  }
  function personalizar(color) {
    moto.pintar(color)
    aro.material.color.set(color)
    mundo.add(moto.grupo)
  }
  return { pintar, limpiar, golpe, garaje, personalizar }
}
