import * as THREE from './three.module.js'
import { altura, limitar } from './motor.js'

// Todas las piezas están en metros. Las ruedas y el piloto comparten el
// sistema de referencia del chasis, con +X hacia el guardabarros delantero.
const naranja = 0xff5008, brasa = 0xd82705, sol = 0xffac20, blanco = 0xfff5dc
const goma = 0x141820, negro = 0x090f17, grafito = 0x303641, gris = 0x626c78
const acero = 0xb9c7d0, cromo = 0xf0f6ff, oro = 0xfaa335, titanio = 0x9a7858
const pi = Math.PI
const lados = [-1, 1]
const yVertical = new THREE.Vector3(0, 1, 0)
const vector = v => new THREE.Vector3(...v)

// Una geometría y una llamada de dibujo por conjunto que se mueve solidario.
// Se reutilizan las primitivas, ya con normales, y se hornea el color por vértice.
class Taller {
  constructor() {
    this.posiciones = []
    this.normales = []
    this.colores = []
    this.indices = []
    this.pintura = []
  }
  pieza(forma, color, centro, escala = [1,1,1], giro = 0) {
    const q = typeof giro === 'number'
      ? new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,0,1),giro) : giro
    const m = new THREE.Matrix4().compose(vector(centro),q,vector(escala))
    const n = new THREE.Matrix3().getNormalMatrix(m)
    const tono = new THREE.Color(color)
    const inicio = this.posiciones.length / 3
    const v = new THREE.Vector3()
    const {position, normal} = forma.attributes
    if(color===naranja || color===brasa || color===sol)
      this.pintura.push([inicio,inicio+position.count,color])
    for(let i=0;i<position.count;i++) {
      v.fromBufferAttribute(position,i).applyMatrix4(m)
      this.posiciones.push(v.x,v.y,v.z)
      v.fromBufferAttribute(normal,i).applyNormalMatrix(n)
      this.normales.push(v.x,v.y,v.z)
      this.colores.push(tono.r,tono.g,tono.b)
    }
    if(forma.index) {
      for(const i of forma.index.array) this.indices.push(inicio+i)
    } else {
      for(let i=0;i<position.count;i++) this.indices.push(inicio+i)
    }
  }
  caja(color,p,dim,giro) {
    this.pieza(cubo,color,p,dim,giro)
  }
  ovoide(color,p,dim,giro) {
    this.pieza(esfera,color,p,dim,giro)
  }
  barra(color,a,b,r,r2=r,caras=8) {
    const eje = vector(b).sub(vector(a)), largo=eje.length()
    const giro = new THREE.Quaternion().setFromUnitVectors(yVertical,eje.normalize())
    const centro = vector(a).lerp(vector(b),.5).toArray()
    const forma = r===r2 && caras===8 ? cilindro : new THREE.CylinderGeometry(r2/r,1,1,caras)
    this.pieza(forma,color,centro,[r,largo,r],giro)
  }
  tubo(color,puntos,radio,segmentos=16) {
    const curva = new THREE.CatmullRomCurve3(puntos.map(vector))
    this.pieza(new THREE.TubeGeometry(curva,segmentos,radio,7,false),color,[0,0,0])
  }
  aro(color,p,r,seccion,caras=6) {
    this.pieza(new THREE.TorusGeometry(r,seccion,caras,40),color,p)
  }
  // Láminas de carenado. Los contornos pueden plegarse en los tres ejes.
  cara(color,...puntos) {
    const v = []
    for(let i=1;i<puntos.length-1;i++) v.push(...puntos[0],...puntos[i],...puntos[i+1])
    const g = new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(v,3))
    g.computeVertexNormals()
    this.pieza(g,color,[0,0,0])
  }
  panel(color,z,puntos) {
    this.cara(color,...puntos.map(([x,y])=>[x,y,z]))
  }
  // Gráficos ceñidos a una superficie elipsoidal. Ángulos en grados desde
  // el frente, cotas relativas al radio vertical de la pieza.
  vinilo(color,[x,y,z],[rx,ry,rz],inicio,fin,[y1,y2],[y3,y4]) {
    const vertice=(a,h)=>{
      const radio=Math.sqrt(1-h*h)
      return [x+rx*radio*Math.cos(a),y+ry*h,z+rz*radio*Math.sin(a)]
    }
    let previa
    const n=Math.ceil(Math.abs(fin-inicio)/10)
    for(let i=0;i<=n;i++) {
      const a=(inicio+(fin-inicio)*i/n)*pi/180
      const par=[vertice(a,y1+(y3-y1)*i/n),vertice(a,y2+(y4-y2)*i/n)]
      if(previa) this.cara(color,previa[0],previa[1],par[1],par[0])
      previa=par
    }
  }
  // Secciones transversales que forman el depósito, el asiento y las aletas.
  carroceria(color,bajo,filas) {
    let anterior
    for(const [x,y,w,grosor] of filas) {
      const seccion = [[x,y,-w*.58],[x,y,w*.58],[x,y-grosor*.25,w],
        [x,y-grosor,w*.8],[x,y-grosor,-w*.8],[x,y-grosor*.25,-w]]
      if(anterior) {
        for(let i=0;i<6;i++) {
          const j = (i+1)%6
          this.cara(i===3?bajo:color,anterior[i],anterior[j],seccion[j],seccion[i])
        }
      } else this.cara(color,...seccion)
      anterior=seccion
    }
    this.cara(color,...anterior)
  }
  montar(padre,nombre,material) {
    const g = new THREE.BufferGeometry()
    g.setAttribute('position',new THREE.Float32BufferAttribute(this.posiciones,3))
    g.setAttribute('normal',new THREE.Float32BufferAttribute(this.normales,3))
    g.setAttribute('color',new THREE.Float32BufferAttribute(this.colores,3))
    g.userData.pintura = this.pintura
    g.setIndex(this.indices)
    const pieza = new THREE.Mesh(g,material)
    pieza.name = nombre
    pieza.castShadow = true
    pieza.receiveShadow = true
    padre.add(pieza)
    return pieza
  }
}
const cubo = new THREE.BoxGeometry(1,1,1)
const esfera = new THREE.SphereGeometry(1,16,11)
const cilindro = new THREE.CylinderGeometry(1,1,1,8)

