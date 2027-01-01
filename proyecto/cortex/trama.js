// La trama de Córtex: una retícula de puntos girada 30 grados, fija detrás de toda la página.
// La tarjeta gráfica decide el tamaño de cada punto (el cerebro, las letras, los discos, los cortes entre tintas);
// aquí se calcula sólo lo que tiene inercia: el empuje del ratón, las ondas al pulsar y el tirón del scroll.

const CO = Math.sqrt(3) / 2, SE = 0.5;
export const ZONAS = [[.86, .12, .2], [.46, .56, .24], [-.2, .62, .3], [.5, -.36, .46], [.42, .06, .56], [-.88, .1, .24], [-.42, .02, .56], [-.62, -.5, .26]];
const LETRAS = ['SÍ', '?', '«', '»', 'Córtex'];
const MAX_CLAROS = 26;

// El volumen en el que cabe el cerebro, y su tamaño en casillas.
const VOL = [128, 108, 84], DESDE = [-1.1, -1.03, -0.72], HASTA = [1.1, 0.87, 0.72];
const v3 = (v) => `vec3(${v.map((n) => n.toFixed(3)).join(',')})`;
// La forma y los pliegues. Es caro: se calcula una vez, al cargar, y se guarda en una textura de tres dimensiones.
const FORMA = `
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
}`;
const COCER = `#version 300 es
precision highp float; uniform float uCapa; out vec4 c;
${FORMA}
void main(){ vec3 p=mix(${v3(DESDE)},${v3(HASTA)},vec3(gl_FragCoord.xy,uCapa+.5)/vec3(${VOL.map((n) => n.toFixed(1)).join(',')}));
  vec2 m=cuerpo(p); c=vec4(clamp(.5+m.x*2.,0.,1.),abs(m.x)<.13?surco(p,m.y):0.,0,1); }`;
// Lo mismo, pero leído: distancia a la superficie y hondura del pliegue.
const LEER = `
uniform highp sampler3D uVolumen;
float h3(vec3 p){ p=fract(p*.3183099+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float ruido(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return 2.*mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
    mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z)-1.; }
vec2 cuerpo(vec3 p){ vec3 t=(p-${v3(DESDE)})/(${v3(HASTA)}-${v3(DESDE)});
  if(any(lessThan(t,vec3(0)))||any(greaterThan(t,vec3(1)))) return vec2(.12,0);
  vec2 v=textureLod(uVolumen,t,0.).rg; return vec2((v.x-.5)*.5,v.y); }`;
