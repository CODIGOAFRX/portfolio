import * as T from './three.module.js'
import {altura, longitud} from './motor.js'

// Las curvas en profundidad no cambian la pendiente de las rampas.
export const fondo = x => 1.65*Math.sin(x*.071)+.88*Math.sin(x*.127)
export const rumbo = x => -Math.atan((fondo(x+.2)-fondo(x-.2))/.4)
const temas = [
  // niebla, sol, luz ambiente, tierra, roca, hierba, pinos, color de la pista
  [0xffdaa4,0xffdb94,0xfff1dc,0xc58249,0x775341,0xc29d43,0x36554a,0xff5b0d],
  [0xb1d1ed,0xffefd4,0xdbefff,0x996840,0x65706b,0x73a344,0x1e6046,0xc1ff2e],
  [0xffc698,0xffddb4,0xffeee0,0xe68c54,0xc45e39,0xcd963c,0x4d704c,0x00e2eb],
  [0x9be2fc,0xfff4db,0xdce9ff,0xd5a561,0xc0ad8e,0x95b644,0x497a29,0xff4453],
  [0xffac63,0xffb358,0xffe5df,0xe8a353,0x9e4727,0xb97727,0x735539,0x49ffda],
  [0x407cb0,0xa9d9ff,0x95baff,0xaccadb,0x416897,0xdeeefc,0x244577,0x42ffde],
  [0xa86374,0xff8a59,0xb0a7e7,0x68444a,0x362a38,0xc23a1c,0x191925,0xff4920],
  [0xffdeee,0xffe2ce,0xd5e5ff,0xe4f3fc,0x5b91ba,0xaecef6,0x487393,0xff3872]
]
export function paleta(i) {
  const [niebla,sol,cielo,suelo,roca,hierba,pino,acento]=temas[i]
  return {niebla,sol,cielo,suelo,roca,hierba,pino,acento}
}
function azar(n) {
  n=Math.imul(n^(n>>>16),0x7feb352d)
  n=Math.imul(n^(n>>>15),0x846ca68b)
  return ((n^(n>>>16))>>>0)/4294967296
}

function calca(texto, color) {
  const c=document.createElement('canvas')
  c.width=768; c.height=192
  const g=c.getContext('2d')
  g.fillStyle='#0a1116'; g.fillRect(0,0,768,192)
  g.fillStyle='#'+color.toString(16).padStart(6,'0')
  for(let i=0;i<8;i++) {
    const x=i<4 ? i*27-45 : 768-(i-4)*27
    g.beginPath()
    g.moveTo(x,0); g.lineTo(x+15,0); g.lineTo(x-31,192);g.lineTo(x-46,192);g.fill()
  }
  g.transform(1,0,-.22,1,400,0)
  g.font='900 110px Archivo, Arial Black, Arial'
  g.fillStyle='#fff6df';g.textAlign='center'
  g.fillText(texto,0,139,554)
  const tex=new T.CanvasTexture(c)
  tex.colorSpace=T.SRGBColorSpace
  tex.anisotropy=4
  return new T.MeshBasicMaterial({map:tex,side:T.DoubleSide})
}

// Un único modelo de abeto con coronas irregulares y ramas superpuestas.
function abeto(nieve) {
  const pts=[], cols=[]
  const a=new T.Color()
  function cara(p,q,r,brillo) {
    pts.push(...p,...q,...r)
    a.setRGB(brillo*.88,brillo,brillo*.92)
    for(let i=0;i<3;i++) cols.push(a.r,a.g,a.b)
  }
  for(let j=0;j<14;j++) {
    const n=20, y=.1+j*.062
    const radio=.186*(1-j*.065)
    const punto=k=>{
      const u=(k%n)*6.283/n+j*7.13,r=radio*(k%2 ? .32 : .74+azar(k*25+j)*.44)
      return [r*Math.cos(u),y+(k%2?.054:0)+azar((k%n)*42+j)*.057,r*Math.sin(u)]
    }
    for(let i=0;i<n;i++) {
      const p=punto(i),q=punto(i+1)
      cara([0,y+.177-j*.004,0],q,p,(nieve?1.12:.45)+azar(i*23+j)*.52)
      cara([0,y+.067,0],p,q,.21)
    }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(cols,3))
  geo.computeVertexNormals()
  return geo
}