// Dorsal vectorial: se adapta al plano de cada placa sin usar texturas.
function dorsal(t,pos,color=negro) {
  const bandas = [
    [[0,.78],[.03,1],[.46,1],[.46,.78]],
    [[.26,.84],[.46,.84],[.46,.44],[.26,.44]],
    [[0,.58],[.46,.58],[.46,.39],[0,.39]],
    [[0,.44],[.19,.44],[.19,.14],[0,.14]],
    [[0,0],[.45,0],[.45,.21],[0,.21]],
    [[.54,.78],[.54,1],[1,1],[1,.78]],
    [[.80,.81],[1,.81],[.77,0],[.54,0]]
  ]
  for(const banda of bandas) t.cara(color,...banda.map(([x,y])=>pos(x+y*.12,y)))
}

function rueda(padre,material,delante) {
  const t = new Taller()
  t.aro(goma,[0,0,0],.284,.055,12)
  t.aro(grafito,[0,0,0],.243,.018)
  t.barra(gris,[0,0,-.076],[0,0,.076],.041,.041,12)
  for(let i=0;i<28;i++) {
    const a=2*pi*i/28, c=Math.cos(a),s=Math.sin(a)
    t.caja(negro,[.343*c,.343*s,0],[.024,.043,.057],a)
    for(const lado of lados) {
      const b=a+lado*.077
      t.caja(goma,[.331*Math.cos(b),.331*Math.sin(b),lado*.041],[.03,.039,.034],b)
    }
    const l=i%2?1:-1, cruce=a+(i%4<2?.36:-.36)
    t.barra(i%3?acero:cromo,[.031*c,.031*s,.042*l],
      [.243*Math.cos(cruce),.243*Math.sin(cruce),.011*l],.004,.004,4)
  }
  for(const lado of lados) {
    t.aro(negro,[0,0,lado*.048],.282,.005,4)
    t.aro(naranja,[0,0,lado*.018],.245,.006,5)
    t.aro(acero,[0,0,lado*.022],.232,.003,4)
    for(let i=0;i<2;i++) {
      const a=i*pi
      t.caja(blanco,[.281*Math.cos(a),0,lado*.056],[.017,.063,.003],a)
      t.caja(naranja,[.275*Math.cos(a),.046*Math.cos(a),lado*.056],[.016,.016,.003],a+.16)
    }
    const pinon=!delante && lado<0
    if(delante && lado<0) continue
    const r=delante ? .115 : .095
    const z=lado*.071
    t.aro(pinon?oro:acero,[0,0,z],r,.012)
    for(let i=0;i<8;i++) {
      const a=i*pi/4
      t.caja(pinon?titanio:gris,[r*.64*Math.cos(a),r*.64*Math.sin(a),z],[r*.78,.018,.012],a-.18)
      t.caja(grafito,[r*Math.cos(a),r*Math.sin(a),z+lado*.011],[.009,.009,.005],a)
    }
  }
  return t.montar(padre,delante?'Rueda delantera':'Rueda trasera',material)
}