const VERTICES = `#version 300 es
precision highp float; precision highp int;
layout(location=0) in vec2 a_sitio;
layout(location=1) in vec3 a_mueve;
uniform vec2 uVista; uniform float uDpr, uPaso, uEntra, uRemolino, uCaida, uMapa, uBarra;
uniform vec4 uCerebro; uniform mat3 uGiro; uniform float uLuz[8];
uniform vec4 uMarco[4]; uniform vec4 uCelda[4]; uniform float uPesoLetra[4]; uniform float uNivel[4];
uniform vec4 uDiscos[32]; uniform float uPesoDiscos;
uniform vec2 uFranja[3]; uniform float uZona;
uniform vec4 uClaro[${MAX_CLAROS}]; uniform float uPesoClaro[${MAX_CLAROS}]; uniform int uClaros;
uniform vec4 uFila; uniform vec3 uFoco;
uniform vec3 uPunto[2]; uniform vec3 uGrano[2]; uniform float uClaridad[2];
uniform sampler2D uLetras;
const vec3 ZONA[8] = vec3[8](${ZONAS.map((z) => `vec3(${z.map((n) => n.toFixed(3)).join(',')})`).join(',')});
out vec3 v_color; out float v_radio;

float azar(vec2 p){ vec3 q=fract(vec3(p.xyx)*.1031); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
${LEER}
// x: tono, y: zona, z: 1 si toca
vec3 cerebro(vec2 P, float claridad){
  vec2 q=(P-uCerebro.xy)/uCerebro.z; q.y=-q.y;
  if(dot(q,q)>1.5) return vec3(0);
  vec3 o=uGiro*vec3(q,1.3), dir=uGiro*vec3(0,0,-1.);
  float t=0.; vec2 m; bool toca=false; vec3 p;
  for(int i=0;i<34;i++){
    p=o+dir*t; m=cuerpo(p);
    float d=m.x+(m.x<.07?.035*m.y:0.);
    if(d<.008){ toca=true; break; }
    t+=max(d*.9,.008); if(t>2.6) break;
  }
  if(!toca) return vec3(0);
  vec2 e=vec2(.024,0);
  vec3 n=normalize(vec3(cuerpo(p+e.xyy).x-cuerpo(p-e.xyy).x,cuerpo(p+e.yxy).x-cuerpo(p-e.yxy).x,cuerpo(p+e.yyx).x-cuerpo(p-e.yyx).x));
  vec3 luz=uGiro*normalize(vec3(-.5,.75,.6));
  float l=clamp(dot(n,luz)*.5+.5,0.,1.), s=m.y;
  float tono=mix(mix(1.05,.5,l*l), mix(.3,1.05,l*l), claridad)*(1.-.93*s);
  vec3 z=vec3(p.xy,abs(p.z)); float d1=9.,d2=9.; int cual=0;
  for(int i=0;i<8;i++){ float d=distance(z,ZONA[i]); if(d<d1){ d2=d1; d1=d; cual=i; } else if(d<d2) d2=d; }
  tono*=mix(1., smoothstep(.0,.05,d2-d1)*mix(.3,1.08,uLuz[cual]), uMapa);
  return vec3(tono,float(cual),1.);
}
float presencia(float peso, float clave){ return smoothstep(0.,1.,clamp(peso*1.7-clave*.7,0.,1.)); }
float caja(vec2 p, vec4 r){ vec2 d=abs(p-r.xy-r.zw*.5)-r.zw*.5; return length(max(d,0.))+min(max(d.x,d.y),0.); }

void main(){
  vec2 P=a_sitio; float az=azar(P+7.), az2=azar(P.yx+91.);
  // ¿De qué lado del corte cae el punto, y a qué distancia?
  float lado=0., lejos=1e5;
  for(int i=0;i<3;i++){ vec2 f=uFranja[i]; if(f.y<=f.x) continue;
    if(P.y>=f.x&&P.y<f.y) lado=1.;
    lejos=min(lejos,min(abs(P.y-f.x),abs(P.y-f.y))); }
  int L=int(lado);
  float clave=.45*az+.55*clamp(P.x/uVista.x,0.,1.);
  float ang=6.283*(ruido(vec3(P*.0035,2.))+az*.35);
  vec2 vuela=vec2(cos(ang),sin(ang))*(50.+110.*az2)*uRemolino;
  float v=0., nace=1.; vec2 D=vec2(0);

  if(uCerebro.w>0.){
    vec3 c=cerebro(P,uClaridad[L]);
    if(c.z>.5){
      float pr=presencia(uCerebro.w,clave);
      if(int(c.y+.5)==2&&uCaida>0.){
        float crudo=uCaida*2.-az*.45-.25*clamp((P.y-uCerebro.y)/uCerebro.z+.8,0.,1.), t=clamp(crudo,0.,1.);
        // El punto que ya ha caído vuelve a su sitio como grano: en el hueco también hay trama.
        if(crudo>1.){ c.x=0.; nace=clamp((crudo-1.)*4.,0.,1.); t=0.; }
        if(uRemolino>0.) D+=vec2((az2-.5)*240.*t, t*t*uVista.y*1.25-30.*sin(3.14*min(t*2.,1.)));
        else pr*=1.-t;
      }
      v=c.x*pr; D+=vuela*sin(3.1416*pr);
    }
  }
  // Las figuras que suben con la página se apagan al llegar a la barra; el grano sigue.
  float bajo=smoothstep(uBarra-6.,uBarra+22.,P.y);
  for(int i=0;i<4;i++){
    if(uPesoLetra[i]<=0.) continue;
    vec2 t=(P-uMarco[i].xy)/uMarco[i].zw;
    if(t.x<0.||t.y<0.||t.x>1.||t.y>1.) continue;
    float g=textureLod(uLetras,uCelda[i].xy+t*uCelda[i].zw,uNivel[i]).r*bajo, pr=presencia(uPesoLetra[i],clave);
    if(g>.02){ v=max(v,g*1.02*pr); D+=vuela*sin(3.1416*pr)*g; }
  }
  if(uPesoDiscos>0.){
    float pr=presencia(uPesoDiscos,clave);
    for(int i=0;i<32;i++){ float d=distance(P,uDiscos[i].xy)/uDiscos[i].z;
      if(d<1.){ float a=uDiscos[i].w*bajo; v=max(v,smoothstep(1.,.5,d)*1.12*pr*a); D+=vuela*.5*(sin(3.1416*pr)+sin(3.1416*a)); } }
  }
  // Bajo el texto los puntos se mueven, pero no engordan
  float libre=1.;
  for(int i=0;i<uClaros;i++) libre*=1.-uPesoClaro[i]*(1.-smoothstep(4.,34.,caja(P,uClaro[i])));
  float calor=a_mueve.z;
  float r=uPaso*(.09+.55*max(v,0.)+calor*libre*mix(.3,.12,min(v,1.)))*nace;
  r*=presencia(uEntra,.5*az+.5*clamp(distance(P,uCerebro.xy)/uVista.x,0.,1.));
  D+=vuela*1.6*(1.-presencia(uEntra,az))*step(.02,uEntra);
  float fijo=0.; // cuánto se agarra el punto a su sitio cuando tiene que tapar papel
  // Entre una tinta y otra: los puntos engordan hasta tapar el papel
  if(lado<.5){ float c=clamp(1.-lejos/uZona,0.,1.); r=max(r,uPaso*.78*pow(c,1.25)); fijo=smoothstep(.1,.5,c); }
  else r*=smoothstep(0.,uZona*.4,lejos);
  // La fila bajo el ratón se llena desde donde entra
  if(uFoco.z>0.&&caja(P,uFila)<0.){ float d=distance(P,uFoco.xy)/uFila.z; float c=clamp(uFoco.z*2.2-d*1.2,0.,1.); r=max(r,uPaso*.8*c); fijo=max(fijo,c); }

  vec2 pos=P+(D+a_mueve.xy)*(1.-fijo);
  v_radio=r*uDpr;
  v_color=mix(uGrano[L],uPunto[L],smoothstep(uPaso*.1,uPaso*.24,r));
  gl_Position=r<.12?vec4(2,2,2,1):vec4(pos/uVista*vec2(2,-2)+vec2(-1,1),0,1);
  gl_PointSize=2.*v_radio+2.;
}`;
const PUNTOS = `#version 300 es
precision highp float; in vec3 v_color; in float v_radio; out vec4 c;
void main(){ float d=length(gl_PointCoord-.5)*(2.*v_radio+2.); float a=clamp(v_radio-d+.5,0.,1.); if(a<=0.) discard; c=vec4(v_color*a,a); }`;
const PLANO = `#version 300 es
void main(){ vec2 p=vec2((gl_VertexID<<1)&2,gl_VertexID&2); gl_Position=vec4(p*2.-1.,0,1); }`;
const PAPEL = `#version 300 es
precision highp float; uniform vec2 uVista; uniform float uDpr, uPaso; uniform vec2 uFranja[3]; uniform vec3 uPapel[2]; out vec4 c;
void main(){ float y=uVista.y-gl_FragCoord.y/uDpr; float l=0.; for(int i=0;i<3;i++) if(uFranja[i].y>uFranja[i].x&&y>=uFranja[i].x-uPaso&&y<uFranja[i].y+uPaso) l=1.; // un paso más: ahí los puntos ya tapan todo
   c=vec4(l>.5?uPapel[1]:uPapel[0],1); }`;