const malla = (geo,mat,grupo,sombra=true) => {
  const m=new T.Mesh(geo,mat)
  m.castShadow=sombra; m.receiveShadow=true
  grupo.add(m)
  return m
}
function palmera() {
  const puntos=[], colores=[]
  function cara(p,q,r,t) {
    puntos.push(...p,...q,...r)
    for(let i=0;i<3;i++) colores.push(t*.94,t,t*.59)
  }
  for(let k=0;k<16;k++) {
    const a=2.4*k, c=Math.cos(a), s=Math.sin(a)
    const largo=.33+azar(k+12)*.15
    const arriba=.28+.38*(k%4)
    function hoja(t,w=0,caida=0) {
      const d=t*largo
      return [c*d-s*w,d*(arriba-.94*t)-caida,s*d+c*w]
    }
    for(let j=0;j<20;j++) {
      const u=j/20, p=hoja(u), q=hoja(u+.05)
      const ancho=(.015+.05*Math.sin(u*Math.PI))*(.8+azar(k*23+j)*.5)
      for (const lado of [-1,1]) {
        const r=hoja(u+.12,lado*ancho,ancho*.77)
        const brillo=.6+azar(k*31+j)*.92
        cara(p,q,r,brillo)
        cara(p,r,hoja(u+.081,lado*ancho,ancho*.77),brillo*.74)
      }
    }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(puntos,3))
  g.setAttribute('color',new T.Float32BufferAttribute(colores,3))
  g.computeVertexNormals()
  return g
}
const paso=.25, largo=32
export function crearTerreno(escena) {
  const pista = new T.MeshStandardMaterial({roughness:.93,vertexColors:true})
  new T.TextureLoader().load('/proyecto/rafaga/tierra.webp',tex=>{
    tex.colorSpace=T.SRGBColorSpace
    tex.wrapS=tex.wrapT=T.RepeatWrapping
    tex.anisotropy=4
    pista.map=tex
    pista.needsUpdate=true
  })
  const mate=new T.MeshLambertMaterial({side:T.DoubleSide})
  const arbol=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const follaje=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const granito=new T.MeshLambertMaterial({color:new T.Color().setRGB(2,2,2)})
  new T.TextureLoader().load('/proyecto/rafaga/roca.webp',tex=>{
    tex.colorSpace=T.SRGBColorSpace
    tex.anisotropy=4
    tex.wrapS=tex.wrapT=T.RepeatWrapping
    tex.repeat.set(3,1.4)
    granito.map=tex
    granito.needsUpdate=true
  })
  const roca=new T.DodecahedronGeometry(1,0)
  const risco=new T.IcosahedronGeometry(1,2)
  const v=risco.attributes.position
  for(let n=0;n<v.count;n++) {
    const x=v.getX(n),y=v.getY(n),z=v.getZ(n)
    const r=1+.09*Math.sin(x*20+z*2)+.066*Math.cos(z*16-y*12)
    v.setXYZ(n,x*r,Math.min(.94,y*r),z*r)
  }
  risco.computeVertexNormals()
  const cubo=new T.BoxGeometry()
  const tronco=new T.CylinderGeometry(.42,.52,1,7)
  const lona=new T.PlaneGeometry(1,1)
  const pinos=[abeto(false),abeto(true),palmera()]
  const cartel=calca('RÁFAGA',0xff6016)
  const salida=calca('SALIDA',0xff6016)
  const meta=calca('META',0xffffff)
  const tramos=new Map()
  const pieza=new T.Object3D(), tinte=new T.Color()
  let p, tema, ambiente, nieve, arena, lava
  function crearTramo(id) {
    const x0=id*largo
    const grupo=new T.Group()
    const grupos=new Map()
    const inicio=x0/paso
    const fin=longitud(p)
    const {acento}=tema
    let semilla=(p.semilla??(ambiente+657))+id*7873
    const rand=()=>azar(++semilla)
    function poner(geo,color,x,y,z,w,h,d,ry=0,rz=0,rx=0,brillo=1) {
      let lista=grupos.get(geo)
      if(!lista) { lista=[]; grupos.set(geo,lista) }
      lista.push(x,y,z,w,h,d,ry,rz,rx,color,brillo)
    }
    function rotulo(mat,x,y,z,w,h,ang=0) {
      const mesh=malla(lona,mat,grupo,false)
      mesh.position.set(x,y,z)
      mesh.scale.set(w,h,1)
      mesh.rotation.z=ang
    }
    const pos=[],rgb=[],uv=[],tri=[]
    // La franja central coincide con la superficie usada por las ruedas.
    const bordes=[-45,-34,-23,-18,-11,-7,-4.8,-3.3,-2.62,-2.2,-1.96,-1.62,-1.27,-.8,-.4,0,.4,.8,1.27,1.62,1.96,2.2,2.62,3.3,4,5,7,10]
    const filas=bordes.length
    const tierra=new T.Color(tema.suelo)
    if(nieve) tierra.multiply(new T.Color().setRGB(1.7,3.5,7.5))
    else tierra.multiply(new T.Color().setRGB(1.98,3.2,5.75))
    for(let i=0;i<=largo/paso;i++) {
      const x=x0+i*paso, y=altura(p,x), z=fondo(x)
      for(let j=0;j<filas;j++) {
        const d=bordes[j], a=Math.abs(d)
        const r=azar((inicio+i)*83+j), curva=Math.sin(x*1.36+d*4)
        const fuera=a>2.2
        const orilla=fuera ? (a-2.2) : 0
        let dy=0
        if(fuera) dy=-orilla*(d>0?1.43:.55)+Math.min(orilla,1)*(curva*.27+r*.42)
        else if(a>1.8) dy=.02+curva*.05+r*.085
        else if(a>.45) dy=(r-.5)*.032
        pos.push(x,y+dy,z+d+(fuera ? curva*.16 : 0))
        const sombra=1-(fuera?.48:.12)*(1-r)
        tinte.copy(tierra)
        if(fuera) tinte.lerp(new T.Color(tema.roca).multiplyScalar(1.9),.77)
        tinte.multiplyScalar(sombra*(1+.09*Math.sin(x*.89+d)))
        rgb.push(tinte.r,tinte.g,tinte.b)
        uv.push(.5+d/4.55,x/4.9)
        const k=i*filas+j
        if(i && j) tri.push(k-filas-1,k-filas,k,k-filas-1,k,k-1)
      }
    }
    const geo=new T.BufferGeometry()
    geo.setIndex(tri)
    geo.setAttribute('position',new T.Float32BufferAttribute(pos,3))
    geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3))
    geo.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
    geo.computeVertexNormals()
    const suelo=malla(geo,pista,grupo)
    suelo.userData.propio=true
    const hierbas=[], colores=[]
    for(let i=0;i<240;i++) {
      const x=x0+rand()*largo, dir=rand()>.5?1:-1
      const y=altura(p,x), z=fondo(x)+dir*(1.64+rand()*.84)
      const r=.024+rand()**3*.19
      poner(roca,tema.roca,x,y+.002,z,r,r*.79,r*.78,rand()*3,rand()*2,0,.6+rand()*.85)
      if(nieve || lava || rand()<(arena?.95:.33)) continue
      const h=.09+rand()**2*.42
      for(let j=0;j<9;j++) {
        const u=(rand()-.5)*.31, v=(rand()-.5)*.26
        const alto=h*(rand()*.6+.47)
        hierbas.push(x+u-.028,y-.05,z+v,x+u+.028,y-.05,z+v,x+u*1.62,y+alto,z+v*1.6)
        tinte.set(tema.hierba).multiplyScalar(rand()+.6)
        colores.push(tinte.r*.26,tinte.g*.23,tinte.b*.2,tinte.r*.42,tinte.g*.38,tinte.b*.35,tinte.r,tinte.g,tinte.b)
      }
    }
    if(hierbas.length) {
      const hojas=new T.BufferGeometry()
      hojas.setAttribute('position',new T.Float32BufferAttribute(hierbas,3))
      hojas.setAttribute('color',new T.Float32BufferAttribute(colores,3))
      hojas.computeVertexNormals()
      malla(hojas,follaje,grupo,false).userData.propio=true
    }
    for(let i=0;i<82;i++) {
      const x=x0+rand()*largo, y=altura(p,x), frente=rand()>.37, d=.08+rand()**2*4.6
      const z=fondo(x)+(frente?1:-1)*(2.4+d)
      const r=.27+d*.68+rand()*.31
      poner(risco,tema.roca,x,y-d*(frente?1.57:.84)-r*.76,z,r*1.18,r*(.58+.42*rand()),r,
        rand()*4,rand()*.4,rand(),.5+rand()*.7)
    }
    // Varias capas con paralaje. Las copas no deben invadir el carril.
    for(let i=0;i<36;i++) {
      const x=x0+rand()*largo, d=5+rand()**1.25*35
      const y=altura(p,x)-d*.39-1, z=fondo(x)-d
      const h=(.35+rand()*.63)*Math.min(d*.94,14)
      if(arena || lava || ambiente===7) {
        const alto=(arena?1.17:1.4)*h
        const radio=ambiente===7?h*.19:h*.46
        poner(risco,tema.roca,x,y-h*.38-4,z,radio,alto,radio,.6*rand(),.22*(rand()-.5),0,.55+rand()*.54)
      } else {
        if(ambiente===3 && (i%4 || d>22)) continue
        const br=.52+rand()*.53
        const base=altura(p,x)-d*.76-10
        const copa=y+(ambiente===3?.79:.65)*h
        poner(tronco,0x574139,x,(base+copa)*.5,z,.032*h,copa-base,.032*h)
        if(ambiente===3) {
          poner(pinos[2],tema.pino,x,copa,z,h,h,h,rand()*6,0,0,br)
        } else poner(pinos[+nieve],nieve?0xb6d5f7:tema.pino,x,y,z,h*.89,h,h*.89,rand()*6,0,0,br)
      }
    }

    const negro=0x101b23
    if(ambiente===2) for(let j=0;j<4;j++) {
      const x=x0+rand()*largo, y=altura(p,x), z=fondo(x)-2.9
      const h=1+rand()*1.7
      poner(tronco,tema.pino,x,y+h*.35,z,.085*h,h*1.5,.085*h)
      for(const lado of [-1,1]) {
        const inicio=y+(.24+rand()*.37)*h
        poner(tronco,tema.pino,x+lado*h*.096,inicio,z,.05*h,.225*h,.05*h,0,Math.PI*.5)
        poner(tronco,tema.pino,x+lado*h*.19,inicio+h*.16,z,.06*h,.37*h,.06*h)
      }
    }
    function banderola(x,alto=3.2) {
      const z=fondo(x)-2.09, y=altura(p,x)
      poner(tronco,negro,x,y+alto*.46,z,.055,alto+.21,.055)
      poner(cubo,acento,x-.28,y+alto*.7,z,.57,alto*.58,.033,0,.03)
      for(let j=0;j<3;j++) poner(cubo,negro,x-.28,y+alto*(.56+.07*j),z+.021,.59,.092,.03,0,.24)
    }
    function valla(x,n) {
      for(let i=0;i<n;i++) {
        const a=x+i*1.6, y=altura(p,a), z=fondo(a)-2.1
        poner(cubo,negro,a,y+.34,z,.085,1.04,.095)
        poner(cubo,acento,a,y+.82,z,.094,.1,.104)
        if(i>0) {
          const dy=y-altura(p,a-1.6)
          for(const h of [.28,.65]) poner(cubo,h>.5?acento:negro,a-.8,y-dy*.5+h,fondo(a-.8)-2.1,
            Math.hypot(1.6,dy)+.05,.076,.035,rumbo(a-.8),Math.atan2(dy,1.6))
        }
      }
    }
    function panel(x) {
      const y=altura(p,x),z=fondo(x)-2.58
      const ang=Math.atan2(altura(p,x+2)-altura(p,x-2),4)
      for(let j=-1;j<=1;j+=2) poner(cubo,negro,x+j*1.5,y+.2+j*Math.sin(ang)*1.5,z,.1,1.7,.12)
      rotulo(cartel,x,y+1.47,z+.08,4.1,1.02,ang)
    }
    if(x0===0) {
      rotulo(salida,-1.7,2.51,-2.62,3.54,.88)
      for(const x of [-3.34,-.06]) poner(cubo,negro,x,1.35,-2.71,.12,3,.14)
      banderola(4.5,3.65); banderola(5.5,3.05)
      valla(5,5)
      panel(9)
    } else if (x0>=32 && x0<fin-20) {
      if(id%3===1) { valla(x0+6,10); panel(x0+12) }
      if(id%3===2) { banderola(x0+2.5); banderola(x0+3.4,2.7); panel(x0+25) }
    }
    if(x0<=fin && x0+largo>fin) {
      const y=altura(p,fin),z=fondo(fin)
      rotulo(meta,fin,y+3.7,z-2.27,5,1.25)
      for(let j=-1;j<=1;j+=2) {
        poner(cubo,negro,fin+j*2.35,y+1.9,z-2.39,.24,4.7,.24)
        banderola(fin+j*3,3.6)
      }
    }
    for(let i=1;i<p.cotas.length-1;i++) {
      const [x,y]=p.cotas[i]
      if(x<x0 || x>=x0+largo || p.cotas[i-1][1]>=y || p.cotas[i+1][1]>=y) continue
      const z=fondo(x)-2.04
      poner(cubo,negro,x,y+.7,z,.11,1.75,.11)
      poner(cubo,negro,x,y+1.23,z,1.9,.92,.1)
      for(let j=-1;j<=1;j++) {
        for(const lado of [-1,1]) poner(cubo,acento,x+j*.49,y+1.23+lado*.144,z+.07,.174,.47,.03,0,lado*.77)
      }
    }
    for(const [g,lista] of grupos) {
      const esPino=pinos.includes(g)
      const lote=new T.InstancedMesh(g,esPino?arbol:(g===roca||g===risco)?granito:mate,lista.length/11)
      lote.castShadow=true; lote.receiveShadow=true
      for(let k=0;k<lista.length;k+=11) {
        pieza.position.fromArray(lista,k)
        pieza.scale.fromArray(lista,k+3)
        pieza.rotation.set(lista[k+8],lista[k+6],lista[k+7],'YXZ')
        pieza.updateMatrix()
        lote.setMatrixAt(k/11,pieza.matrix)
        lote.setColorAt(k/11,tinte.set(lista[k+9]).multiplyScalar(lista[k+10]))
      }
      grupo.add(lote)
    }
    escena.add(grupo)
    tramos.set(id,grupo)
  }
  function descartar(id) {
    const grupo=tramos.get(id)
    escena.remove(grupo)
    grupo.children.forEach(m=>{
      if(m.isInstancedMesh) m.dispose()
      if(m.userData.propio) m.geometry.dispose()
    })
    tramos.delete(id)
  }
  return function actualizar(b,i) {
    if(p!==b.pista || ambiente!==i) {
      for(const id of tramos.keys()) descartar(id)
      p=b.pista; ambiente=i; tema=paleta(i)
      nieve=i===5 || i===7
      arena=i===2 || i===4
      lava=i===6
    }
    const base=Math.floor(b.x/largo)
    for(const id of tramos.keys()) if(id<base-2 || id>base+3) descartar(id)
    for(let id=base-2;id<=base+3;id++) if(!tramos.has(id)) crearTramo(id)
  }
}