function chasis(padre,material) {
  const t=new Taller()
  // Cárter y cilindro con aletas.
  t.caja(grafito,[.047,-.176,0],[.32,.206,.252],.03)
  t.barra(gris,[.047,-.19,-.14],[.047,-.19,.14],.123,.123,14)
  t.barra(gris,[.11,-.16,0],[.198,.076,0],.107,.097,10)
  for(let i=0;i<7;i++) t.caja(i%2?acero:grafito,[.13+.008*i,-.096+.021*i,0],[.211,.014,.20],-.31)
  t.caja(grafito,[.187,.063,0],[.192,.068,.206],-.3)
  t.ovoide(negro,[-.17,.029,0],[.18,.136,.128])
  for(const l of lados) {
    const z=l*.126
    t.barra(grafito,[.05,-.19,z],[.05,-.19,z+l*.035],.088,.088,16)
    t.aro(titanio,[.05,-.19,z+l*.036],.079,.007)
    for(let i=0;i<6;i++) t.caja(cromo,[.05+.075*Math.cos(i*pi/3),-.19+.075*Math.sin(i*pi/3),z+l*.044],[.011,.011,.008])
    t.barra(naranja,[-.135,-.235,z],[.40,.226,z*.54],.035,.029)
    t.tubo(naranja,[[-.16,-.21,z],[-.098,-.324,z],[.178,-.339,z],[.296,-.261,z],[.38,.166,z*.57]],.019)
    t.barra(grafito,[-.126,-.239,z],[-.616,.124,z],.019)
    t.barra(acero,[-.147,-.254,0],[-.147,-.254,l*.267],.018)
    t.caja(gris,[-.147,-.243,l*.216],[.087,.026,.096])
    t.caja(negro,[.352,.011,z*.81],[.075,.26,.091],-.24)
    for(let i=0;i<5;i++) t.caja(gris,[.351+i*.011,-.078+i*.037,z*.81],[.045,.009,.094],-.24)
  }
  t.barra(oro,[-.376,-.263,0],[-.194,.094,0],.033)
  for(let i=0;i<7;i++) {
    const aro=new THREE.TorusGeometry(.051,.008,5,12)
    t.pieza(aro,sol,[-.338+i*.017,-.199+i*.033,0],[1,1,1],
      new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,0,1),new THREE.Vector3(.45,.893,0).normalize()))
  }
  // Colector, protección térmica y silenciador.
  t.tubo(titanio,[[.209,.008,.05],[.323,-.065,.137],[.291,-.161,.147],[.065,-.028,.153],[-.275,.018,.118],[-.55,.09,.116]],.029,24)
  t.barra(acero,[-.408,.038,.102],[-.859,.116,.102],.046,.044,10)
  t.barra(grafito,[-.851,.114,.102],[-.899,.123,.102],.047,.032)
  t.barra(negro,[-.891,.121,.102],[-.927,.127,.102],.021)
  t.barra(gris,[-.754,.098,.102],[-.733,.094,.102],.048)
  t.barra(gris,[-.829,.111,.102],[-.813,.108,.102],.048)
  // Plásticos: la cola sube sobre el recorrido máximo de la suspensión.
  t.carroceria(naranja,brasa,[[-1.064,.247,.067,.022],[-.887,.251,.129,.054],[-.573,.221,.142,.08],[-.33,.183,.105,.094]])
  t.carroceria(negro,goma,[[-.7,.252,.121,.058],[-.37,.236,.153,.127],[-.107,.215,.119,.108],[.148,.244,.134,.127],[.358,.295,.116,.14]])
  for(let i=0;i<5;i++) t.caja(grafito,[-.62+i*.045,.251-i*.0022,0],[.012,.011,.158],-.047)
  t.carroceria(naranja,brasa,[[.103,.239,.132,.105],[.267,.295,.184,.236],[.378,.275,.159,.265],[.46,.208,.093,.119]])
  t.barra(negro,[.273,.286,0],[.273,.311,0],.047)
  t.tubo(negro,[[.28,.313,0],[.312,.382,0],[.403,.352,0]],.007)
  for(const l of lados) {
    const z=.155*l
    t.cara(negro,[-.758,.219,z],[-.325,.192,z],[-.327,.2,l*.106],[-.756,.222,l*.107])
    t.cara(brasa,[-.758,.219,z],[-.526,.059,z],[-.436,.078,l*.1],[-.6,.184,l*.109])
    t.cara(negro,[-.526,.059,z],[-.262,-.026,z],[-.226,.064,l*.091],[-.436,.078,l*.1])
    t.panel(brasa,z,[[-.759,.219],[-.325,.192],[-.157,.092],[-.262,-.026],[-.525,.059]])
    t.panel(blanco,z*1.03,[[-.714,.209],[-.336,.184],[-.191,.087],[-.268,.012],[-.516,.064]])
    dorsal(t,(u,v)=>[l===1?-.532+u*.151:-.347-u*.151,.082+.096*v,z*1.06])
    t.panel(naranja,z*1.04,[[-.709,.214],[-.536,.186],[-.654,.163]])
    t.cara(grafito,[.461,.185,.187*l],[.292,-.067,.187*l],[.313,-.064,.115*l],[.435,.189,.09*l])
    t.cara(naranja,[.461,.185,.187*l],[.201,.246,.187*l],[.196,.25,.125*l],[.435,.189,.09*l])
    t.cara(negro,[-1.061,.25,.023*l],[-.886,.254,.067*l],[-.735,.24,.051*l],[-.887,.254,.047*l])
    t.cara(blanco,[-.879,.254,.017*l],[-.744,.24,.012*l],[-.795,.246,.039*l])
    t.panel(naranja,.187*l,[[-.082,.139],[.201,.246],[.461,.185],[.292,-.067],[.138,.061]])
    t.panel(negro,.189*l,[[.013,.111],[.461,.185],[.287,.033],[.164,.036]])
    t.panel(blanco,.191*l,[[-.069,.128],[.33,.223],[.242,.156]])
    t.panel(sol,.192*l,[[.022,.092],[.365,.151],[.181,.097]])
    t.panel(brasa,.193*l,[[.21,.038],[.415,.14],[.293,-.064]])
    for(let i=0;i<3;i++) {
      const x=.237+i*.029
      t.panel(blanco,.195*l,[[x,.063],[x+.024,.081],[x+.052,.09],[x+.029,.071]])
    }
    // Horquilla, pletinas y manillar.
    t.barra(oro,[.432,.338,.103*l],[.625,-.09,.103*l],.036)
    t.barra(grafito,[.443,.313,.103*l],[.458,.279,.103*l],.043)
    t.barra(grafito,[.527,.125,.103*l],[.546,.081,.103*l],.042)
    t.barra(gris,[.424,.33,0],[.408,.411,.164*l],.023)
    t.barra(acero,[.408,.411,.164*l],[.351,.426,.355*l],.017)
    t.barra(negro,[.386,.417,.235*l],[.349,.428,.369*l],.024)
    t.barra(acero,[.404,.401,.222*l],[.41,.379,.337*l],.008)
    t.ovoide(naranja,[.429,.416,.312*l],[.031,.057,.091],-.12)
    t.ovoide(blanco,[.431,.422,.379*l],[.023,.022,.034])
    t.vinilo(negro,[.429,.416,.312*l],[.034,.061,.095],-47*l,42*l,[-.26,.2],[-.07,.08])
    t.vinilo(blanco,[.429,.416,.312*l],[.035,.062,.096],-37*l,11*l,[.37,.49],[.23,.25])
  }
  t.caja(grafito,[.44,.311,0],[.093,.045,.268],.41)
  t.barra(goma,[.396,.415,-.131],[.396,.415,.131],.039)
  t.tubo(negro,[[.399,.402,.188],[.449,.47,.116],[.491,.436,-.089],[.498,.231,-.123]],.008)
  t.carroceria(naranja,brasa,[[.545,.177,.095,.03],[.727,.226,.127,.059],[.897,.213,.093,.052],[1.079,.137,.064,.017]])
  t.caja(blanco,[.532,.309,0],[.055,.248,.232],.36)
  t.caja(naranja,[.502,.424,0],[.043,.038,.241],.36)
  dorsal(t,(u,v)=>[.594-v*.049,.241+v*.132,.078-u*.147])
  for(const l of lados) {
    t.barra(gris,[.524,.424,.093*l],[.532,.426,.093*l],.009)
    t.cara(negro,[.532,.398,.087*l],[.532,.398,.111*l],[.586,.254,.11*l])
    t.cara(brasa,[.73,.229,.029*l],[.734,.229,.068*l],[.89,.216,.041*l],[.977,.183,.017*l])
    t.cara(blanco,[.774,.226,.003*l],[.846,.221,.033*l],[.903,.215,.006*l])
    t.cara(negro,[.911,.211,.048*l],[.928,.204,.023*l],[1.065,.145,.028*l])
  }
  t.montar(padre,'Chasis · MX 27',material)
}