const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

export async function crearTrama(lienzo, quieto, avance = () => {}) {
  const gl = lienzo.getContext('webgl2', { alpha: false, antialias: false, powerPreference: 'high-performance' });
  if (!gl) return null;
  // La tarjeta prepara los programas en segundo plano: mientras, la página no se bloquea.
  const aparte = gl.getExtension('KHR_parallel_shader_compile');
  const programa = async (v, f) => {
    const p = gl.createProgram();
    for (const [tipo, txt] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const s = gl.createShader(tipo); gl.shaderSource(s, txt); gl.compileShader(s); gl.attachShader(p, s); }
    gl.linkProgram(p);
    while (aparte && !gl.isContextLost() && !gl.getProgramParameter(p, aparte.COMPLETION_STATUS_KHR)) await new Promise((r) => setTimeout(r, 16));
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) { console.warn('Trama:', gl.getProgramInfoLog(p), ...gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s))); return null; }
    const u = {};
    for (let i = 0, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i < n; i++) { const k = gl.getActiveUniform(p, i).name; u[k.replace('[0]', '')] = gl.getUniformLocation(p, k); }
    avance(0.25);
    return { p, u };
  };
  const [puntos, papel, horno] = await Promise.all([programa(VERTICES, PUNTOS), programa(PLANO, PAPEL), programa(PLANO, COCER)]);
  if (!puntos || !papel || !horno) return null;

  /* El cerebro se cuece capa a capa. */
  const volumen = gl.createTexture();
  gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_3D, volumen); gl.texStorage3D(gl.TEXTURE_3D, 1, gl.RG8, ...VOL);
  for (const [k, x] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_R, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_3D, k, x);
  const marcoHorno = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, marcoHorno);
  gl.useProgram(horno.p); gl.viewport(0, 0, VOL[0], VOL[1]);
  for (let z = 0; z < VOL[2]; z++) {
    gl.framebufferTextureLayer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, volumen, 0, z); gl.uniform1f(horno.u.uCapa, z); gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (z % 21 === 20) { gl.flush(); avance(0.05); await new Promise((r) => setTimeout(r)); }
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.deleteFramebuffer(marcoHorno); gl.deleteProgram(horno.p);

  /* Las letras se dibujan una vez, grandes, y cada punto lee la media de lo que tapa. */
  const hoja = document.createElement('canvas'); hoja.width = 2048; hoja.height = 1024;
  const h = hoja.getContext('2d', { willReadFrequently: true }); h.fillStyle = '#000'; h.fillRect(0, 0, 2048, 1024); h.fillStyle = '#fff';
  const celdas = {};
  let cx = 24, cy = 24;
  for (const l of LETRAS) {
    h.font = '700 400px Georgia, Gelasio, serif';
    const m = h.measureText(l), izq = m.actualBoundingBoxLeft, an = izq + m.actualBoundingBoxRight, al = m.actualBoundingBoxAscent + m.actualBoundingBoxDescent;
    if (cx + an + 24 > 2048) { cx = 24; cy += 500; }
    h.fillText(l, cx + izq, cy + m.actualBoundingBoxAscent);
    celdas[l] = { uv: [cx / 2048, cy / 1024, an / 2048, al / 1024], an, al };
    cx += an + 60;
  }
  gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, hoja);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const vao = gl.createVertexArray(), vacio = gl.createVertexArray(), bSitio = gl.createBuffer(), bMueve = gl.createBuffer();
  gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, bSitio); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, bMueve); gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

  let w = 0, al = 0, dpr = 1, paso = 10, n = 0, sitio, mueve, vel, peso;
  function medir() {
    const nw = lienzo.clientWidth, nh = lienzo.clientHeight, nd = Math.min(devicePixelRatio || 1, 2);
    if (!nw || (nw === w && nh === al && nd === dpr)) return;
    w = nw; al = nh; dpr = nd;
    lienzo.width = Math.round(w * dpr); lienzo.height = Math.round(al * dpr);
    paso = Math.min(13, Math.max(6.4, Math.sqrt(w * al / 14500)));
    const m = 30, lista = [], r = Math.ceil((w + al) / paso);
    for (let j = -r; j <= r; j++) for (let i = -r; i <= r; i++) {
      const x = w / 2 + (i * CO - j * SE) * paso, y = al / 2 + (i * SE + j * CO) * paso;
      if (x > -m && x < w + m && y > -m && y < al + m) lista.push(x, y);
    }
    n = lista.length / 2;
    sitio = new Float32Array(lista); mueve = new Float32Array(n * 3); vel = new Float32Array(n * 2);
    peso = new Float32Array(n).map(() => 0.35 + Math.random() * 0.9);
    gl.bindBuffer(gl.ARRAY_BUFFER, bSitio); gl.bufferData(gl.ARRAY_BUFFER, sitio, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, bMueve); gl.bufferData(gl.ARRAY_BUFFER, mueve, gl.DYNAMIC_DRAW);
  }

  const raton = { x: -999, y: -999, vx: 0, vy: 0, dentro: false };
  const ondas = [];
  let tiron = 0;
  function inercia(dt) {
    const R = Math.min(210, Math.max(90, w * 0.13)), R2 = R * R, hay = raton.dentro, k = 95, roce = Math.exp(-6.2 * dt), frio = Math.exp(-2.1 * dt);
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
        // La onda es un anillo: casi ningún punto está en él, y eso se sabe sin sacar la raíz.
        const dx = x - o.x, dy = y - o.y, d2 = dx * dx + dy * dy, f0 = o.r + 85, d0 = o.r - 85;
        if (d2 > f0 * f0 || (d0 > 0 && d2 < d0 * d0)) continue;
        const d = Math.sqrt(d2) || 1, q = 1 - Math.abs(d - o.r) / 85;
        if (q > 0) { const e = q * 9000 * o.f * peso[i]; fx += dx / d * e; fy += dy / d * e; c = Math.max(c, q * o.f); }
      }
      let ux = (vel[a] + fx * dt) * roce, uy = (vel[a + 1] + fy * dt) * roce;
      uy -= tiron * peso[i];
      vel[a] = ux; vel[a + 1] = uy;
      mueve[b] += ux * dt; mueve[b + 1] += uy * dt; mueve[b + 2] = c;
    }
    tiron = 0;
    const f = Math.exp(-12 * dt); raton.vx *= f; raton.vy *= f;
    for (let i = ondas.length - 1; i >= 0; i--) { const o = ondas[i]; o.r += 1150 * dt; o.f *= Math.exp(-1.7 * dt); if (o.f < 0.06) ondas.splice(i, 1); }
  }

  const plano = { franjas: new Float32Array(6), discos: new Float32Array(128), claros: new Float32Array(MAX_CLAROS * 4), pesos: new Float32Array(MAX_CLAROS) };
  let tintas = null;
  return {
    raton, celdas, plano, MAX_CLAROS,
    get ancho() { return w; }, get alto() { return al; }, get paso() { return paso; },
    medir,
    tirar(d) { if (!quieto.matches) tiron += Math.max(-140, Math.min(140, d)) * 1.5; },
    onda(x, y, f = 1) { if (!quieto.matches) ondas.push({ x, y, r: 0, f }); },
    // Espera a que la tarjeta haya terminado de verdad lo que tiene pendiente.
    terminar() { gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(4)); },
    color(a, b) { tintas = [a, b].map((t) => ({ papel: rgb(t.papel), punto: rgb(t.punto), grano: rgb(t.grano), claridad: t.claro ? 1 : 0 })); },
    pintar(e, dt) {
      if (!w || !tintas) return;
      if (!quieto.matches) { const veces = dt > 0.02 ? 2 : 1; for (let i = 0; i < veces; i++) inercia(Math.min(dt, 0.04) / veces); }
      const tres = (k) => new Float32Array([...tintas[0][k], ...tintas[1][k]]);
      gl.viewport(0, 0, lienzo.width, lienzo.height);
      gl.disable(gl.BLEND); gl.useProgram(papel.p); gl.bindVertexArray(vacio);
      gl.uniform2f(papel.u.uVista, w, al); gl.uniform1f(papel.u.uDpr, lienzo.height / al); gl.uniform1f(papel.u.uPaso, paso); gl.uniform2fv(papel.u.uFranja, plano.franjas); gl.uniform3fv(papel.u.uPapel, tres('papel'));
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      const u = puntos.u; gl.useProgram(puntos.p); gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, bMueve); gl.bufferSubData(gl.ARRAY_BUFFER, 0, mueve);
      gl.uniform2f(u.uVista, w, al); gl.uniform1f(u.uDpr, dpr); gl.uniform1f(u.uPaso, paso);
      gl.uniform1f(u.uEntra, e.entra); gl.uniform1f(u.uRemolino, quieto.matches ? 0 : 1);
      gl.uniform1f(u.uCaida, e.caida); gl.uniform1f(u.uMapa, e.mapa); gl.uniform1f(u.uBarra, e.barra);
      gl.uniform4f(u.uCerebro, e.x, e.y, e.escala, e.cerebro); gl.uniformMatrix3fv(u.uGiro, false, e.giro); gl.uniform1fv(u.uLuz, e.luz);
      const marco = new Float32Array(16), celda = new Float32Array(16), pesos = new Float32Array(4), nivel = new Float32Array(4);
      e.letras.slice(0, 4).forEach((l, i) => {
        const c = celdas[l.letra], esc = Math.min(l.w / c.an, l.h / c.al), lw = c.an * esc, lh = c.al * esc;
        marco.set([l.x + (l.w - lw) * (l.ancla ?? 0.5), l.y + (l.h - lh) / 2, lw, lh], i * 4); celda.set(c.uv, i * 4); pesos[i] = l.peso;
        nivel[i] = Math.max(0, Math.log2(paso / esc) - 0.35);
      });
      gl.uniform4fv(u.uMarco, marco); gl.uniform4fv(u.uCelda, celda); gl.uniform1fv(u.uPesoLetra, pesos); gl.uniform1fv(u.uNivel, nivel);
      gl.uniform4fv(u.uDiscos, plano.discos); gl.uniform1f(u.uPesoDiscos, e.discos);
      gl.uniform2fv(u.uFranja, plano.franjas); gl.uniform1f(u.uZona, Math.min(300, al * 0.34));
      gl.uniform4fv(u.uClaro, plano.claros); gl.uniform1fv(u.uPesoClaro, plano.pesos); gl.uniform1i(u.uClaros, e.claros);
      gl.uniform4f(u.uFila, ...e.fila); gl.uniform3f(u.uFoco, ...e.foco);
      gl.uniform3fv(u.uPunto, tres('punto')); gl.uniform3fv(u.uGrano, tres('grano')); gl.uniform1fv(u.uClaridad, [tintas[0].claridad, tintas[1].claridad]);
      gl.uniform1i(u.uLetras, 0); gl.uniform1i(u.uVolumen, 1);
      gl.drawArrays(gl.POINTS, 0, n);
    },
  };
}

