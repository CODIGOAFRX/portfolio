// La trama de puntos de toda la página: una retícula girada 30°, fija a la pantalla, en la que la tarjeta gráfica
// decide el tamaño de cada punto. De noche dibuja el globo (globo.js); en rojo, el cerebro y las figuras de la
// intro (cerebro.js); y entre una tinta y otra los puntos engordan hasta que son el papel del otro lado.
// Aquí se calcula sólo lo que tiene inercia: cada punto cuelga de su sitio con un muelle, lo aparta el ratón, lo
// empujan las ondas al pulsar y el scroll tira de él. Viene de la landing de Córtex (proyecto/cortex/trama.js).
//
// Son dos programas: el de la noche es ligero y está listo al momento; el del rojo lleva volúmenes de tres
// dimensiones y se prepara aparte, sin bloquear la página (la promesa «lista», que espera la carga).
window.Trama = (canvas, quieto) => {
    const gl = canvas.getContext('webgl2', { alpha: true, antialias: false, depth: false, powerPreference: 'high-performance' });
    if (!gl) return null;
    const { ROJO, GRANO, INCLINACION } = window.Mundo;
    const n3 = v => `vec3(${v.map(n => n.toFixed(4)).join(',')})`;
    const tinta = h => n3([1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255));

    // ---------- los volúmenes: distancia a la superficie y, en el cerebro, hondura del pliegue ----------
    // Son caros de calcular: se cuecen una vez en texturas de tres dimensiones y después sólo se leen.
    const CEREBRO = { lados: [128, 108, 84], desde: [-1.1, -1.03, -0.72], hasta: [1.1, 0.87, 0.72] };
    const FIGURA = { lados: [128, 96, 116], desde: [-1.2, -0.85, -1.1], hasta: [1.2, 0.95, 1.1] };
    const ZONAS = [[.86, .12, .2], [.46, .56, .24], [-.2, .62, .3], [.5, -.36, .46], [.42, .06, .56], [-.88, .1, .24], [-.42, .02, .56], [-.62, -.5, .26]];
    const hornear = (v, forma, punto) => `#version 300 es
precision highp float; uniform float uCapa; uniform int uCual; out vec4 c;
${forma}
void main(){ vec3 p=mix(${n3(v.desde)},${n3(v.hasta)},vec3(gl_FragCoord.xy,uCapa+.5)/${n3(v.lados)}); ${punto} }`;
    const COCER_CEREBRO = hornear(CEREBRO, `
float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float ruido(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return 2.*mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z)-1.; }
float elipse(vec3 p, vec3 r){ float a=length(p/r), b=length(p/(r*r)); return a*(a-1.)/b; }
float une(float a, float b, float k){ float h=max(k-abs(a-b),0.)/k; return min(a,b)-h*h*k*.25; }
// Dos hemisferios, lóbulo temporal, cerebelo y tronco. El frente mira a +x.
vec2 cuerpo(vec3 p){
  vec3 q=vec3(p.x,p.y,abs(p.z));
  vec3 a=q-vec3(-.02,.1,.27); a.y*=a.y<0.?1.45:1.; a.y+=.1*a.x*a.x;
  float cer=elipse(a,vec3(.98,.66,.36));
  vec3 t=q-vec3(.2,-.29,.36); t.y+=.16*t.x;
  cer=une(cer,elipse(t,vec3(.56,.23,.22)),.035);
  vec3 c=q-vec3(-.6,-.43,.17);
  float cbl=elipse(c,vec3(.36,.24,.28));
  vec3 s=p-vec3(-.3,-.3,0.); float h=clamp(dot(s,vec3(-.14,-.62,0.))/.404,0.,1.);
  float tro=length(s-vec3(-.14,-.62,0.)*h)-mix(.15,.085,h);
  float d=min(cer,min(cbl,tro));
  return vec2(d, d==cer?0.:d==cbl?1.:2.);
}
float surco(vec3 p, float parte){
  if(parte>1.5) return 0.;
  if(parte>.5) return smoothstep(.35,.95,sin(p.y*44.+6.*p.x*p.x+2.*ruido(p*4.)));
  p.z=abs(p.z)+step(p.z,0.)*3.7;
  vec3 w=p*2.55+.62*vec3(ruido(p*1.9+3.),ruido(p*1.9+11.),ruido(p*1.9+27.));
  return max(1.-smoothstep(.04,.21,abs(ruido(w*1.75))), .85*(1.-smoothstep(.02,.2,abs(ruido(w*2.9+5.)))));
}`, 'vec2 m=cuerpo(p); c=vec4(clamp(.5+m.x*2.,0.,1.),abs(m.x)<.13?surco(p,m.y):0.,0,1);');
    // Las cuatro figuras, en el mismo orden que OFICIOS (intro.js): una interfaz, los servicios con sus bases de
    // datos, una red neuronal y un equipo de agentes con una persona por encima
    const COCER_FIGURA = hornear(FIGURA, `
float caja(vec3 p, vec3 b, float r){ vec3 d=abs(p)-b+r; return length(max(d,0.))+min(max(d.x,max(d.y,d.z)),0.)-r; }
float cilindro(vec3 p, float h, float r){ vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h); return min(max(d.x,d.y),0.)+length(max(d,0.)); }
float tubo(vec3 p, vec3 a, vec3 b, float r){ vec3 q=p-a, s=b-a; return length(q-s*clamp(dot(q,s)/dot(s,s),0.,1.))-r; }
vec2 mas(vec2 a, float d, float ink){ return d<a.x?vec2(d,ink):a; }
vec3 nodo(int c, int i){ float n=c==0?3.:c==3?2.:4.; float y=(float(i)-(n-1.)*.5)*(c==3?.62:.46); return vec3(-.93+float(c)*.62,y,(mod(float(i+c),2.)-.5)*.42); }
// x: distancia, y: cuánta tinta lleva esa pieza
vec2 figura(vec3 p){
  vec2 m=vec2(9.,1.);
  if(uCual==0){
    m=mas(m,caja(p-vec3(-.08,.04,0.),vec3(.98,.66,.05),.05),.2);
    m=mas(m,caja(p-vec3(-.08,.58,.07),vec3(.98,.1,.05),.04),1.);
    m=mas(m,caja(p-vec3(-.84,-.02,.07),vec3(.13,.4,.03),.03),.62);
    for(int i=0;i<5;i++){ float h=.1+.055*float(i)+(i==2?-.06:i==3?.08:0.); m=mas(m,caja(p-vec3(-.5+float(i)*.225,-.5+h,.13),vec3(.075,h,.11),.03),1.); }
    m=mas(m,caja(p-vec3(-.3,.3,.08),vec3(.3,.07,.04),.03),.8);
    m=mas(m,caja(p-vec3(.86,-.28,.3),vec3(.25,.48,.05),.07),1.);
    m=mas(m,caja(p-vec3(.86,-.26,.35),vec3(.19,.37,.025),.02),.14);
    m=mas(m,caja(p-vec3(.86,-.5,.38),vec3(.13,.05,.03),.03),1.);
    m=mas(m,caja(p-vec3(.86,-.08,.38),vec3(.13,.13,.03),.03),.7);
  } else if(uCual==1){
    m=mas(m,caja(p-vec3(0.,.72,0.),vec3(1.06,.1,.24),.05),1.);
    for(int i=0;i<3;i++){ vec3 q=p-vec3((float(i)-1.)*.74,0.,0.);
      m=mas(m,tubo(q,vec3(0.,.62,0.),vec3(0.,.2,0.),.045),1.);
      for(int j=0;j<3;j++) m=mas(m,cilindro(q-vec3(0.,.1-.3*float(j),0.),.115,.3)-.015,1.); }
  } else if(uCual==2){
    for(int c=0;c<4;c++){ int n=c==0?3:c==3?2:4;
      for(int i=0;i<n;i++){ vec3 a=nodo(c,i); m=mas(m,length(p-a)-.135,1.);
        if(c<3) for(int j=0;j<(c==2?2:4);j++) if((i+j+c)%2==0||j==i) m=mas(m,tubo(p,a,nodo(c+1,j),.019),.8); } }
  } else {
    m=mas(m,length(p)-.34,1.);
    m=mas(m,length(vec2(length(p.xz)-.9,p.y))-.02,.75);
    for(int i=0;i<5;i++){ float a=6.2832*float(i)/5.; vec3 c=vec3(cos(a)*.9,0.,sin(a)*.9); m=mas(m,length(p-c)-(i==0?.19:.155),1.); m=mas(m,tubo(p,vec3(0),c,.018),.7); }
    vec3 q=p-vec3(0.,.74,0.); m=mas(m,length(q-vec3(0.,.09,0.))-.105,1.); m=mas(m,max(length((q-vec3(0.,-.2,0.))*vec3(1.,1.05,1.2))-.2,-(q.y+.2)),1.);
  }
  return m;
}`, 'vec2 m=figura(p); c=vec4(clamp(.5+m.x*2.,0.,1.),m.y,0,1);');

    // ---------- lo que comparten los dos programas de puntos ----------
    const COMUN = `#version 300 es
precision highp float; precision highp int; precision highp sampler2D; precision highp sampler3D;
layout(location=0) in vec2 a_sitio;
layout(location=1) in vec3 a_mueve;   // desvío del punto y calor que le deja el ratón
uniform vec2 uTam; uniform float uDpr, uPaso, uZona;
uniform vec2 uFranja; uniform vec3 uCirculo;   // el papel rojo: entre dos alturas, o todo menos un círculo de noche
out vec3 vColor; flat out float vRadio;
const vec3 ROJO=${tinta(ROJO)}, GRANO=${tinta(GRANO)};
// De qué lado cae el punto (1, en rojo) y a qué distancia está del borde
vec2 lado(vec2 p){
  if(uCirculo.z>=0.){ float d=distance(p,uCirculo.xy)-uCirculo.z; return vec2(step(0.,d),abs(d)); }
  if(uFranja.y<=uFranja.x) return vec2(0.,1e5);
  return vec2(step(uFranja.x,p.y)*step(p.y,uFranja.y),min(abs(p.y-uFranja.x),abs(p.y-uFranja.y)));
}
void nada(){ vRadio=0.; vColor=vec3(0); gl_PointSize=1.; gl_Position=vec4(2.,2.,0.,1.); }
void coloca(vec2 p, float r){ vRadio=r*uDpr; gl_PointSize=2.*vRadio+2.; gl_Position=vec4(p.x/uTam.x*2.-1.,1.-p.y/uTam.y*2.,0.,1.); }`;
    const NOCHE = `${COMUN}
uniform sampler2D uCostas;
uniform vec2 uRota, uVano;                // giro e inclinación del globo; franja libre de la pantalla
uniform vec3 uGlobo, uLuz;                // centro y radio
uniform float uBrillo, uNivel, uHalo, uTiempo, uTinta;   // uTinta: 1 para dibujar el globo en negro sobre el rojo
uniform float uSolo;                      // 1: sin trama alrededor y con el canto marcado, para dibujar cosas encima
uniform vec2 uCorte;                      // altura del corte y cuánto se aparta cada hemisferio
uniform vec4 uSombra;                     // las dos mitades del nombre: alturas, alto y fuerza de su sombra
uniform vec2 uTecho;                      // alto de la barra y cuánto se apaga la luz detrás de ella
uniform vec3 uMarca;                      // Granada: sitio y radio; con radio 0 se dibuja la trama
void main(){
  if(uMarca.z>0.){ vColor=vec3(.898,.196,.176); coloca(uMarca.xy,uMarca.z); return; }
  vec2 p=a_sitio, L=lado(p);
  if(L.x!=uTinta){ nada(); return; }
  float a=a_mueve.z, f=0., gris=.2;
  vec2 q=(p-uGlobo.xy-vec2(0.,p.y<uCorte.x?-uCorte.y:uCorte.y))/uGlobo.z;
  float d=length(q);
  if(d<1.&&uBrillo>.002){
    // Del punto de la pantalla a su sitio en la Tierra
    vec3 n=vec3(q.x,-q.y,sqrt(1.-d*d));
    float ct=cos(uRota.y), st=sin(uRota.y), y=n.y*ct+n.z*st, z=n.z*ct-n.y*st;
    vec2 uv=vec2((atan(n.x,z)-uRota.x)/6.2831853+.5,asin(clamp(y,-1.,1.))/3.1415927+.5);
    float tierra=smoothstep(.3,.72,textureLod(uCostas,uv,1.).r);
    float luz=smoothstep(-.12,.96,dot(n,uLuz));
    float canto=pow(1.-n.z,2.4)*luz;
    float mar=.035+.085*luz+.22*canto;
    f=mix(mar,.1+.86*luz,tierra);
    gris=mix(.34+.3*canto,.36+.64*luz,tierra);
    // El nivel: por encima el globo está vacío; justo debajo, la superficie brilla
    float bajo=p.y-uNivel-sin(p.x*.021+uTiempo*1.3)*7.-sin(p.x*.009-uTiempo*.8)*9.;
    float lleno=smoothstep(-9.,9.,bajo), espuma=lleno*(1.-smoothstep(0.,64.,bajo))*step(-900.,uNivel);
    f=mix(.022,f,lleno)+espuma*.42;
    gris=mix(gris,1.,espuma);
    // Solo, el mar y el canto se marcan: la esfera se lee entera aunque esté a medio amanecer
    float filo=uSolo*pow(1.-n.z,2.2)*(1.-tierra);
    f+=uSolo*.035*(1.-tierra)+.12*filo;
    gris=max(gris,uSolo*.36+.3*filo);
    f*=mix(.62,1.,uBrillo);
    gris*=uBrillo;
  }
  // Fuera del globo sólo hay grano, luz junto a él y los puntos que toca el ratón; nunca tanta que estorbe al texto
  float fuera=.014*(1.-uSolo)+uHalo*exp(-(max(d,1.)-1.)*3.4)*.34*(1.-uSolo);
  if(d>=1.||uBrillo<=.002||fuera*.2>f*gris){ f=max(f*step(d,1.),fuera); gris=.2+.16*a; }
  // Detrás de las letras blancas la luz baja lo justo para leerlas, y tan poco a poco que no se ve una franja
  float sombra=uSombra.w*(1.-smoothstep(uSombra.z*.5,uSombra.z*5.2,min(abs(p.y-uSombra.x),abs(p.y-uSombra.y))));
  sombra=max(sombra,uTecho.y*(1.-smoothstep(uTecho.x*.7,uTecho.x*2.,p.y)));
  sombra*=1.-uTinta;
  gris*=1.-.72*sombra; f*=1.-.3*sombra;
  float borde=smoothstep(0.,130.,p.y-uVano.x)*smoothstep(0.,130.,uVano.y-p.y);
  float r=uPaso*(.76*sqrt(clamp(f,0.,1.)*borde)+a*borde*mix(.26,.1,clamp(f,0.,1.)));
  vColor=vec3(gris);
  float fijo=0.;
  if(uTinta<.5){
    // Junto al rojo los puntos engordan y se tiñen hasta que no queda negro entre ellos
    float c=clamp(1.-L.y/uZona,0.,1.);
    r=max(r,uPaso*.78*pow(c,1.25)); fijo=smoothstep(.1,.5,c);
    vColor=mix(vColor,ROJO,smoothstep(.02,.3,c));
  } else {
    r*=smoothstep(0.,uZona*.4,L.y);
    vColor=mix(GRANO,vec3(0),smoothstep(uPaso*.1,uPaso*.24,r));
  }
  if(r*uDpr<.12){ nada(); return; }
  coloca(p+a_mueve.xy*(1.-fijo),r);
}`;
    const ENROJO = `${COMUN}
uniform vec4 uCerebro;                    // centro, tamaño y cuánto hay de lo que no es la zona encendida
uniform mat3 uGiro; uniform float uLuces[8]; uniform float uActiva[8]; uniform float uMapa, uPesoZona;
uniform vec4 uFigura; uniform mat3 uGiroFigura;   // centro, tamaño y cuánto hay
uniform vec2 uOrigen;                     // la zona de la que salen los puntos de la figura
uniform sampler3D uVolCerebro, uVolFigura;
uniform vec4 uClaro[4]; uniform float uPesoClaro;   // detrás del texto los puntos no engordan
const vec3 ZONA[8]=vec3[8](${ZONAS.map(n3).join(',')});
float azar(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 leer(bool es, vec3 p){
  vec3 t=es?(p-${n3(CEREBRO.desde)})/(${n3(CEREBRO.hasta)}-${n3(CEREBRO.desde)}):(p-${n3(FIGURA.desde)})/(${n3(FIGURA.hasta)}-${n3(FIGURA.desde)});
  if(any(lessThan(t,vec3(0)))||any(greaterThan(t,vec3(1)))) return vec2(.12,0);
  vec2 v=es?textureLod(uVolCerebro,t,0.).rg:textureLod(uVolFigura,t,0.).rg;
  return vec2((v.x-.5)*.5,v.y);
}
float presencia(float peso, float clave){ return smoothstep(0.,1.,clamp(peso*1.7-clave*.7,0.,1.)); }
float caja(vec2 p, vec4 r){ vec2 d=abs(p-r.xy-r.zw*.5)-r.zw*.5; return length(max(d,0.))+min(max(d.x,d.y),0.); }
void main(){
  vec2 P=a_sitio, L=lado(P);
  if(L.x<.5){ nada(); return; }
  float az=azar(P+7.), az2=azar(P.yx+91.), v=0.; vec2 D=vec2(0);
  float ang=6.283*(.5+.5*sin(P.x*.0061+1.7*sin(P.y*.0047))+az*.35);
  vec2 vuela=vec2(cos(ang),sin(ang))*(40.+100.*az2);
  float cerca=clamp(distance(P,uOrigen)/(uFigura.z*1.7),0.,1.);
  // Dos pasadas por el mismo camino: el cerebro y la figura que sale de él
  for(int k=0;k<2;k++){
    bool es=k==0;
    vec4 S=es?uCerebro:uFigura; mat3 G=es?uGiro:uGiroFigura;
    if(es?max(S.w,uPesoZona)<=0.:S.w<=0.) continue;
    vec2 q=(P-S.xy)/S.z; q.y=-q.y;
    if(dot(q,q)>(es?1.5:1.95)) continue;
    vec3 o=G*vec3(q,1.4), dir=G*vec3(0,0,-1.), p=o; float t=0.; vec2 m; bool toca=false;
    for(int i=0;i<40;i++){
      p=o+dir*t; m=leer(es,p);
      float s=m.x+(es&&m.x<.07?.035*m.y:0.);
      if(s<.008){ toca=true; break; }
      t+=max(s*.92,.008); if(t>2.8) break;
    }
    if(!toca) continue;
    vec2 e=vec2(.022,0);
    vec3 n=normalize(vec3(leer(es,p+e.xyy).x-leer(es,p-e.xyy).x,leer(es,p+e.yxy).x-leer(es,p-e.yxy).x,leer(es,p+e.yyx).x-leer(es,p-e.yyx).x)+1e-5);
    float l=clamp(dot(n,G*normalize(vec3(-.5,.75,.6)))*.5+.5,0.,1.);
    if(es){
      float tono=mix(1.05,.5,l*l)*(1.-.93*m.y);
      vec3 z=vec3(p.xy,abs(p.z)); float d1=9.,d2=9.; int cual=0;
      for(int i=0;i<8;i++){ float d=distance(z,ZONA[i]); if(d<d1){ d2=d1; d1=d; cual=i; } else if(d<d2) d2=d; }
      tono*=mix(1.,smoothstep(.0,.05,d2-d1)*mix(.3,1.08,uLuces[cual]),uMapa);
      // La zona encendida es la última en soltarse, y sus puntos se abren hacia la figura
      float pr=presencia(mix(uCerebro.w,uPesoZona,uActiva[cual]),.5*az+.5*cerca);
      v=max(v,tono*pr);
      D+=(vuela*.8+(P-uOrigen)*.9*uActiva[cual])*sin(3.1416*pr)*(1.-.4*pr);
    } else {
      float pr=presencia(S.w,.3*az+.7*cerca);
      v=max(v,mix(1.25,.3,l*l)*m.y*pr);
      D+=(uOrigen-P)*(1.-pr)*(1.-pr)*.9+vuela*.55*sin(3.1416*pr);
    }
  }
  float libre=1.;
  for(int i=0;i<4;i++) if(uClaro[i].z>0.) libre*=1.-uPesoClaro*(1.-smoothstep(4.,34.,caja(P,uClaro[i])));
  float r=uPaso*(.09+.55*max(v,0.)+a_mueve.z*libre*mix(.3,.12,min(v,1.)))*smoothstep(0.,uZona*.4,L.y);
  if(r*uDpr<.12){ nada(); return; }
  vColor=mix(GRANO,vec3(0),smoothstep(uPaso*.1,uPaso*.24,r));
  coloca(P+D+a_mueve.xy,r);
}`;
    const PUNTO = `#version 300 es
precision highp float; in vec3 vColor; flat in float vRadio; uniform vec3 uMarca; out vec4 color;
void main(){
  float d=length(gl_PointCoord-.5)*(2.*vRadio+2.), dentro=clamp(vRadio-d+.5,0.,1.);
  // La marca lleva un cerco negro que la separa de los puntos blancos
  if(uMarca.z>0.){ color=vec4(vColor*clamp(vRadio*.62-d+.5,0.,1.),dentro); return; }
  if(dentro<=0.) discard;
  color=vec4(vColor*dentro,dentro);
}`;
    const PLANO = `#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0,1); }`;
    const PAPEL = `#version 300 es
precision highp float; uniform vec2 uTam, uFranja; uniform vec3 uCirculo; uniform float uDpr, uPaso; out vec4 c;
void main(){ vec2 p=vec2(gl_FragCoord.x/uDpr,uTam.y-gl_FragCoord.y/uDpr);
  // Medio paso más allá del borde: ahí los puntos ya lo tapan todo
  if(uCirculo.z>=0.?distance(p,uCirculo.xy)<uCirculo.z-uPaso*.5:(p.y<uFranja.x-uPaso*.5||p.y>uFranja.y+uPaso*.5)) discard;
  c=vec4(${tinta(ROJO)},1); }`;

    // ---------- programas ----------
    let noche = null, rojo = null, papel = null, vida = 0;
    let bSitio = null, bMueve = null, vao = null, vacio = null;
    const aparte = gl.getExtension('KHR_parallel_shader_compile');
    function enlazar(vertice, fragmento) {
        const p = gl.createProgram();
        [[gl.VERTEX_SHADER, vertice], [gl.FRAGMENT_SHADER, fragmento]].forEach(([tipo, fuente]) => {
            const s = gl.createShader(tipo);
            gl.shaderSource(s, fuente); gl.compileShader(s); gl.attachShader(p, s);
        });
        gl.linkProgram(p);
        return p;
    }
    function leerPrograma(p) {
        if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
            if (!gl.isContextLost()) console.error('Trama:', gl.getProgramInfoLog(p), ...gl.getAttachedShaders(p).map(s => gl.getShaderInfoLog(s)));
            return null;
        }
        const u = {};
        for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const { name } = gl.getActiveUniform(p, i); u[name.replace('[0]', '')] = gl.getUniformLocation(p, name); }
        return { p, u };
    }
    const pausa = ms => new Promise(ok => setTimeout(ok, ms));
    async function esperar(p, turno) {
        while (aparte && turno === vida && !gl.isContextLost() && !gl.getProgramParameter(p, aparte.COMPLETION_STATUS_KHR)) await pausa(12);
        return turno === vida && !gl.isContextLost() ? leerPrograma(p) : null;
    }
    async function cocer(horno, v, unidad, cual) {
        const t = gl.createTexture();
        gl.activeTexture(gl.TEXTURE0 + unidad); gl.bindTexture(gl.TEXTURE_3D, t); gl.texStorage3D(gl.TEXTURE_3D, 1, gl.RG8, ...v.lados);
        for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_3D, k, gl.LINEAR);
        for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T, gl.TEXTURE_WRAP_R]) gl.texParameteri(gl.TEXTURE_3D, k, gl.CLAMP_TO_EDGE);
        const marco = gl.createFramebuffer(), turno = vida;
        for (let z = 0; z < v.lados[2];) {
            // Por tandas, para no quitarle el sitio a la página; cada una deja la gráfica como la encontró
            gl.bindFramebuffer(gl.FRAMEBUFFER, marco); gl.useProgram(horno.p); gl.bindVertexArray(vacio); gl.disable(gl.BLEND);
            gl.viewport(0, 0, v.lados[0], v.lados[1]); gl.uniform1i(horno.u.uCual, cual);
            for (let n = 0; n < 24 && z < v.lados[2]; n++, z++) {
                gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, t, 0, z);
                gl.uniform1f(horno.u.uCapa, z); gl.drawArrays(gl.TRIANGLES, 0, 3);
            }
            gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, canvas.width, canvas.height); gl.enable(gl.BLEND); gl.flush();
            await pausa(0);
            if (turno !== vida) return;
        }
        gl.deleteFramebuffer(marco);
    }
    let lista = Promise.resolve(false);
    function preparar() {
        const turno = ++vida;
        rojo = null;
        noche = leerPrograma(enlazar(NOCHE, PUNTO)); papel = leerPrograma(enlazar(PLANO, PAPEL));
        if (!noche || !papel) return false;
        // Los pesados van después y en segundo plano: por delante harían esperar a los de la noche
        const pesados = [enlazar(ENROJO, PUNTO), enlazar(PLANO, COCER_CEREBRO), enlazar(PLANO, COCER_FIGURA)];
        vacio = gl.createVertexArray(); vao = gl.createVertexArray(); bSitio = gl.createBuffer(); bMueve = gl.createBuffer();
        gl.bindVertexArray(vao);
        gl.bindBuffer(gl.ARRAY_BUFFER, bSitio); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, bMueve); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
        gl.enable(gl.BLEND);
        const { ancho, alto } = window.Costas;
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, ancho, alto, 0, gl.RED, gl.UNSIGNED_BYTE, window.Mundo.costas());
        gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        lista = (async () => {
            const [r, hc, hf] = await Promise.all(pesados.map(p => esperar(p, turno)));
            if (!r || !hc || !hf) return false;
            await cocer(hc, CEREBRO, 1, 0);
            for (let i = 0; i < 4; i++) await cocer(hf, FIGURA, 2 + i, i);
            if (turno !== vida) return false;
            gl.deleteProgram(hc.p); gl.deleteProgram(hf.p);
            rojo = r;
            return true;
        })().catch(() => false);
        return true;
    }

    // ---------- la retícula y su inercia ----------
    let W = 0, H = 0, dpr = 1, paso = 9, n = 0, sitio, mueve, vel, peso, viva = 0, subida = true, tiron = 0;
    const raton = { x: 0, y: 0, vx: 0, vy: 0, dentro: false }, ondas = [];
    function medir() {
        const w = canvas.clientWidth, h = canvas.clientHeight, d = Math.min(window.devicePixelRatio || 1, 2);
        if (!w || !h) return;
        W = w; H = h; dpr = d; paso = window.Mundo.paso(W, H);
        canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
        const lista = [];
        window.Mundo.reticula(W, H, paso, (x, y) => lista.push(x + W / 2, y + H / 2));
        n = lista.length / 2; sitio = new Float32Array(lista); mueve = new Float32Array(n * 3); vel = new Float32Array(n * 2);
        peso = new Float32Array(n).map(() => 0.35 + Math.random() * 0.9);
        gl.bindBuffer(gl.ARRAY_BUFFER, bSitio); gl.bufferData(gl.ARRAY_BUFFER, sitio, gl.STATIC_DRAW);
        gl.bindBuffer(gl.ARRAY_BUFFER, bMueve); gl.bufferData(gl.ARRAY_BUFFER, mueve, gl.DYNAMIC_DRAW);
    }
    function inercia(dt) {
        const R = Math.min(210, Math.max(90, W * 0.13)), R2 = R * R, hay = raton.dentro, k = 95, roce = Math.exp(-6.2 * dt), frio = Math.exp(-2.1 * dt);
        const vx = raton.vx, vy = raton.vy, rapido = Math.min(1, Math.hypot(vx, vy) / 1400);
        for (let i = 0; i < n; i++) {
            const a = i * 2, b = i * 3, x = sitio[a], y = sitio[a + 1];
            let fx = -k * mueve[b], fy = -k * mueve[b + 1], c = mueve[b + 2] * frio;
            if (hay) {
                const dx = x + mueve[b] - raton.x, dy = y + mueve[b + 1] - raton.y, d2 = dx * dx + dy * dy;
                if (d2 < R2) {
                    const d = Math.sqrt(d2) || 1, q = 1 - d / R, e = q * q * (2600 + 5200 * rapido) * peso[i];
                    fx += dx / d * e + vx * q * 7 * peso[i]; fy += dy / d * e + vy * q * 7 * peso[i];
                    c = Math.max(c, q * (0.45 + 0.55 * rapido));
                }
            }
            for (const o of ondas) {
                // La onda es un anillo: casi ningún punto está en él, y eso se sabe sin sacar la raíz
                const dx = x - o.x, dy = y - o.y, d2 = dx * dx + dy * dy, f0 = o.r + 85, d0 = o.r - 85;
                if (d2 > f0 * f0 || (d0 > 0 && d2 < d0 * d0)) continue;
                const d = Math.sqrt(d2) || 1, q = 1 - Math.abs(d - o.r) / 85;
                if (q > 0) { const e = q * 9000 * o.f * peso[i]; fx += dx / d * e; fy += dy / d * e; c = Math.max(c, q * o.f); }
            }
            const ux = (vel[a] + fx * dt) * roce, uy = (vel[a + 1] + fy * dt) * roce - tiron * peso[i];
            vel[a] = ux; vel[a + 1] = uy;
            mueve[b] += ux * dt; mueve[b + 1] += uy * dt; mueve[b + 2] = c;
        }
        tiron = 0;
        const f = Math.exp(-12 * dt); raton.vx *= f; raton.vy *= f;
        for (let i = ondas.length - 1; i >= 0; i--) { const o = ondas[i]; o.r += 1150 * dt; o.f *= Math.exp(-1.7 * dt); if (o.f < 0.06) ondas.splice(i, 1); }
    }

    // ---------- pintar ----------
    const NADA = [0, 0, 0], LLENO = [-1e4, 1e5];
    function comun(u, e) {
        gl.uniform2f(u.uTam, W, H); gl.uniform1f(u.uDpr, dpr); gl.uniform1f(u.uPaso, paso); gl.uniform1f(u.uZona, Math.max(1, e.zona || 1));
        const f = e.franja || NADA, c = e.circulo;
        gl.uniform2f(u.uFranja, f[0], f[1]); if (c) gl.uniform3f(u.uCirculo, c[0], c[1], c[2]); else gl.uniform3f(u.uCirculo, 0, 0, -1);
    }
    function usar(q, e) { gl.useProgram(q.p); comun(q.u, e); gl.uniform3f(q.u.uMarca, 0, 0, 0); }
    function globo(e, enTinta) {
        const u = noche.u, g = e.globo, v = e.vano || LLENO, s = e.sombra, l = e.luz;
        usar(noche, e);
        gl.uniform1i(u.uCostas, 0); gl.uniform1f(u.uTinta, enTinta);
        gl.uniform3f(u.uGlobo, g.x, g.y, g.r); gl.uniform2f(u.uRota, g.giro, INCLINACION); gl.uniform3f(u.uLuz, l[0], l[1], l[2]);
        gl.uniform1f(u.uBrillo, enTinta && !e.circulo ? 0 : g.brillo); gl.uniform1f(u.uNivel, e.nivel); gl.uniform1f(u.uHalo, enTinta ? 0 : e.halo); gl.uniform1f(u.uTiempo, e.tiempo); gl.uniform1f(u.uSolo, e.solo || 0);
        gl.uniform2f(u.uCorte, e.corte[0], e.corte[1]); gl.uniform4f(u.uSombra, s[0], s[1], s[2], s[3]); gl.uniform2f(u.uTecho, e.techo[0], e.techo[1]);
        gl.uniform2f(u.uVano, v[0], v[1]);
        gl.drawArrays(gl.POINTS, 0, n);
    }
    function pintar(e) {
        if (!W || gl.isContextLost()) return;
        gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
        const f = e.franja, hayRojo = !!e.circulo || (!!f && f[1] > f[0]);
        const soloRojo = !e.circulo && hayRojo && f[0] < -e.zona && f[1] > H + e.zona;
        gl.bindVertexArray(vao);
        if (subida) { gl.bindBuffer(gl.ARRAY_BUFFER, bMueve); gl.bufferSubData(gl.ARRAY_BUFFER, 0, mueve); subida = viva > 0; }
        // De noche los puntos se funden unos con otros: manda el más claro
        if (!soloRojo) { gl.blendEquation(gl.MAX); globo(e, 0); }
        gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        if (hayRojo) {
            gl.useProgram(papel.p); comun(papel.u, e); gl.bindVertexArray(vacio); gl.drawArrays(gl.TRIANGLES, 0, 3); gl.bindVertexArray(vao);
            const c = e.cerebro;
            // Mientras el cerebro no esté listo, el rojo lleva sólo su grano
            if (e.circulo || !rojo || !c) globo(e, 1);
            else {
                const u = rojo.u;
                usar(rojo, e);
                gl.uniform4f(u.uCerebro, c.x, c.y, c.r, c.resto); gl.uniform1f(u.uPesoZona, c.zona); gl.uniform1f(u.uMapa, c.mapa);
                gl.uniformMatrix3fv(u.uGiro, false, c.giro); gl.uniform1fv(u.uLuces, c.luces); gl.uniform1fv(u.uActiva, c.activa);
                gl.uniform4f(u.uFigura, c.x, c.y, c.rFigura, c.figura); gl.uniformMatrix3fv(u.uGiroFigura, false, c.giroFigura); gl.uniform2f(u.uOrigen, c.origen[0], c.origen[1]);
                gl.uniform4fv(u.uClaro, c.claros); gl.uniform1f(u.uPesoClaro, c.pesoClaros);
                gl.uniform1i(u.uVolCerebro, 1); gl.uniform1i(u.uVolFigura, 2 + c.cual);
                gl.drawArrays(gl.POINTS, 0, n);
            }
        }
        if (e.marca && e.marca[2] > 0.5) { gl.useProgram(noche.p); gl.uniform3f(noche.u.uMarca, ...e.marca); gl.drawArrays(gl.POINTS, 0, 1); }
    }

    if (!preparar()) return null;
    medir();
    return {
        raton, medir, pintar, ZONAS,
        get W() { return W; }, get H() { return H; },
        get lista() { return lista; },
        get viva() { return viva > 0; },
        mover(dt) {
            if (quieto) return;
            if (raton.dentro && Math.abs(raton.vx) + Math.abs(raton.vy) > 2) viva = 2.6;
            if (viva <= 0) return;
            viva -= dt; subida = true;
            const veces = dt > 0.02 ? 2 : 1;
            for (let i = 0; i < veces; i++) inercia(Math.min(dt, 0.04) / veces);
            // En calma todo vuelve exactamente a su sitio, salvo lo que el ratón siga apartando
            if (viva <= 0 && !raton.dentro) { mueve.fill(0); vel.fill(0); }
        },
        calentar() { viva = 2.6; },
        onda(x, y, f = 1) { if (!quieto) { ondas.push({ x, y, r: 0, f }); viva = 2.6; } },
        tirar(d) { if (!quieto) { tiron += Math.max(-140, Math.min(140, d)) * 1.5; viva = Math.max(viva, 1.6); } },
        // Los bordes del corte empujan los puntos al abrirse y al cerrarse
        empujar(y, fuerza) {
            for (let i = 0; i < n; i++) { const d = Math.abs(sitio[i * 2 + 1] - y); if (d < 90) vel[i * 2 + 1] += fuerza * (1 - d / 90) * peso[i]; }
            viva = Math.max(viva, 1.6);
        },
        calma() { mueve.fill(0); vel.fill(0); ondas.length = 0; subida = true; },
        borrar() { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); },
        // Espera a que la gráfica haya terminado de verdad lo que tiene pendiente
        terminar() { gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); },
        revivir() { if (!preparar()) return false; medir(); return true; },
        // Del espacio de la pantalla al del objeto: lo usan el dibujo y quien calcula dónde cae una zona
        girar(yaw, alza) { const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(alza), d = Math.sin(alza); return new Float32Array([a, 0, b, b * d, c, -a * d, -b * c, d, a * c]); },
    };
};