function suspension(padre,material) {
  const t = new Taller(), h = new Taller()
  for (const l of lados) {
    const z=.106*l
    // Basculante y guías de cadena.
    t.barra(acero,[0,0,z],[.65,0,z],.05,.03,6)
    t.caja(gris,[.27,0,z+l*.035],[.46,.036,.012])
    t.caja(negro,[.26,.012,z+l*.042],[.35,.025,.009])
    t.caja(naranja,[.12,.012,z+l*.048],[.068,.022,.008])
    t.barra(cromo,[.65,0,z],[.65,0,z*1.35],.026)
    // Botellas de horquilla y protectores.
    h.barra(cromo,[0,0,z],[0,.54,z],.026)
    h.barra(grafito,[0,-.021,z],[0,.053,z],.041)
    h.caja(blanco,[.023,.124,z],[.045,.187,.063])
    h.caja(naranja,[.045,.128,z],[.006,.125,.065])
    h.barra(acero,[0,0,z],[0,0,z*1.37],.023)
  }
  t.barra(titanio,[0,.064,-.09],[.65,.105,-.09],.009)
  t.barra(titanio,[0,-.064,-.09],[.65,-.105,-.09],.009)
  for(let i=0;i<18;i++) {
    const x=i*.035+.023
    for (const l of lados) t.caja(gris,[x,l*(.064+.063*x),-.095],[.024,.018,.011],l*.063)
  }
  t.barra(grafito,[0,0,-.164],[0,0,.164],.034)
  return {basculante:t.montar(padre,'Basculante',material), horquilla:h.montar(padre,'Horquilla',material)}
}