// La rotación que usan a la vez el dibujo y el ratón: de la vista al cerebro.
export function girar(yaw, pitch) {
  const a = Math.cos(yaw), b = Math.sin(yaw), c = Math.cos(pitch), d = Math.sin(pitch);
  return new Float32Array([a, 0, b, b * d, c, -a * d, -b * c, d, a * c]);
}
// Qué zona hay bajo un punto de la pantalla, con el cerebro tomado como un elipsoide.
export function zonaEn(x, y, e) {
  const qx = (x - e.x) / e.escala, qy = -(y - e.y) / e.escala, g = e.giro;
  const obj = (z) => [g[0] * qx + g[3] * qy + g[6] * z, g[1] * qx + g[4] * qy + g[7] * z, g[2] * qx + g[5] * qy + g[8] * z];
  for (let z = 1.1; z > -0.6; z -= 0.05) {
    const [a, b, c] = obj(z);
    if ((a / 1) ** 2 + ((b - 0.02) / 0.74) ** 2 + (c / 0.64) ** 2 > 1) continue;
    let mejor = -1, cerca = 9;
    ZONAS.forEach((s, i) => { const d = Math.hypot(a - s[0], b - s[1], Math.abs(c) - s[2]); if (d < cerca) { cerca = d; mejor = i; } });
    return mejor;
  }
  return -1;
}