function casco(padre,material) {
  const t = new Taller()
  t.ovoide(blanco,[0,.017,0],[.151,.151,.142])
  t.ovoide(naranja,[-.021,.067,0],[.135,.112,.129])
  t.ovoide(grafito,[.061,-.017,0],[.119,.097,.14])
  t.ovoide(0x092434,[.081,.014,0],[.108,.061,.14])
  t.carroceria(naranja,brasa,[[-.073,.129,.091,.032],[.033,.153,.143,.055],[.166,.149,.134,.034],[.262,.113,.099,.016]])
  t.carroceria(blanco,negro,[[.048,-.059,.118,.074],[.174,-.046,.078,.099],[.203,-.063,.047,.05]])
  t.caja(goma,[.194,-.089,0],[.026,.03,.095])
  for(let i=-2;i<=2;i++) t.caja(gris,[.209,-.089,.017*i],[.006,.032,.006])
  t.vinilo(negro,[0,.017,0],[.158,.158,.15],114,246,[-.129,.133],[-.129,.133])
  t.vinilo(blanco,[0,.017,0],[.16,.16,.152],161,199,[-.043,.046],[-.043,.046])
  for(const l of lados) {
    t.vinilo(negro,[-.021,.067,0],[.141,.119,.134],99*l,179*l,[.44,.69],[.01,.22])
    t.vinilo(blanco,[-.021,.067,0],[.143,.12,.136],104*l,175*l,[.73,.8],[.27,.3])
    t.vinilo(brasa,[-.021,.067,0],[.141,.119,.134],125*l,178*l,[.91,.934],[.38,.67])
    t.cara(brasa,[-.08,-.091,l*.137],[.095,-.13,l*.137],[.104,-.125,l*.075],[-.08,-.092,l*.079])
    t.cara(naranja,[.114,-.095,l*.137],[.095,-.13,l*.137],[.177,-.144,l*.077],[.174,-.046,l*.078])
    t.cara(negro,[-.099,-.003,l*.137],[-.08,-.091,l*.137],[-.08,-.092,l*.079],[-.129,-.006,l*.082])
    t.cara(negro,[-.148,.034,l*.042],[-.116,.038,l*.104],[-.109,-.002,l*.107],[-.146,-.003,l*.042])
    t.cara(grafito,[-.116,.038,l*.104],[-.055,.043,l*.14],[-.055,-.009,l*.14],[-.109,-.002,l*.107])
    t.cara(negro,[-.055,.043,l*.14],[.06,.049,l*.147],[.067,-.018,l*.148],[-.055,-.009,l*.14])
    t.ovoide(0x102838,[.081,.018,l*.129],[.045,.033,.02])
    t.panel(naranja,l*.137,[[-.099,-.003],[-.008,-.026],[.114,-.095],[.095,-.13],[-.08,-.091]])
    t.panel(negro,l*.138,[[-.071,-.052],[-.02,-.058],[.004,-.078],[-.044,-.08]])
    t.panel(blanco,l*.139,[[-.01,-.086],[.068,-.089],[.083,-.113]])
    t.cara(negro,[-.003,-.023,l*.141],[.171,-.069,l*.093],[.119,-.092,l*.12])
    t.cara(0x63c5de,[.077,.046,l*.147],[.168,.041,l*.098],[.118,.023,l*.15])
    t.cara(0xffcb58,[.17,.029,l*.091],[.195,.017,0],[.174,.008,l*.086])
    t.vinilo(0x30587e,[.081,.014,0],[.114,.067,.145],0,58*l,[.12,.51],[.38,.54])
    t.vinilo(0xbde9ed,[.081,.014,0],[.116,.069,.147],12*l,46*l,[.49,.62],[.54,.56])
    t.panel(blanco,l*.134,[[-.098,.088],[-.018,.123],[.087,.114],[.012,.077]])
    t.panel(negro,l*.136,[[-.08,.054],[.053,.098],[.004,.064]])
    t.barra(acero,[-.021,.101,l*.125],[-.021,.101,l*.144],.013)
    t.cara(negro,[.033,.154,.018*l],[.033,.154,.071*l],[.164,.151,.025*l])
    t.cara(blanco,[.164,.152,.014*l],[.167,.152,.072*l],[.242,.123,.039*l])
  }
  return t.montar(padre,'Casco y gafas',material)
}

function chaqueta(padre,material) {
  const t = new Taller()
  t.ovoide(goma,[0,-.013,0],[.137,.149,.198])
  t.vinilo(grafito,[0,-.013,0],[.141,.154,.207],108,252,[.04,.21],[.04,.21])
  t.barra(brasa,[0,.079,0],[0,.355,0],.115,.168,10)
  const centro=[-.006,.333,0]
  t.ovoide(naranja,centro,[.163,.223,.201])
  t.ovoide(grafito,[-.133,.313,0],[.054,.182,.153])
  t.barra(negro,[0,.415,0],[0,.608,0],.109,.089)
  t.barra(blanco,[0,.108,0],[0,.15,0],.135,.14)
  t.barra(goma,[0,.081,0],[0,.108,0],.13)
  for(const l of lados) {
    t.vinilo(blanco,centro,[.169,.23,.209],0,149*l,[.065,.21],[.44,.53])
    t.vinilo(goma,centro,[.17,.23,.21],0,154*l,[-.15,.036],[.27,.37])
    t.vinilo(brasa,centro,[.171,.23,.211],0,147*l,[-.29,-.19],[.13,.14])
    t.vinilo(negro,centro,[.173,.23,.214],19*l,88*l,[-.47,-.44],[-.17,-.05])
    t.barra(grafito,[-.122,.428,.085*l],[-.064,.47,.12*l],.027)
  }
  t.caja(negro,[-.169,.348,0],[.036,.198,.238])
  dorsal(t,(u,v)=>[-.189,.267+v*.152,-.089+u*.161],blanco)
  return t.montar(padre,'Peto de competición',material)
}

function brazo(padre,material,l) {
  const brazo = new Taller(), antebrazo = new Taller()
  brazo.ovoide(naranja,[0,-.02,0],[.093,.103,.089])
  brazo.barra(naranja,[0,0,0],[0,-.29,0],.086,.057)
  brazo.barra(blanco,[0,-.092,0],[0,-.156,0],.081,.078)
  brazo.barra(negro,[0,-.152,0],[0,-.178,0],.076,.071)
  brazo.ovoide(goma,[0,-.29,0],[.075,.074,.075])
  antebrazo.barra(naranja,[0,-.032,0],[0,-.264,0],.065,.043)
  antebrazo.barra(blanco,[0,-.038,0],[0,-.081,0],.07,.065)
  antebrazo.barra(goma,[0,-.081,0],[0,-.094,0],.063,.062)
  antebrazo.barra(brasa,[0,-.155,0],[0,-.169,0],.057,.056)
  antebrazo.barra(goma,[0,-.191,0],[0,-.231,0],.056,.053)
  antebrazo.ovoide(negro,[0,-.274,0],[.064,.065,.057])
  antebrazo.ovoide(naranja,[-.021,-.284,0],[.049,.049,.061])
  antebrazo.ovoide(goma,[.025,-.279,-.041*l],[.026,.04,.031])
  return [brazo.montar(padre,'Brazo',material),antebrazo.montar(padre,'Antebrazo y guante',material)]
}
function pierna(padre,material,l) {
  const muslo=new Taller(), tibia=new Taller(), bota=new Taller()
  muslo.barra(grafito,[0,-.078,0],[0,-.417,0],.095,.081,10)
  muslo.ovoide(goma,[0,-.078,0],[.104,.126,.098])
  muslo.ovoide(naranja,[.033,-.194,.024*l],[.099,.218,.088],.044)
  muslo.panel(brasa,l*.115,[[-.025,-.13],[.091,-.162],[.041,-.329]])
  muslo.panel(blanco,l*.116,[[-.018,-.153],[.084,-.217],[.04,-.234]])
  muslo.ovoide(negro,[.019,-.421,0],[.093,.091,.089])
  tibia.barra(grafito,[0,0,0],[0,-.413,0],.076,.063)
  tibia.barra(blanco,[0,-.078,0],[0,-.405,0],.09,.064,10)
  tibia.ovoide(blanco,[.034,-.052,0],[.066,.093,.081])
  tibia.ovoide(brasa,[.072,-.046,0],[.041,.062,.059])
  for(let i=0;i<3;i++) {
    const y=-.157-i*.077
    tibia.barra(i===0?negro:gris,[0,y,0],[0,y-.021,0],.091-i*.006)
    tibia.caja(brasa,[.018,y,.088*l],[.057,.029,.012])
  }
  bota.ovoide(blanco,[.041,-.012,0],[.137,.073,.072],-.11)
  bota.caja(goma,[.052,-.066,0],[.244,.03,.129])
  bota.ovoide(gris,[.137,-.033,0],[.051,.039,.065])
  return [muslo.montar(padre,'Muslo',material),tibia.montar(padre,'Espinillera',material),bota.montar(padre,'Bota',material)]
}

// Cinemática inversa de una cadena de dos huesos con los extremos anclados.
// El polo elige entre la flexión del codo y la de la rodilla.
function doblar([uno,dos],a,b,polo,l1,l2) {
  const eje=vector(b).sub(vector(a)), d=Math.max(eje.length(),.001)
  eje.normalize()
  const proyeccion=limitar((l1*l1-l2*l2+d*d)/(2*d),0,l1)
  const altura=Math.sqrt(Math.max(0,l1*l1-proyeccion*proyeccion))
  const normal=vector(polo)
  normal.addScaledVector(eje,-normal.dot(eje)).normalize()
  const articulacion=vector(a).addScaledVector(eje,proyeccion).addScaledVector(normal,altura)
  const colocar=(pieza,inicio,fin,longitud)=>{
    const rumbo=inicio.clone().sub(fin)
    pieza.position.copy(inicio)
    pieza.scale.y=rumbo.length()/longitud
    pieza.quaternion.setFromUnitVectors(yVertical,rumbo.normalize())
  }
  colocar(uno,vector(a),articulacion,l1)
  colocar(dos,articulacion,vector(b),l2)
}

export function crearMoto() {
  const grupo = new THREE.Group(), cuerpo = new THREE.Group()
  grupo.name = 'Ráfaga MX 27'
  grupo.add(cuerpo)
  const material = new THREE.MeshStandardMaterial({vertexColors:true, roughness:.58, metalness:.1, side:THREE.DoubleSide})
  const trasera = rueda(cuerpo,material,false), delantera = rueda(cuerpo,material,true)
  const {basculante,horquilla} = suspension(cuerpo,material)
  chasis(cuerpo,material)
  const peto = chaqueta(cuerpo,material), cabeza = casco(cuerpo,material)
  const piloto = lados.map(l=>({l,brazos:brazo(cuerpo,material,l),piernas:pierna(cuerpo,material,l)}))
  let peso=0, flexion=0

  // Solo cambia el atributo de color. La máscara conserva goma, metales,
  // protecciones, dorsales y blancos, incluso tras varios cambios de pintura.
  let pinturaActual=naranja
  function pintar(color=naranja) {
    if (pinturaActual===color) return
    const base=new THREE.Color(color)
    const tonos={
      [naranja]:base,
      [brasa]:color===naranja ? new THREE.Color(brasa) : base.clone().multiplyScalar(.54),
      [sol]:color===naranja ? new THREE.Color(sol) : base.clone().lerp(new THREE.Color(blanco),.31)
    }
    for (const {geometry} of cuerpo.children) {
      const {pintura}=geometry.userData
      if (!pintura.length) continue
      const atributo=geometry.attributes.color
      for (const [inicio,fin,tono] of pintura) {
        const {r,g,b}=tonos[tono]
        for(let i=inicio;i<fin;i++) atributo.setXYZ(i,r,g,b)
      }
      atributo.needsUpdate=true
    }
    pinturaActual=color
  }

  function actualizar(b,dt,caida=0) {
    const delante=b.delantera||0, detras=b.trasera||0
    const ang=b.ang||0, giro=b.giro||0
    trasera.position.set(-.76,-.38+detras,0)
    delantera.position.set(.76,-.38+delante,0)
    trasera.rotation.z=delantera.rotation.z=-(b.rueda||0)
    horquilla.position.copy(delantera.position)
    horquilla.rotation.z=Math.atan2(.328,.718-delante)
    basculante.position.set(-.138,-.239,0)
    basculante.rotation.z=Math.atan2(detras-.141,-.622)
    basculante.scale.x=Math.hypot(.622,detras-.141)/.65
    // El torso cambia de postura, nunca modifica la rotación física de la moto.
    const mando=b.freno?-1:b.gas?1:0
    const intencion=b.aire ? limitar(.6*mando+.4*giro/6,-1,1) : .22*mando
    const caerse=1-Math.pow(1-limitar(caida/.57,0,1),2)
    const golpe=limitar(caida/.28,0,1)
    const filtro=1-Math.exp(-14*(dt||0))
    peso+=(intencion-peso)*filtro
    flexion+=((delante+.6*detras)*.66-flexion)*filtro
    const caderaX=-.199-peso*.088+.11*golpe
    const caderaY=.357+.012*Math.sin((b.tiempo||0)*5)-flexion*.32+golpe*.104
    const torso=.681-.203*peso+flexion*.85+.6*golpe
    const seno=Math.sin(torso), coseno=Math.cos(torso)
    peto.position.set(caderaX,caderaY,0)
    peto.rotation.z=-torso
    const hombroX=caderaX+seno*.433, hombroY=caderaY+coseno*.433
    cabeza.position.set(hombroX+.061+seno*.166,hombroY+.053+coseno*.177,0)
    cabeza.rotation.z=-.109+.15*peso-.43*golpe
    for (const {l,brazos,piernas} of piloto) {
      doblar(brazos,[hombroX,hombroY,l*.187],[.36+.264*golpe,.427+.043*golpe,l*(.306+.10*golpe)],
        [-1,-.28,.6*l],.29,.274)
      const pie=[-.141-.29*golpe,-.153+.31*golpe,l*(.222+.079*golpe)]
      doblar(piernas,[caderaX,caderaY,l*.135],pie,[1,0,.141*l],.421,.413)
      piernas[2].position.set(...pie)
      piernas[2].rotation.z=-.045-.41*golpe
    }
    // Tras el choque el chasis desliza y acaba de costado sobre la pendiente.
    // El desplazamiento visual no modifica el avance ni la marca de carrera.
    if(caida && b.pista) {
      const dx=caerse*Math.min(1.3,b.vx*.052)
      const pendiente=Math.atan(altura(b.pista,b.x+dx,true))
      const diferencia=pendiente-ang
      const vuelco=diferencia-pi*Math.round(diferencia/pi)
      const dy=caerse*(altura(b.pista,b.x+dx)+.449/Math.cos(pendiente)-b.y)
      const c=Math.cos(ang),s=Math.sin(ang)
      cuerpo.rotation.set(caerse*1.39,0,vuelco*caerse,'ZXY')
      cuerpo.position.set(c*dx+s*dy,c*dy-s*dx,caerse*.17)
    } else {
      cuerpo.rotation.set(0,0,0)
      cuerpo.position.set(0,0,0)
    }
  }
  actualizar({},0)
  return {grupo,actualizar,pintar}
}
