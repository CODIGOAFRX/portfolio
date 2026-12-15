(()=>{var gp=Object.defineProperty;var vp=(s,t)=>{for(var e in t)gp(s,e,{get:t[e],enumerable:!0})};var ed=0,Zc=1,id=2;var jn=1,nd=2,Ws=3,en=0,Je=1,Re=2,Kn=0,Xs=1,wn=2,Yc=3,qc=4,sd=5;var Qn=100,rd=101,ad=102,od=103,ld=104,cd=200,hd=201,ud=202,dd=203,jc=204,Kc=205,fd=206,pd=207,md=208,gd=209,vd=210,xd=211,_d=212,yd=213,bd=214,ro=0,ao=1,oo=2,Ds=3,lo=4,co=5,ho=6,uo=7,Qr=0,wd=1,Sd=2,nn=0,Qc=1,th=2,eh=3,ih=4,nh=5,sh=6,rh=7;var ah=300,ts=301,Js=302,Zo=303,Yo=304,Zn=1e3,Ai=1001,fo=1002,ze=1003,Md=1004;var ta=1005;var ai=1006,qo=1007;var Sn=1008;var pi=1009,oh=1010,lh=1011,Zs=1012,jo=1013,Hi=1014,Di=1015,Vi=1016,Ko=1017,Qo=1018,es=1020,ch=35902,hh=35899,uh=1021,dh=1022,$i=1023,_n=1026,Mn=1027,tl=1028,el=1029,On=1030,il=1031;var nl=1033,ea=33776,ia=33777,na=33778,sa=33779,sl=35840,rl=35841,al=35842,ol=35843,ll=36196,cl=37492,hl=37496,ul=37488,dl=37489,ra=37490,fl=37491,pl=37808,ml=37809,gl=37810,vl=37811,xl=37812,_l=37813,yl=37814,bl=37815,wl=37816,Sl=37817,Ml=37818,Tl=37819,Al=37820,El=37821,Rl=36492,Cl=36494,Pl=36495,Il=36283,Dl=36284,aa=36285,Ll=36286;var br=2300,po=2301,io=2302,zc=2303,Hc=2400,Vc=2401,$c=2402;var Td=3200;var Ys=0,Ad=1,Gi="",Ke="srgb",wr="srgb-linear",Sr="linear",he="srgb";var no=7680;var Ed=519,Rd=512,Cd=513,Pd=514,fh=515,Id=516,Dd=517,ph=518,mh=519,gh=35044,vh=35048;var xh="300 es",Ei=2e3,Ls=2001;function xp(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function _p(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Bs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Ld(){let s=Bs("canvas");return s.style.display="block",s}var vu={},Fs=null;function Mr(...s){let t="THREE."+s.shift();Fs?Fs("log",t,...s):console.log(t,...s)}function Bd(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Lt(...s){s=Bd(s);let t="THREE."+s.shift();if(Fs)Fs("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ft(...s){s=Bd(s);let t="THREE."+s.shift();if(Fs)Fs("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function xr(...s){let t=s.join(" ");t in vu||(vu[t]=!0,Lt(...s))}function Fd(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var kd={[ro]:ro,[oo]:ho,[lo]:lo,[Ds]:co,[ao]:ao,[ho]:oo,[uo]:uo,[co]:Ds},Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,mo=180/Math.PI;function is(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qe[s&255]+qe[s>>8&255]+qe[s>>16&255]+qe[s>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]).toLowerCase()}function qt(s,t,e){return Math.max(t,Math.min(e,s))}function yp(s,t){return(s%t+t)%t}function pc(s,t,e){return(1-e)*s+e*t}function Od(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Bl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Nd(s,t){if(t.constructor===Float32Array)return s;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function Ud(s,t){if(t.constructor===Float32Array)return s;let e=Bl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var Mh=class Mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Mh.prototype.isVector2=!0;var St=Mh,Ci=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let c=i[n+0],l=i[n+1],h=i[n+2],u=i[n+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||c!==d||l!==f||h!==p){let g=c*d+l*f+h*p+u*v;g<0&&(d=-d,f=-f,p=-p,v=-v,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);m=Math.sin(m*_)/A,o=Math.sin(o*_)/A,c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+v*o}else{c=c*m+d*o,l=l*m+f*o,h=h*m+p*o,u=u*m+v*o;let _=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=_,l*=_,h*=_,u*=_}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],c=i[n+1],l=i[n+2],h=i[n+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+c*f-l*d,t[e+1]=c*p+h*d+l*u-o*f,t[e+2]=l*p+h*f+o*d-c*u,t[e+3]=h*p-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(n/2),u=o(r/2),d=c(i/2),f=c(n/2),p=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u+d*f*p;break;case"YZX":this._x=d*h*u+l*f*p,this._y=l*f*u+d*h*p,this._z=l*h*p-d*f*u,this._w=l*h*u-d*f*p;break;case"XZY":this._x=d*h*u-l*f*p,this._y=l*f*u-d*h*p,this._z=l*h*p+d*f*u,this._w=l*h*u+d*f*p;break;default:Lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-n)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(n+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(n+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-n)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+n*l-r*c,this._y=n*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-n*o,this._w=a*h-i*o-n*c-r*l,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+n*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Th=class Th{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*n-o*i),h=2*(o*e-r*n),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=n+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=n*c-r*o,this.y=r*a-i*c,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return mc.copy(this).projectOnVector(t),this.sub(mc)}reflect(t){return this.sub(mc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(qt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Th.prototype.isVector3=!0;var P=Th,mc=new P,xu=new Ci,Ah=class Ah{constructor(t,e,i,n,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l)}set(t,e,i,n,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],v=n[0],g=n[3],m=n[6],_=n[1],A=n[4],y=n[7],T=n[2],M=n[5],x=n[8];return r[0]=a*v+o*_+c*T,r[3]=a*g+o*A+c*M,r[6]=a*m+o*y+c*x,r[1]=l*v+h*_+u*T,r[4]=l*g+h*A+u*M,r[7]=l*m+h*y+u*x,r[2]=d*v+f*_+p*T,r[5]=d*g+f*A+p*M,r[8]=d*m+f*y+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+n*r*l-n*a*c}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,p=e*u+i*d+n*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return t[0]=u*v,t[1]=(n*l-h*i)*v,t[2]=(o*i-n*a)*v,t[3]=d*v,t[4]=(h*e-n*c)*v,t[5]=(n*r-o*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-n*l,n*c,-n*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return xr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(t,e)),this}rotate(t){return xr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-t)),this}translate(t,e){return xr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ah.prototype.isMatrix3=!0;var Ot=Ah,gc=new Ot,_u=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yu=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bp(){let s={enabled:!0,workingColorSpace:wr,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===he&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(n.r=Is(n.r),n.g=Is(n.g),n.b=Is(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gi?Sr:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[wr]:{primaries:t,whitePoint:i,transfer:Sr,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:t,whitePoint:i,transfer:he,toXYZ:_u,fromXYZ:yu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}}),s}var te=bp();function xn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Is(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ds,go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ds===void 0&&(ds=Bs("canvas")),ds.width=t.width,ds.height=t.height;let n=ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=ds}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Bs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=xn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return Lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},wp=0,ks=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(vc(n[a].image)):r.push(vc(n[a]))}else r=vc(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function vc(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?go.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Lt("Texture: Unable to serialize Texture."),{})}var Sp=0,xc=new P,Qe=class s extends Ki{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ai,n=Ai,r=ai,a=Sn,o=$i,c=pi,l=s.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=is(),this.name="",this.source=new ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new St(0,0),this.repeat=new St(1,1),this.center=new St(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xc).x}get height(){return this.source.getSize(xc).y}get depth(){return this.source.getSize(xc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Lt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ah)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zn:t.x=t.x-Math.floor(t.x);break;case Ai:t.x=t.x<0?0:1;break;case fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zn:t.y=t.y-Math.floor(t.y);break;case Ai:t.y=t.y<0?0:1;break;case fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=ah;Qe.DEFAULT_ANISOTROPY=1;var Eh=class Eh{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],p=c[9],v=c[2],g=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+g)<.1&&Math.abs(l+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(l+1)/2,y=(f+1)/2,T=(m+1)/2,M=(h+d)/4,x=(u+v)/4,w=(p+g)/4;return A>y&&A>T?A<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(A),n=M/i,r=x/i):y>T?y<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(y),i=M/n,r=w/n):T<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(T),i=x/r,n=w/r),this.set(i,n,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(qt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Eh.prototype.isVector4=!0;var de=Eh,vo=class extends Ki{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ai,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Qe({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ai,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new ks(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends vo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Tr=class extends Qe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var xo=class extends Qe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ze,this.minFilter=ze,this.wrapR=Ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jo=class Jo{constructor(t,e,i,n,r,a,o,c,l,h,u,d,f,p,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,c,l,h,u,d,f,p,v,g)}set(t,e,i,n,r,a,o,c,l,h,u,d,f,p,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=c,m[2]=l,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=p,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+p*l,e[5]=d-v*l,e[9]=-o*c,e[2]=v-d*l,e[6]=p+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d+v*o,e[4]=p*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=v+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,p=l*h,v=l*u;e[0]=d-v*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=v-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;e[0]=c*h,e[4]=p*l-f,e[8]=d*l+v,e[1]=c*u,e[5]=v*l+d,e[9]=f*l-p,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=v-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+p,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*c,f=a*l,p=o*c,v=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+v,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Mp,t,Tp)}lookAt(t,e,i){let n=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),En.crossVectors(i,vi),En.lengthSq()===0&&(Math.abs(i.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),En.crossVectors(i,vi)),En.normalize(),Ra.crossVectors(vi,En),n[0]=En.x,n[4]=Ra.x,n[8]=vi.x,n[1]=En.y,n[5]=Ra.y,n[9]=vi.y,n[2]=En.z,n[6]=Ra.z,n[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],v=i[6],g=i[10],m=i[14],_=i[3],A=i[7],y=i[11],T=i[15],M=n[0],x=n[4],w=n[8],I=n[12],R=n[1],L=n[5],k=n[9],O=n[13],C=n[2],z=n[6],V=n[10],$=n[14],nt=n[3],G=n[7],tt=n[11],Y=n[15];return r[0]=a*M+o*R+c*C+l*nt,r[4]=a*x+o*L+c*z+l*G,r[8]=a*w+o*k+c*V+l*tt,r[12]=a*I+o*O+c*$+l*Y,r[1]=h*M+u*R+d*C+f*nt,r[5]=h*x+u*L+d*z+f*G,r[9]=h*w+u*k+d*V+f*tt,r[13]=h*I+u*O+d*$+f*Y,r[2]=p*M+v*R+g*C+m*nt,r[6]=p*x+v*L+g*z+m*G,r[10]=p*w+v*k+g*V+m*tt,r[14]=p*I+v*O+g*$+m*Y,r[3]=_*M+A*R+y*C+T*nt,r[7]=_*x+A*L+y*z+T*G,r[11]=_*w+A*k+y*V+T*tt,r[15]=_*I+A*O+y*$+T*Y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],v=t[7],g=t[11],m=t[15],_=c*f-l*d,A=o*f-l*u,y=o*d-c*u,T=a*f-l*h,M=a*d-c*h,x=a*u-o*h;return e*(v*_-g*A+m*y)-i*(p*_-g*T+m*M)+n*(p*A-v*T+m*x)-r*(p*y-v*M+g*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],c=t[2],l=t[6],h=t[10];return e*(a*h-o*l)-i*(r*h-o*c)+n*(r*l-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],v=t[13],g=t[14],m=t[15],_=e*o-i*a,A=e*c-n*a,y=e*l-r*a,T=i*c-n*o,M=i*l-r*o,x=n*l-r*c,w=h*v-u*p,I=h*g-d*p,R=h*m-f*p,L=u*g-d*v,k=u*m-f*v,O=d*m-f*g,C=_*O-A*k+y*L+T*R-M*I+x*w;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/C;return t[0]=(o*O-c*k+l*L)*z,t[1]=(n*k-i*O-r*L)*z,t[2]=(v*x-g*M+m*T)*z,t[3]=(d*M-u*x-f*T)*z,t[4]=(c*R-a*O-l*I)*z,t[5]=(e*O-n*R+r*I)*z,t[6]=(g*y-p*x-m*A)*z,t[7]=(h*x-d*y+f*A)*z,t[8]=(a*k-o*R+l*w)*z,t[9]=(i*R-e*k-r*w)*z,t[10]=(p*M-v*y+m*_)*z,t[11]=(u*y-h*M-f*_)*z,t[12]=(o*I-a*L-c*w)*z,t[13]=(e*L-i*I+n*w)*z,t[14]=(v*A-p*T-g*_)*z,t[15]=(h*T-u*A+d*_)*z,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-n*c,l*c+n*o,0,l*o+n*c,h*o+i,h*c-n*a,0,l*c-n*o,h*c+n*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,p=r*u,v=a*h,g=a*u,m=o*u,_=c*l,A=c*h,y=c*u,T=i.x,M=i.y,x=i.z;return n[0]=(1-(v+m))*T,n[1]=(f+y)*T,n[2]=(p-A)*T,n[3]=0,n[4]=(f-y)*M,n[5]=(1-(d+m))*M,n[6]=(g+_)*M,n[7]=0,n[8]=(p+A)*x,n[9]=(g-_)*x,n[10]=(1-(d+v))*x,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=fs.set(n[0],n[1],n[2]).length(),o=fs.set(n[4],n[5],n[6]).length(),c=fs.set(n[8],n[9],n[10]).length();r<0&&(a=-a),Oi.copy(this);let l=1/a,h=1/o,u=1/c;return Oi.elements[0]*=l,Oi.elements[1]*=l,Oi.elements[2]*=l,Oi.elements[4]*=h,Oi.elements[5]*=h,Oi.elements[6]*=h,Oi.elements[8]*=u,Oi.elements[9]*=u,Oi.elements[10]*=u,e.setFromRotationMatrix(Oi),i.x=a,i.y=o,i.z=c,this}makePerspective(t,e,i,n,r,a,o=Ei,c=!1){let l=this.elements,h=2*r/(e-t),u=2*r/(i-n),d=(e+t)/(e-t),f=(i+n)/(i-n),p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===Ei)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Ls)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=Ei,c=!1){let l=this.elements,h=2/(e-t),u=2/(i-n),d=-(e+t)/(e-t),f=-(i+n)/(i-n),p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===Ei)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Ls)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Jo.prototype.isMatrix4=!0;var jt=Jo,fs=new P,Oi=new jt,Mp=new P(0,0,0),Tp=new P(1,1,1),En=new P,Ra=new P,vi=new P,bu=new jt,wu=new Ci,zi=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],c=n[1],l=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(qt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wu.setFromEuler(this),this.setFromQuaternion(wu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zi.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ap=0,Su=new P,ps=new Ci,dn=new jt,Ca=new P,lr=new P,Ep=new P,Rp=new Ci,Mu=new P(1,0,0),Tu=new P(0,1,0),Au=new P(0,0,1),Eu={type:"added"},Cp={type:"removed"},ms={type:"childadded",child:null},_c={type:"childremoved",child:null},Me=class s extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new P,e=new zi,i=new Ci,n=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new jt},normalMatrix:{value:new Ot}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.multiply(ps),this}rotateOnWorldAxis(t,e){return ps.setFromAxisAngle(t,e),this.quaternion.premultiply(ps),this}rotateX(t){return this.rotateOnAxis(Mu,t)}rotateY(t){return this.rotateOnAxis(Tu,t)}rotateZ(t){return this.rotateOnAxis(Au,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Mu,t)}translateY(t){return this.translateOnAxis(Tu,t)}translateZ(t){return this.translateOnAxis(Au,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ca.copy(t):Ca.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(lr,Ca,this.up):dn.lookAt(Ca,lr,this.up),this.quaternion.setFromRotationMatrix(dn),n&&(dn.extractRotation(n.matrixWorld),ps.setFromRotationMatrix(dn),this.quaternion.premultiply(ps.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ft("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Eu),ms.child=t,this.dispatchEvent(ms),ms.child=null):Ft("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cp),_c.child=t,this.dispatchEvent(_c),_c.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Eu),ms.child=t,this.dispatchEvent(ms),ms.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,t,Ep),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(lr,Rp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];n.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=n,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Me.DEFAULT_UP=new P(0,1,0);Me.DEFAULT_MATRIX_AUTO_UPDATE=!0;Me.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=class extends Me{constructor(){super(),this.isGroup=!0,this.type="Group"}},Pp={type:"move"},Os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(l,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;l.inputState.pinching&&d>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pp)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new yi;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},zd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Pa={h:0,s:0,l:0};function yc(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Rt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=te.workingColorSpace){if(t=yp(t,1),e=qt(e,0,1),i=qt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=yc(a,r,t+1/3),this.g=yc(a,r,t),this.b=yc(a,r,t-1/3)}return te.colorSpaceToWorking(this,n),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&Lt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Lt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=zd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return te.workingToColorSpace(je.copy(this),t),Math.round(qt(je.r*255,0,255))*65536+Math.round(qt(je.g*255,0,255))*256+Math.round(qt(je.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(je.copy(this),e);let i=je.r,n=je.g,r=je.b,a=Math.max(i,n,r),o=Math.min(i,n,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(n-r)/u+(n<r?6:0);break;case n:c=(r-i)/u+2;break;case r:c=(i-n)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=Ke){te.workingToColorSpace(je.copy(this),t);let e=je.r,i=je.g,n=je.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Pa);let i=pc(Rn.h,Pa.h,e),n=pc(Rn.s,Pa.s,e),r=pc(Rn.l,Pa.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},je=new Rt;Rt.NAMES=zd;var Er=class s{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Rt(t),this.density=e}clone(){return new s(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Rr=class extends Me{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zi,this.environmentIntensity=1,this.environmentRotation=new zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new P,fn=new P,bc=new P,pn=new P,gs=new P,vs=new P,Ru=new P,wc=new P,Sc=new P,Mc=new P,Tc=new de,Ac=new de,Ec=new de,vn=class s{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ni.subVectors(t,e),n.cross(Ni);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ni.subVectors(n,e),fn.subVectors(i,e),bc.subVectors(t,e);let a=Ni.dot(Ni),o=Ni.dot(fn),c=Ni.dot(bc),l=fn.dot(fn),h=fn.dot(bc),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,p=(a*h-o*c)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,i,n,r,a,o,c){return this.getBarycoord(t,e,i,n,pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pn.x),c.addScaledVector(a,pn.y),c.addScaledVector(o,pn.z),c)}static getInterpolatedAttribute(t,e,i,n,r,a){return Tc.setScalar(0),Ac.setScalar(0),Ec.setScalar(0),Tc.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,i),Ec.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(Tc,r.x),a.addScaledVector(Ac,r.y),a.addScaledVector(Ec,r.z),a}static isFrontFacing(t,e,i,n){return Ni.subVectors(i,e),fn.subVectors(t,e),Ni.cross(fn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Ni.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;gs.subVectors(n,i),vs.subVectors(r,i),wc.subVectors(t,i);let c=gs.dot(wc),l=vs.dot(wc);if(c<=0&&l<=0)return e.copy(i);Sc.subVectors(t,n);let h=gs.dot(Sc),u=vs.dot(Sc);if(h>=0&&u<=h)return e.copy(n);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),e.copy(i).addScaledVector(gs,a);Mc.subVectors(t,r);let f=gs.dot(Mc),p=vs.dot(Mc);if(p>=0&&f<=p)return e.copy(r);let v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),e.copy(i).addScaledVector(vs,o);let g=h*p-f*u;if(g<=0&&u-h>=0&&f-p>=0)return Ru.subVectors(r,n),o=(u-h)/(u-h+(f-p)),e.copy(n).addScaledVector(Ru,o);let m=1/(g+v+d);return a=v*m,o=d*m,e.copy(i).addScaledVector(gs,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ui):Ui.fromBufferAttribute(r,a),Ui.applyMatrix4(t.matrixWorld),this.expandByPoint(Ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ia.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(t.matrixWorld),this.union(Ia)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ui),Ui.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cr),Da.subVectors(this.max,cr),xs.subVectors(t.a,cr),_s.subVectors(t.b,cr),ys.subVectors(t.c,cr),Cn.subVectors(_s,xs),Pn.subVectors(ys,_s),Gn.subVectors(xs,ys);let e=[0,-Cn.z,Cn.y,0,-Pn.z,Pn.y,0,-Gn.z,Gn.y,Cn.z,0,-Cn.x,Pn.z,0,-Pn.x,Gn.z,0,-Gn.x,-Cn.y,Cn.x,0,-Pn.y,Pn.x,0,-Gn.y,Gn.x,0];return!Rc(e,xs,_s,ys,Da)||(e=[1,0,0,0,1,0,0,0,1],!Rc(e,xs,_s,ys,Da))?!1:(La.crossVectors(Cn,Pn),e=[La.x,La.y,La.z],Rc(e,xs,_s,ys,Da))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},mn=[new P,new P,new P,new P,new P,new P,new P,new P],Ui=new P,Ia=new Pi,xs=new P,_s=new P,ys=new P,Cn=new P,Pn=new P,Gn=new P,cr=new P,Da=new P,La=new P,Wn=new P;function Rc(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Wn.fromArray(s,r);let o=n.x*Math.abs(Wn.x)+n.y*Math.abs(Wn.y)+n.z*Math.abs(Wn.z),c=t.dot(Wn),l=e.dot(Wn),h=i.dot(Wn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var De=new P,Ba=new St,Ip=0,Ri=class extends Ki{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ip++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gh,this.updateRanges=[],this.gpuType=Di,this.version=0,this._normalizationScale=t!==void 0?Bl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ba.fromBufferAttribute(this,e),Ba.applyMatrix3(t),this.setXY(e,Ba.x,Ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ud(t,this.array)}};var Cr=class extends Ri{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Pr=class extends Ri{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var $t=class extends Ri{constructor(t,e,i){super(new Float32Array(t),e,i)}},Dp=new Pi,hr=new P,Cc=new P,Qi=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Dp.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hr.subVectors(t,this.center);let e=hr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(hr,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hr.copy(t.center).add(Cc)),this.expandByPoint(hr.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Lp=0,Ti=new jt,Pc=new Me,bs=new P,xi=new Pi,ur=new Pi,Ue=new P,xe=class s extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(xp(t)?Pr:Cr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ot().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ti.makeRotationFromQuaternion(t),this.applyMatrix4(Ti),this}rotateX(t){return Ti.makeRotationX(t),this.applyMatrix4(Ti),this}rotateY(t){return Ti.makeRotationY(t),this.applyMatrix4(Ti),this}rotateZ(t){return Ti.makeRotationZ(t),this.applyMatrix4(Ti),this}translate(t,e,i){return Ti.makeTranslation(t,e,i),this.applyMatrix4(Ti),this}scale(t,e,i){return Ti.makeScale(t,e,i),this.applyMatrix4(Ti),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(bs).negate(),this.translate(bs.x,bs.y,bs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&Lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];xi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ft('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ft("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ur.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(xi.min,ur.min),xi.expandByPoint(Ue),Ue.addVectors(xi.max,ur.max),xi.expandByPoint(Ue)):(xi.expandByPoint(ur.min),xi.expandByPoint(ur.max))}xi.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ue.fromBufferAttribute(o,l),c&&(bs.fromBufferAttribute(t,l),Ue.add(bs)),n=Math.max(n,i.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ft('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ft("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ri(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new P,c[I]=new P;let h=new P,u=new P,d=new P,f=new St,p=new St,v=new St,g=new P,m=new P;function _(I,R,L){l[I]=l[R]=l[L]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,L),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,L),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(k),m.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(k),o[I].add(g),o[R].add(g),o[L].add(g),c[I].add(m),c[R].add(m),c[L].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let I=0,R=A.length;I<R;++I){let L=A[I],k=L.start,O=L.count;for(let C=k,z=k+O;C<z;C+=3)_(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let y=new P,T=new P,M=new P,x=new P;function w(I){M.fromBufferAttribute(n,I),x.copy(M);let R=o[I];y.copy(R),y.sub(M.multiplyScalar(M.dot(R))).normalize(),T.crossVectors(x,R);let k=T.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,k)}for(let I=0,R=i.count;I<R;++I)l[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ri(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let n=new P,r=new P,a=new P,o=new P,c=new P,l=new P,h=new P,u=new P;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);n.fromBufferAttribute(e,p),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(n,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,p=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let m=0;m<h;m++)d[p++]=l[f++]}return new Ri(d,h,u)}if(this.index===null)return Lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let c=n[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let n={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(n[c]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let l in n){let h=n[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_o=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gh,this.updateRanges=[],this.version=0,this.uuid=is()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,r=this.stride;n<r;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),n=new this.constructor(i,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Cu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Cu(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=is()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var ri=new P,Ir=class s{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n,this._normalizationScale=t!==void 0?Bl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyMatrix4(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.applyNormalMatrix(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ri.fromBufferAttribute(this,e),ri.transformDirection(t),this.setXYZ(e,ri.x,ri.y,ri.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Mr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return new Ri(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Mr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let n=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[n+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Nd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ud(t,this.data.array)}},Ic=new P,Bp=new P,Fp=new Ot,_i=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Ic.subVectors(i,e).cross(Bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(Ic),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Fp.getNormalMatrix(t),n=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},kp=0,bi=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=is(),this.name="",this.type="Material",this.blending=Xs,this.side=en,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jc,this.blendDst=Kc,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Rt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=no,this.stencilZFail=no,this.stencilZPass=no,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Lt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){Lt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Rt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new _i().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new St().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new St().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ns=class extends bi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ws,dr=new P,Ss=new P,Ms=new P,Ts=new St,fr=new St,Hd=new jt,Fa=new P,pr=new P,ka=new P,Pu=new St,Dc=new St,Iu=new St,Dr=class extends Me{constructor(t=new Ns){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new _o(e,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new Ir(i,3,0,!1)),ws.setAttribute("uv",new Ir(i,2,3,!1))}this.geometry=ws,this.material=t,this.center=new St(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ft('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ss.setFromMatrixScale(this.matrixWorld),Hd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ss.multiplyScalar(-Ms.z);let i=this.material.rotation,n,r;i!==0&&(r=Math.cos(i),n=Math.sin(i));let a=this.center;Oa(Fa.set(-.5,-.5,0),Ms,a,Ss,n,r),Oa(pr.set(.5,-.5,0),Ms,a,Ss,n,r),Oa(ka.set(.5,.5,0),Ms,a,Ss,n,r),Pu.set(0,0),Dc.set(1,0),Iu.set(1,1);let o=t.ray.intersectTriangle(Fa,pr,ka,!1,dr);if(o===null&&(Oa(pr.set(-.5,.5,0),Ms,a,Ss,n,r),Dc.set(0,1),o=t.ray.intersectTriangle(Fa,ka,pr,!1,dr),o===null))return;let c=t.ray.origin.distanceTo(dr);c<t.near||c>t.far||e.push({distance:c,point:dr.clone(),uv:vn.getInterpolation(dr,Fa,pr,ka,Pu,Dc,Iu,new St),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Oa(s,t,e,i,n,r){Ts.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(fr.x=r*Ts.x-n*Ts.y,fr.y=n*Ts.x+r*Ts.y):fr.copy(Ts),s.copy(t),s.x+=fr.x,s.y+=fr.y,s.applyMatrix4(Hd)}var gn=new P,Lc=new P,Na=new P,Ua=new P,Us=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Lc.copy(t).add(e).multiplyScalar(.5),Na.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(Lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Na),o=Ua.dot(this.direction),c=-Ua.dot(Na),l=Ua.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*c-o,d=a*o-c,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=p?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Lc).addScaledVector(Na,d),f}intersectSphere(t,e){if(t.radius<0)return null;gn.subVectors(t.center,this.origin);let i=gn.dot(this.direction),n=gn.dot(gn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,n=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,n=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,v=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,A=i.z-a.z,y=Math.abs(c),T=Math.abs(l),M=Math.abs(h),x,w,I,R,L,k,O,C,z,V,$,nt;if(y>=T&&y>=M?(I=c,k=u,z=p,nt=m,c>=0?(x=l,w=h,R=d,L=f,O=v,C=g,V=_,$=A):(x=h,w=l,R=f,L=d,O=g,C=v,V=A,$=_)):T>=M?(I=l,k=d,z=v,nt=_,l>=0?(x=h,w=c,R=f,L=u,O=g,C=p,V=A,$=m):(x=c,w=h,R=u,L=f,O=p,C=g,V=m,$=A)):(I=h,k=f,z=g,nt=A,h>=0?(x=c,w=l,R=u,L=d,O=p,C=v,V=m,$=_):(x=l,w=c,R=d,L=u,O=v,C=p,V=_,$=m)),I===0)return null;let G=x/I,tt=w/I,Y=1/I,it=R-G*k,Dt=L-tt*k,W=O-G*z,dt=C-tt*z,rt=V-G*nt,J=$-tt*nt,q=rt*dt-J*W,bt=it*J-Dt*rt,Ut=W*Dt-dt*it;if(n){if(q<0||bt<0||Ut<0)return null}else if((q<0||bt<0||Ut<0)&&(q>0||bt>0||Ut>0))return null;let st=q+bt+Ut;if(st===0)return null;let ee=Y*(q*k+bt*z+Ut*nt);return(st>0?ee<0:ee>0)?null:this.at(ee/st,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class extends bi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Qr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Du=new jt,Xn=new Us,za=new Qi,Lu=new P,Ha=new P,Va=new P,$a=new P,Bc=new P,Ga=new P,Bu=new P,Wa=new P,Te=class extends Me{constructor(t=new xe,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Ga.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Bc.fromBufferAttribute(u,t),a?Ga.addScaledVector(Bc,h):Ga.addScaledVector(Bc.sub(e),h))}e.add(Ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),za.copy(i.boundingSphere),za.applyMatrix4(r),Xn.copy(t.ray).recast(t.near),!(za.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(za,Lu)===null||Xn.origin.distanceToSquared(Lu)>(t.far-t.near)**2))&&(Du.copy(r).invert(),Xn.copy(t.ray).applyMatrix4(Du),!(i.boundingBox!==null&&Xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,T=A;y<T;y+=3){let M=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);n=Xa(this,m,t,i,l,h,u,M,x,w),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=o.getX(g),A=o.getX(g+1),y=o.getX(g+2);n=Xa(this,a,t,i,l,h,u,_,A,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let g=d[p],m=a[g.materialIndex],_=Math.max(g.start,f.start),A=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let y=_,T=A;y<T;y+=3){let M=y,x=y+1,w=y+2;n=Xa(this,m,t,i,l,h,u,M,x,w),n&&(n.faceIndex=Math.floor(y/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=p,m=v;g<m;g+=3){let _=g,A=g+1,y=g+2;n=Xa(this,a,t,i,l,h,u,_,A,y),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function Op(s,t,e,i,n,r,a,o){let c;if(t.side===Je?c=i.intersectTriangle(a,r,n,!0,o):c=i.intersectTriangle(n,r,a,t.side===en,o),c===null)return null;Wa.copy(o),Wa.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Wa);return l<e.near||l>e.far?null:{distance:l,point:Wa.clone(),object:s}}function Xa(s,t,e,i,n,r,a,o,c,l){s.getVertexPosition(o,Ha),s.getVertexPosition(c,Va),s.getVertexPosition(l,$a);let h=Op(s,t,e,i,Ha,Va,$a,Bu);if(h){let u=new P;vn.getBarycoord(Bu,Ha,Va,$a,u),n&&(h.uv=vn.getInterpolatedAttribute(n,o,c,l,u,new St)),r&&(h.uv1=vn.getInterpolatedAttribute(r,o,c,l,u,new St)),a&&(h.normal=vn.getInterpolatedAttribute(a,o,c,l,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new P,materialIndex:0};vn.getNormal(Ha,Va,$a,d.normal),h.face=d,h.barycoord=u}return h}var Lr=class extends Qe{constructor(t=null,e=1,i=1,n,r,a,o,c,l=ze,h=ze,u,d){super(null,a,o,c,l,h,n,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Br=class extends Ri{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},As=new jt,Fu=new jt,Ja=[],ku=new Pi,Np=new jt,mr=new Te,gr=new Qi,Dn=class extends Te{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Br(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,Np)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,As),ku.copy(t.boundingBox).applyMatrix4(As),this.boundingBox.union(ku)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,As),gr.copy(t.boundingSphere).applyMatrix4(As),this.boundingSphere.union(gr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=n[a+o]}raycast(t,e){let i=this.matrixWorld,n=this.count;if(mr.geometry=this.geometry,mr.material=this.material,mr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),gr.copy(this.boundingSphere),gr.applyMatrix4(i),t.ray.intersectsSphere(gr)!==!1))for(let r=0;r<n;r++){this.getMatrixAt(r,As),Fu.multiplyMatrices(i,As),mr.matrixWorld=Fu,mr.raycast(t,Ja);for(let a=0,o=Ja.length;a<o;a++){let c=Ja[a];c.instanceId=r,c.object=this,e.push(c)}Ja.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Br(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(n*this.count),n,this.count,tl,Di));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=n*t;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Jn=new Qi,Up=new St(.5,.5),Za=new P,tn=class{constructor(t=new _i,e=new _i,i=new _i,n=new _i,r=new _i,a=new _i){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],g=r[10],m=r[11],_=r[12],A=r[13],y=r[14],T=r[15];if(n[0].setComponents(l-a,f-h,m-p,T-_).normalize(),n[1].setComponents(l+a,f+h,m+p,T+_).normalize(),n[2].setComponents(l+o,f+u,m+v,T+A).normalize(),n[3].setComponents(l-o,f-u,m-v,T-A).normalize(),i)n[4].setComponents(c,d,g,y).normalize(),n[5].setComponents(l-c,f-d,m-g,T-y).normalize();else if(n[4].setComponents(l-c,f-d,m-g,T-y).normalize(),e===Ei)n[5].setComponents(l+c,f+d,m+g,T+y).normalize();else if(e===Ls)n[5].setComponents(c,d,g,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Jn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Jn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Jn)}intersectsSprite(t){Jn.center.set(0,0,0);let e=Up.distanceTo(t.center);return Jn.radius=.7071067811865476+e,Jn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Jn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Za.x=n.normal.x>0?t.max.x:t.min.x,Za.y=n.normal.y>0?t.max.y:t.min.y,Za.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Za)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ou=new jt,yo=class s{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Ou.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new tn),i[n].setFromProjectionMatrix(Ou,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new tn),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var bo=class extends bi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Rt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},wo=new P,So=new P,Nu=new jt,vr=new Us,Ya=new Qi,Fc=new P,Uu=new P,Mo=class extends Me{constructor(t=new xe,e=new bo){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[0];for(let n=1,r=e.count;n<r;n++)wo.fromBufferAttribute(e,n-1),So.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=wo.distanceTo(So);t.setAttribute("lineDistance",new $t(i,1))}else Lt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ya.copy(i.boundingSphere),Ya.applyMatrix4(n),Ya.radius+=r,t.ray.intersectsSphere(Ya)===!1)return;Nu.copy(n).invert(),vr.copy(t.ray).applyMatrix4(Nu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){let f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=l){let m=h.getX(v),_=h.getX(v+1),A=qa(this,t,vr,c,m,_,v);A&&e.push(A)}if(this.isLineLoop){let v=h.getX(p-1),g=h.getX(f),m=qa(this,t,vr,c,v,g,p-1);m&&e.push(m)}}else{let f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let v=f,g=p-1;v<g;v+=l){let m=qa(this,t,vr,c,v,v+1,v);m&&e.push(m)}if(this.isLineLoop){let v=qa(this,t,vr,c,p-1,f,p-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function qa(s,t,e,i,n,r,a){let o=s.geometry.attributes.position;if(wo.fromBufferAttribute(o,n),So.fromBufferAttribute(o,r),e.distanceSqToSegment(wo,So,Fc,Uu)>i)return;Fc.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(Fc);if(!(l<t.near||l>t.far))return{distance:l,point:Uu.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}var zu=new P,Hu=new P,Fr=class extends Mo{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,i=[];for(let n=0,r=e.count;n<r;n+=2)zu.fromBufferAttribute(e,n),Hu.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+zu.distanceTo(Hu);t.setAttribute("lineDistance",new $t(i,1))}else Lt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zs=class extends bi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Rt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vu=new jt,Gc=new Us,ja=new Qi,Ka=new P,kr=class extends Me{constructor(t=new xe,e=new zs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ja.copy(i.boundingSphere),ja.applyMatrix4(n),ja.radius+=r,t.ray.intersectsSphere(ja)===!1)return;Vu.copy(n).invert(),Gc.copy(t.ray).applyMatrix4(Vu);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let p=d,v=f;p<v;p++){let g=l.getX(p);Ka.fromBufferAttribute(u,g),$u(Ka,g,c,n,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,v=f;p<v;p++)Ka.fromBufferAttribute(u,p),$u(Ka,p,c,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function $u(s,t,e,i,n,r,a){let o=Gc.distanceSqToPoint(s);if(o<e){let c=new P;Gc.closestPointToPoint(s,c),c.applyMatrix4(i);let l=n.ray.origin.distanceTo(c);if(l<n.near||l>n.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Or=class extends Qe{constructor(t=[],e=ts,i,n,r,a,o,c,l,h){super(t,e,i,n,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nr=class extends Qe{constructor(t,e,i,n,r,a,o,c,l){super(t,e,i,n,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var yn=class extends Qe{constructor(t,e,i=Hi,n,r,a,o=ze,c=ze,l,h=_n,u=1){if(h!==_n&&h!==Mn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,n,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ur=class extends yn{constructor(t,e=Hi,i=ts,n,r,a=ze,o=ze,c,l=_n){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zr=class extends Qe{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Xe=class s extends xe{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,n,a,2),p("x","z","y",1,-1,t,i,-e,n,a,3),p("x","y","z",1,-1,t,e,i,n,r,4),p("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function p(v,g,m,_,A,y,T,M,x,w,I){let R=y/x,L=T/w,k=y/2,O=T/2,C=M/2,z=x+1,V=w+1,$=0,nt=0,G=new P;for(let tt=0;tt<V;tt++){let Y=tt*L-O;for(let it=0;it<z;it++){let Dt=it*R-k;G[v]=Dt*_,G[g]=Y*A,G[m]=C,l.push(G.x,G.y,G.z),G[v]=0,G[g]=0,G[m]=M>0?1:-1,h.push(G.x,G.y,G.z),u.push(it/x),u.push(1-tt/w),$+=1}}for(let tt=0;tt<w;tt++)for(let Y=0;Y<x;Y++){let it=d+Y+z*tt,Dt=d+Y+z*(tt+1),W=d+(Y+1)+z*(tt+1),dt=d+(Y+1)+z*tt;c.push(it,Dt,dt),c.push(Dt,W,dt),nt+=6}o.addGroup(f,nt,I),f+=nt,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Hr=class s extends xe{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;n=Math.floor(n),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],g=i/2,m=0;_(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function _(){let y=new P,T=new P,M=0,x=(e-t)/i;for(let w=0;w<=r;w++){let I=[],R=w/r,L=R*(e-t)+t;for(let k=0;k<=n;k++){let O=k/n,C=O*c+o,z=Math.sin(C),V=Math.cos(C);T.x=L*z,T.y=-R*i+g,T.z=L*V,u.push(T.x,T.y,T.z),y.set(z,x,V).normalize(),d.push(y.x,y.y,y.z),f.push(O,1-R),I.push(p++)}v.push(I)}for(let w=0;w<n;w++)for(let I=0;I<r;I++){let R=v[I][w],L=v[I+1][w],k=v[I+1][w+1],O=v[I][w+1];(t>0||I!==0)&&(h.push(R,L,O),M+=3),(e>0||I!==r-1)&&(h.push(L,k,O),M+=3)}l.addGroup(m,M,0),m+=M}function A(y){let T=p,M=new St,x=new P,w=0,I=y===!0?t:e,R=y===!0?1:-1;for(let k=1;k<=n;k++)u.push(0,g*R,0),d.push(0,R,0),f.push(.5,.5),p++;let L=p;for(let k=0;k<=n;k++){let C=k/n*c+o,z=Math.cos(C),V=Math.sin(C);x.x=I*V,x.y=g*R,x.z=I*z,u.push(x.x,x.y,x.z),d.push(0,R,0),M.x=z*.5+.5,M.y=V*.5*R+.5,f.push(M.x,M.y),p++}for(let k=0;k<n;k++){let O=T+k,C=L+k;y===!0?h.push(C,C+1,O):h.push(C+1,C,O),w+=3}l.addGroup(m,w,y===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Lt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,n=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(n),e.push(r),n=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),n=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(n=Math.floor(o+(c-o)/2),l=i[n]-a,l<0)o=n+1;else if(l>0)c=n-1;else{c=n;break}if(n=c,i[n]===a)return n/(r-1);let h=i[n],d=i[n+1]-h,f=(a-h)/d;return(n+f)/(r-1)}getTangent(t,e){let n=t-1e-4,r=t+1e-4;n<0&&(n=0),r>1&&(r=1);let a=this.getPoint(n),o=this.getPoint(r),c=e||(a.isVector2?new St:new P);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new P,n=[],r=[],a=[],o=new P,c=new jt;for(let f=0;f<=t;f++){let p=f/t;n[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,h=Math.abs(n[0].x),u=Math.abs(n[0].y),d=Math.abs(n[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(n[0],i).normalize(),r[0].crossVectors(n[0],o),a[0].crossVectors(n[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(n[f-1],n[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(qt(n[f-1].dot(n[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(n[f],r[f])}if(e===!0){let f=Math.acos(qt(r[0].dot(r[t]),-1,1));f/=t,n[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(c.makeRotationAxis(n[p],f*p)),a[p].crossVectors(n[p],r[p])}return{tangents:n,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends Ii{constructor(t=0,e=0,i=1,n=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=n,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new St){let i=e,n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=n;for(;r>n;)r-=n;r<Number.EPSILON&&(a?r=0:r=n),this.aClockwise===!0&&!a&&(r===n?r=-n:r=r-n);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},To=class extends Vr{constructor(t,e,i,n,r,a){super(t,e,i,i,n,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function _h(){let s=0,t=0,e=0,i=0;function n(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){n(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,n(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+i*o}}}var Gu=new P,Wu=new P,kc=new _h,Oc=new _h,Nc=new _h,Hs=class extends Ii{constructor(t=[],e=!1,i="centripetal",n=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=n}getPoint(t,e=new P){let i=e,n=this.points,r=n.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=n[(o-1)%r]:(Wu.subVectors(n[0],n[1]).add(n[0]),l=Wu);let u=n[o%r],d=n[(o+1)%r];if(this.closed||o+2<r?h=n[(o+2)%r]:(Gu.subVectors(n[r-1],n[r-2]).add(n[r-1]),h=Gu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),g<1e-4&&(g=v),kc.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,p,v,g),Oc.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,p,v,g),Nc.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,p,v,g)}else this.curveType==="catmullrom"&&(kc.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),Oc.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Nc.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(kc.calc(c),Oc.calc(c),Nc.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new P().fromArray(n))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Xu(s,t,e,i,n){let r=(i-t)*.5,a=(n-e)*.5,o=s*s,c=s*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*s+e}function zp(s,t){let e=1-s;return e*e*t}function Hp(s,t){return 2*(1-s)*s*t}function Vp(s,t){return s*s*t}function _r(s,t,e,i){return zp(s,t)+Hp(s,e)+Vp(s,i)}function $p(s,t){let e=1-s;return e*e*e*t}function Gp(s,t){let e=1-s;return 3*e*e*s*t}function Wp(s,t){return 3*(1-s)*s*s*t}function Xp(s,t){return s*s*s*t}function yr(s,t,e,i,n){return $p(s,t)+Gp(s,e)+Wp(s,i)+Xp(s,n)}var Ao=class extends Ii{constructor(t=new St,e=new St,i=new St,n=new St){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new St){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yr(t,n.x,r.x,a.x,o.x),yr(t,n.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Eo=class extends Ii{constructor(t=new P,e=new P,i=new P,n=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=n}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yr(t,n.x,r.x,a.x,o.x),yr(t,n.y,r.y,a.y,o.y),yr(t,n.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends Ii{constructor(t=new St,e=new St){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new St){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new St){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends Ii{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Po=class extends Ii{constructor(t=new St,e=new St,i=new St){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new St){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(_r(t,n.x,r.x,a.x),_r(t,n.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},$r=class extends Ii{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,n=this.v0,r=this.v1,a=this.v2;return i.set(_r(t,n.x,r.x,a.x),_r(t,n.y,r.y,a.y),_r(t,n.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends Ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new St){let i=e,n=this.points,r=(n.length-1)*t,a=Math.floor(r),o=r-a,c=n[a===0?a:a-1],l=n[a],h=n[a>n.length-2?n.length-1:a+1],u=n[a>n.length-3?n.length-1:a+2];return i.set(Xu(o,c.x,l.x,h.x,u.x),Xu(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(n.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let n=this.points[e];t.points.push(n.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let n=t.points[e];this.points.push(new St().fromArray(n))}return this}},Jp=Object.freeze({__proto__:null,ArcCurve:To,CatmullRomCurve3:Hs,CubicBezierCurve:Ao,CubicBezierCurve3:Eo,EllipseCurve:Vr,LineCurve:Ro,LineCurve3:Co,QuadraticBezierCurve:Po,QuadraticBezierCurve3:$r,SplineCurve:Io});var di=class s extends xe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(n),l=o+1,h=c+1,u=t/o,d=e/c,f=[],p=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*d-a;for(let A=0;A<l;A++){let y=A*u-r;p.push(y,-_,0),v.push(0,0,1),g.push(A/o),g.push(1-m/c)}}for(let m=0;m<c;m++)for(let _=0;_<o;_++){let A=_+l*m,y=_+l*(m+1),T=_+1+l*(m+1),M=_+1+l*m;f.push(A,y,M),f.push(y,T,M)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Gr=class s extends xe{constructor(t=.5,e=1,i=32,n=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:r,thetaLength:a},i=Math.max(3,i),n=Math.max(1,n);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/n,f=new P,p=new St;for(let v=0;v<=n;v++){for(let g=0;g<=i;g++){let m=r+g/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),c.push(f.x,f.y,f.z),l.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<n;v++){let g=v*(i+1);for(let m=0;m<i;m++){let _=m+g,A=_,y=_+i+1,T=_+i+2,M=_+1;o.push(A,y,M),o.push(y,T,M)}}this.setIndex(o),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Yn=class s extends xe{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new P,d=new P,f=[],p=[],v=[],g=[];for(let m=0;m<=i;m++){let _=[],A=m/i,y=a+A*o,T=t*Math.cos(y),M=Math.sqrt(t*t-T*T),x=0;m===0&&a===0?x=.5/e:m===i&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,R=n+I*r;u.x=-M*Math.cos(R),u.y=T,u.z=M*Math.sin(R),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),g.push(I+x,1-A),_.push(l++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let A=h[m][_+1],y=h[m][_],T=h[m+1][_],M=h[m+1][_+1];(m!==0||a>0)&&f.push(A,y,M),(m!==i-1||c<Math.PI)&&f.push(y,T,M)}this.setIndex(f),this.setAttribute("position",new $t(p,3)),this.setAttribute("normal",new $t(v,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Wr=class s extends xe{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),n=Math.floor(n);let c=[],l=[],h=[],u=[],d=new P,f=new P,p=new P;for(let v=0;v<=i;v++){let g=a+v/i*o;for(let m=0;m<=n;m++){let _=m/n*r;f.x=(t+e*Math.cos(g))*Math.cos(_),f.y=(t+e*Math.cos(g))*Math.sin(_),f.z=e*Math.sin(g),l.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(m/n),u.push(v/i)}}for(let v=1;v<=i;v++)for(let g=1;g<=n;g++){let m=(n+1)*v+g-1,_=(n+1)*(v-1)+g-1,A=(n+1)*(v-1)+g,y=(n+1)*v+g;c.push(m,_,y),c.push(_,A,y)}this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Xr=class s extends xe{constructor(t=new $r(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),e=64,i=1,n=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:n,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,c=new P,l=new St,h=new P,u=[],d=[],f=[],p=[];v(),this.setIndex(p),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(f,2));function v(){for(let A=0;A<e;A++)g(A);g(r===!1?e:0),_(),m()}function g(A){h=t.getPointAt(A/e,h);let y=a.normals[A],T=a.binormals[A];for(let M=0;M<=n;M++){let x=M/n*Math.PI*2,w=Math.sin(x),I=-Math.cos(x);c.x=I*y.x+w*T.x,c.y=I*y.y+w*T.y,c.z=I*y.z+w*T.z,c.normalize(),d.push(c.x,c.y,c.z),o.x=h.x+i*c.x,o.y=h.y+i*c.y,o.z=h.z+i*c.z,u.push(o.x,o.y,o.z)}}function m(){for(let A=1;A<=e;A++)for(let y=1;y<=n;y++){let T=(n+1)*(A-1)+(y-1),M=(n+1)*A+(y-1),x=(n+1)*A+y,w=(n+1)*(A-1)+y;p.push(T,M,w),p.push(M,x,w)}}function _(){for(let A=0;A<=e;A++)for(let y=0;y<=n;y++)l.x=A/e,l.y=y/n,f.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new s(new Jp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ns(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Ju(n))n.isRenderTargetTexture?(Lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Ju(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function ti(s){let t={};for(let e=0;e<s.length;e++){let i=ns(s[e]);for(let n in i)t[n]=i[n]}return t}function Ju(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function Zp(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function yh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Vd={clone:ns,merge:ti},Yp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fi=class extends bi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yp,this.fragmentShader=qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ns(t.uniforms),this.uniformsGroups=Zp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Rt().setHex(n.value);break;case"v2":this.uniforms[i].value=new St().fromArray(n.value);break;case"v3":this.uniforms[i].value=new P().fromArray(n.value);break;case"v4":this.uniforms[i].value=new de().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ot().fromArray(n.value);break;case"m4":this.uniforms[i].value=new jt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Do=class extends fi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},qn=class extends bi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Rt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ys,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var bn=class extends bi{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Rt(16777215),this.specular=new Rt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ys,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Qr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Ln=class extends bi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Rt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Rt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ys,this.normalScale=new St(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zi,this.combine=Qr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Lo=class extends bi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bo=class extends bi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Es(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Qa(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Bn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fo=class extends Bn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Hc,endingEnd:Hc}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],c=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case Vc:r=t,o=2*e-i;break;case $c:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Vc:a=t,c=2*i-e;break;case $c:a=1,c=i+n[1]-n[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(n-e),v=p*p,g=v*p,m=-d*g+2*d*v-d*p,_=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*p+1,A=(-1-f)*g+(1.5+f)*v+.5*p,y=f*g-f*v;for(let T=0;T!==o;++T)r[T]=m*a[h+T]+_*a[l+T]+A*a[c+T]+y*a[u+T];return r}},ko=class extends Bn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},Oo=class extends Bn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},No=class extends Bn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(n-e),v=1-p;for(let g=0;g!==o;++g)r[g]=a[l+g]*v+a[c+g]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let v=a[l+p],g=a[c+p],m=f*d+p*2,_=u[m],A=u[m+1],y=t*d+p*2,T=h[y],M=h[y+1],x=Kp(i,e,_,T,n);r[p]=$d(x,v,A,M,g)}return r}};function $d(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function jp(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Kp(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=$d(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let c=jp(r,t,e,i,n);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var wi=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Es(e,this.TimeBufferType),this.values=Es(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Es(t.times,Array),values:Es(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),Qa(t.settings)&&(i.settings={inTangents:Es(t.settings.inTangents,Array),outTangents:Es(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Fo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new No(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case br:e=this.InterpolantFactoryMethodDiscrete;break;case po:e=this.InterpolantFactoryMethodLinear;break;case io:e=this.InterpolantFactoryMethodSmooth;break;case zc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Lt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return br;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return io;case this.InterpolantFactoryMethodBezier:return zc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;Qa(this.settings)&&(Zu(this.settings.inTangents,t),Zu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;Qa(this.settings)&&(Yu(this.settings.inTangents,t),Yu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ft("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ft("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){Ft("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ft("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(n!==void 0&&_p(n))for(let o=0,c=n.length;o!==c;++o){let l=n[o];if(isNaN(l)){Ft("KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===io,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(n)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let v=e[u+p];if(v!==e[d+p]||v!==e[f+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,Qa(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Zu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Yu(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}wi.prototype.ValueTypeName="";wi.prototype.TimeBufferType=Float32Array;wi.prototype.ValueBufferType=Float32Array;wi.prototype.DefaultInterpolation=po;var Fn=class extends wi{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="bool";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=br;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends wi{constructor(t,e,i,n){super(t,e,i,n)}};Uo.prototype.ValueTypeName="color";var zo=class extends wi{constructor(t,e,i,n){super(t,e,i,n)}};zo.prototype.ValueTypeName="number";var Ho=class extends Bn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(n-e),l=t*o;for(let h=l+o;l!==h;l+=4)Ci.slerpFlat(r,0,a,l-o,a,l,c);return r}},Jr=class extends wi{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}};Jr.prototype.ValueTypeName="quaternion";Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var kn=class extends wi{constructor(t,e,i){super(t,e,i)}};kn.prototype.ValueTypeName="string";kn.prototype.ValueBufferType=Array;kn.prototype.DefaultInterpolation=br;kn.prototype.InterpolantFactoryMethodLinear=void 0;kn.prototype.InterpolantFactoryMethodSmooth=void 0;var Vo=class extends wi{constructor(t,e,i,n){super(t,e,i,n)}};Vo.prototype.ValueTypeName="vector";var so={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(qu(s)||(this.files[s]=t))},get:function(s){if(this.enabled!==!1&&!qu(s))return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};function qu(s){try{let t=s.slice(s.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var $o=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],p=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new $o,Vs=class{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Vs.DEFAULT_MATERIAL_NAME="__DEFAULT";var Rs=new WeakMap,Go=class extends Vs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=so.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Rs.get(a);u===void 0&&(u=[],Rs.set(a,u)),u.push({onLoad:e,onError:n})}return a}let o=Bs("img");function c(){h(),e&&e(this);let u=Rs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Rs.delete(this),r.manager.itemEnd(t)}function l(u){h(),n&&n(u),so.remove(`image:${t}`);let d=Rs.get(this)||[];for(let f=0;f<d.length;f++){let p=d[f];p.onError&&p.onError(u)}Rs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),so.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Zr=class extends Vs{constructor(t){super(t)}load(t,e,i,n){let r=new Qe,a=new Go(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,n),r}},Yr=class extends Me{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Rt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qr=class extends Yr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Rt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Uc=new jt,ju=new P,Ku=new P,Wo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new St(512,512),this.mapType=pi,this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tn,this._frameExtents=new St(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ju.setFromMatrixPosition(t.matrixWorld),e.position.copy(ju),Ku.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ku),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,n){Uc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(Uc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=n?n.z/r.x:1,o=n?n.w/r.y:1,c=n?n.x/r.x:0,l=n?n.y/r.y:0;t.coordinateSystem===Ls||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),e.multiply(Uc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},to=new P,eo=new Ci,ji=new P,jr=class extends Me{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(to,eo,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,ji.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(to,eo,ji),ji.x===1&&ji.y===1&&ji.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(to,eo,ji.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},In=new P,Qu=new St,td=new St,We=class extends jr{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,Qu,td),e.subVectors(td,Qu)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fc*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*n/c,e-=a.offsetY*i/l,n*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Kr=class extends jr{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,c=n-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Wc=class extends Wo{constructor(){super(new Kr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Yr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Me.DEFAULT_UP),this.updateMatrix(),this.target=new Me,this.shadow=new Wc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Cs=-90,Ps=1,Gs=class extends Me{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new We(Cs,Ps,t,e);n.layers=this.layers,this.add(n);let r=new We(Cs,Ps,t,e);r.layers=this.layers,this.add(r);let a=new We(Cs,Ps,t,e);a.layers=this.layers,this.add(a);let o=new We(Cs,Ps,t,e);o.layers=this.layers,this.add(o);let c=new We(Cs,Ps,t,e);c.layers=this.layers,this.add(c);let l=new We(Cs,Ps,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ls)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,n),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},Xo=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var bh="\\[\\]\\.:\\/",Qp=new RegExp("["+bh+"]","g"),wh="[^"+bh+"]",t0="[^"+bh.replace("\\.","")+"]",e0=/((?:WC+[\/:])*)/.source.replace("WC",wh),i0=/(WCOD+)?/.source.replace("WCOD",t0),n0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wh),s0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wh),r0=new RegExp("^"+e0+i0+n0+s0+"$"),a0=["material","materials","bones","map"],Xc=class{constructor(t,e,i){let n=i||_e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},_e=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qp,"")}static parseTrackName(t){let e=r0.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);a0.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ft("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ft("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ft("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ft("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ft("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){Ft("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[n];if(a===void 0){let l=e.nodeName;Ft("PropertyBinding: Trying to update property for track: "+l+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ft("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_e.Composite=Xc;_e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_e.prototype.GetterByBindingType=[_e.prototype._getValue_direct,_e.prototype._getValue_array,_e.prototype._getValue_arrayElement,_e.prototype._getValue_toArray];_e.prototype.SetterByBindingTypeAndVersioning=[[_e.prototype._setValue_direct,_e.prototype._setValue_direct_setNeedsUpdate,_e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_array,_e.prototype._setValue_array_setNeedsUpdate,_e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_arrayElement,_e.prototype._setValue_arrayElement_setNeedsUpdate,_e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_e.prototype._setValue_fromArray,_e.prototype._setValue_fromArray_setNeedsUpdate,_e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var c_=new Float32Array(1);var Rh=class Rh{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};Rh.prototype.isMatrix2=!0;var Jc=Rh;function Sh(s,t,e,i){let n=o0(i);switch(e){case uh:return s*t;case tl:return s*t/n.components*n.byteLength;case el:return s*t/n.components*n.byteLength;case On:return s*t*2/n.components*n.byteLength;case il:return s*t*2/n.components*n.byteLength;case dh:return s*t*3/n.components*n.byteLength;case $i:return s*t*4/n.components*n.byteLength;case nl:return s*t*4/n.components*n.byteLength;case ea:case ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case na:case sa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rl:case ol:return Math.max(s,16)*Math.max(t,8)/4;case sl:case al:return Math.max(s,8)*Math.max(t,8)/2;case ll:case cl:case ul:case dl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case hl:case ra:case fl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pl:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ml:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case gl:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vl:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case xl:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case _l:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case yl:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Tl:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Al:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case El:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Rl:case Cl:case Pl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Il:case Dl:return Math.ceil(s/4)*Math.ceil(t/4)*8;case aa:case Ll:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function o0(s){switch(s){case pi:case oh:return{byteLength:1,components:1};case Zs:case lh:case Vi:return{byteLength:2,components:1};case Ko:case Qo:return{byteLength:2,components:4};case Hi:case jo:case Di:return{byteLength:4,components:1};case ch:case hh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ff(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function c0(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=s.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){let p=u[d],v=u[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){let v=u[f];s.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:r,update:a}}var h0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u0=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,d0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,f0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g0=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,v0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,x0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,_0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,w0=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,S0=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,M0=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,A0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,P0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,D0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,L0=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,B0=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,F0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,k0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,N0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,U0="gl_FragColor = linearToOutputTexel( gl_FragColor );",z0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,W0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,J0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,q0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,j0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Q0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tm=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,em=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,im=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,nm=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,am=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,om=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lm=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,cm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,hm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,um=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,dm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_m=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,wm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Sm=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Am=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Rm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Im=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Dm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Lm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,km=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Om=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Um=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$m=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Xm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Jm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Zm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Km=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ig=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ng=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gg=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,xg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,_g=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,wg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ag=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Cg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ig=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Og=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Ng=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ug=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Zt={alphahash_fragment:h0,alphahash_pars_fragment:u0,alphamap_fragment:d0,alphamap_pars_fragment:f0,alphatest_fragment:p0,alphatest_pars_fragment:m0,aomap_fragment:g0,aomap_pars_fragment:v0,batching_pars_vertex:x0,batching_vertex:_0,begin_vertex:y0,beginnormal_vertex:b0,bsdfs:w0,iridescence_fragment:S0,bumpmap_pars_fragment:M0,clipping_planes_fragment:T0,clipping_planes_pars_fragment:A0,clipping_planes_pars_vertex:E0,clipping_planes_vertex:R0,color_fragment:C0,color_pars_fragment:P0,color_pars_vertex:I0,color_vertex:D0,common:L0,defaultnormal_vertex:B0,displacementmap_pars_vertex:F0,displacementmap_vertex:k0,emissivemap_fragment:O0,emissivemap_pars_fragment:N0,colorspace_fragment:U0,colorspace_pars_fragment:z0,envmap_fragment:H0,envmap_common_pars_fragment:V0,envmap_pars_fragment:$0,envmap_pars_vertex:G0,envmap_physical_pars_fragment:em,envmap_vertex:W0,fog_vertex:X0,fog_pars_vertex:J0,fog_fragment:Z0,fog_pars_fragment:Y0,gradientmap_pars_fragment:q0,lightmap_pars_fragment:j0,lights_lambert_fragment:K0,lights_lambert_pars_fragment:Q0,lights_pars_begin:tm,lights_toon_fragment:im,lights_toon_pars_fragment:nm,lights_phong_fragment:sm,lights_phong_pars_fragment:rm,lights_physical_fragment:am,lights_physical_pars_fragment:om,lights_fragment_begin:lm,lights_fragment_maps:cm,lights_fragment_end:hm,lightprobes_pars_fragment:um,logdepthbuf_fragment:dm,logdepthbuf_pars_fragment:fm,logdepthbuf_pars_vertex:pm,logdepthbuf_vertex:mm,map_fragment:gm,map_pars_fragment:vm,map_particle_fragment:xm,map_particle_pars_fragment:_m,metalnessmap_fragment:ym,metalnessmap_pars_fragment:bm,morphinstance_vertex:wm,morphcolor_vertex:Sm,morphnormal_vertex:Mm,morphtarget_pars_vertex:Tm,morphtarget_vertex:Am,normal_fragment_begin:Em,normal_fragment_maps:Rm,normal_pars_fragment:Cm,normal_pars_vertex:Pm,normal_vertex:Im,normalmap_pars_fragment:Dm,clearcoat_normal_fragment_begin:Lm,clearcoat_normal_fragment_maps:Bm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:km,opaque_fragment:Om,packing:Nm,premultiplied_alpha_fragment:Um,project_vertex:zm,dithering_fragment:Hm,dithering_pars_fragment:Vm,roughnessmap_fragment:$m,roughnessmap_pars_fragment:Gm,shadowmap_pars_fragment:Wm,shadowmap_pars_vertex:Xm,shadowmap_vertex:Jm,shadowmask_pars_fragment:Zm,skinbase_vertex:Ym,skinning_pars_vertex:qm,skinning_vertex:jm,skinnormal_vertex:Km,specularmap_fragment:Qm,specularmap_pars_fragment:tg,tonemapping_fragment:eg,tonemapping_pars_fragment:ig,transmission_fragment:ng,transmission_pars_fragment:sg,uv_pars_fragment:rg,uv_pars_vertex:ag,uv_vertex:og,worldpos_vertex:lg,background_vert:cg,background_frag:hg,backgroundCube_vert:ug,backgroundCube_frag:dg,cube_vert:fg,cube_frag:pg,depth_vert:mg,depth_frag:gg,distance_vert:vg,distance_frag:xg,equirect_vert:_g,equirect_frag:yg,linedashed_vert:bg,linedashed_frag:wg,meshbasic_vert:Sg,meshbasic_frag:Mg,meshlambert_vert:Tg,meshlambert_frag:Ag,meshmatcap_vert:Eg,meshmatcap_frag:Rg,meshnormal_vert:Cg,meshnormal_frag:Pg,meshphong_vert:Ig,meshphong_frag:Dg,meshphysical_vert:Lg,meshphysical_frag:Bg,meshtoon_vert:Fg,meshtoon_frag:kg,points_vert:Og,points_frag:Ng,shadow_vert:Ug,shadow_frag:zg,sprite_vert:Hg,sprite_frag:Vg},_t={common:{diffuse:{value:new Rt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new St(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Rt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Rt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Rt(16777215)},opacity:{value:1},center:{value:new St(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},rn={basic:{uniforms:ti([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ti([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ti([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)},specular:{value:new Rt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ti([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ti([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Rt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ti([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ti([_t.points,_t.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ti([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ti([_t.common,_t.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ti([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ti([_t.sprite,_t.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:ti([_t.common,_t.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:ti([_t.lights,_t.fog,{color:{value:new Rt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};rn.physical={uniforms:ti([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new St(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Rt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new St},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Rt(0)},specularColor:{value:new Rt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new St},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Fl={r:0,b:0,g:0},$g=new jt,pf=new Ot;pf.set(-1,0,0,0,1,0,0,0,1);function Gg(s,t,e,i,n,r){let a=new Rt(0),o=n===!0?0:1,c,l,h=null,u=0,d=null;function f(_){let A=_.isScene===!0?_.background:null;if(A&&A.isTexture){let y=_.backgroundBlurriness>0;A=t.get(A,y)}return A}function p(_){let A=!1,y=f(_);y===null?g(a,o):y&&y.isColor&&(g(y,1),A=!0);let T=s.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||A)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function v(_,A){let y=f(A);y&&y.isCubeTexture?(l===void 0&&(l=new Te(new Xe(1,1,1),new fi({name:"BackgroundCubeMaterial",uniforms:ns(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(T,M,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=y,l.material.uniforms.backgroundBlurriness.value=A.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(A.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(pf),l.material.toneMapped=te.getTransfer(y.colorSpace)!==he,(h!==y||u!==y.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Te(new di(2,2),new fi({name:"BackgroundMaterial",uniforms:ns(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=A.backgroundIntensity,c.material.toneMapped=te.getTransfer(y.colorSpace)!==he,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||d!==s.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,d=s.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function g(_,A){_.getRGB(Fl,yh(s)),e.buffers.color.setClear(Fl.r,Fl.g,Fl.b,A,r)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,A=1){a.set(_),o=A,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:p,addToRenderList:v,dispose:m}}function Wg(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null),r=n,a=!1;function o(L,k,O,C,z){let V=!1,$=u(L,C,O,k);r!==$&&(r=$,l(r.object)),V=f(L,C,O,z),V&&p(L,C,O,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(L,k,O,C),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(L){return s.bindVertexArray(L)}function h(L){return s.deleteVertexArray(L)}function u(L,k,O,C){let z=C.wireframe===!0,V=i[k.id];V===void 0&&(V={},i[k.id]=V);let $=L.isInstancedMesh===!0?L.id:0,nt=V[$];nt===void 0&&(nt={},V[$]=nt);let G=nt[O.id];G===void 0&&(G={},nt[O.id]=G);let tt=G[z];return tt===void 0&&(tt=d(c()),G[z]=tt),tt}function d(L){let k=[],O=[],C=[];for(let z=0;z<e;z++)k[z]=0,O[z]=0,C[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:C,object:L,attributes:{},index:null}}function f(L,k,O,C){let z=r.attributes,V=k.attributes,$=0,nt=O.getAttributes();for(let G in nt)if(nt[G].location>=0){let Y=z[G],it=V[G];if(it===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(it=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(it=L.instanceColor)),Y===void 0||Y.attribute!==it||it&&Y.data!==it.data)return!0;$++}return r.attributesNum!==$||r.index!==C}function p(L,k,O,C){let z={},V=k.attributes,$=0,nt=O.getAttributes();for(let G in nt)if(nt[G].location>=0){let Y=V[G];Y===void 0&&(G==="instanceMatrix"&&L.instanceMatrix&&(Y=L.instanceMatrix),G==="instanceColor"&&L.instanceColor&&(Y=L.instanceColor));let it={};it.attribute=Y,Y&&Y.data&&(it.data=Y.data),z[G]=it,$++}r.attributes=z,r.attributesNum=$,r.index=C}function v(){let L=r.newAttributes;for(let k=0,O=L.length;k<O;k++)L[k]=0}function g(L){m(L,0)}function m(L,k){let O=r.newAttributes,C=r.enabledAttributes,z=r.attributeDivisors;O[L]=1,C[L]===0&&(s.enableVertexAttribArray(L),C[L]=1),z[L]!==k&&(s.vertexAttribDivisor(L,k),z[L]=k)}function _(){let L=r.newAttributes,k=r.enabledAttributes;for(let O=0,C=k.length;O<C;O++)k[O]!==L[O]&&(s.disableVertexAttribArray(O),k[O]=0)}function A(L,k,O,C,z,V,$){$===!0?s.vertexAttribIPointer(L,k,O,z,V):s.vertexAttribPointer(L,k,O,C,z,V)}function y(L,k,O,C){v();let z=C.attributes,V=O.getAttributes(),$=k.defaultAttributeValues;for(let nt in V){let G=V[nt];if(G.location>=0){let tt=z[nt];if(tt===void 0&&(nt==="instanceMatrix"&&L.instanceMatrix&&(tt=L.instanceMatrix),nt==="instanceColor"&&L.instanceColor&&(tt=L.instanceColor)),tt!==void 0){let Y=tt.normalized,it=tt.itemSize,Dt=t.get(tt);if(Dt===void 0)continue;let W=Dt.buffer,dt=Dt.type,rt=Dt.bytesPerElement,J=dt===s.INT||dt===s.UNSIGNED_INT||tt.gpuType===jo;if(tt.isInterleavedBufferAttribute){let q=tt.data,bt=q.isInterleavedBuffer===!0?q.stride:q.itemSize,Ut=tt.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let st=0;st<G.locationSize;st++)m(G.location+st,q.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let st=0;st<G.locationSize;st++)g(G.location+st);s.bindBuffer(s.ARRAY_BUFFER,W);for(let st=0;st<G.locationSize;st++)A(G.location+st,it/G.locationSize,dt,Y,bt*rt,(Ut+it/G.locationSize*st)*rt,J)}else{if(tt.isInstancedBufferAttribute){for(let q=0;q<G.locationSize;q++)m(G.location+q,tt.meshPerAttribute);L.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let q=0;q<G.locationSize;q++)g(G.location+q);s.bindBuffer(s.ARRAY_BUFFER,W);for(let q=0;q<G.locationSize;q++)A(G.location+q,it/G.locationSize,dt,Y,it*rt,it/G.locationSize*q*rt,J)}}else if($!==void 0){let Y=$[nt];if(Y!==void 0)switch(Y.length){case 2:s.vertexAttrib2fv(G.location,Y);break;case 3:s.vertexAttrib3fv(G.location,Y);break;case 4:s.vertexAttrib4fv(G.location,Y);break;default:s.vertexAttrib1fv(G.location,Y)}}}}_()}function T(){I();for(let L in i){let k=i[L];for(let O in k){let C=k[O];for(let z in C){let V=C[z];for(let $ in V)h(V[$].object),delete V[$];delete C[z]}}delete i[L]}}function M(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let O in k){let C=k[O];for(let z in C){let V=C[z];for(let $ in V)h(V[$].object),delete V[$];delete C[z]}}delete i[L.id]}function x(L){for(let k in i){let O=i[k];for(let C in O){let z=O[C];if(z[L.id]===void 0)continue;let V=z[L.id];for(let $ in V)h(V[$].object),delete V[$];delete z[L.id]}}}function w(L){for(let k in i){let O=i[k],C=L.isInstancedMesh===!0?L.id:0,z=O[C];if(z!==void 0){for(let V in z){let $=z[V];for(let nt in $)h($[nt].object),delete $[nt];delete z[V]}delete O[C],Object.keys(O).length===0&&delete i[k]}}}function I(){R(),a=!0,r!==n&&(r=n,l(r.object))}function R(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:T,releaseStatesOfGeometry:M,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function Xg(s,t,e){let i;function n(c){i=c}function r(c,l){s.drawArrays(i,c,l),e.update(l,i,1)}function a(c,l,h){h!==0&&(s.drawArraysInstanced(i,c,l,h),e.update(l,i,h))}function o(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let d=0;for(let f=0;f<h;f++)d+=l[f];e.update(d,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jg(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(x){return!(x!==$i&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==pi&&x!==Di&&!w&&i.convert(x)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(Lt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),p=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),A=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),T=s.getParameter(s.MAX_SAMPLES),M=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:y,maxSamples:T,samples:M}}function Zg(s){let t=this,e=null,i=0,n=!1,r=!1,a=new _i,o=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,m=s.get(u);if(!n||p===null||p.length===0||r&&!g)r?h(null):l();else{let _=r?0:i,A=_*4,y=m.clippingState||null;c.value=y,y=h(p,d,A,f);for(let T=0;T!==A;++T)y[T]=e[T];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,p!==!0||g===null){let m=f+v*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,y=f;A!==v;++A,y+=4)a.copy(u[A]).applyMatrix4(_,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}var ca=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Or(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Xe(5,5,5),r=new fi({name:"CubemapFromEquirect",uniforms:ns(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Je,blending:Kn});r.uniforms.tEquirect.value=e;let a=new Te(n,r),o=e.minFilter;return e.minFilter===Sn&&(e.minFilter=ai),new Gs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Wd=256,Yg=3,qg=20,mf=256,gf=16,jg=3,Kg=new P,Qg=new Rt,Ol=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Gs(1,10,null),this._boxMesh=new Te(new Xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=Kg}=r,c=this._renderer;this._setSize(a);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=c.autoClear,d=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(t.background=c.getClearColor(Qg));let g=new Gs(i,n,h);return g.position.copy(o),g.update(c,t),c.autoClear=u,c.autoClearColor=d,c.autoClearDepth=f,c.autoClearStencil=p,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wd,Od(t))}_fromTexture(t,e){t.mapping===ts||t.mapping===Js?this._setSize(t.image.length===0?Wd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Xd(t,!1,!1),i=Math.log2(t)-Yg;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Xd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ts||t.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Jd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tv(),this._integrationMaterial=ev());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gf);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-jg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(mf*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=iv());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._renderCube(t,0,i),n.envMap.value=t.texture,this._renderCube(r,0,i)}};function Xd(s,t,e){return new ca(s,{minFilter:Sn,generateMipmaps:t,type:Vi,colorSpace:wr,depthBuffer:e})}function ha(s,t,e){return new fi({name:s,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:Je,blending:Kn,depthTest:!1,depthWrite:!1})}function tv(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${mf}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ev(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gf}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function iv(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Jd(){return ha("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Zd(){return ha("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function nv(s){let t=new WeakMap,e=new WeakMap,i=null;function n(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Zo||f===Yo)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let v=new ca(p.height);return v.fromEquirectangularTexture(s,d),t.set(d,v),d.addEventListener("dispose",l),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Zo||f===Yo,v=f===ts||f===Js;if(p||v){let g=e.get(d),m=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new Ol(s)),g=p?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{let _=d.image;return p&&_&&_.height>0||v&&_&&c(_)?(i===null&&(i=new Ol(s)),g=p?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",h),g.texture):null}}}return d}function o(d,f){return f===Zo?d.mapping=ts:f===Yo&&(d.mapping=Js),d}function c(d){let f=0,p=6;for(let v=0;v<p;v++)d[v]!==void 0&&f++;return f===p}function l(d){let f=d.target;f.removeEventListener("dispose",l);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function sv(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&xr("WebGLRenderer: "+i+" extension not supported."),n}}}function rv(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(p=>delete n[p]);function o(p){c(p.target)}function c(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete n[p.id],a.unregister(p);let v=r.get(p);v&&(t.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function l(p,v){return n[v.id]!==void 0||(v.addEventListener("dispose",o),n[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(p){let v=p.attributes;for(let g in v)t.update(v[g],s.ARRAY_BUFFER)}function u(p){let v=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=v!==null?v.array.length:g.array.length/3-1,A=g.count>=65535?Pr:Cr,y=new A(Math.ceil(_/3)*6,1),T=y.array;if(v!==null){let x=v.array;m=v.version;for(let w=0,I=0;w<_;w+=3){let R=x[w+0],L=x[w+1],k=x[w+2];T[I++]=R,T[I++]=L,T[I++]=L,T[I++]=k,T[I++]=k,T[I++]=R}}else{m=g.version;for(let x=0,w=0;x<_;x+=3){let I=x+0,R=x+1,L=x+2;T[w++]=I,T[w++]=R,T[w++]=R,T[w++]=L,T[w++]=L,T[w++]=I}}y.version=m;let M=r.get(p);M&&t.remove(M),r.set(p,y)}function d(p){let v=r.get(p);if(v){let g=p.index;g!==null&&v.version<g.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in n){let v=n[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:d,dispose:f}}function av(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function c(u,d){s.drawElements(i,d,r,u*a),e.update(d,i,1)}function l(u,d,f){f!==0&&(s.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let v=0;for(let g=0;g<f;g++)v+=d[g];e.update(v,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function ov(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ft("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function lv(s,t,e){let i=new WeakMap,n=new de;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],A=0;f===!0&&(A=1),p===!0&&(A=2),v===!0&&(A=3);let y=o.attributes.position.count*A,T=1;y>t.maxTextureSize&&(T=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let M=new Float32Array(y*T*4*u),x=new Tr(M,y,T,u);x.type=Di,x.needsUpdate=!0;let w=A*4;for(let R=0;R<u;R++){let L=g[R],k=m[R],O=_[R],C=y*T*4*R;for(let z=0;z<L.count;z++){let V=z*w;f===!0&&(n.fromBufferAttribute(L,z),M[C+V+0]=n.x,M[C+V+1]=n.y,M[C+V+2]=n.z,M[C+V+3]=0),p===!0&&(n.fromBufferAttribute(k,z),M[C+V+4]=n.x,M[C+V+5]=n.y,M[C+V+6]=n.z,M[C+V+7]=0),v===!0&&(n.fromBufferAttribute(O,z),M[C+V+8]=n.x,M[C+V+9]=n.y,M[C+V+10]=n.z,M[C+V+11]=O.itemSize===4?n.w:1)}}d={count:u,texture:x,size:new St(y,T)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",p),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function cv(s,t,e,i,n){let r=new WeakMap;function a(l){let h=n.render.frame,u=l.geometry,d=t.get(l,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var hv={[Qc]:"LINEAR_TONE_MAPPING",[th]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[ih]:"ACES_FILMIC_TONE_MAPPING",[sh]:"AGX_TONE_MAPPING",[rh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function uv(s,t,e,i,n,r){let a=new oi(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,l=null,h=new xe;h.setAttribute("position",new $t([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new $t([0,2,0,0,2,0],2));let u=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Te(h,u),f=new Kr(-1,1,1,-1,0,1),p=null,v=null,g=!1,m,_=null,A=[],y=!1;this.setSize=function(T,M){a.setSize(T,M),o!==null&&o.setSize(T,M),c!==null&&c.setSize(T,M);for(let x=0;x<A.length;x++){let w=A[x];w.setSize&&w.setSize(T,M)}},this.setEffects=function(T){A=T,y=A.length>0&&A[0].isRenderPass===!0;let M=a.width,x=a.height;A.length>0&&o===null&&(o=new oi(M,x,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),c=new oi(M,x,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));let w=n===!0&&A.some(I=>I.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new yn(M,x),r===!0&&(l.format=Mn,l.type=es)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let I=0;I<A.length;I++){let R=A[I];R.setSize&&R.setSize(M,x),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(T,M){if(g||T.toneMapping===nn&&A.length===0)return!1;if(_=M,M!==null){let x=M.width,w=M.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return y===!1&&T.setRenderTarget(a),m=T.toneMapping,T.toneMapping=nn,!0},this.hasRenderPass=function(){return y},this.end=function(T,M){T.toneMapping=m,g=!0;let x=a,w=o;for(let I=0;I<A.length;I++){let R=A[I];R.enabled!==!1&&(R.render(T,w,x,M),R.needsSwap!==!1&&(x=w,w=w===o?c:o))}if(p!==T.outputColorSpace||v!==T.toneMapping){p=T.outputColorSpace,v=T.toneMapping,u.defines={},te.getTransfer(p)===he&&(u.defines.SRGB_TRANSFER="");let I=hv[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=x.texture,T.setRenderTarget(_),T.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var vf=new Qe,xf=new yn(1,1),_f=new Ur(1),yf=new Tr,bf=new xo,wf=new Or,Yd=[],qd=[],jd=new Float32Array(16),Kd=new Float32Array(9),Qd=new Float32Array(4);function js(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Yd[n];if(r===void 0&&(r=new Float32Array(n),Yd[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Be(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function Ul(s,t){let e=qd[t];e===void 0&&(e=new Int32Array(t),qd[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function dv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function fv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Be(e,t)}}function pv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Be(e,t)}}function mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Be(e,t)}}function gv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Be(e,t)}else{if(Le(e,i))return;Qd.set(i),s.uniformMatrix2fv(this.addr,!1,Qd),Be(e,i)}}function vv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Be(e,t)}else{if(Le(e,i))return;Kd.set(i),s.uniformMatrix3fv(this.addr,!1,Kd),Be(e,i)}}function xv(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Be(e,t)}else{if(Le(e,i))return;jd.set(i),s.uniformMatrix4fv(this.addr,!1,jd),Be(e,i)}}function _v(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function yv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Be(e,t)}}function bv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Be(e,t)}}function wv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Be(e,t)}}function Sv(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function Mv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Be(e,t)}}function Tv(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Be(e,t)}}function Av(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Be(e,t)}}function zl(s){return s.version===0&&(s.compareFunction=mh,s.needsUpdate=!0),s}function Ev(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=zl(xf):r=vf,e.setTexture2D(t||r,n)}function Rv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||bf,n)}function Cv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=zl(_f):r=wf,e.setTextureCube(t||r,n)}function Pv(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||yf,n)}function Iv(s){switch(s){case 5126:return dv;case 35664:return fv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return vv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return bv;case 35669:case 35673:return wv;case 5125:return Sv;case 36294:return Mv;case 36295:return Tv;case 36296:return Av;case 35678:case 36198:case 36298:case 36306:case 35682:return Ev;case 35679:case 36299:case 36307:return Rv;case 35680:case 36300:case 36308:case 36293:return Cv;case 36289:case 36303:case 36311:case 36292:return Pv}}function Dv(s,t){s.uniform1fv(this.addr,t)}function Lv(s,t){let e=js(t,this.size,2);s.uniform2fv(this.addr,e)}function Bv(s,t){let e=js(t,this.size,3);s.uniform3fv(this.addr,e)}function Fv(s,t){let e=js(t,this.size,4);s.uniform4fv(this.addr,e)}function kv(s,t){let e=js(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Ov(s,t){let e=js(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Nv(s,t){let e=js(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Uv(s,t){s.uniform1iv(this.addr,t)}function zv(s,t){s.uniform2iv(this.addr,t)}function Hv(s,t){s.uniform3iv(this.addr,t)}function Vv(s,t){s.uniform4iv(this.addr,t)}function $v(s,t){s.uniform1uiv(this.addr,t)}function Gv(s,t){s.uniform2uiv(this.addr,t)}function Wv(s,t){s.uniform3uiv(this.addr,t)}function Xv(s,t){s.uniform4uiv(this.addr,t)}function Jv(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=zl(xf):a=vf;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Zv(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||bf,r[a])}function Yv(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=zl(_f):a=wf;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function qv(s,t,e){let i=this.cache,n=t.length,r=Ul(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Be(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||yf,r[a])}function jv(s){switch(s){case 5126:return Dv;case 35664:return Lv;case 35665:return Bv;case 35666:return Fv;case 35674:return kv;case 35675:return Ov;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return zv;case 35668:case 35672:return Hv;case 35669:case 35673:return Vv;case 5125:return $v;case 36294:return Gv;case 36295:return Wv;case 36296:return Xv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Yv;case 36289:case 36303:case 36311:case 36292:return qv}}var Ih=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Iv(e.type)}},Dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=jv(e.type)}},Lh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function tf(s,t){s.seq.push(t),s.map[t.id]=t}function Kv(s,t,e){let i=s.name,n=i.length;for(Ch.lastIndex=0;;){let r=Ch.exec(i),a=Ch.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===n){tf(e,l===void 0?new Ih(o,s,t):new Dh(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Lh(o),tf(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);Kv(o,c,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function ef(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Qv=37297,tx=0;function ex(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var nf=new Ot;function ix(s){te._getMatrix(nf,te.workingColorSpace,s);let t=`mat3( ${nf.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(s)){case Sr:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return Lt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function sf(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+ex(s.getShaderSource(t),o)}else return r}function nx(s,t){let e=ix(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var sx={[Qc]:"Linear",[th]:"Reinhard",[eh]:"Cineon",[ih]:"ACESFilmic",[sh]:"AgX",[rh]:"Neutral",[nh]:"Custom"};function rx(s,t){let e=sx[t];return e===void 0?(Lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kl=new P;function ax(){te.getLuminanceCoefficients(kl);let s=kl.x.toFixed(4),t=kl.y.toFixed(4),e=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function lx(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function cx(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function la(s){return s!==""}function rf(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function af(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var hx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bh(s){return s.replace(hx,ux)}function ux(s,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Bh(e)}var dx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function of(s){return s.replace(dx,fx)}function fx(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function lf(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var px={[jn]:"SHADOWMAP_TYPE_PCF",[Ws]:"SHADOWMAP_TYPE_VSM"};function mx(s){return px[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var gx={[Js]:"ENVMAP_MODE_REFRACTION"};function vx(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":gx[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var xx={[Qr]:"ENVMAP_BLENDING_MULTIPLY",[wd]:"ENVMAP_BLENDING_MIX",[Sd]:"ENVMAP_BLENDING_ADD"};function _x(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":xx[s.combine]||"ENVMAP_BLENDING_NONE"}function yx(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=mx(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=vx(e),u=_x(e),d=ox(e),f=lx(r),p=n.createProgram(),v,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(la).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(la).join(`
`),g.length>0&&(g+=`
`)):(v=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),g=[lf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==nn?"#define TONE_MAPPING":"",e.toneMapping!==nn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==nn?rx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,nx("linearToOutputTexel",e.outputColorSpace),ax(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(la).join(`
`)),a=Bh(a),a=rf(a,e),a=af(a,e),o=Bh(o),o=rf(o,e),o=af(o,e),a=of(a),o=of(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+a,A=m+g+o,y=ef(n,n.VERTEX_SHADER,_),T=ef(n,n.FRAGMENT_SHADER,A);n.attachShader(p,y),n.attachShader(p,T),e.index0AttributeName!==void 0?n.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(p,0,"position"),n.linkProgram(p);function M(R){if(s.debug.checkShaderErrors){let L=n.getProgramInfoLog(p)||"",k=n.getShaderInfoLog(y)||"",O=n.getShaderInfoLog(T)||"",C=L.trim(),z=k.trim(),V=O.trim(),$=!0,nt=!0;if(n.getProgramParameter(p,n.LINK_STATUS)===!1)if($=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,p,y,T);else{let G=sf(n,y,"vertex"),tt=sf(n,T,"fragment");Ft("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(p,n.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+C+`
`+G+`
`+tt)}else C!==""?Lt("WebGLProgram: Program Info Log:",C):(z===""||V==="")&&(nt=!1);nt&&(R.diagnostics={runnable:$,programLog:C,vertexShader:{log:z,prefix:v},fragmentShader:{log:V,prefix:g}})}n.deleteShader(y),n.deleteShader(T),x=new qs(n,p),w=cx(n,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let w;this.getAttributes=function(){return w===void 0&&M(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=n.getProgramParameter(p,Qv)),I},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=tx++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=y,this.fragmentShader=T,this}var bx=0,Fh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new kh(t),e.set(t,i)),i}},kh=class{constructor(t){this.id=bx++,this.code=t,this.usedTimes=0}};function wx(s){return s===On||s===ra||s===aa}function Sx(s,t,e,i,n,r){let a=new Ar,o=new Fh,c=new Set,l=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function p(x,w,I,R,L,k){let O=R.fog,C=L.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?R.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,$=t.get(x.envMap||z,V),nt=d[x.type],G=i.precision;x.precision!==null&&(G=i.getMaxPrecision(x.precision),G!==x.precision&&Lt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let tt=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,Y=tt!==void 0?tt.length:0,it=0;C.morphAttributes.position!==void 0&&(it=1),C.morphAttributes.normal!==void 0&&(it=2),C.morphAttributes.color!==void 0&&(it=3);let Dt,W,dt,rt;if(nt){let xt=rn[nt];Dt=xt.vertexShader,W=xt.fragmentShader}else{Dt=x.vertexShader,W=x.fragmentShader;let xt=o.getVertexShaderStage(x),ue=o.getFragmentShaderStage(x);o.update(x,xt,ue),dt=xt.id,rt=ue.id}let J=s.getRenderTarget(),q=s.state.buffers.depth.getReversed(),bt=L.isInstancedMesh===!0,Ut=L.isBatchedMesh===!0,st=!!x.map,ee=!!x.matcap,re=!!$,Wt=re&&$.isPMREMTexture===!0,Ee=!!x.aoMap,we=!!x.lightMap,$e=!!x.bumpMap&&x.wireframe===!1,Xt=!!x.normalMap,fe=!!x.displacementMap,le=!!x.emissiveMap,ie=!!x.metalnessMap,ae=!!x.roughnessMap,pe=x.anisotropy>0,B=x.clearcoat>0,ui=x.diffuseRoughness>0,ne=x.dispersion>0,Yt=x.retroreflectivity>0,at=x.iridescence>0,ce=x.sheen>0,At=x.transmission>0,Pt=pe&&!!x.anisotropyMap,E=B&&!!x.clearcoatMap,b=B&&!!x.clearcoatNormalMap,N=B&&!!x.clearcoatRoughnessMap,ot=ui&&!!x.diffuseRoughnessMap,et=at&&!!x.iridescenceMap,ht=at&&!!x.iridescenceThicknessMap,gt=ce&&!!x.sheenColorMap,j=ce&&!!x.sheenRoughnessMap,K=!!x.specularMap,ft=!!x.specularColorMap,D=!!x.specularIntensityMap,Q=At&&!!x.transmissionMap,Z=At&&!!x.thicknessMap,pt=!!x.gradientMap,ct=!!x.alphaMap,ut=x.alphaTest>0,Ct=!!x.alphaHash,Jt=!!x.extensions,lt=nn;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(lt=s.toneMapping);let It=Wt?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,Gt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:Dt,fragmentShader:W,defines:x.defines,customVertexShaderID:dt,customFragmentShaderID:rt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ut,batchingColor:Ut&&L._colorsTexture!==null,instancing:bt,instancingColor:bt&&L.instanceColor!==null,instancingMorph:bt&&L.morphTexture!==null,outputColorSpace:J===null?s.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:st,matcap:ee,envMap:re,envMapMode:re&&$.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?It.length-1:null,envMapSize:Wt?It[0].width:null,aoMap:Ee,lightMap:we,bumpMap:$e,normalMap:Xt,displacementMap:fe,emissiveMap:le,normalMapObjectSpace:Xt&&x.normalMapType===Ad,normalMapTangentSpace:Xt&&x.normalMapType===Ys,packedNormalMap:Xt&&x.normalMapType===Ys&&wx(x.normalMap.format),metalnessMap:ie,roughnessMap:ae,anisotropy:pe,anisotropyMap:Pt,clearcoat:B,clearcoatMap:E,clearcoatNormalMap:b,clearcoatRoughnessMap:N,diffuseRoughness:ui,diffuseRoughnessMap:ot,dispersion:ne,retroreflection:Yt,iridescence:at,iridescenceMap:et,iridescenceThicknessMap:ht,sheen:ce,sheenColorMap:gt,sheenRoughnessMap:j,specularMap:K,specularColorMap:ft,specularIntensityMap:D,transmission:At,transmissionMap:Q,thicknessMap:Z,gradientMap:pt,opaque:x.transparent===!1&&x.blending===Xs&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:ut,alphaHash:Ct,combine:x.combine,mapUv:st&&f(x.map.channel),aoMapUv:Ee&&f(x.aoMap.channel),lightMapUv:we&&f(x.lightMap.channel),bumpMapUv:$e&&f(x.bumpMap.channel),normalMapUv:Xt&&f(x.normalMap.channel),displacementMapUv:fe&&f(x.displacementMap.channel),emissiveMapUv:le&&f(x.emissiveMap.channel),metalnessMapUv:ie&&f(x.metalnessMap.channel),roughnessMapUv:ae&&f(x.roughnessMap.channel),anisotropyMapUv:Pt&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:et&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:ft&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:Q&&f(x.transmissionMap.channel),thicknessMapUv:Z&&f(x.thicknessMap.channel),alphaMapUv:ct&&f(x.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Xt||pe),vertexNormals:!!C.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!C.attributes.uv&&(st||ct),fog:!!O,useFog:x.fog===!0,fogExp2:!!O&&O.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||C.attributes.normal===void 0&&Xt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:q,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:it,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&I.length>0,shadowMapType:s.shadowMap.type,toneMapping:lt,decodeVideoTexture:st&&x.map.isVideoTexture===!0&&te.getTransfer(x.map.colorSpace)===he,decodeVideoTextureEmissive:le&&x.emissiveMap.isVideoTexture===!0&&te.getTransfer(x.emissiveMap.colorSpace)===he,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Re,flipSided:x.side===Je,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Jt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Jt&&x.extensions.multiDraw===!0||Ut)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=c.has(1),Gt.vertexUv2s=c.has(2),Gt.vertexUv3s=c.has(3),c.clear(),Gt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(g(w,x),m(w,x),w.push(s.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function g(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=d[x.type],I;if(w){let R=rn[w];I=Vd.clone(R.uniforms)}else I=x.uniforms;return I}function A(x,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new yx(s,w,x,n),l.push(I),h.set(w,I)),I}function y(x){if(--x.usedTimes===0){let w=l.indexOf(x);l[w]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:_,acquireProgram:A,releaseProgram:y,releaseShaderCache:T,programs:l,dispose:M}}function Mx(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Tx(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function cf(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function hf(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,v,g,m){let _=s[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:g,group:m},s[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=v,_.renderOrder=d.renderOrder,_.z=g,_.group=m),t++,_}function c(d,f,p,v,g,m,_){_.reversedDepth===!0&&(g=-g);let A=o(d,f,p,v,g,m);p.transmission>0?i.push(A):p.transparent===!0?n.push(A):e.push(A)}function l(d,f,p,v,g,m){let _=o(d,f,p,v,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?n.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||Tx),i.length>1&&i.sort(f||cf),n.length>1&&n.sort(f||cf)}function u(){for(let d=t,f=s.length;d<f;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:c,unshift:l,finish:u,sort:h}}function Ax(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new hf,s.set(i,[a])):n>=r.length?(a=new hf,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Ex(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new P,color:new Rt};break;case"SpotLight":e={position:new P,direction:new P,color:new Rt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Rt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Rt,groundColor:new Rt};break;case"RectAreaLight":e={color:new Rt,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function Rx(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new St,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var Cx=0;function Px(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Ix(s){let t=new Ex,e=Rx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);let n=new P,r=new jt,a=new jt;function o(l){let h=0,u=0,d=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,p=0,v=0,g=0,m=0,_=0,A=0,y=0,T=0,M=0,x=0,w=0,I=0,R=0;l.sort(Px);for(let k=0,O=l.length;k<O;k++){let C=l[k],z=C.color,V=C.intensity,$=C.distance,nt=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===On?nt=C.shadow.map.texture:nt=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)h+=z.r*V,u+=z.g*V,d+=z.b*V;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],V);R++}else if(C.isSunLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,Y=e.get(C);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize.copy(tt.mapSize).multiply(tt.getFrameExtents()),i.sunShadow[p]=Y,i.sunShadowMap[p]=nt;let it=tt.getViewportCount();for(let Dt=0;Dt<it;Dt++)i.sunShadowMatrix[v+Dt]=tt.getMatrix(Dt),i.sunShadowCascade[v+Dt]=tt._cascadeData[Dt];v+=it,p++}i.sun[f]=G,f++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let tt=C.shadow,Y=e.get(C);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,i.directionalShadow[g]=Y,i.directionalShadowMap[g]=nt,i.directionalShadowMatrix[g]=C.shadow.matrix,T++}i.directional[g]=G,g++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(z).multiplyScalar(V),G.distance=$,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[_]=G;let tt=C.shadow;if(C.map&&(i.spotLightMap[w]=C.map,w++,tt.updateMatrices(C),C.castShadow&&I++),i.spotLightMatrix[_]=tt.matrix,C.castShadow){let Y=e.get(C);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=nt,x++}_++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(z).multiplyScalar(V),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[A]=G,A++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let tt=C.shadow,Y=e.get(C);Y.shadowIntensity=tt.intensity,Y.shadowBias=tt.bias,Y.shadowNormalBias=tt.normalBias,Y.shadowRadius=tt.radius,Y.shadowMapSize=tt.mapSize,Y.shadowCameraNear=tt.camera.near,Y.shadowCameraFar=tt.camera.far,i.pointShadow[m]=Y,i.pointShadowMap[m]=nt,i.pointShadowMatrix[m]=C.shadow.matrix,M++}i.point[m]=G,m++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(V),G.groundColor.copy(C.groundColor).multiplyScalar(V),i.hemi[y]=G,y++}}A>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let L=i.hash;(L.sunLength!==f||L.directionalLength!==g||L.pointLength!==m||L.spotLength!==_||L.rectAreaLength!==A||L.hemiLength!==y||L.numSunShadows!==p||L.numDirectionalShadows!==T||L.numPointShadows!==M||L.numSpotShadows!==x||L.numSpotMaps!==w||L.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=m,i.hemi.length=y,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=T,i.directionalShadowMap.length=T,i.directionalShadowMatrix.length=T,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=R,L.sunLength=f,L.directionalLength=g,L.pointLength=m,L.spotLength=_,L.rectAreaLength=A,L.hemiLength=y,L.numSunShadows=p,L.numDirectionalShadows=T,L.numPointShadows=M,L.numSpotShadows=x,L.numSpotMaps=w,L.numLightProbes=R,i.version=Cx++)}function c(l,h){let u=0,d=0,f=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let _=0,A=l.length;_<A;_++){let y=l[_];if(y.isSunLight){let T=i.sun[u];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),u++}else if(y.isDirectionalLight){let T=i.directional[d];T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),d++}else if(y.isSpotLight){let T=i.spot[p];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),T.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(n),T.direction.transformDirection(m),p++}else if(y.isRectAreaLight){let T=i.rectArea[v];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),a.identity(),r.copy(y.matrixWorld),r.premultiply(m),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let T=i.point[f];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(m),f++}else if(y.isHemisphereLight){let T=i.hemi[g];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(m),g++}}}return{setup:o,setupView:c,state:i}}function uf(s){let t=new Ix(s),e=[],i=[],n=[];function r(u){h.camera=u,e.length=0,i.length=0,n.length=0}function a(u){u.isLightProbeGrid?n.push(u):e.push(u)}function o(u){i.push(u)}function c(){t.setup(e),n.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function l(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Dx(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new uf(s),t.set(n,[o])):r>=a.length?(o=new uf(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Lx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fx=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],kx=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],df=new jt,oa=new P,Ph=new P;function Ox(s,t,e){let i=new tn,n=new St,r=new St,a=new de,o=new Lo,c=new Bo,l={},h=e.maxTextureSize,u={[en]:Je,[Je]:en,[Re]:Re},d=new fi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new St},radius:{value:4}},vertexShader:Lx,fragmentShader:Bx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new xe;p.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Te(p,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jn;let m=this.type;this.render=function(M,x,w){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===nd&&(Lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=jn);let I=s.getRenderTarget(),R=s.getActiveCubeFace(),L=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Kn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let O=m!==this.type;O&&x.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(z=>z.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,z=M.length;C<z;C++){let V=M[C],$=V.shadow;if($===void 0){Lt("WebGLShadowMap:",V,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;n.copy($.mapSize);let nt=$.getFrameExtents();n.multiply(nt),r.copy($.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/nt.x),n.x=r.x*nt.x,$.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/nt.y),n.y=r.y*nt.y,$.mapSize.y=r.y));let G=s.state.buffers.depth.getReversed();if($.camera._reversedDepth=G,$.map===null||O===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===Ws){if(V.isPointLight){Lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new oi(n.x,n.y,{format:On,type:Vi,minFilter:ai,magFilter:ai,generateMipmaps:!1}),$.map.texture.name=V.name+".shadowMap",$.map.depthTexture=new yn(n.x,n.y,Di),$.map.depthTexture.name=V.name+".shadowMapDepth",$.map.depthTexture.format=_n,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=ze,$.map.depthTexture.magFilter=ze}else V.isPointLight?($.map=new ca(n.x),$.map.depthTexture=new Ur(n.x,Hi)):($.map=new oi(n.x,n.y),$.map.depthTexture=new yn(n.x,n.y,Hi)),$.map.depthTexture.name=V.name+".shadowMap",$.map.depthTexture.format=_n,this.type===jn?($.map.depthTexture.compareFunction=G?ph:fh,$.map.depthTexture.minFilter=ai,$.map.depthTexture.magFilter=ai):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=ze,$.map.depthTexture.magFilter=ze);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==n.x||$.map.height!==n.y)&&$.map.setSize(n.x,n.y);let tt=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();V.isPointLight!==!0&&$.updateMatrices(V,w);let Y=($.camera.layers.mask&4294967294)!==0?$.camera.layers:w.layers;for(let it=0;it<tt;it++){let Dt=$.getCamera(it);if(V.isPointLight){let W=$.camera,dt=$.matrix,rt=V.distance||W.far;rt!==W.far&&(W.far=rt,W.updateProjectionMatrix()),oa.setFromMatrixPosition(V.matrixWorld),W.position.copy(oa),Ph.copy(W.position),Ph.add(Fx[it]),W.up.copy(kx[it]),W.lookAt(Ph),W.updateMatrixWorld(),dt.makeTranslation(-oa.x,-oa.y,-oa.z),df.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),$._frustum.setFromProjectionMatrix(df,W.coordinateSystem,W.reversedDepth)}if($.map.isWebGLCubeRenderTarget)s.setRenderTarget($.map,it),s.clear();else{it===0&&(s.setRenderTarget($.map),s.clear());let W=$.getViewport(it);a.set(r.x*W.x,r.y*W.y,r.x*W.z,r.y*W.w),k.viewport(a)}i=$.getFrustum(it),y(x,w,Dt,V,Y,this.type)}$.isPointLightShadow!==!0&&this.type===Ws&&_($,w),$.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(I,R,L)};function _(M,x){let w=t.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new oi(n.x,n.y,{format:On,type:Vi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(x,null,w,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(x,null,w,f,v,null)}function A(M,x,w,I){let R=null,L=w.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(L!==void 0)R=L;else if(R=w.isPointLight===!0?c:o,s.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=R.uuid,O=x.uuid,C=l[k];C===void 0&&(C={},l[k]=C);let z=C[O];z===void 0&&(z=R.clone(),C[O]=z,x.addEventListener("dispose",T)),R=z}if(R.visible=x.visible,R.wireframe=x.wireframe,I===Ws?R.side=x.shadowSide!==null?x.shadowSide:x.side:R.side=x.shadowSide!==null?x.shadowSide:u[x.side],R.alphaMap=x.alphaMap,R.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,R.map=x.map,R.clipShadows=x.clipShadows,R.clippingPlanes=x.clippingPlanes,R.clipIntersection=x.clipIntersection,R.displacementMap=x.displacementMap,R.displacementScale=x.displacementScale,R.displacementBias=x.displacementBias,R.wireframeLinewidth=x.wireframeLinewidth,R.linewidth=x.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=s.properties.get(R);k.light=w}return R}function y(M,x,w,I,R,L){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&L===Ws)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,M.matrixWorld);let C=t.update(M),z=M.material;if(Array.isArray(z)){let V=C.groups;for(let $=0,nt=V.length;$<nt;$++){let G=V[$],tt=z[G.materialIndex];if(tt&&tt.visible){let Y=A(M,tt,I,L);M.onBeforeShadow(s,M,x,w,C,Y,G),s.renderBufferDirect(w,null,C,Y,M,G),M.onAfterShadow(s,M,x,w,C,Y,G)}}}else if(z.visible){let V=A(M,z,I,L);M.onBeforeShadow(s,M,x,w,C,V,null),s.renderBufferDirect(w,null,C,V,M,null),M.onAfterShadow(s,M,x,w,C,V,null)}}let O=M.children;for(let C=0,z=O.length;C<z;C++)y(O[C],x,w,I,R,L)}function T(M){M.target.removeEventListener("dispose",T);for(let w in l){let I=l[w],R=M.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Nx(s,t){function e(){let D=!1,Q=new de,Z=null,pt=new de(0,0,0,0);return{setMask:function(ct){Z!==ct&&!D&&(s.colorMask(ct,ct,ct,ct),Z=ct)},setLocked:function(ct){D=ct},setClear:function(ct,ut,Ct,Jt,lt){lt===!0&&(ct*=Jt,ut*=Jt,Ct*=Jt),Q.set(ct,ut,Ct,Jt),pt.equals(Q)===!1&&(s.clearColor(ct,ut,Ct,Jt),pt.copy(Q))},reset:function(){D=!1,Z=null,pt.set(-1,0,0,0)}}}function i(){let D=!1,Q=!1,Z=null,pt=null,ct=null;return{setReversed:function(ut){if(Q!==ut){let Ct=t.get("EXT_clip_control");ut?Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.ZERO_TO_ONE_EXT):Ct.clipControlEXT(Ct.LOWER_LEFT_EXT,Ct.NEGATIVE_ONE_TO_ONE_EXT),Q=ut;let Jt=ct;ct=null,this.setClear(Jt)}},getReversed:function(){return Q},setTest:function(ut){ut?q(s.DEPTH_TEST):bt(s.DEPTH_TEST)},setMask:function(ut){Z!==ut&&!D&&(s.depthMask(ut),Z=ut)},setFunc:function(ut){if(Q&&(ut=kd[ut]),pt!==ut){switch(ut){case ro:s.depthFunc(s.NEVER);break;case ao:s.depthFunc(s.ALWAYS);break;case oo:s.depthFunc(s.LESS);break;case Ds:s.depthFunc(s.LEQUAL);break;case lo:s.depthFunc(s.EQUAL);break;case co:s.depthFunc(s.GEQUAL);break;case ho:s.depthFunc(s.GREATER);break;case uo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}pt=ut}},setLocked:function(ut){D=ut},setClear:function(ut){ct!==ut&&(ct=ut,Q&&(ut=1-ut),s.clearDepth(ut))},reset:function(){D=!1,Z=null,pt=null,ct=null,Q=!1}}}function n(){let D=!1,Q=null,Z=null,pt=null,ct=null,ut=null,Ct=null,Jt=null,lt=null;return{setTest:function(It){D||(It?q(s.STENCIL_TEST):bt(s.STENCIL_TEST))},setMask:function(It){Q!==It&&!D&&(s.stencilMask(It),Q=It)},setFunc:function(It,Gt,xt){(Z!==It||pt!==Gt||ct!==xt)&&(s.stencilFunc(It,Gt,xt),Z=It,pt=Gt,ct=xt)},setOp:function(It,Gt,xt){(ut!==It||Ct!==Gt||Jt!==xt)&&(s.stencilOp(It,Gt,xt),ut=It,Ct=Gt,Jt=xt)},setLocked:function(It){D=It},setClear:function(It){lt!==It&&(s.clearStencil(It),lt=It)},reset:function(){D=!1,Q=null,Z=null,pt=null,ct=null,ut=null,Ct=null,Jt=null,lt=null}}}let r=new e,a=new i,o=new n,c={},l=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,A=null,y=null,T=null,M=null,x=null,w=new Rt(0,0,0),I=0,R=!1,L=null,k=null,O=null,C=null,z=null,V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,nt=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(G)[1]),$=nt>=1):G.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),$=nt>=2);let tt=null,Y={},it=s.getParameter(s.SCISSOR_BOX),Dt=s.getParameter(s.VIEWPORT),W=new de().fromArray(it),dt=new de().fromArray(Dt);function rt(D,Q,Z,pt){let ct=new Uint8Array(4),ut=s.createTexture();s.bindTexture(D,ut),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ct=0;Ct<Z;Ct++)D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,pt,0,s.RGBA,s.UNSIGNED_BYTE,ct):s.texImage2D(Q+Ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ct);return ut}let J={};J[s.TEXTURE_2D]=rt(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=rt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=rt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=rt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),q(s.DEPTH_TEST),a.setFunc(Ds),$e(!1),Xt(Zc),q(s.CULL_FACE),Ee(Kn);function q(D){h[D]!==!0&&(s.enable(D),h[D]=!0)}function bt(D){h[D]!==!1&&(s.disable(D),h[D]=!1)}function Ut(D,Q){return d[D]!==Q?(s.bindFramebuffer(D,Q),d[D]=Q,D===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Q),D===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Q),!0):!1}function st(D,Q){let Z=p,pt=!1;if(D){Z=f.get(Q),Z===void 0&&(Z=[],f.set(Q,Z));let ct=D.textures;if(Z.length!==ct.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Ct=ct.length;ut<Ct;ut++)Z[ut]=s.COLOR_ATTACHMENT0+ut;Z.length=ct.length,pt=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,pt=!0);pt&&s.drawBuffers(Z)}function ee(D){return v!==D?(s.useProgram(D),v=D,!0):!1}let re={[Qn]:s.FUNC_ADD,[rd]:s.FUNC_SUBTRACT,[ad]:s.FUNC_REVERSE_SUBTRACT};re[od]=s.MIN,re[ld]=s.MAX;let Wt={[cd]:s.ZERO,[hd]:s.ONE,[ud]:s.SRC_COLOR,[jc]:s.SRC_ALPHA,[vd]:s.SRC_ALPHA_SATURATE,[md]:s.DST_COLOR,[fd]:s.DST_ALPHA,[dd]:s.ONE_MINUS_SRC_COLOR,[Kc]:s.ONE_MINUS_SRC_ALPHA,[gd]:s.ONE_MINUS_DST_COLOR,[pd]:s.ONE_MINUS_DST_ALPHA,[xd]:s.CONSTANT_COLOR,[_d]:s.ONE_MINUS_CONSTANT_COLOR,[yd]:s.CONSTANT_ALPHA,[bd]:s.ONE_MINUS_CONSTANT_ALPHA};function Ee(D,Q,Z,pt,ct,ut,Ct,Jt,lt,It){if(D===Kn){g===!0&&(bt(s.BLEND),g=!1);return}if(g===!1&&(q(s.BLEND),g=!0),D!==sd){if(D!==m||It!==R){if((_!==Qn||T!==Qn)&&(s.blendEquation(s.FUNC_ADD),_=Qn,T=Qn),It)switch(D){case Xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wn:s.blendFunc(s.ONE,s.ONE);break;case Yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ft("WebGLState: Invalid blending: ",D);break}else switch(D){case Xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case wn:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case Yc:Ft("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qc:Ft("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ft("WebGLState: Invalid blending: ",D);break}A=null,y=null,M=null,x=null,w.set(0,0,0),I=0,m=D,R=It}return}ct=ct||Q,ut=ut||Z,Ct=Ct||pt,(Q!==_||ct!==T)&&(s.blendEquationSeparate(re[Q],re[ct]),_=Q,T=ct),(Z!==A||pt!==y||ut!==M||Ct!==x)&&(s.blendFuncSeparate(Wt[Z],Wt[pt],Wt[ut],Wt[Ct]),A=Z,y=pt,M=ut,x=Ct),(Jt.equals(w)===!1||lt!==I)&&(s.blendColor(Jt.r,Jt.g,Jt.b,lt),w.copy(Jt),I=lt),m=D,R=!1}function we(D,Q){D.side===Re?bt(s.CULL_FACE):q(s.CULL_FACE);let Z=D.side===Je;Q&&(Z=!Z),$e(Z),D.blending===Xs&&D.transparent===!1?Ee(Kn):Ee(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let pt=D.stencilWrite;o.setTest(pt),pt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),le(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?q(s.SAMPLE_ALPHA_TO_COVERAGE):bt(s.SAMPLE_ALPHA_TO_COVERAGE)}function $e(D){L!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),L=D)}function Xt(D){D!==ed?(q(s.CULL_FACE),D!==k&&(D===Zc?s.cullFace(s.BACK):D===id?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):bt(s.CULL_FACE),k=D}function fe(D){D!==O&&($&&s.lineWidth(D),O=D)}function le(D,Q,Z){D?(q(s.POLYGON_OFFSET_FILL),(C!==Q||z!==Z)&&(C=Q,z=Z,a.getReversed()&&(Q=-Q,Z=-Z),s.polygonOffset(Q,Z))):bt(s.POLYGON_OFFSET_FILL)}function ie(D){D?q(s.SCISSOR_TEST):bt(s.SCISSOR_TEST)}function ae(D){D===void 0&&(D=s.TEXTURE0+V-1),tt!==D&&(s.activeTexture(D),tt=D)}function pe(D,Q,Z){Z===void 0&&(tt===null?Z=s.TEXTURE0+V-1:Z=tt);let pt=Y[Z];pt===void 0&&(pt={type:void 0,texture:void 0},Y[Z]=pt),(pt.type!==D||pt.texture!==Q)&&(tt!==Z&&(s.activeTexture(Z),tt=Z),s.bindTexture(D,Q||J[D]),pt.type=D,pt.texture=Q)}function B(){let D=Y[tt];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ui(){try{s.compressedTexImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ne(){try{s.compressedTexImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Yt(){try{s.texSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function at(){try{s.texSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ce(){try{s.compressedTexSubImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function At(){try{s.compressedTexSubImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function Pt(){try{s.texStorage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function E(){try{s.texStorage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function b(){try{s.texImage2D(...arguments)}catch(D){Ft("WebGLState:",D)}}function N(){try{s.texImage3D(...arguments)}catch(D){Ft("WebGLState:",D)}}function ot(D){return u[D]!==void 0?u[D]:s.getParameter(D)}function et(D,Q){u[D]!==Q&&(s.pixelStorei(D,Q),u[D]=Q)}function ht(D){W.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),W.copy(D))}function gt(D){dt.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),dt.copy(D))}function j(D,Q){let Z=l.get(Q);Z===void 0&&(Z=new WeakMap,l.set(Q,Z));let pt=Z.get(D);pt===void 0&&(pt=s.getUniformBlockIndex(Q,D.name),s.uniformBlockBinding(Q,pt,pt),Z.set(D,pt))}function K(D,Q,Z){let ct=l.get(Q).get(D);c[ct]!==Z&&(s.bindBufferBase(s.UNIFORM_BUFFER,ct,Z),c[ct]=Z)}function ft(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},u={},tt=null,Y={},d={},c={},f=new WeakMap,p=[],v=null,g=!1,m=null,_=null,A=null,y=null,T=null,M=null,x=null,w=new Rt(0,0,0),I=0,R=!1,L=null,k=null,O=null,C=null,z=null,W.set(0,0,s.canvas.width,s.canvas.height),dt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:q,disable:bt,bindFramebuffer:Ut,drawBuffers:st,useProgram:ee,setBlending:Ee,setMaterial:we,setFlipSided:$e,setCullFace:Xt,setLineWidth:fe,setPolygonOffset:le,setScissorTest:ie,activeTexture:ae,bindTexture:pe,unbindTexture:B,compressedTexImage2D:ui,compressedTexImage3D:ne,texImage2D:b,texImage3D:N,pixelStorei:et,getParameter:ot,updateUBOMapping:j,uniformBlockBinding:K,texStorage2D:Pt,texStorage3D:E,texSubImage2D:Yt,texSubImage3D:at,compressedTexSubImage2D:ce,compressedTexSubImage3D:At,scissor:ht,viewport:gt,reset:ft}}function Ux(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new St,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(E=>p.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return g?new OffscreenCanvas(E,b):Bs("canvas")}function _(E,b,N){let ot=1,et=Pt(E);if((et.width>N||et.height>N)&&(ot=N/Math.max(et.width,et.height)),ot<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ht=Math.floor(ot*et.width),gt=Math.floor(ot*et.height);d===void 0&&(d=m(ht,gt));let j=b?m(ht,gt):d;return j.width=ht,j.height=gt,j.getContext("2d").drawImage(E,0,0,ht,gt),Lt("WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+ht+"x"+gt+")."),j}else return"data"in E&&Lt("WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),E;return E}function A(E){return E.generateMipmaps}function y(E){s.generateMipmap(E)}function T(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(E,b,N,ot,et,ht=!1){if(E!==null){if(s[E]!==void 0)return s[E];Lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let gt;ot&&(gt=t.get("EXT_texture_norm16"),gt||Lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===s.RED&&(N===s.FLOAT&&(j=s.R32F),N===s.HALF_FLOAT&&(j=s.R16F),N===s.UNSIGNED_BYTE&&(j=s.R8),N===s.UNSIGNED_SHORT&&gt&&(j=gt.R16_EXT),N===s.SHORT&&gt&&(j=gt.R16_SNORM_EXT)),b===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(j=s.R8UI),N===s.UNSIGNED_SHORT&&(j=s.R16UI),N===s.UNSIGNED_INT&&(j=s.R32UI),N===s.BYTE&&(j=s.R8I),N===s.SHORT&&(j=s.R16I),N===s.INT&&(j=s.R32I)),b===s.RG&&(N===s.FLOAT&&(j=s.RG32F),N===s.HALF_FLOAT&&(j=s.RG16F),N===s.UNSIGNED_BYTE&&(j=s.RG8),N===s.UNSIGNED_SHORT&&gt&&(j=gt.RG16_EXT),N===s.SHORT&&gt&&(j=gt.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(j=s.RG8UI),N===s.UNSIGNED_SHORT&&(j=s.RG16UI),N===s.UNSIGNED_INT&&(j=s.RG32UI),N===s.BYTE&&(j=s.RG8I),N===s.SHORT&&(j=s.RG16I),N===s.INT&&(j=s.RG32I)),b===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(j=s.RGB8UI),N===s.UNSIGNED_SHORT&&(j=s.RGB16UI),N===s.UNSIGNED_INT&&(j=s.RGB32UI),N===s.BYTE&&(j=s.RGB8I),N===s.SHORT&&(j=s.RGB16I),N===s.INT&&(j=s.RGB32I)),b===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(j=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(j=s.RGBA16UI),N===s.UNSIGNED_INT&&(j=s.RGBA32UI),N===s.BYTE&&(j=s.RGBA8I),N===s.SHORT&&(j=s.RGBA16I),N===s.INT&&(j=s.RGBA32I)),b===s.RGB&&(N===s.UNSIGNED_SHORT&&gt&&(j=gt.RGB16_EXT),N===s.SHORT&&gt&&(j=gt.RGB16_SNORM_EXT),N===s.UNSIGNED_INT_5_9_9_9_REV&&(j=s.RGB9_E5),N===s.UNSIGNED_INT_10F_11F_11F_REV&&(j=s.R11F_G11F_B10F)),b===s.RGBA){let K=ht?Sr:te.getTransfer(et);N===s.FLOAT&&(j=s.RGBA32F),N===s.HALF_FLOAT&&(j=s.RGBA16F),N===s.UNSIGNED_BYTE&&(j=K===he?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT&&gt&&(j=gt.RGBA16_EXT),N===s.SHORT&&gt&&(j=gt.RGBA16_SNORM_EXT),N===s.UNSIGNED_SHORT_4_4_4_4&&(j=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(j=s.RGB5_A1)}return(j===s.R16F||j===s.R32F||j===s.RG16F||j===s.RG32F||j===s.RGBA16F||j===s.RGBA32F)&&t.get("EXT_color_buffer_float"),j}function x(E,b){let N;return E?b===null||b===Hi||b===es?N=s.DEPTH24_STENCIL8:b===Di?N=s.DEPTH32F_STENCIL8:b===Zs&&(N=s.DEPTH24_STENCIL8,Lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Hi||b===es?N=s.DEPTH_COMPONENT24:b===Di?N=s.DEPTH_COMPONENT32F:b===Zs&&(N=s.DEPTH_COMPONENT16),N}function w(E,b){return A(E)===!0||E.isFramebufferTexture&&E.minFilter!==ze&&E.minFilter!==ai?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function I(E){let b=new WeakRef(E);i.get(E).__ref=b,p.add(b),v.register(E,b,b)}function R(E){let b=i.get(E).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function L(E){O(E.target)}function k(E){C(E.target)}function O(E){E.removeEventListener("dispose",L),R(E),V(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function C(E){E.removeEventListener("dispose",k),R(E),nt(E)}function z(){for(let E of p){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?C(b):O(b))}p.clear(),u.clear()}function V(E){let b=i.get(E);if(b.__webglInit===void 0)return;let N=E.source,ot=f.get(N);if(ot){let et=ot[b.__cacheKey];et.usedTimes--,et.usedTimes===0&&$(E),Object.keys(ot).length===0&&f.delete(N)}i.remove(E)}function $(E){let b=i.get(E);s.deleteTexture(b.__webglTexture);let N=E.source,ot=f.get(N);delete ot[b.__cacheKey],a.memory.textures--}function nt(E){let b=i.get(E);b.__depthDisposeCallback&&b.__depthDisposeCallback();let N=E.depthTexture;if(N&&N.renderTarget===E&&O(N),E.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(b.__webglFramebuffer[et]))for(let ht=0;ht<b.__webglFramebuffer[et].length;ht++)s.deleteFramebuffer(b.__webglFramebuffer[et][ht]);else s.deleteFramebuffer(b.__webglFramebuffer[et]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[et])}else{if(Array.isArray(b.__webglFramebuffer))for(let et=0;et<b.__webglFramebuffer.length;et++)s.deleteFramebuffer(b.__webglFramebuffer[et]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let et=0;et<b.__webglColorRenderbuffer.length;et++)b.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[et]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ot=E.textures;for(let et=0,ht=ot.length;et<ht;et++){let gt=i.get(ot[et]);gt.__webglTexture&&(s.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(ot[et])}i.remove(E)}let G=0;function tt(){G=0}function Y(){return G}function it(E){G=E}function Dt(){let E=G;return E>=n.maxTextures&&Lt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+n.maxTextures),G+=1,E}function W(E){let b=[];return b.push(E.wrapS),b.push(E.wrapT),b.push(E.wrapR||0),b.push(E.magFilter),b.push(E.minFilter),b.push(E.anisotropy),b.push(E.internalFormat),b.push(E.format),b.push(E.type),b.push(E.generateMipmaps),b.push(E.mipmapsAutoUpdate),b.push(E.premultiplyAlpha),b.push(E.flipY),b.push(E.unpackAlignment),b.push(E.colorSpace),b.join()}function dt(E,b){let N=i.get(E);if(E.isVideoTexture&&ce(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let ot=E.image;if(ot===null)Lt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)Lt("WebGLRenderer: Texture marked for update but image is incomplete");else{we(N,E,b);return}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+b)}function rt(E,b){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){we(N,E,b);return}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+b)}function J(E,b){let N=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version){we(N,E,b);return}e.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+b)}function q(E,b){let N=i.get(E);if(E.version>0&&N.__version!==E.version){$e(N,E,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+b)}let bt={[Zn]:s.REPEAT,[Ai]:s.CLAMP_TO_EDGE,[fo]:s.MIRRORED_REPEAT},Ut={[ze]:s.NEAREST,[Md]:s.NEAREST_MIPMAP_NEAREST,[ta]:s.NEAREST_MIPMAP_LINEAR,[ai]:s.LINEAR,[qo]:s.LINEAR_MIPMAP_NEAREST,[Sn]:s.LINEAR_MIPMAP_LINEAR},st={[Rd]:s.NEVER,[mh]:s.ALWAYS,[Cd]:s.LESS,[fh]:s.LEQUAL,[Pd]:s.EQUAL,[ph]:s.GEQUAL,[Id]:s.GREATER,[Dd]:s.NOTEQUAL};function ee(E,b){if(b.type===Di&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===ai||b.magFilter===qo||b.magFilter===ta||b.magFilter===Sn||b.minFilter===ai||b.minFilter===qo||b.minFilter===ta||b.minFilter===Sn)&&Lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(E,s.TEXTURE_WRAP_S,bt[b.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,bt[b.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,bt[b.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,Ut[b.magFilter]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,Ut[b.minFilter]),b.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,st[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===ze||b.minFilter!==ta&&b.minFilter!==Sn||b.type===Di&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,n.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function re(E,b){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",L),I(b));let ot=b.source,et=f.get(ot);et===void 0&&(et={},f.set(ot,et));let ht=W(b);if(ht!==E.__cacheKey){et[ht]===void 0&&(et[ht]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,N=!0),et[ht].usedTimes++;let gt=et[E.__cacheKey];gt!==void 0&&(et[E.__cacheKey].usedTimes--,gt.usedTimes===0&&$(b)),E.__cacheKey=ht,E.__webglTexture=et[ht].texture}return N}function Wt(E,b,N){return Math.floor(Math.floor(E/N)/b)}function Ee(E,b,N,ot){let ht=E.updateRanges;if(ht.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,b.width,b.height,N,ot,b.data);else{ht.sort((D,Q)=>D.start-Q.start);let gt=0;for(let D=1;D<ht.length;D++){let Q=ht[gt],Z=ht[D],pt=Q.start+Q.count,ct=Wt(Z.start,b.width,4),ut=Wt(Q.start,b.width,4);Z.start<=pt+1&&ct===ut&&Wt(Z.start+Z.count-1,b.width,4)===ct?Q.count=Math.max(Q.count,Z.start+Z.count-Q.start):(++gt,ht[gt]=Z)}ht.length=gt+1;let j=e.getParameter(s.UNPACK_ROW_LENGTH),K=e.getParameter(s.UNPACK_SKIP_PIXELS),ft=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,b.width);for(let D=0,Q=ht.length;D<Q;D++){let Z=ht[D],pt=Math.floor(Z.start/4),ct=Math.ceil(Z.count/4),ut=pt%b.width,Ct=Math.floor(pt/b.width),Jt=ct,lt=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(s.UNPACK_SKIP_ROWS,Ct),e.texSubImage2D(s.TEXTURE_2D,0,ut,Ct,Jt,lt,N,ot,b.data)}E.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,j),e.pixelStorei(s.UNPACK_SKIP_PIXELS,K),e.pixelStorei(s.UNPACK_SKIP_ROWS,ft)}}function we(E,b,N){let ot=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ot=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ot=s.TEXTURE_3D);let et=re(E,b),ht=b.source;e.bindTexture(ot,E.__webglTexture,s.TEXTURE0+N);let gt=i.get(ht);if(ht.version!==gt.__version||et===!0){if(e.activeTexture(s.TEXTURE0+N),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let lt=te.getPrimaries(te.workingColorSpace),It=b.colorSpace===Gi?null:te.getPrimaries(b.colorSpace),Gt=b.colorSpace===Gi||lt===It?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let K=_(b.image,!1,n.maxTextureSize);K=At(b,K);let ft=r.convert(b.format,b.colorSpace),D=r.convert(b.type),Q=M(b.internalFormat,ft,D,b.normalized,b.colorSpace,b.isVideoTexture);ee(ot,b);let Z,pt=b.mipmaps,ct=b.isVideoTexture!==!0,ut=gt.__version===void 0||et===!0,Ct=ht.dataReady,Jt=w(b,K);if(b.isDepthTexture)Q=x(b.format===Mn,b.type),ut&&(ct?e.texStorage2D(s.TEXTURE_2D,1,Q,K.width,K.height):e.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,ft,D,null));else if(b.isDataTexture)if(pt.length>0){ct&&ut&&e.texStorage2D(s.TEXTURE_2D,Jt,Q,pt[0].width,pt[0].height);for(let lt=0,It=pt.length;lt<It;lt++)Z=pt[lt],ct?Ct&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Z.width,Z.height,ft,D,Z.data):e.texImage2D(s.TEXTURE_2D,lt,Q,Z.width,Z.height,0,ft,D,Z.data);b.generateMipmaps=!1}else ct?(ut&&e.texStorage2D(s.TEXTURE_2D,Jt,Q,K.width,K.height),Ct&&Ee(b,K,ft,D)):e.texImage2D(s.TEXTURE_2D,0,Q,K.width,K.height,0,ft,D,K.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){ct&&ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,Q,pt[0].width,pt[0].height,K.depth);for(let lt=0,It=pt.length;lt<It;lt++)if(Z=pt[lt],b.format!==$i)if(ft!==null)if(ct){if(Ct)if(b.layerUpdates.size>0){let Gt=Sh(Z.width,Z.height,b.format,b.type);for(let xt of b.layerUpdates){let ue=Z.data.subarray(xt*Gt/Z.data.BYTES_PER_ELEMENT,(xt+1)*Gt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,xt,Z.width,Z.height,1,ft,ue)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,K.depth,ft,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,lt,Q,Z.width,Z.height,K.depth,0,Z.data,0,0);else Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?Ct&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,lt,0,0,0,Z.width,Z.height,K.depth,ft,D,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,lt,Q,Z.width,Z.height,K.depth,0,ft,D,Z.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{ct&&ut&&e.texStorage2D(s.TEXTURE_2D,Jt,Q,pt[0].width,pt[0].height);for(let lt=0,It=pt.length;lt<It;lt++)Z=pt[lt],b.format!==$i?ft!==null?ct?Ct&&e.compressedTexSubImage2D(s.TEXTURE_2D,lt,0,0,Z.width,Z.height,ft,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,lt,Q,Z.width,Z.height,0,Z.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?Ct&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,Z.width,Z.height,ft,D,Z.data):e.texImage2D(s.TEXTURE_2D,lt,Q,Z.width,Z.height,0,ft,D,Z.data)}else if(b.isDataArrayTexture)if(ct){if(ut&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Jt,Q,K.width,K.height,K.depth),Ct)if(b.layerUpdates.size>0){let lt=Sh(K.width,K.height,b.format,b.type);for(let It of b.layerUpdates){let Gt=K.data.subarray(It*lt/K.data.BYTES_PER_ELEMENT,(It+1)*lt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,It,K.width,K.height,1,ft,D,Gt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,ft,D,K.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Q,K.width,K.height,K.depth,0,ft,D,K.data);else if(b.isData3DTexture)ct?(ut&&e.texStorage3D(s.TEXTURE_3D,Jt,Q,K.width,K.height,K.depth),Ct&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,ft,D,K.data)):e.texImage3D(s.TEXTURE_3D,0,Q,K.width,K.height,K.depth,0,ft,D,K.data);else if(b.isFramebufferTexture){if(ut)if(ct)e.texStorage2D(s.TEXTURE_2D,Jt,Q,K.width,K.height);else{let lt=K.width,It=K.height;for(let Gt=0;Gt<Jt;Gt++)e.texImage2D(s.TEXTURE_2D,Gt,Q,lt,It,0,ft,D,null),lt>>=1,It>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let lt=s.canvas;if(lt.hasAttribute("layoutsubtree")||lt.setAttribute("layoutsubtree","true"),K.parentNode!==lt){lt.appendChild(K),u.add(b),lt.onpaint=It=>{let Gt=It.changedElements;for(let xt of u)Gt.includes(xt.image)&&(xt.needsUpdate=!0)},lt.requestPaint();return}if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,K);else{let Gt=s.RGBA,xt=s.RGBA,ue=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,Gt,xt,ue,K)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(pt.length>0){if(ct&&ut){let lt=Pt(pt[0]);e.texStorage2D(s.TEXTURE_2D,Jt,Q,lt.width,lt.height)}for(let lt=0,It=pt.length;lt<It;lt++)Z=pt[lt],ct?Ct&&e.texSubImage2D(s.TEXTURE_2D,lt,0,0,ft,D,Z):e.texImage2D(s.TEXTURE_2D,lt,Q,ft,D,Z);b.generateMipmaps=!1}else if(ct){if(ut){let lt=Pt(K);e.texStorage2D(s.TEXTURE_2D,Jt,Q,lt.width,lt.height)}Ct&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,D,K)}else e.texImage2D(s.TEXTURE_2D,0,Q,ft,D,K);A(b)&&b.mipmapsAutoUpdate===!0&&y(ot),gt.__version=ht.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function $e(E,b,N){if(b.image.length!==6)return;let ot=re(E,b),et=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+N);let ht=i.get(et);if(et.version!==ht.__version||ot===!0){e.activeTexture(s.TEXTURE0+N);let gt=te.getPrimaries(te.workingColorSpace),j=b.colorSpace===Gi?null:te.getPrimaries(b.colorSpace),K=b.colorSpace===Gi||gt===j?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let ft=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,Q=[];for(let xt=0;xt<6;xt++)!ft&&!D?Q[xt]=_(b.image[xt],!0,n.maxCubemapSize):Q[xt]=D?b.image[xt].image:b.image[xt],Q[xt]=At(b,Q[xt]);let Z=Q[0],pt=r.convert(b.format,b.colorSpace),ct=r.convert(b.type),ut=M(b.internalFormat,pt,ct,b.normalized,b.colorSpace),Ct=b.isVideoTexture!==!0,Jt=ht.__version===void 0||ot===!0,lt=et.dataReady,It=w(b,Z);ee(s.TEXTURE_CUBE_MAP,b);let Gt;if(b.isDepthTexture){if(ut=x(b.format===Mn,b.type),Jt)if(Ct)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,ut,Z.width,Z.height);else for(let xt=0;xt<6;xt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ut,Z.width,Z.height,0,pt,ct,null)}else if(ft){Ct&&Jt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,It,ut,Z.width,Z.height);for(let xt=0;xt<6;xt++){Gt=Q[xt].mipmaps;for(let ue=0;ue<Gt.length;ue++){let Oe=Gt[ue];b.format!==$i?pt!==null?Ct?lt&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,0,0,Oe.width,Oe.height,pt,Oe.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,ut,Oe.width,Oe.height,0,Oe.data):Lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ct?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,0,0,Oe.width,Oe.height,pt,ct,Oe.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue,ut,Oe.width,Oe.height,0,pt,ct,Oe.data)}}}else{if(Gt=b.mipmaps,Ct&&Jt){Gt.length>0&&It++;let xt=Pt(Q[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,It,ut,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(D){Ct?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,Q[xt].width,Q[xt].height,pt,ct,Q[xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ut,Q[xt].width,Q[xt].height,0,pt,ct,Q[xt].data);for(let ue=0;ue<Gt.length;ue++){let Tn=Gt[ue].image[xt].image;Ct?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,0,0,Tn.width,Tn.height,pt,ct,Tn.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,ut,Tn.width,Tn.height,0,pt,ct,Tn.data)}}else{Ct?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,pt,ct,Q[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,ut,pt,ct,Q[xt]);for(let ue=0;ue<Gt.length;ue++){let Oe=Gt[ue];Ct?lt&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,0,0,pt,ct,Oe.image[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,ue+1,ut,pt,ct,Oe.image[xt])}}}A(b)&&b.mipmapsAutoUpdate===!0&&y(s.TEXTURE_CUBE_MAP),ht.__version=et.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function Xt(E,b,N,ot,et,ht){let gt=r.convert(N.format,N.colorSpace),j=r.convert(N.type),K=M(N.internalFormat,gt,j,N.normalized,N.colorSpace),ft=i.get(b),D=i.get(N);if(D.__renderTarget=b,!ft.__hasExternalTextures){let Q=Math.max(1,b.width>>ht),Z=Math.max(1,b.height>>ht);et===s.TEXTURE_3D||et===s.TEXTURE_2D_ARRAY?e.texImage3D(et,ht,K,Q,Z,b.depth,0,gt,j,null):e.texImage2D(et,ht,K,Q,Z,0,gt,j,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),at(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ot,et,D.__webglTexture,0,Yt(b)):(et===s.TEXTURE_2D||et>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,ot,et,D.__webglTexture,ht),e.bindFramebuffer(s.FRAMEBUFFER,null)}function fe(E,b,N){if(s.bindRenderbuffer(s.RENDERBUFFER,E),b.depthBuffer){let ot=b.depthTexture,et=ot&&ot.isDepthTexture?ot.type:null,ht=x(b.stencilBuffer,et),gt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;at(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt(b),ht,b.width,b.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt(b),ht,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ht,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,gt,s.RENDERBUFFER,E)}else{let ot=b.textures;for(let et=0;et<ot.length;et++){let ht=ot[et],gt=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),K=M(ht.internalFormat,gt,j,ht.normalized,ht.colorSpace);at(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt(b),K,b.width,b.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt(b),K,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,K,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function le(E,b,N){let ot=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let et=i.get(b.depthTexture);et.__renderTarget=b;let ht=ot?b.depthTexture.image[0]:b.depthTexture.image;(!et.__webglTexture||ht.width!==b.width||ht.height!==b.height)&&(ht.width=b.width,ht.height=b.height,b.depthTexture.needsUpdate=!0),ot?q(b.depthTexture,0):dt(b.depthTexture,0);let gt=et.__webglTexture,j=Yt(b),K=ot?s.TEXTURE_CUBE_MAP_POSITIVE_X+N:s.TEXTURE_2D,ft=b.depthTexture.format===Mn?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===_n)at(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,K,gt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,ft,K,gt,0);else if(b.depthTexture.format===Mn)at(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ft,K,gt,0,j):s.framebufferTexture2D(s.FRAMEBUFFER,ft,K,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ie(E){let b=i.get(E),N=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let ot=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ot){let et=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ot.removeEventListener("dispose",et)};ot.addEventListener("dispose",et),b.__depthDisposeCallback=et}b.__boundDepthTexture=ot}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(N)for(let ot=0;ot<6;ot++)le(b.__webglFramebuffer[ot],E,ot);else E.texture.mipmaps.length>0?le(b.__webglFramebuffer[0],E,0):le(b.__webglFramebuffer,E,0);else if(N){b.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[ot]),b.__webglDepthbuffer[ot]===void 0)b.__webglDepthbuffer[ot]=s.createRenderbuffer(),fe(b.__webglDepthbuffer[ot],E,!1);else{let et=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer[ot];s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ht)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),fe(b.__webglDepthbuffer,E,!1);else{let et=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ht=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ht),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ht)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function ae(E,b,N){let ot=i.get(E);b!==void 0&&Xt(ot.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&ie(E)}function pe(E){let b=E.texture,N=i.get(E),ot=i.get(b);E.addEventListener("dispose",k),I(E);let et=E.textures,ht=E.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=s.createTexture()),ot.__version=b.version,a.memory.textures++),ht){N.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){N.__webglFramebuffer[j]=[];for(let K=0;K<b.mipmaps.length;K++)N.__webglFramebuffer[j][K]=s.createFramebuffer()}else N.__webglFramebuffer[j]=s.createFramebuffer()}else{if(b.mipmaps.length>0){N.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)N.__webglFramebuffer[j]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(gt)for(let j=0,K=et.length;j<K;j++){let ft=i.get(et[j]);ft.__webglTexture===void 0&&(ft.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&at(E)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let j=0;j<et.length;j++){let K=et[j];N.__webglColorRenderbuffer[j]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[j]);let ft=r.convert(K.format,K.colorSpace),D=r.convert(K.type),Q=M(K.internalFormat,ft,D,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),Z=Yt(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,Q,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+j,s.RENDERBUFFER,N.__webglColorRenderbuffer[j])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),fe(N.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ht){e.bindTexture(s.TEXTURE_CUBE_MAP,ot.__webglTexture),ee(s.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Xt(N.__webglFramebuffer[j][K],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,K);else Xt(N.__webglFramebuffer[j],E,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(b)?y(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let j=0,K=et.length;j<K;j++){let ft=et[j],D=i.get(ft),Q=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(Q=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Q,D.__webglTexture),ee(Q,ft),Xt(N.__webglFramebuffer,E,ft,s.COLOR_ATTACHMENT0+j,Q,0),A(ft)&&y(Q)}e.unbindTexture()}else{let j=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(j=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(j,ot.__webglTexture),ee(j,b),b.mipmaps.length>0)for(let K=0;K<b.mipmaps.length;K++)Xt(N.__webglFramebuffer[K],E,b,s.COLOR_ATTACHMENT0,j,K);else Xt(N.__webglFramebuffer,E,b,s.COLOR_ATTACHMENT0,j,0);A(b)?y(j):b.mipmaps.length>0&&s.texParameteri(j,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&ie(E)}function B(E){let b=E.textures;for(let N=0,ot=b.length;N<ot;N++){let et=b[N];if(A(et)&&et.mipmapsAutoUpdate===!0){let ht=T(E),gt=i.get(et).__webglTexture;e.bindTexture(ht,gt),y(ht),e.unbindTexture()}}}let ui=[];function ne(E){if(E.samples>0){if(at(E)===!1){let b=E.textures,N=E.width,ot=E.height,et=s.COLOR_BUFFER_BIT,ht=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,gt=i.get(E),j=b.length>1;if(j)for(let ft=0;ft<b.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let ft=0;ft<b.length;ft++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(et|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(et|=s.STENCIL_BUFFER_BIT)),j){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let D=i.get(b[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,D,0)}s.blitFramebuffer(0,0,N,ot,0,0,N,ot,et,s.NEAREST),c===!0&&(ui.length=0,ui.push(s.COLOR_ATTACHMENT0+ft),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ui.push(ht),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ui))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),j)for(let ft=0;ft<b.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,gt.__webglColorRenderbuffer[ft]);let D=i.get(b[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,gt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,D,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&c){let b=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function Yt(E){return Math.min(n.maxSamples,E.samples)}function at(E){let b=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function ce(E){let b=a.render.frame;h.get(E)!==b&&(h.set(E,b),E.update())}function At(E,b){let N=E.colorSpace,ot=E.format,et=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==wr&&N!==Gi&&(te.getTransfer(N)===he?(ot!==$i||et!==pi)&&Lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ft("WebGLTextures: Unsupported texture color space:",N)),b}function Pt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(l.width=E.naturalWidth||E.width,l.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(l.width=E.displayWidth,l.height=E.displayHeight):(l.width=E.width,l.height=E.height),l}this.allocateTextureUnit=Dt,this.resetTextureUnits=tt,this.getTextureUnits=Y,this.setTextureUnits=it,this.setTexture2D=dt,this.setTexture2DArray=rt,this.setTexture3D=J,this.setTextureCube=q,this.rebindTextures=ae,this.setupRenderTarget=pe,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ne,this.setupDepthRenderbuffer=ie,this.setupFrameBufferTexture=Xt,this.useMultisampledRTT=at,this.dispose=z}function zx(s,t){function e(i,n=Gi){let r,a=te.getTransfer(n);if(i===pi)return s.UNSIGNED_BYTE;if(i===Ko)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Qo)return s.UNSIGNED_SHORT_5_5_5_1;if(i===ch)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===hh)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===oh)return s.BYTE;if(i===lh)return s.SHORT;if(i===Zs)return s.UNSIGNED_SHORT;if(i===jo)return s.INT;if(i===Hi)return s.UNSIGNED_INT;if(i===Di)return s.FLOAT;if(i===Vi)return s.HALF_FLOAT;if(i===uh)return s.ALPHA;if(i===dh)return s.RGB;if(i===$i)return s.RGBA;if(i===_n)return s.DEPTH_COMPONENT;if(i===Mn)return s.DEPTH_STENCIL;if(i===tl)return s.RED;if(i===el)return s.RED_INTEGER;if(i===On)return s.RG;if(i===il)return s.RG_INTEGER;if(i===nl)return s.RGBA_INTEGER;if(i===ea||i===ia||i===na||i===sa)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sl||i===rl||i===al||i===ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===sl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===al)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ll||i===cl||i===hl||i===ul||i===dl||i===ra||i===fl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ll||i===cl)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===hl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===ul)return r.COMPRESSED_R11_EAC;if(i===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ra)return r.COMPRESSED_RG11_EAC;if(i===fl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===pl||i===ml||i===gl||i===vl||i===xl||i===_l||i===yl||i===bl||i===wl||i===Sl||i===Ml||i===Tl||i===Al||i===El)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ml)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===vl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_l)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===wl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Sl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ml)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Tl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Al)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===El)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===Cl||i===Pl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Rl)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Il||i===Dl||i===aa||i===Ll)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Il)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===aa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ll)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var Hx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vx=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Oh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new fi({vertexShader:Hx,fragmentShader:Vx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Te(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends Ki{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",g=new Oh,m={},_=e.getContextAttributes(),A=null,y=null,T=[],M=[],x=new St,w=null,I=null,R=new We;R.viewport=new de;let L=new We;L.viewport=new de;let k=[R,L],O=new Xo,C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let dt=T[W];return dt===void 0&&(dt=new Os,T[W]=dt),dt.getTargetRaySpace()},this.getControllerGrip=function(W){let dt=T[W];return dt===void 0&&(dt=new Os,T[W]=dt),dt.getGripSpace()},this.getHand=function(W){let dt=T[W];return dt===void 0&&(dt=new Os,T[W]=dt),dt.getHandSpace()};function V(W){let dt=M.indexOf(W.inputSource);if(dt===-1)return;let rt=T[dt];rt!==void 0&&(rt.update(W.inputSource,W.frame,l||a),rt.dispatchEvent({type:W.type,data:W.inputSource}))}function $(){n.removeEventListener("select",V),n.removeEventListener("selectstart",V),n.removeEventListener("selectend",V),n.removeEventListener("squeeze",V),n.removeEventListener("squeezestart",V),n.removeEventListener("squeezeend",V),n.removeEventListener("end",$),n.removeEventListener("inputsourceschange",nt);for(let W=0;W<T.length;W++){let dt=M[W];dt!==null&&(M[W]=null,T[W].disconnect(dt))}C=null,z=null,g.reset();for(let W in m)delete m[W];if(t.setRenderTarget(A),f=null,d=null,u=null,n=null,y=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let W=I.camera;W.fov=I.fov,W.zoom=I.zoom,W.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&Lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&Lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,e)),u},this.getFrame=function(){return p},this.getSession=function(){return n},this.setSession=async function(W){if(n=W,n!==null){if(A=t.getRenderTarget(),n.addEventListener("select",V),n.addEventListener("selectstart",V),n.addEventListener("selectend",V),n.addEventListener("squeeze",V),n.addEventListener("squeezestart",V),n.addEventListener("squeezeend",V),n.addEventListener("end",$),n.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let rt=null,J=null,q=null;_.depth&&(q=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=_.stencil?Mn:_n,J=_.stencil?es:Hi);let bt={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(bt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new oi(d.textureWidth,d.textureHeight,{format:$i,type:pi,depthTexture:new yn(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let rt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(n,e,rt),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oi(f.framebufferWidth,f.framebufferHeight,{format:$i,type:pi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await n.requestReferenceSpace(o),Dt.setContext(n),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function nt(W){for(let dt=0;dt<W.removed.length;dt++){let rt=W.removed[dt],J=M.indexOf(rt);J>=0&&(M[J]=null,T[J].disconnect(rt))}for(let dt=0;dt<W.added.length;dt++){let rt=W.added[dt],J=M.indexOf(rt);if(J===-1){for(let bt=0;bt<T.length;bt++)if(bt>=M.length){M.push(rt),J=bt;break}else if(M[bt]===null){M[bt]=rt,J=bt;break}if(J===-1)break}let q=T[J];q&&q.connect(rt)}}function G(W,dt){dt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(dt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(n===null)return;let dt=W.near,rt=W.far;g.texture!==null&&(g.depthNear>0&&(dt=g.depthNear),g.depthFar>0&&(rt=g.depthFar)),O.near=L.near=R.near=dt,O.far=L.far=R.far=rt,(C!==O.near||z!==O.far)&&(n.updateRenderState({depthNear:O.near,depthFar:O.far}),C=O.near,z=O.far),O.layers.mask=W.layers.mask|6,R.layers.mask=O.layers.mask&-5,L.layers.mask=O.layers.mask&-3;let J=W.parent,q=O.cameras;G(O,J);for(let bt=0;bt<q.length;bt++)G(q[bt],J);O.projectionMatrix.copy(R.projectionMatrix),O.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&W.isPerspectiveCamera&&(I={camera:W,fov:W.fov,zoom:W.zoom}),tt(W,O,J)};function tt(W,dt,rt){rt===null?W.matrix.copy(dt.matrixWorld):(W.matrix.copy(rt.matrixWorld),W.matrix.invert(),W.matrix.multiply(dt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(dt.projectionMatrix),W.projectionMatrixInverse.copy(dt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=mo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(O)},this.getCameraTexture=function(W){return m[W]};let Y=null;function it(W,dt){if(h=dt.getViewerPose(l||a),p=dt,h!==null){let rt=h.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let J=!1;rt.length!==O.cameras.length&&(O.cameras.length=0,J=!0);for(let st=0;st<rt.length;st++){let ee=rt[st],re=null;if(f!==null)re=f.getViewport(ee);else{let Ee=u.getViewSubImage(d,ee);re=Ee.viewport,st===0&&(t.setRenderTargetTextures(y,Ee.colorTexture,Ee.depthStencilTexture),t.setRenderTarget(y))}let Wt=k[st];Wt===void 0&&(Wt=new We,Wt.layers.enable(st),Wt.viewport=new de,k[st]=Wt),Wt.matrix.fromArray(ee.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(ee.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(re.x,re.y,re.width,re.height),st===0&&(O.matrix.copy(Wt.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),J===!0&&O.cameras.push(Wt)}let q=n.enabledFeatures;if(q&&q.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let st=u.getDepthInformation(rt[0]);st&&st.isValid&&st.texture&&g.init(st,n.renderState)}if(q&&q.includes("camera-access")&&v){t.state.unbindTexture(),u=i.getBinding();for(let st=0;st<rt.length;st++){let ee=rt[st].camera;if(ee){let re=m[ee];re||(re=new zr,m[ee]=re);let Wt=u.getCameraImage(ee);re.sourceTexture=Wt}}}}for(let rt=0;rt<T.length;rt++){let J=M[rt],q=T[rt];J!==null&&q!==void 0&&q.update(J,dt,l||a)}Y&&Y(W,dt),dt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:dt}),p=null}let Dt=new ff;Dt.setAnimationLoop(it),this.setAnimationLoop=function(W){Y=W},this.dispose=function(){}}},$x=new jt,Sf=new Ot;Sf.set(-1,0,0,0,1,0,0,0,1);function Gx(s,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,yh(s)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function n(g,m,_,A,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&f(g,m,y)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?c(g,m,_,A):m.isSpriteMaterial?l(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===Je&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===Je&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),A=_.envMap,y=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4($x.makeRotationFromEuler(y)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Sf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function c(g,m,_,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function l(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function f(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Je&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Wx(s,t,e,i){let n={},r={};function a(_,A){let y=A.program;i.uniformBlockBinding(_,y,n[_.id])}function o(_,A){let y=n[_.id];y===void 0&&(p(_),y=c(_),n[_.id]=y,_.addEventListener("dispose",g));let T=A.program;i.updateUBOMapping(_,T);let M=t.render.frame;r[_.id]!==M&&(l(_),r[_.id]=M)}function c(_){let A=s.createBuffer(),y=_.__size,T=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,A),s.bufferData(s.UNIFORM_BUFFER,y,T),s.bindBuffer(s.UNIFORM_BUFFER,null),A}function l(_){let A=n[_.id],y=_.uniforms,T=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,A);for(let M=0,x=y.length;M<x;M++){let w=y[M];if(Array.isArray(w))for(let I=0,R=w.length;I<R;I++)h(w[I],M,I,T);else h(w,M,0,T)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(_,A,y,T){if(d(_,A,y,T)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let R=x[I],L=v(R,!0);u(R,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,M,_.__data)}}function u(_,A,y){typeof _=="number"||typeof _=="boolean"?A[y]=_:_.isMatrix3?(A[y]=_.elements[0],A[y+1]=_.elements[1],A[y+2]=_.elements[2],A[y+3]=0,A[y+4]=_.elements[3],A[y+5]=_.elements[4],A[y+6]=_.elements[5],A[y+7]=0,A[y+8]=_.elements[6],A[y+9]=_.elements[7],A[y+10]=_.elements[8],A[y+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-y),y):_.toArray(A,y)}function d(_,A,y,T){let M=_.value,x=A+"_"+y;if(Array.isArray(M)){T[x]===void 0&&(T[x]=[]);let w=T[x],I=!1;for(let R=0;R<M.length;R++)f(M[R],w,R)===!0&&(I=!0);return I}return f(M,T,x)}function f(_,A,y){if(A[y]===void 0)return typeof _=="number"||typeof _=="boolean"?A[y]=_:ArrayBuffer.isView(_)?A[y]=_.slice():A[y]=_.clone(),!0;{let T=A[y];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return A[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function p(_){let A=_.uniforms,y=0,T=16;for(let x=0,w=A.length;x<w;x++){let I=Array.isArray(A[x])?A[x]:[A[x]];for(let R=0,L=I.length;R<L;R++){let k=I[R],O=Array.isArray(k.value)?k.value:[k.value],C=Array.isArray(A[x])||Array.isArray(k.value),z=y;for(let $=0,nt=O.length;$<nt;$++){let G=O[$],tt=v(G,C),Y=y%T,it=Y%tt.boundary,Dt=Y+it;y+=it,Dt!==0&&T-Dt<tt.storage&&(y+=T-Dt),$===0&&(z=y),y+=tt.storage}let V=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new V((y-z)/Float32Array.BYTES_PER_ELEMENT),k.__offset=z}}let M=y%T;return M>0&&(y+=T-M),_.__size=y,_.__cache={},this}function v(_,A){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Lt("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function g(_){let A=_.target;A.removeEventListener("dispose",g),s.deleteBuffer(n[A.id]),delete n[A.id],delete r[A.id]}function m(){for(let _ in n)s.deleteBuffer(n[_]);n={},r={}}return{bind:a,update:o,dispose:m}}var Xx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),sn=null;function Jx(){return sn===null&&(sn=new Lr(Xx,16,16,On,Vi),sn.name="DFG_LUT",sn.minFilter=ai,sn.magFilter=ai,sn.wrapS=Ai,sn.wrapT=Ai,sn.generateMipmaps=!1,sn.needsUpdate=!0),sn}var Nl=class{constructor(t={}){let{canvas:e=Ld(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=pi}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let v=f,g=new Set([nl,il,el]),m=new Set([pi,Hi,Zs,es,Ko,Qo]),_=new Uint32Array(4),A=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,M=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,k=null,O=null,C=null,z=null;this._outputColorSpace=Ke;let V=0,$=0,nt=null,G=-1,tt=null,Y=new de,it=new de,Dt=null,W=new Rt(0),dt=0,rt=e.width,J=e.height,q=1,bt=null,Ut=null,st=new de(0,0,rt,J),ee=new de(0,0,rt,J),re=!1,Wt=new tn,Ee=new yo,we=!1,$e=!1,Xt=new jt,fe=new P,le=new de,ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ae=!1;function pe(){return nt===null?q:1}let B=i;function ui(S,F){return e.getContext(S,F)}let ne,Yt,at,ce,At,Pt,E,b,N,ot,et,ht,gt,j,K,ft,D,Q,Z,pt,ct,ut,Ct;try{let S={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",It,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),B===null){let F="webgl2";if(B=ui(F,S),B===null)throw ui(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Jt()}catch(S){throw e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ft("WebGLRenderer: "+S.message),S}function Jt(){ne=new sv(B),ne.init(),ct=new zx(B,ne),Yt=new Jg(B,ne,t,ct),at=new Nx(B,ne),Yt.reversedDepthBuffer&&d&&at.buffers.depth.setReversed(!0),O=B.createFramebuffer(),C=B.createFramebuffer(),z=B.createFramebuffer(),ce=new ov(B),At=new Mx,Pt=new Ux(B,ne,at,At,Yt,ct,ce),E=new nv(R),b=new c0(B),ut=new Wg(B,b),N=new rv(B,b,ce,ut),ot=new cv(B,N,b,ut,ce),Q=new lv(B,Yt,Pt),K=new Zg(At),et=new Sx(R,E,ne,Yt,ut,K),ht=new Gx(R,At),gt=new Ax,j=new Dx(ne),D=new Gg(R,E,at,ot,p,c),ft=new Ox(R,ot,Yt),Ct=new Wx(B,ce,Yt,at),Z=new Xg(B,ne,ce),pt=new av(B,ne,ce),ce.programs=et.programs,R.capabilities=Yt,R.extensions=ne,R.properties=At,R.renderLists=gt,R.shadowMap=ft,R.state=at,R.info=ce}v!==pi&&(I=new uv(v,e.width,e.height,o,n,r));let lt=new Nh(R,B);this.xr=lt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let S=ne.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=ne.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(rt,J,!1))},this.getSize=function(S){return S.set(rt,J)},this.setSize=function(S,F,X=!0){if(lt.isPresenting){Lt("WebGLRenderer: Can't change size while VR device is presenting.");return}rt=S,J=F,e.width=Math.floor(S*q),e.height=Math.floor(F*q),X===!0&&(e.style.width=S+"px",e.style.height=F+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,F)},this.getDrawingBufferSize=function(S){return S.set(rt*q,J*q).floor()},this.setDrawingBufferSize=function(S,F,X){rt=S,J=F,q=X,e.width=Math.floor(S*X),e.height=Math.floor(F*X),this.setViewport(0,0,S,F)},this.setEffects=function(S){if(v===pi){Ft("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let F=0;F<S.length;F++)if(S[F].isOutputPass===!0){Lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(Y)},this.getViewport=function(S){return S.copy(st)},this.setViewport=function(S,F,X,U){S.isVector4?st.set(S.x,S.y,S.z,S.w):st.set(S,F,X,U),at.viewport(Y.copy(st).multiplyScalar(pe()).round())},this.getScissor=function(S){return S.copy(ee)},this.setScissor=function(S,F,X,U){S.isVector4?ee.set(S.x,S.y,S.z,S.w):ee.set(S,F,X,U),at.scissor(it.copy(ee).multiplyScalar(pe()).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(S){at.setScissorTest(re=S)},this.setOpaqueSort=function(S){bt=S},this.setTransparentSort=function(S){Ut=S},this.getClearColor=function(S){return S.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(S=!0,F=!0,X=!0){let U=0;if(S){let H=!1;if(nt!==null){let vt=nt.texture.format;H=g.has(vt)}if(H){let vt=nt.texture.type,wt=m.has(vt),mt=D.getClearColor(),yt=D.getClearAlpha(),Et=mt.r,zt=mt.g,Kt=mt.b;wt?(_[0]=Et,_[1]=zt,_[2]=Kt,_[3]=yt,B.clearBufferuiv(B.COLOR,0,_)):(A[0]=Et,A[1]=zt,A[2]=Kt,A[3]=yt,B.clearBufferiv(B.COLOR,0,A))}else U|=B.COLOR_BUFFER_BIT}F&&(U|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(U|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U!==0&&B.clear(U)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),k=S},this.dispose=function(){e.removeEventListener("webglcontextlost",It,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),D.dispose(),gt.dispose(),j.dispose(),Pt.dispose(),At.dispose(),E.dispose(),ot.dispose(),N.dispose(),ut.dispose(),Ct.dispose(),et.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",ou),lt.removeEventListener("sessionend",lu),Hn.stop()};function It(S){S.preventDefault(),Mr("WebGLRenderer: Context Lost."),L=!0}function Gt(){Mr("WebGLRenderer: Context Restored."),L=!1;let S=ce.autoReset,F=ft.enabled,X=ft.autoUpdate,U=ft.needsUpdate,H=ft.type;Jt(),ce.autoReset=S,ft.enabled=F,ft.autoUpdate=X,ft.needsUpdate=U,ft.type=H}function xt(S){Ft("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ue(S){let F=S.target;F.removeEventListener("dispose",ue),Oe(F)}function Oe(S){Tn(S),At.remove(S)}function Tn(S){let F=At.get(S).programs;F!==void 0&&(F.forEach(function(X){et.releaseProgram(X)}),S.isShaderMaterial&&et.releaseShaderCache(S))}this.renderBufferDirect=function(S,F,X,U,H,vt){F===null&&(F=ie);let wt=H.isMesh&&H.matrixWorld.determinantAffine()<0,mt=fp(S,F,X,U,H);at.setMaterial(U,wt);let yt=X.index,Et=1;if(U.wireframe===!0){if(yt=N.getWireframeAttribute(X),yt===void 0)return;Et=2}let zt=X.drawRange,Kt=X.attributes.position,Mt=zt.start*Et,Qt=(zt.start+zt.count)*Et;vt!==null&&(Mt=Math.max(Mt,vt.start*Et),Qt=Math.min(Qt,(vt.start+vt.count)*Et)),yt!==null?(Mt=Math.max(Mt,0),Qt=Math.min(Qt,yt.count)):Kt!=null&&(Mt=Math.max(Mt,0),Qt=Math.min(Qt,Kt.count));let Ie=Qt-Mt;if(Ie<0||Ie===1/0)return;ut.setup(H,U,mt,X,yt);let ve,me=Z;if(yt!==null&&(ve=b.get(yt),me=pt,me.setIndex(ve)),H.isMesh)U.wireframe===!0?(at.setLineWidth(U.wireframeLinewidth*pe()),me.setMode(B.LINES)):me.setMode(B.TRIANGLES);else if(H.isLine){let Ze=U.linewidth;Ze===void 0&&(Ze=1),at.setLineWidth(Ze*pe()),H.isLineSegments?me.setMode(B.LINES):H.isLineLoop?me.setMode(B.LINE_LOOP):me.setMode(B.LINE_STRIP)}else H.isPoints?me.setMode(B.POINTS):H.isSprite&&me.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(ne.get("WEBGL_multi_draw"))me.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Ze=H._multiDrawStarts,Tt=H._multiDrawCounts,si=H._multiDrawCount,oe=yt?b.get(yt).bytesPerElement:1,Vn=At.get(U).currentProgram.getUniforms();for(let Ye=0;Ye<si;Ye++)Vn.setValue(B,"_gl_DrawID",Ye),me.render(Ze[Ye]/oe,Tt[Ye])}else if(H.isInstancedMesh)me.renderInstances(Mt,Ie,H.count);else if(X.isInstancedBufferGeometry){let Ze=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Tt=Math.min(X.instanceCount,Ze);me.renderInstances(Mt,Ie,Tt)}else me.render(Mt,Ie)};function au(S,F,X,U){k!==null&&S.isNodeMaterial&&k.setObject(U,S),we===!0&&K.setState(S,X,!1),S.transparent===!0&&S.side===Re&&S.forceSinglePass===!1?(S.side=Je,S.needsUpdate=!0,or(S,F,U),S.side=en,S.needsUpdate=!0,or(S,F,U),S.side=Re):or(S,F,U)}this.compile=function(S,F,X=null){X===null&&(X=S),k!==null&&k.renderStart(S,F,X),M=j.get(X),M.init(F),w.push(M),X.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),S!==X&&S.traverseVisible(function(H){H.isLight&&H.layers.test(F.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),k!==null&&k.updateLights(M.state.lightsArray),$e=this.localClippingEnabled,we=K.init(this.clippingPlanes,$e),we===!0&&K.setGlobalState(this.clippingPlanes,F),k!==null&&ft.render(M.state.shadowsArray,X,F);let U=new Set;return S.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let vt=H.material;if(vt)if(Array.isArray(vt))for(let wt=0;wt<vt.length;wt++){let mt=vt[wt];au(mt,X,F,H),U.add(mt)}else au(vt,X,F,H),U.add(vt)}),M=w.pop(),k!==null&&k.renderEnd(),U},this.compileAsync=function(S,F,X=null){let U=this.compile(S,F,X);return new Promise(H=>{function vt(){if(U.forEach(function(wt){let yt=At.get(wt).currentProgram;(yt===void 0||yt.isReady())&&U.delete(wt)}),U.size===0){H(S);return}setTimeout(vt,10)}ne.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let uc=null;function up(S){uc&&uc(S)}function ou(){Hn.stop()}function lu(){Hn.start()}let Hn=new ff;Hn.setAnimationLoop(up),typeof self<"u"&&Hn.setContext(self),this.setAnimationLoop=function(S){uc=S,lt.setAnimationLoop(S),S===null?Hn.stop():Hn.start()},lt.addEventListener("sessionstart",ou),lt.addEventListener("sessionend",lu),this.render=function(S,F){if(F!==void 0&&F.isCamera!==!0){Ft("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(S,F);let X=lt.enabled===!0&&lt.isPresenting===!0,U=I!==null&&(nt===null||X)&&I.begin(R,nt);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,F,nt),M=j.get(S,w.length),M.init(F),M.state.textureUnits=Pt.getTextureUnits(),w.push(M),Xt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ee.setFromArrayCamera(F):Wt.setFromProjectionMatrix(Xt,Ei,F.reversedDepth),$e=this.localClippingEnabled,we=K.init(this.clippingPlanes,$e),T=gt.get(S,x.length),T.init(),x.push(T),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let wt=R.xr.getDepthSensingMesh();wt!==null&&dc(wt,F,-1/0,R.sortObjects)}dc(S,F,0,R.sortObjects),T.finish(),k!==null&&k.updateLights(M.state.lightsArray),R.sortObjects===!0&&T.sort(bt,Ut),ae=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,ae&&D.addToRenderList(T,S),this.info.autoReset===!0&&this.info.reset(),we===!0&&K.beginShadows();let H=M.state.shadowsArray;if(ft.render(H,S,F),we===!0&&K.endShadows(),(U&&I.hasRenderPass())===!1){let wt=T.opaque,mt=T.transmissive;if(M.setupLights(),F.isArrayCamera){let yt=F.cameras;if(mt.length>0)for(let Et=0,zt=yt.length;Et<zt;Et++){let Kt=yt[Et];hu(wt,mt,S,Kt)}ae&&D.render(S);for(let Et=0,zt=yt.length;Et<zt;Et++){let Kt=yt[Et];cu(T,S,Kt,Kt.viewport)}}else mt.length>0&&hu(wt,mt,S,F),ae&&D.render(S),cu(T,S,F)}nt!==null&&$===0&&(Pt.updateMultisampleRenderTarget(nt),Pt.updateRenderTargetMipmap(nt)),U&&I.end(R),S.isScene===!0&&S.onAfterRender(R,S,F),ut.resetDefaultState(),G=-1,tt=null,w.pop(),w.length>0?(M=w[w.length-1],Pt.setTextureUnits(M.state.textureUnits),we===!0&&K.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,k!==null&&k.renderEnd()};function dc(S,F,X,U){if(S.visible===!1)return;if(S.layers.test(F.layers)){if(S.isGroup)X=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(F);else if(S.isLight)M.pushLight(S),S.castShadow&&M.pushShadow(S);else if(S.isSprite){let wt=F.isArrayCamera?Ee:Wt;if(!S.frustumCulled||S.intersectsFrustum(wt)){U&&le.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Xt);let mt=ot.update(S),yt=S.material;yt.visible&&T.push(S,mt,yt,X,le.z,null,F)}}else if(S.isMesh||S.isLine||S.isPoints){let wt=F.isArrayCamera?Ee:Wt;if(!S.frustumCulled||S.intersectsFrustum(wt)){let mt=ot.update(S),yt=S.material;if(U&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),le.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),le.copy(mt.boundingSphere.center)),le.applyMatrix4(S.matrixWorld).applyMatrix4(Xt)),Array.isArray(yt)){let Et=mt.groups;for(let zt=0,Kt=Et.length;zt<Kt;zt++){let Mt=Et[zt],Qt=yt[Mt.materialIndex];Qt&&Qt.visible&&T.push(S,mt,Qt,X,le.z,Mt,F)}}else yt.visible&&T.push(S,mt,yt,X,le.z,null,F)}}}let vt=S.children;for(let wt=0,mt=vt.length;wt<mt;wt++)dc(vt[wt],F,X,U)}function cu(S,F,X,U){let{opaque:H,transmissive:vt,transparent:wt}=S;M.setupLightsView(X),we===!0&&K.setGlobalState(R.clippingPlanes,X),U&&at.viewport(Y.copy(U)),H.length>0&&Aa(H,F,X),vt.length>0&&Aa(vt,F,X),wt.length>0&&Aa(wt,F,X),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function hu(S,F,X,U){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[U.id]===void 0){let Mt=ne.has("EXT_color_buffer_half_float")||ne.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[U.id]=new oi(1,1,{generateMipmaps:!0,type:Mt?Vi:pi,minFilter:Sn,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let vt=M.state.transmissionRenderTarget[U.id],wt=U.viewport||Y;vt.setSize(wt.z*R.transmissionResolutionScale,wt.w*R.transmissionResolutionScale);let mt=R.getRenderTarget(),yt=R.getActiveCubeFace(),Et=R.getActiveMipmapLevel();R.setRenderTarget(vt),R.getClearColor(W),dt=R.getClearAlpha(),dt<1&&R.setClearColor(16777215,.5),R.clear(),ae&&D.render(X);let zt=R.toneMapping;R.toneMapping=nn;let Kt=U.viewport;if(U.viewport!==void 0&&(U.viewport=void 0),M.setupLightsView(U),we===!0&&K.setGlobalState(R.clippingPlanes,U),Aa(S,X,U),Pt.updateMultisampleRenderTarget(vt),Pt.updateRenderTargetMipmap(vt),ne.has("WEBGL_multisampled_render_to_texture")===!1){let Mt=!1;for(let Qt=0,Ie=F.length;Qt<Ie;Qt++){let ve=F[Qt],{object:me,geometry:Ze,material:Tt,group:si}=ve;if(Tt.side===Re&&me.layers.test(U.layers)){let oe=Tt.side;Tt.side=Je,Tt.needsUpdate=!0,uu(me,X,U,Ze,Tt,si),Tt.side=oe,Tt.needsUpdate=!0,Mt=!0}}Mt===!0&&(Pt.updateMultisampleRenderTarget(vt),Pt.updateRenderTargetMipmap(vt))}R.setRenderTarget(mt,yt,Et),R.setClearColor(W,dt),Kt!==void 0&&(U.viewport=Kt),R.toneMapping=zt}function Aa(S,F,X){let U=F.isScene===!0?F.overrideMaterial:null;for(let H=0,vt=S.length;H<vt;H++){let wt=S[H],{object:mt,geometry:yt,group:Et}=wt,zt=wt.material;zt.allowOverride===!0&&U!==null&&(zt=U),mt.layers.test(X.layers)&&uu(mt,F,X,yt,zt,Et)}}function uu(S,F,X,U,H,vt){k!==null&&H.isNodeMaterial&&k.setObject(S,H),S.onBeforeRender(R,F,X,U,H,vt),S.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),H.onBeforeRender(R,F,X,U,S,vt),H.transparent===!0&&H.side===Re&&H.forceSinglePass===!1?(H.side=Je,H.needsUpdate=!0,R.renderBufferDirect(X,F,U,H,S,vt),H.side=en,H.needsUpdate=!0,R.renderBufferDirect(X,F,U,H,S,vt),H.side=Re):R.renderBufferDirect(X,F,U,H,S,vt),S.onAfterRender(R,F,X,U,H,vt)}function du(S){let F=0;for(let X of S)X.texture!==null&&F++;return F}function or(S,F,X){F.isScene!==!0&&(F=ie);let U=At.get(S),H=M.state.lights,vt=M.state.shadowsArray,wt=H.state.version,mt=et.getParameters(S,H.state,vt,F,X,M.state.lightProbeGridArray),yt=et.getProgramCacheKey(mt),Et=U.programs;U.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?F.environment:null,U.fog=F.fog;let zt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;U.envMap=E.get(S.envMap||U.environment,zt),U.envMapRotation=U.environment!==null&&S.envMap===null?F.environmentRotation:S.envMapRotation,Et===void 0&&(S.addEventListener("dispose",ue),Et=new Map,U.programs=Et,U.programVariants=new Map);let Kt=Et.get(yt);if(Kt!==void 0){if(U.currentProgram===Kt&&U.lightsStateVersion===wt)return pu(S,mt),Kt}else mt.uniforms=et.getUniforms(S),k!==null&&S.isNodeMaterial&&k.build(S,X,mt),S.onBeforeCompile(mt,R),Kt=et.acquireProgram(mt,yt),Et.set(yt,Kt),U.uniforms=mt.uniforms;let Mt=U.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Mt.clippingPlanes=K.uniform),pu(S,mt),U.needsLights=mp(S),U.lightsStateVersion=wt,U.needsLights&&(Mt.ambientLightColor.value=H.state.ambient,Mt.lightProbe.value=H.state.probe,Mt.sunLights.value=H.state.sun,Mt.sunLightShadows.value=H.state.sunShadow,Mt.directionalLights.value=H.state.directional,Mt.directionalLightShadows.value=H.state.directionalShadow,Mt.spotLights.value=H.state.spot,Mt.spotLightShadows.value=H.state.spotShadow,Mt.rectAreaLights.value=H.state.rectArea,Mt.ltc_1.value=H.state.rectAreaLTC1,Mt.ltc_2.value=H.state.rectAreaLTC2,Mt.pointLights.value=H.state.point,Mt.pointLightShadows.value=H.state.pointShadow,Mt.hemisphereLights.value=H.state.hemi,Mt.sunShadowMatrix.value=H.state.sunShadowMatrix,Mt.sunShadowCascade.value=H.state.sunShadowCascade,Mt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Mt.spotLightMatrix.value=H.state.spotLightMatrix,Mt.spotLightMap.value=H.state.spotLightMap,Mt.pointShadowMatrix.value=H.state.pointShadowMatrix),U.numLightProbeGrids=du(M.state.lightProbeGridArray),U.currentProgram=Kt,U.uniformsList=null,Kt}function dp(S,F,X,U,H){let vt=At.get(S),wt=vt.currentProgram.id+","+U+","+H,mt=vt.programVariants.get(wt);return mt===void 0?(mt=or(S,F,X),vt.programVariants.set(wt,mt)):(vt.currentProgram=mt,vt.uniformsList=null,vt.outputColorSpace=U,vt.toneMapping=H),mt}function fu(S){if(S.uniformsList===null){let F=S.currentProgram.getUniforms();S.uniformsList=qs.seqWithValue(F.seq,S.uniforms)}return S.uniformsList}function pu(S,F){let X=At.get(S);X.outputColorSpace=F.outputColorSpace,X.batching=F.batching,X.batchingColor=F.batchingColor,X.instancing=F.instancing,X.instancingColor=F.instancingColor,X.instancingMorph=F.instancingMorph,X.skinning=F.skinning,X.morphTargets=F.morphTargets,X.morphNormals=F.morphNormals,X.morphColors=F.morphColors,X.morphTargetsCount=F.morphTargetsCount,X.numClippingPlanes=F.numClippingPlanes,X.numIntersection=F.numClipIntersection,X.vertexAlphas=F.vertexAlphas,X.vertexTangents=F.vertexTangents,X.toneMapping=F.toneMapping}function fp(S,F,X,U,H){F.isScene!==!0&&(F=ie),Pt.resetTextureUnits();let vt=F.fog,wt=U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial?F.environment:null,mt=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:te.workingColorSpace,yt=U.isMeshStandardMaterial||U.isMeshLambertMaterial&&!U.envMap||U.isMeshPhongMaterial&&!U.envMap,Et=E.get(U.envMap||wt,yt),zt=U.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Kt=!!X.attributes.tangent&&(!!U.normalMap||U.anisotropy>0),Mt=!!X.morphAttributes.position,Qt=!!X.morphAttributes.normal,Ie=!!X.morphAttributes.color,ve=nn;U.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ve=R.toneMapping);let me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Ze=me!==void 0?me.length:0,Tt=At.get(U),si=M.state.lights;if(we===!0&&($e===!0||S!==tt)){let Se=S===tt&&U.id===G;K.setState(U,S,Se)}let oe=!1,Vn=!1;U.version===Tt.__version?Tt.needsLights&&Tt.lightsStateVersion!==si.state.version||H.isBatchedMesh&&Tt.batching===!1||!H.isBatchedMesh&&Tt.batching===!0||H.isBatchedMesh&&Tt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Tt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Tt.instancing===!1||!H.isInstancedMesh&&Tt.instancing===!0||H.isSkinnedMesh&&Tt.skinning===!1||!H.isSkinnedMesh&&Tt.skinning===!0||H.isInstancedMesh&&Tt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Tt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Tt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Tt.instancingMorph===!1&&H.morphTexture!==null||Tt.envMap!==Et||U.fog===!0&&Tt.fog!==vt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==K.numPlanes||Tt.numIntersection!==K.numIntersection)||Tt.vertexAlphas!==zt||Tt.vertexTangents!==Kt||Tt.morphTargets!==Mt||Tt.morphNormals!==Qt||Tt.morphColors!==Ie||Tt.morphTargetsCount!==Ze||Tt.numLightProbeGrids!==du(M.state.lightProbeGridArray)?oe=!0:(Tt.outputColorSpace!==mt||Tt.toneMapping!==ve)&&(Vn=!0):(oe=!0,Tt.__version=U.version);let Ye=Tt.currentProgram;(oe===!0||Vn===!0)&&(Ye=Vn===!0?dp(U,F,H,mt,ve):or(U,F,H),k&&U.isNodeMaterial&&k.onUpdateProgram(U,Ye,Tt));let Ea=!1,An=!1,$n=!1,se=Ye.getUniforms(),Ge=Tt.uniforms;if(at.useProgram(Ye.program)&&(Ea=!0,An=!0,$n=!0),U.id!==G&&(G=U.id,An=!0),Ea||tt!==S){at.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),se.setValue(B,"projectionMatrix",S.projectionMatrix),se.setValue(B,"viewMatrix",S.matrixWorldInverse);let Ne=se.map.cameraPosition;Ne!==void 0&&Ne.setValue(B,fe.setFromMatrixPosition(S.matrixWorld)),Yt.logarithmicDepthBuffer&&se.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(U.isMeshPhongMaterial||U.isMeshToonMaterial||U.isMeshLambertMaterial||U.isMeshBasicMaterial||U.isMeshStandardMaterial||U.isShaderMaterial)&&se.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,An=!0,$n=!0)}if(Tt.needsLights&&(si.state.sunShadowMap.length>0&&se.setValue(B,"sunShadowMap",si.state.sunShadowMap,Pt),si.state.directionalShadowMap.length>0&&se.setValue(B,"directionalShadowMap",si.state.directionalShadowMap,Pt),si.state.spotShadowMap.length>0&&se.setValue(B,"spotShadowMap",si.state.spotShadowMap,Pt),si.state.pointShadowMap.length>0&&se.setValue(B,"pointShadowMap",si.state.pointShadowMap,Pt)),H.isSkinnedMesh){se.setOptional(B,H,"bindMatrix"),se.setOptional(B,H,"bindMatrixInverse");let Se=H.skeleton;Se&&(Se.boneTexture===null&&Se.computeBoneTexture(),se.setValue(B,"boneTexture",Se.boneTexture,Pt))}H.isBatchedMesh&&(se.setOptional(B,H,"batchingTexture"),se.setValue(B,"batchingTexture",H._matricesTexture,Pt),se.setOptional(B,H,"batchingIdTexture"),se.setValue(B,"batchingIdTexture",H._indirectTexture,Pt),se.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&se.setValue(B,"batchingColorTexture",H._colorsTexture,Pt));let ki=X.morphAttributes;if((ki.position!==void 0||ki.normal!==void 0||ki.color!==void 0)&&Q.update(H,X,Ye),(An||Tt.receiveShadow!==H.receiveShadow)&&(Tt.receiveShadow=H.receiveShadow,se.setValue(B,"receiveShadow",H.receiveShadow)),(U.isMeshStandardMaterial||U.isMeshLambertMaterial||U.isMeshPhongMaterial)&&U.envMap===null&&F.environment!==null&&(Ge.envMapIntensity.value=F.environmentIntensity),Ge.dfgLUT!==void 0&&(Ge.dfgLUT.value=Jx()),An){if(se.setValue(B,"toneMappingExposure",R.toneMappingExposure),Tt.needsLights&&pp(Ge,$n),vt&&U.fog===!0&&ht.refreshFogUniforms(Ge,vt),ht.refreshMaterialUniforms(Ge,U,q,J,M.state.transmissionRenderTarget[S.id]),Tt.needsLights&&Tt.numLightProbeGrids>0){let Se=y,Ne=0;for(let un of M.state.lightProbeGridArray)un.texture!==null&&(Se.textures[Ne]=un.texture,Se.min[Ne]=un.boundingBox.min,Se.max[Ne]=un.boundingBox.max,Se.resolution[Ne]=un.resolution,Ne++);for(let un in Se)Se[un].length=Ne;Ge.probesSH.value=Se.textures,Ge.probesMin.value=Se.min,Ge.probesMax.value=Se.max,Ge.probesResolution.value=Se.resolution}qs.upload(B,fu(Tt),Ge,Pt)}if(U.isShaderMaterial&&U.uniformsNeedUpdate===!0&&(qs.upload(B,fu(Tt),Ge,Pt),U.uniformsNeedUpdate=!1),U.isSpriteMaterial&&se.setValue(B,"center",H.center),se.setValue(B,"modelViewMatrix",H.modelViewMatrix),se.setValue(B,"normalMatrix",H.normalMatrix),se.setValue(B,"modelMatrix",H.matrixWorld),U.uniformsGroups!==void 0){let Se=U.uniformsGroups;for(let Ne=0,un=Se.length;Ne<un;Ne++){let gu=Se[Ne];Ct.update(gu,Ye),Ct.bind(gu,Ye)}}return Ye}function pp(S,F){S.ambientLightColor.needsUpdate=F,S.lightProbe.needsUpdate=F,S.sunLights.needsUpdate=F,S.sunLightShadows.needsUpdate=F,S.directionalLights.needsUpdate=F,S.directionalLightShadows.needsUpdate=F,S.pointLights.needsUpdate=F,S.pointLightShadows.needsUpdate=F,S.spotLights.needsUpdate=F,S.spotLightShadows.needsUpdate=F,S.rectAreaLights.needsUpdate=F,S.hemisphereLights.needsUpdate=F}function mp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(S,F,X){let U=At.get(S);U.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,U.__autoAllocateDepthBuffer===!1&&(U.__useRenderToTexture=!1),At.get(S.texture).__webglTexture=F,At.get(S.depthTexture).__webglTexture=U.__autoAllocateDepthBuffer?void 0:X,U.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,F){let X=At.get(S);X.__webglFramebuffer=F,X.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(S,F=0,X=0){nt=S,V=F,$=X;let U=null,H=!1,vt=!1;if(S){let mt=At.get(S);if(mt.__useDefaultFramebuffer!==void 0){at.bindFramebuffer(B.FRAMEBUFFER,mt.__webglFramebuffer),Y.copy(S.viewport),it.copy(S.scissor),Dt=S.scissorTest,at.viewport(Y),at.scissor(it),at.setScissorTest(Dt),G=-1;return}else if(mt.__webglFramebuffer===void 0)Pt.setupRenderTarget(S);else if(mt.__hasExternalTextures)Pt.rebindTextures(S,At.get(S.texture).__webglTexture,At.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let zt=S.depthTexture;if(mt.__boundDepthTexture!==zt){if(zt!==null&&At.has(zt)&&(S.width!==zt.image.width||S.height!==zt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Pt.setupDepthRenderbuffer(S)}}let yt=S.texture;(yt.isData3DTexture||yt.isDataArrayTexture||yt.isCompressedArrayTexture)&&(vt=!0);let Et=At.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Et[F])?U=Et[F][X]:U=Et[F],H=!0):S.samples>0&&Pt.useMultisampledRTT(S)===!1?U=At.get(S).__webglMultisampledFramebuffer:Array.isArray(Et)?U=Et[X]:U=Et,Y.copy(S.viewport),it.copy(S.scissor),Dt=S.scissorTest}else Y.copy(st).multiplyScalar(q).floor(),it.copy(ee).multiplyScalar(q).floor(),Dt=re;if(X!==0&&(U=O),at.bindFramebuffer(B.FRAMEBUFFER,U)&&at.drawBuffers(S,U),at.viewport(Y),at.scissor(it),at.setScissorTest(Dt),H){let mt=At.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+F,mt.__webglTexture,X)}else if(vt){let mt=F;for(let yt=0;yt<S.textures.length;yt++){let Et=At.get(S.textures[yt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+yt,Et.__webglTexture,X,mt)}}else if(S!==null&&X!==0){let mt=At.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,mt.__webglTexture,X)}G=-1};function mu(S){let F=At.get(S);return(F.__readFormat!==S.format||F.__readType!==S.type)&&(F.__readFormat=S.format,F.__readType=S.type,F.__formatReadable=Yt.textureFormatReadable(S.format),F.__typeReadable=Yt.textureTypeReadable(S.type)),F}this.readRenderTargetPixels=function(S,F,X,U,H,vt,wt,mt=0){if(!(S&&S.isWebGLRenderTarget)){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt],Array.isArray(yt)&&(yt=yt[0])),yt){at.bindFramebuffer(B.FRAMEBUFFER,yt);try{let Et=S.textures[mt],zt=Et.format,Kt=Et.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let Mt=mu(Et);if(Mt.__formatReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Mt.__typeReadable===!1){Ft("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=S.width-U&&X>=0&&X<=S.height-H&&B.readPixels(F,X,U,H,ct.convert(zt),ct.convert(Kt),vt)}finally{let Et=nt!==null?At.get(nt).__webglFramebuffer:null;at.bindFramebuffer(B.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(S,F,X,U,H,vt,wt,mt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=At.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&wt!==void 0&&(yt=yt[wt],Array.isArray(yt)&&(yt=yt[0])),yt)if(F>=0&&F<=S.width-U&&X>=0&&X<=S.height-H){at.bindFramebuffer(B.FRAMEBUFFER,yt);let Et=S.textures[mt],zt=Et.format,Kt=Et.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+mt);let Mt=mu(Et);if(Mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.bufferData(B.PIXEL_PACK_BUFFER,vt.byteLength,B.STREAM_READ),B.readPixels(F,X,U,H,ct.convert(zt),ct.convert(Kt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let Ie=nt!==null?At.get(nt).__webglFramebuffer:null;at.bindFramebuffer(B.FRAMEBUFFER,Ie);let ve=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Fd(B,ve,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Qt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,vt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Qt),B.deleteSync(ve),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,F=null,X=0){let U=Math.pow(2,-X),H=Math.floor(S.image.width*U),vt=Math.floor(S.image.height*U),wt=F!==null?F.x:0,mt=F!==null?F.y:0;Pt.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,wt,mt,H,vt),at.unbindTexture()},this.copyTextureToTexture=function(S,F,X=null,U=null,H=0,vt=0){let wt,mt,yt,Et,zt,Kt,Mt,Qt,Ie,ve=S.isCompressedTexture?S.mipmaps[vt]:S.image;if(X!==null)wt=X.max.x-X.min.x,mt=X.max.y-X.min.y,yt=X.isBox3?X.max.z-X.min.z:1,Et=X.min.x,zt=X.min.y,Kt=X.isBox3?X.min.z:0;else{let se=Math.pow(2,-H);wt=Math.floor(ve.width*se),mt=Math.floor(ve.height*se),S.isDataArrayTexture?yt=ve.depth:S.isData3DTexture?yt=Math.floor(ve.depth*se):yt=1,Et=0,zt=0,Kt=0}U!==null?(Mt=U.x,Qt=U.y,Ie=U.z):(Mt=0,Qt=0,Ie=0);let me=ct.convert(F.format),Ze=ct.convert(F.type),Tt;F.isData3DTexture?(Pt.setTexture3D(F,0),Tt=B.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Pt.setTexture2DArray(F,0),Tt=B.TEXTURE_2D_ARRAY):(Pt.setTexture2D(F,0),Tt=B.TEXTURE_2D),at.activeTexture(B.TEXTURE0),at.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,F.flipY),at.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),at.pixelStorei(B.UNPACK_ALIGNMENT,F.unpackAlignment);let si=at.getParameter(B.UNPACK_ROW_LENGTH),oe=at.getParameter(B.UNPACK_IMAGE_HEIGHT),Vn=at.getParameter(B.UNPACK_SKIP_PIXELS),Ye=at.getParameter(B.UNPACK_SKIP_ROWS),Ea=at.getParameter(B.UNPACK_SKIP_IMAGES);at.pixelStorei(B.UNPACK_ROW_LENGTH,ve.width),at.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ve.height),at.pixelStorei(B.UNPACK_SKIP_PIXELS,Et),at.pixelStorei(B.UNPACK_SKIP_ROWS,zt),at.pixelStorei(B.UNPACK_SKIP_IMAGES,Kt);let An=S.isDataArrayTexture||S.isData3DTexture,$n=F.isDataArrayTexture||F.isData3DTexture;if(S.isDepthTexture){let se=At.get(S),Ge=At.get(F),ki=At.get(se.__renderTarget),Se=At.get(Ge.__renderTarget);at.bindFramebuffer(B.READ_FRAMEBUFFER,ki.__webglFramebuffer),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ne=0;Ne<yt;Ne++)An&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,At.get(S).__webglTexture,H,Kt+Ne),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,At.get(F).__webglTexture,vt,Ie+Ne)),B.blitFramebuffer(Et,zt,Et+wt,zt+mt,Mt,Qt,Mt+wt,Qt+mt,B.DEPTH_BUFFER_BIT,B.NEAREST);at.bindFramebuffer(B.READ_FRAMEBUFFER,null),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||S.isRenderTargetTexture||At.has(S)){let se=At.get(S),Ge=At.get(F);at.bindFramebuffer(B.READ_FRAMEBUFFER,C),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,z);for(let ki=0;ki<yt;ki++)An?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,se.__webglTexture,H,Kt+ki):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,se.__webglTexture,H),$n?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ge.__webglTexture,vt,Ie+ki):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ge.__webglTexture,vt),H!==0?B.blitFramebuffer(Et,zt,Et+wt,zt+mt,Mt,Qt,Mt+wt,Qt+mt,B.COLOR_BUFFER_BIT,B.NEAREST):$n?B.copyTexSubImage3D(Tt,vt,Mt,Qt,Ie+ki,Et,zt,wt,mt):B.copyTexSubImage2D(Tt,vt,Mt,Qt,Et,zt,wt,mt);at.bindFramebuffer(B.READ_FRAMEBUFFER,null),at.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else $n?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(Tt,vt,Mt,Qt,Ie,wt,mt,yt,me,Ze,ve.data):F.isCompressedArrayTexture?B.compressedTexSubImage3D(Tt,vt,Mt,Qt,Ie,wt,mt,yt,me,ve.data):B.texSubImage3D(Tt,vt,Mt,Qt,Ie,wt,mt,yt,me,Ze,ve):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,vt,Mt,Qt,wt,mt,me,Ze,ve.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,vt,Mt,Qt,ve.width,ve.height,me,ve.data):B.texSubImage2D(B.TEXTURE_2D,vt,Mt,Qt,wt,mt,me,Ze,ve);at.pixelStorei(B.UNPACK_ROW_LENGTH,si),at.pixelStorei(B.UNPACK_IMAGE_HEIGHT,oe),at.pixelStorei(B.UNPACK_SKIP_PIXELS,Vn),at.pixelStorei(B.UNPACK_SKIP_ROWS,Ye),at.pixelStorei(B.UNPACK_SKIP_IMAGES,Ea),vt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&B.generateMipmap(Tt),at.unbindTexture()},this.initRenderTarget=function(S){At.get(S).__webglFramebuffer===void 0&&Pt.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Pt.setTextureCube(S,0):S.isData3DTexture?Pt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Pt.setTexture2DArray(S,0):Pt.setTexture2D(S,0),at.unbindTexture()},this.resetState=function(){V=0,$=0,nt=null,at.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var ua=new P;function Li(s,t,e,i,n,r){let a=2*Math.PI*n/4,o=Math.max(r-2*n,0),c=Math.PI/4;ua.copy(t),ua[i]=0,ua.normalize();let l=.5*a/(a+o),h=1-ua.angleTo(s)/c;return Math.sign(ua[e])===1?h*l:o/(a+o)+l+l*(1-h)}var Hl=class s extends Xe{constructor(t=1,e=1,i=1,n=2,r=.1){let a=n*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:n,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new P,l=new P,h=new P(t,e,i).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,v=new P,g=.5/a;for(let m=0,_=0;m<u.length;m+=3,_+=2)switch(c.fromArray(u,m),l.copy(c),l.x-=Math.sign(l.x)*g,l.y-=Math.sign(l.y)*g,l.z-=Math.sign(l.z)*g,l.normalize(),u[m+0]=h.x*Math.sign(c.x)+l.x*r,u[m+1]=h.y*Math.sign(c.y)+l.y*r,u[m+2]=h.z*Math.sign(c.z)+l.z*r,d[m+0]=l.x,d[m+1]=l.y,d[m+2]=l.z,Math.floor(m/p)){case 0:v.set(1,0,0),f[_+0]=Li(v,l,"z","y",r,i),f[_+1]=1-Li(v,l,"y","z",r,e);break;case 1:v.set(-1,0,0),f[_+0]=1-Li(v,l,"z","y",r,i),f[_+1]=1-Li(v,l,"y","z",r,e);break;case 2:v.set(0,1,0),f[_+0]=1-Li(v,l,"x","z",r,t),f[_+1]=Li(v,l,"z","x",r,i);break;case 3:v.set(0,-1,0),f[_+0]=1-Li(v,l,"x","z",r,t),f[_+1]=1-Li(v,l,"z","x",r,i);break;case 4:v.set(0,0,1),f[_+0]=1-Li(v,l,"x","y",r,t),f[_+1]=1-Li(v,l,"y","x",r,e);break;case 5:v.set(0,0,-1),f[_+0]=Li(v,l,"x","y",r,t),f[_+1]=1-Li(v,l,"y","x",r,e);break}}static fromJSON(t){return new s(t.width,t.height,t.depth,t.segments,t.radius)}};var Ce=Math.PI*2,Bt=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),Ht=(s,t,e)=>s+(t-s)*e,Uh=s=>(s=Bt(s),s*s*(3-2*s)),Vt=(s,t,e)=>Uh((e-s)/(t-s)),Wi=(s,t,e,i)=>Ht(s,t,1-Math.exp(-e*i)),ss=s=>Math.atan2(Math.sin(s),Math.cos(s)),Si=(s,t)=>Math.atan2(-s,-t),Ks=(s,t,e)=>s+ss(t-s)*e,li=(s,t)=>Math.hypot(s.x-t.x,s.z-t.z);function Fe(s=15151){return()=>(s=Math.imul(s,1664525)+1013904223>>>0,s/4294967296)}function Bi(s){if(!Number.isFinite(s)||s<0)return"\u2014";let t=Math.floor(s*100+1e-5);return[Math.floor(t/6e3),Math.floor(t/100)%60].map(e=>("0"+e).slice(-2)).join(":")+"."+("0"+t%100).slice(-2)}var mi=s=>Math.floor(s).toLocaleString("es-ES");function Vl(s,t,e,i,n=null,r={}){let a={...e,yaw:Si(i[0].x-e.x,i[0].z-e.z)},o=0,c=i.map((h,u)=>{let d=i[u-1]||e,f=i[u+1],p=Si(h.x-d.x,h.z-d.z),v=f?Si(f.x-h.x,f.z-h.z):p;return o+=li(h,d),{...h,yaw:p,exit:v}}),l=Math.max(5,Math.round(o/8.35+i.length*.45));return{name:s,difficulty:t,distance:Math.round(o),spawn:a,gates:c,times:n||[l,Math.ceil(l*1.35),Math.ceil(l*1.85)],...r}}var Zx=[["El puente rojo","Andamios",[11,17,28],[[-36,25,2.1,5.6,8.2],[-36,13,3.2,4.4,8.7],[-36,1.3,4.65,4.35,7.2],[-36,-11,5.3,2.4,7.7],[-36,-23.8,6,5.5,8.2],[-36,-34.5,7.15,5,4.5],[-47.8,-34.5,8.05,9.2,3.36],[-61.8,-34.5,8.8,10.7,1.88],[-76,-34.5,9.7,8.4,5.35]]],["Jardines del aire","Terrazas",[14,22,32],[[84,26,2.3,6,8.6],[84,13,3.4,5.4,9],[84,-.3,4.5,5.6,9.35],[84,-14.5,5.5,5.6,10.2],[84,-29,6.6,5.5,9.6],[84,-42.9,7.9,4.9,9.3],[84,-56,8.65,4.6,8.35],[84,-69.4,9.5,5.3,9.1],[84,-83,10.45,7.3,9],[71.5,-83,11.75,8.3,4.8],[58.5,-83,12.6,8.4,7.2]]],["Frecuencia","Antenas",[16,25,39],[[-12,-95,3.1,4.7,8],[-12,-108,4.3,4.6,8.2],[-12,-121,5.3,3.7,8.5],[-12,-134.5,6.55,4,9.8],[-12,-148,7.25,2.2,8.1],[-12,-161.6,8,2.5,8.9],[-12,-175.6,9.2,4.7,9.1],[-12,-189.2,10.4,6.2,9.5],[.55,-189.2,11.5,9.3,4.3],[14.5,-189.2,12.45,9.2,2.95],[28.3,-189.2,13.2,8.6,4],[42,-189.2,14.45,10,6.2]]]];function Mf(s,t,e,i){return Zx.map(([n,r,a,o],c)=>{let l=o.map(([u,d,f,p,v],g)=>{let m=s.reduce((T,M)=>li(M,{x:u,z:d})<li(T,{x:u,z:d})?M:T),_=o[g+1],A=_?Si(_[0]-u,_[1]-d):0,y=t("deck",u,d,p,v,f,f-.34,m.roof,{route:c,order:g,terminal:!_});if(_){let T=(Math.abs(_[0]-u)>1?p:v)*.5-.54;e.push({x:u-Math.sin(A)*T,y:f,z:d-Math.cos(A)*T,kind:"launch",yaw:A,w:Math.min((Math.abs(_[0]-u)>1?v:p)*.81,3.65)})}else e.push({x:u,z:d,y:f,kind:"emblem",yaw:0});return(g===0||!_)&&i.push({type:"flag",x:u-p*.5+.35,z:d+v*.5-.4,y:f,roof:m.roof}),{x:u,z:d,y:f,roof:m.roof,deck:y.id,width:Math.min(p,v)}}),h={...l[0]};return Vl(n,r,h,l.slice(1),a,{high:!0,route:c})})}function Tf(s,t,e,i){let r=[],a=[];for(let[l,[h,u,d,f]]of[[-45.6,7.55,9.6,1],[-63,8,10,2],[-89.5,8.45,10,2],[-115.9,8.95,12,0]].entries()){let p=s.reduce((g,m)=>li(g,{x:-60,z:h})<li(m,{x:-60,z:h})?g:m).roof,v=t("deck",-60,h,5,d,u,u-.34,p,{route:3,order:l,terminal:!f});if(a.push(v),(!l||!f)&&i.push({type:"flag",x:-60-2.19,y:u,z:h+d*.5-.46,roof:p}),!f){e.push({x:-60,z:h,y:u,kind:"emblem",yaw:0});continue}e.push({x:-60,z:v.n+.85,y:u,kind:"launch",yaw:0,w:3.94});for(let g=0;g<f;g++){let m=v.n-3.15-g*8.5,_=u+3.28,A={id:r.length,x:-60,z:m,y:_,roof:p,half:2.12,stage:l,next:g<f-1,prev:g>0};r.push(A);for(let y of[-1,1])t("upright",-60+y*A.half,m,.172,.172,_+.19,u-.9,p,{dir:y,entry:g===0})}}let{y:o,z:c}=a[0];return{name:"Patio de barras",bars:r,platforms:a,spawn:{x:-60,y:o,z:c,yaw:0}}}function rs(s,t,e=0){if(!Array.isArray(t)||t.length<2||t.length>25)return null;let i=t.map(r=>{let a=s.roofs[r];if(!a)return null;for(let[o,c]of[[0,0],[0,2],[0,-2],[2,0],[-2,0],[1,3],[-1,-3],[0,4],[-3,0]]){let l=a.x+o,h=a.z+c;if(s.ground(l,h,a.y+2.25,.87)===a)return{x:l,y:a.y,z:h,roof:r}}return{x:a.x,y:a.y,z:a.z,roof:r}});if(i.some((r,a)=>!r||a>0&&r.roof===i[a-1].roof))return null;let n=i[0];return Vl("Mi l\xEDnea "+(e+1),"Personal",n,i.slice(1),null,{custom:!0,slot:e,path:[...t]})}var as=["Las Fundiciones","La D\xE1rsena","Distrito Norte","Mirador del Este"],ye=-36,da=(s,t)=>s<-35?0:s>35?3:t<-87?2:1,Xi=(s,t,e,i=0)=>t>=s.l-i&&t<=s.r+i&&e>=s.n-i&&e<=s.s+i,zh=(s,t,e)=>Math.min(t-s.l,s.r-t,e-s.n,s.s-e),Yx=[[0,1,0,-1,-1,0,1],[-1,0,1,0,0,1,2],[0,-1,0,-.6,1,2,1],[1,1,2,0,2,4,3],[2,2,1,1,1,3,5],[1,0,2,0,2,4,4],[2,2,3,1,3,5,6],[4,3,3,2,2,4,5],[5,4,2,3,3,5,6],[4,3,2,2,4,6,7]];function Af(){let s=Fe(847),t=[],e=[],i=new Map,n=[],r=[],a=[],o=(y,T)=>y+":"+T,c=new Map;function l(y,T,M,x,w,I,R,L,k={}){let O={id:e.length,type:y,x:T,z:M,w:x,d:w,y:I,base:R,l:T-x*.5,r:T+x*.5,n:M-w*.5,s:M+w*.5,roof:L,...k};e.push(O);for(let C=Math.floor((O.l-1)/12);C<=Math.floor((O.r+1)/12);C++)for(let z=Math.floor((O.n-1)/12);z<=Math.floor((O.s+1)/12);z++){let V=C*1e3+z;i.has(V)||i.set(V,[]),i.get(V).push(O)}return O}let h=[];function u(y,T){return i.get(Math.floor(y/12)*1e3+Math.floor(T/12))||h}function d(y,T,M=100,x=0){let w=null;for(let I of u(y,T))I.y<=M&&(!w||I.y>w.y)&&Xi(I,y,T,x)&&(w=I);return w}let f=(y,T)=>c.get(o(y,T));for(let y=-1;y<9;y++)for(let T=-3;T<=3;T++){let M=T===0,x=t.length,w=T*24+(M?0:(s()-.5)*1.6),I=-y*24+(M?0:(s()-.5)*1.3),R=M?20:17.2+s()*4.1,L=M?20:17.2+s()*4,k=Yx[y+1][T+3],O=da(w,I),C=l("roof",w,I,R,L,k,ye,x,{area:O,c:T,j:y,style:[["loft","loft","flats"],["flats","loft","loft"],["glass","flats","glass"],["flats","glass","flats"]][O][(y+4+T)%3]});t.push(C),c.set(o(T,y),C)}for(let y of t){let{c:T,j:M,x,z:w,w:I,d:R,y:L,roof:k}=y,O=(rt,J,q,bt,Ut,st,ee={})=>l(rt,x+J,w+q,bt,Ut,L+st,L,k,ee),C=(rt,J,q,bt=!0)=>O("rail",rt,J,bt?q:.13,bt?.13:q,1.05,{vault:!0}),z=(rt,J,q,bt,Ut,st={})=>O("wall",rt,J,q,bt,Ut,{vault:Ut<=1.28,...st}),V=(rt,J,q=1)=>O("hvac",rt,J,q===1?2.45:1.55,q===1?1.55:2.45,1.33),$=(rt,J,q=4.8,bt=4.1,Ut=3.1,st={})=>O("hut",rt,J,q,bt,Ut,st),nt=(rt,J,q,bt)=>O("duct",rt,J,q,bt,.72,{vault:!0}),G=(rt,J)=>O("tank",rt,J,2.95,2.95,4.7),tt=(rt,J,q,bt)=>O("garden",rt,J,q,bt,.63),Y=(rt,J,q=0,bt="launch",Ut=L)=>n.push({x:x+rt,z:w+J,yaw:q,y:Ut,kind:bt}),it=(rt,J,q,bt=L,Ut={})=>a.push({type:rt,x:x+J,z:w+q,y:bt,roof:k,...Ut}),Dt=(rt,J,q)=>O("beam",rt,J,q,.48,1.13),W=(T+M+30)%2?1:-1,dt=(M+1)*7+T+3;if(T===0)M===0?(C(0,-5.85,7.9),$(-7.35,-1.7,4.55,7.3,3.55,{mural:!0}),V(-6,3.9),V(-8.6,3.9),z(6.7,-2.5,.42,8,2.85,{run:!0}),nt(7.7,5.1,3.8,1.2),tt(8.7,-7.95,1.7,3.05),it("flag",4.5,-8.6),it("flag",-4.5,-8.6),Y(0,-3.15,0,"arrows"),Y(0,7,0,"emblem"),it("vents",-7.5,-2.7,L+3.55),it("drums",8,2.9)):M===1?(z(-5.4,-1,1,8,1.05),z(5.2,.5,.5,8,2.85,{run:!0}),V(7.5,-5.6),G(-7.65,-6.8),nt(7.5,6.6,3,1.4),Y(0,6.3,0,"arrows"),it("solar",-7.4,4)):M===2?(C(0,2.45,9),V(-7.5,-7),V(-7.5,-4),$(7.25,-3.7,4.6,9,3.2,{mural:!0}),it("dish",7.4,-4.8,L+3.2),Y(0,5.2,0,"arrows"),Y(0,-5.6,0,"arrows"),it("flag",-4.65,-8.6)):M===3?(z(0,-2,7.5,.8,1.14),G(7.7,6.7),V(-7.5,2,-1),C(6.9,-4.8,4.3),it("vents",-7.2,-6.2)):M===4?(z(-2.95,0,.65,13.4,3.29,{run:!0}),z(2.95,0,.65,13.4,3.29,{run:!0}),V(-6.7,-6.8),tt(7.1,1.5,3.3,7),it("flag",4,-8.3),Y(0,4.4,0,"arrows")):M===5?(O("cargo",-6.8,-1,2.6,11.8,2.55,{color:1}),z(0,1.5,6.6,.65,2.4),nt(6,-6,5.6,1.4),V(6.2,5.5),Y(0,4.2,0,"arrows"),it("drums",-4.25,-5)):M===6?(C(0,-4.5,8.5),tt(-7,-3,3.25,8),$(7.1,3,5,6,3.45),V(7.2,-4.1),it("mast",7.2,4.2,L+3.45),Y(0,1,0,"emblem")):M===7?($(-7.3,3.4,4,8,2.9,{mural:!0}),V(-6,-3.4),Dt(6,5,6),C(6.5,-5,5),it("flag",-3.1,0),it("flag",3.1,0),Y(0,0,0,"emblem")):(V(-7,-6),V(7,-6),G(-7,6),it("mast",7.2,6),Y(0,0,0,"emblem"));else{let rt=(dt*3+Math.abs(T)*5+Math.floor((M+2)*.5))%8,J=I*.5-2.85,q=R*.5-2.9;switch(rt){case 0:$(-J*W,3.2,4.55,7.2,2.95,{mural:!0}),it("dish",-J*W,4,L+2.95),V(J*W,-q),V(J*W,-q+2.25),C(0,-4.1,6.5);break;case 1:O("cargo",J*W,-.4,2.45,12.25,2.6,{color:dt%3}),z(-4*W,2,.48,8.6,3.2,{run:!0}),nt(-J*W,-q,3.5,1.4),it("drums",J*W,7.15);break;case 2:tt(J*W,1,3.8,9.1),V(-J*W,-q),V(-J*W,q),z(-3.95*W,0,.57,6,1.1),it("flag",J*W,-q);break;case 3:G(J,-q),G(J,q),V(-J,q,-1),C(-4.3,-1,7,!1),Dt(-3.6,-q,7);break;case 4:$(-J,0,4.4,11.4,3.45,{mural:!0}),it("mast",-J,-2,L+3.45),V(J,2,-1),V(J,-1,-1),C(.5,4.25,6.2);break;case 5:z(3.75,-.4,.4,11.9,3.15,{run:!0}),z(-3.75,.4,.4,11.9,3.15,{run:!0}),V(-J,-q,-1),it("vents",J,4.3);break;case 6:V(-J,3.4,-1),it("solar",J,-3),z(0,-4,7,.7,1.2),G(-J,-q),nt(4.6,q,5.5,1.5);break;case 7:$(J*W,-q,4.7,5.2,2.7),it("vents",J*W,-q,L+2.7),tt(-J*W,q,3.5,3.7),z(-J*W,-.3,3,1.3,1.9),C(4*W,2,7.2,!1);break}}M<8&&Y(0,-R*.5+.7),T<3&&(M%2===0||T!==0)&&Y(I*.5-.7,0,-Math.PI/2),T>-3&&T<=0&&Y(-I*.5+.7,0,Math.PI/2),T!==0&&M>-1&&dt%3!==0&&Y(0,R*.5-.7,Math.PI),(T===-3||T===3)&&C(Math.sign(T)*(I*.5-.22),0,R-1,!1),(M===8||M===-1)&&C(0,(M===8?-1:1)*(R*.5-.23),I-1.6);for(let rt of[-1,1])for(let J of[-1,1])s()<.73&&O("lip",rt*(I/2-2.15),J*(R/2-.16),4.3,.32,.24),s()<.62&&O("lip",rt*(I/2-.16),J*(R/2-2.3),.32,3.9,.24)}for(let y of a)if(["solar","drums","vents"].includes(y.type)){let[T,M,x]={solar:[3.35,3.8,1.05],drums:[1.2,.7,.95],vents:[1.6,1.1,1.2]}[y.type];l("prop",y.x,y.z,T,M,y.y+x,y.y,y.roof)}let p=[[-3,0,1],[-3,5,0],[-2,1,1],[-2,3,0],[-2,7,1],[-1,-1,1],[-1,4,0],[1,1,1],[1,3,1],[1,6,0],[2,4,1],[2,8,1],[3,6,0]];for(let[y,T,M]of p){let x=f(y,T),w=M?f(y+1,T):f(y,T+1),I=M?(x.r+w.l)*.5:x.x,R=M?x.z:(x.n+w.s)*.5,L=(y+T)%3===0,k=Math.max(x.y,w.y)+.08;l("bridge",I,R,M?w.l-x.r+.9:L?.68:2.1,M?L?.68:2.1:x.n-w.s+.9,k,k-.32,x.roof,{east:M,narrow:L})}let v=[[0,1],[0,3],[0,5],[0,7],[-1,0],[-2,0],[-3,1],[-2,2],[-1,3],[-3,4],[-1,5],[-2,6],[-3,7],[-1,8],[1,-1],[2,0],[3,1],[1,2],[2,3],[3,4],[1,5],[3,6],[1,7],[3,8]],g=["roof","wall","cargo","beam","cargo","beam","garden","hvac","cargo","beam","hvac","hut","beam","wall","duct","wall","hvac","wall","garden","wall","hvac","hut","wall","beam"];v.forEach(([y,T],M)=>{let x=f(y,T),w=e.find(k=>k.roof===x.roof&&k.type===g[M]),I=w?.x??x.x,R=M===0?x.z+4.25:w?.z??x.z,L=d(I,R);r.push({x:I,z:R,y:L.y+1.23,id:M,area:x.area})});let m={x:0,y:0,z:5.2,yaw:0},_=[["L\xEDnea de fuga","Iniciaci\xF3n",[21,28,40],[[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[0,7]]],["\xD3xido","Intermedio",[32,43,60],[[-1,0],[-2,0],[-2,1],[-2,2],[-3,2],[-3,3],[-3,4],[-2,4],[-1,4],[-1,5]]],["Luz de altura","Avanzado",[43,57,78],[[1,0],[1,1],[2,1],[2,2],[3,2],[3,3],[3,4],[2,4],[2,5],[1,5],[1,6],[1,7],[2,7],[3,7]]],["La gran vuelta","Experto",[90,115,155],[[0,1],[0,2],[-1,2],[-1,1],[-2,1],[-3,1],[-3,2],[-3,3],[-2,3],[-2,4],[-2,5],[-3,5],[-3,6],[-3,7],[-2,7],[-1,7],[-1,8],[0,8],[1,8],[2,8],[3,8],[3,7],[2,7],[2,6],[3,6],[3,5],[2,5],[2,4],[1,4],[0,4],[0,3],[0,2],[0,1],[0,0]]]].map(([y,T,M,x],w)=>{let I=x.map(([L,k])=>{let O=f(L,k);return{x:O.x,y:O.y,z:O.z,roof:O.roof}});return Vl(y,T,w===1?{x:3,y:0,z:6.25}:w===2?{x:-3,y:0,z:6.25}:m,I,M)});_.push(...Mf(t,l,n,a));let A=Tf(t,l,n,a);return{roofs:t,blocks:e,grid:i,near:u,ground:d,at:f,marks:n,pickups:r,decor:a,start:m,courses:_,park:A}}var Ae={back:{label:"Backflip",code:"Q",points:270,pitch:1},front:{label:"Frontflip",code:"E",points:250,pitch:-1},gainer:{label:"Gainer",code:"F",points:350,pitch:1},side:{label:"Sideflip",code:"X",points:300,roll:1},cork:{label:"Cork",code:"Z",points:430,pitch:1,twist:-1},twist:{label:"360\xB0",code:"V",points:190,twist:1},front2:{label:"Doble front",code:"1",points:510,pitch:-2},back2:{label:"Doble back",code:"2",points:530,pitch:2},twist2:{label:"720\xB0",code:"3",points:400,twist:2},butterfly:{label:"Butterfly",code:"4",points:390,twist:-1},misty:{label:"Misty",code:"5",points:470,pitch:-1,twist:1}},Ef={"back+back":["back2"],"front+front":["front2"],"twist+twist":["twist2"],"back+twist":["cork"],"front+twist":["misty"],"gainer+twist":["gainer","Gainer full",565,1],"side+twist":["side","Side full",545,1],"butterfly+twist":["butterfly","Butterfly doble",605,-1]},qx=120,Wl=1/qx,os=22.6,Rf=9.18,$l=.285,ci=[["Gato",180,"vault"],["Lateral",165,"speedvault"],["Dash",220,"dash"],["Reverso",260,"reverse"]],jx={x:0,z:0},fa=1.058;function Cf(s){return{...s,action:s.action&&{...s.action},contact:s.contact&&{...s.contact},chain:s.chain.slice()}}var Kx=()=>({vx:0,vy:0,vz:0,speed:0,lean:0,stride:0,step:0,grounded:!0,time:0,air:0,coyote:.12,buffer:0,queued:"",trick:"",trickT:0,trickDuration:0,spinSide:1,mode:"run",action:null,progress:0,land:0,impact:0,slideWait:0,rollWait:0,wall:null,wallTime:0,wallWait:0,lastWall:-1,wallLock:0,wallJumps:0,wallSide:0,launchY:0,peak:0,launchX:0,launchZ:0,launchBlock:null,fromVault:!1,contact:null,speedBoost:0,chain:[],struck:!1,fallBase:0,faceLock:0,link:null,transfer:-1,releasePitch:0}),Gl=class{constructor(t,e=()=>{}){this.city=t,this.emit=e,this.assist=!0,this.reset(t.start)}reset({x:t,y:e,z:i,yaw:n}){Object.assign(this,Kx(),{x:t,y:e,z:i,yaw:n||0}),this.ground=this.city.ground(t,i,e+.29,.04),this.y=this.ground?this.ground.y:e,this.grounded=!!this.ground,this.mode=this.grounded?"run":"air",this.fallBase=this.y,this.roof=this.ground?.roof??-1,this.launchBlock=this.ground}get floor(){return this.city.ground(this.x,this.z,this.y+.25)}get flight(){return!this.grounded&&!["vault","climb","hang","swing"].includes(this.mode)}get normalizedTrick(){return this.trick?Bt(this.trickT/this.trickDuration):0}get canTwist(){return this.canLink("twist")}canLink(t){return!!(Ef[this.trick+"+"+t]&&!this.link&&this.trickT>=.04&&this.normalizedTrick<=.46&&this.trickDuration-this.trickT>=.34)}saveMotion(){let{city:t,emit:e,assist:i,...n}=this;return Cf(n)}restoreMotion(t){Object.assign(this,Cf(t))}event(t,e={}){this.emit({type:t,...e})}score(t,e,i){this.event("score",{name:t,points:e,key:i})}obstacle(t,e,i=1.6){if(Math.hypot(t,e)<.5)return null;let n=null;for(let r of this.city.near(this.x+t*i*.5,this.z+e*i*.5)){if(r.y<this.y+.37||r.base>this.y+1.35||r===this.ground)continue;let a=t>0?r.l-this.x:r.r-this.x,o=e>0?r.n-this.z:r.s-this.z,c=Math.abs(t)<1e-5?-1/0:a/t,l=Math.abs(e)<1e-5?-1/0:o/e,h=Math.max(c,l);if(h<0||h>i||!Xi(r,this.x+t*h,this.z+e*h,.07)||n&&h>=n.t)continue;let u=c>l,d=Math.abs(u?t:e);n={b:r,t:h,alongX:u,component:d,depth:(u?r.w:r.d)/d}}return n}vault(t,e,i,n=0){ci[n]||(n=0);let r=n===1,{b:a,t:o,depth:c}=t,l=o+c+1.24,h=this.x+e*l,u=this.z+i*l,d=this.city.ground(h,u,this.y+1.9);if(d&&d.y>this.y+1.25)return!1;let f=d&&d.y>this.y-.65?d.y:this.y,p=Math.max(Math.hypot(this.vx,this.vz),7.8);return this.action={...this.origin(),dx:e,dz:i,x:h,z:u,y:f,h:a.y-this.y,bar:o+Math.min(.15,c*.5),distance:l,t:0,duration:Bt(l/p+.089,.37,.53)+[0,0,.033,.074][n],pass:n,side:r,speed:p,obstacle:a.id},this.mode="vault",this.grounded=!1,this.ground=null,this.progress=0,this.coyote=0,this.buffer=0,this.queued="",this.trick="",this.launchY=this.y,this.yaw=Si(e,i),this.event("vault",{side:r,pass:n}),!0}origin(){return{ox:this.x,oy:this.y,oz:this.z}}catchBar(t){if(this.progress=0,this.mode!=="air"||this.air<.09||Math.abs(this.vz)<3.8||this.struck||this.trick&&this.normalizedTrick<.82)return!1;let e=Math.sign(this.vz);for(let i of this.city.park?.bars||[]){let n=(i.z-this.z)*e,r=i.y-this.y;if(n<.36||n>2.67||Math.abs(this.x-i.x)>i.half-.45||r<1.12||r>3.85||(this.progress=Vt(2.67,.85,n),n>.9||r>1.97||r<1.21))continue;let a=-Math.asin(n/fa),o=this.transfer===i.id;return this.addTrick(),this.action={bar:i,dir:e,theta:a,t:0,transfer:o,omega:Bt(2.76+Math.abs(this.vz)*.084,3.13,3.8),dy:this.y-(i.y-.92-fa*Math.cos(a))},this.transfer=-1,this.vx=this.vy=this.vz=this.wallSide=this.lean=0,this.wall=this.contact=this.link=null,this.mode="swing",this.trick="",this.yaw=e>0?Math.PI:0,this.buffer=this.coyote=this.land=this.air=0,this.queued=t.trick||"",this.progress=0,this.event("swing",{transfer:o}),!0}return!1}moveSwing(t,e){let i=this.action;e.trick?this.queued=e.trick:e.jump&&!this.queued&&(this.queued="jump"),i.t+=t,i.omega-=t*(os/1.31)*Math.sin(i.theta),i.theta+=t*i.omega;let n=Math.sin(i.theta),r=Math.cos(i.theta);this.speed=fa*i.omega,this.vz=i.dir*r*this.speed,this.vy=n*this.speed,this.z=i.bar.z+i.dir*n*fa,this.y=i.bar.y-.92-r*fa+i.dy*Vt(.13,0,i.t),this.progress=Bt((i.theta+1.02)/1.8);let a=i.dir<0?i.bar.next:i.bar.prev;if(i.theta<(this.queued==="jump"&&!a?.58:.78))return;let o=this.chain.slice(),c=this.queued==="jump"?"":this.queued;this.jump(),this.releasePitch=i.theta,this.vz=i.dir*(a?9.85:8.6+1.95*r),this.vy=a?8.04:5.62+3.85*n,this.speed=Math.abs(this.vz),this.chain.push(...o,i.transfer?["De barra a barra",370,"transfer"]:["Lach\xE9",260,"swing"]),a&&(this.transfer=i.bar.id-i.dir),c&&this.startTrick(c)}hang(t,e,i){let n=this.city.ground(this.x,this.z,t.y-.13);return n&&n.y>t.y-1.88||(e?t.d:t.w)<.55?!1:(this.transfer=-1,this.wall=null,this.contact=null,this.mode="hang",this.action={b:t,nx:e,nz:i,t:0,oy:this.y,y:t.y-1.893},this.vx=this.vz=this.vy=this.speed=this.lean=this.buffer=this.coyote=0,this.yaw=Si(-e,-i),this.stride=0,this.chain.length=0,this.trick="",this.queued="",this.event("grip"),!0)}moveGrip(t,e){let i=this.action,{b:n,nx:r,nz:a}=i;i.t+=t,this.y=Ht(i.oy,i.y,Vt(0,.15,i.t));let o=e.strafe??(e.x||0)*a-(e.z||0)*r,c=r?this.x:Bt(this.x+o*a*2.35*t,n.l+.25,n.r-.25),l=a?this.z:Bt(this.z-o*r*2.35*t,n.n+.25,n.s-.25);if(this.city.near(c,l).some(h=>h!==n&&h.y>this.y+.2&&h.base<n.y&&Xi(h,c,l,.245))||(this.stride+=Math.hypot(c-this.x,l-this.z)*7,this.x=c,this.z=l),e.trick&&i.t>.07){this.action=null,this.launchBlock=n,this.jump(e.trick,!1,{b:n,nx:r,nz:a,grip:!0});return}e.jump?this.climb(n,r,a)&&this.score("Agarre de cornisa",120,"grip"):i.t>.19&&e.drop&&(this.mode="air",this.action=null,this.air=.17,this.wallWait=.25,this.vx=r*.85,this.vz=a*.85,this.vy=-1)}climb(t,e,i){let n=Bt(this.x-e*.92,t.l+Math.min(t.w*.5,.48),t.r-Math.min(t.w*.5,.48)),r=Bt(this.z-i*.92,t.n+Math.min(t.d*.5,.48),t.s-Math.min(t.d*.5,.48));for(let o of this.city.near(n,r))if(o!==t&&Xi(o,n,r,.17)&&o.y>t.y+.28&&o.base<t.y+1.75)return!1;let a=t.y-this.y;return this.transfer=-1,this.action={...this.origin(),dx:-e,dz:-i,x:n,z:r,y:t.y,t:0,duration:Bt(.24+a*.19,.28,.59),h:a,obstacle:t.id},this.mode="climb",this.wall=null,this.grounded=!1,this.trick="",this.ground=null,this.vy=this.vx=this.vz=0,this.buffer=0,this.queued="",this.coyote=0,this.yaw=Si(-e,-i),this.progress=0,this.chain.length=0,this.event("climb"),!0}driveAction(t,e){let i=this.action;(e.jump||e.trick)&&(this.queued=e.trick||this.queued||"jump"),i.t+=t;let n=this.progress=Bt(i.t/i.duration),r=this.mode==="vault",a=r?n:Vt(.19,1,n);if(this.x=Ht(i.ox,i.x,a),this.z=Ht(i.oz,i.z,a),this.y=r?Ht(i.oy,i.y,n)+(i.h+.17)*Math.pow(Math.sin(Math.PI*n),.82):Ht(i.oy,i.y,Vt(0,.84,n))+.08*Math.sin(n*Math.PI),n<1)return;let o=r?Math.min(i.speed+.62,12):this.queued?8.7:4.15;this.vx=i.dx*o,this.vz=i.dz*o,this.vy=0,this.x=i.x,this.z=i.z,this.y=i.y,this.action=null,this.mode="run",this.progress=0,this.ground=this.city.ground(this.x,this.z,this.y+.26,.12),this.grounded=this.ground!==null&&this.ground.y>this.y-.55,this.grounded?(this.y=this.ground.y,this.roof=this.ground.roof,this.fallBase=this.y,this.coyote=.14):(this.ground=null,this.coyote=.09),this.air=0,this.wallJumps=0,this.wallWait=.12,this.wallLock=0,this.lastWall=-1,r?this.score(...ci[i.pass]):this.score("Trepa",95,"climb"),this.speedBoost=r?.44:0,this.struck=!1,this.trick="",this.queued&&this.jump(this.queued==="jump"?"":this.queued,r),this.queued="",this.buffer=0}jump(t="",e=!1,i=null){if(this.transfer=-1,this.releasePitch=0,i){let{nx:n,nz:r,b:a}=i,o=this.vx*-r+this.vz*n,c=i.grip?9.42:6.6;this.vx=n*c-r*o*.87,this.vz=r*c+n*o*.87,this.yaw=Si(this.vx,this.vz),this.faceLock=.23,this.wallLock=i.grip?.52:.28,this.wallWait=.22,this.lastWall=a.id,this.wallJumps++,this.chain.push(["Rebote",210,"walljump"]),this.wall=null}else this.chain.length=0,this.wallJumps=0;this.fromVault=e,this.launchY=this.peak=this.y,this.launchX=this.x,this.launchZ=this.z,this.launchBlock=this.ground||this.launchBlock,this.air=0,this.buffer=0,this.coyote=0,this.mode="air",this.grounded=!1,this.ground=null,this.action=null,this.vy=i?.grip?11.92:i?8.55:e?Rf+.65:Rf,this.struck=!1,this.trick="",this.link=null,this.progress=0,this.queued="",this.event("jump",{wall:!!i}),t&&this.startTrick(t)}flightTime(){for(let t=1;t<=86;t++){let e=t/60,i=this.y+this.vy*e-.5*os*e*e;if(this.vy-os*e>0)continue;let n=this.city.ground(this.x+this.vx*e,this.z+this.vz*e,this.peak+Math.max(0,this.vy)**2/(2*os)+.2,.13);if(n&&i<=n.y)return e}return Math.max(.43,(this.vy+Math.sqrt(Math.max(0,this.vy*this.vy+2*os*(this.y-this.launchY+1))))/os)}startTrick(t){if(!Ae[t]||this.trick||this.mode!=="air"||this.struck)return;this.air<.1&&this.transfer<0&&(t==="back2"||t==="front2")&&(this.vy+=1.02);let e=this.transfer>=0?.62-this.air:this.flightTime();e<.34||this.vy<-6.75||(this.trick=t,this.trickT=0,this.trickDuration=Bt(e-.024,.34,1.02),this.link=null,this.spinSide=this.lean<-.06?-1:1,this.event("trick",{name:Ae[t].label,key:t}))}extend(t){if(!this.canLink(t))return!1;let e=Ef[this.trick+"+"+t],[i,n,r,a]=e,o=Ae[this.trick],c=Ae[i],l=o.pitch||0,h=o.twist||0;return this.link={target:i,title:n||c.label,value:r||c.points,t:this.normalizedTrick,pitch:(c.pitch||0)-l,twist:a||(c.twist||0)-h},this.event("trick",{name:this.link.title,key:i}),!0}addTrick(){let t=Ae[this.trick];if(!t)return;let e=this.link?.title||t.label,i=this.link?.value||t.points;this.chain.push([e,i+(this.link?85:0),this.link?.target||this.trick])}touchDown(t,e,i){this.transfer=-1,this.releasePitch=0;let n=this.air>.135,r=this.peak-t.y,a=Math.hypot(this.x-this.launchX,this.z-this.launchZ),o=n&&(e.duck||this.rollWait>0||r>4.65)&&this.speed>2,l=this.trick&&this.normalizedTrick<.68||r>5.3&&!o;if(this.ground=t,this.y=t.y,this.grounded=!0,this.roof=t.roof,this.mode=o?"roll":"run",this.vy=0,this.wall=null,this.wallTime=0,this.wallJumps=0,this.lastWall=-1,this.coyote=.125,this.wallSide=0,this.fallBase=t.y,n){if(this.land=1,this.impact=Bt(Math.abs(i)/11,.25,1.35),l)this.vx*=.43,this.vz*=.43,this.event("stumble");else{this.addTrick(),this.launchBlock&&this.launchBlock.roof!==t.roof&&a>3.5?this.chain.push([a>=9?"Gran salto":"Salto de azotea",Math.round(a*11),"gap"]):["beam","rail","bridge"].includes(t.type)&&a>2&&this.chain.push(["Precisi\xF3n",225,"precision"]),o&&this.chain.push(["Rodada",130,"roll"]);for(let[h,u,d]of this.chain)this.score(h,u,d);this.trick&&(this.speedBoost=.35)}this.event("land",{impact:this.impact,dist:a,roll:o,drop:r,stumble:l})}o&&(this.action={t:0,duration:.5},this.progress=0,this.slideWait=.8,this.rollWait=0),this.trick="",this.chain.length=0,this.air=0,this.fromVault=!1,this.struck=!1}collide(t,e,i,n,r){if(Math.abs(e)<1e-8)return!1;this[t]+=e;let a=t==="x",o=Math.sign(e),c=a?"vx":"vz",l=a?-o:0,h=a?0:-o;for(let u of this.city.near(this.x,this.z)){if(!Xi(u,this.x,this.z,$l)||u.y<=this.y+.02||u.base>=this.y+1.68)continue;let d=a?o>0?u.l:u.r:o>0?u.n:u.s;if((this[t]-e-d)*o>-$l+.001)continue;let p=u.y-this.y;if(p<=.29&&this.grounded||!this.grounded&&p<.4&&this.vy>1)continue;this[t]=d-o*($l+1e-4);let v=-(i*l+n*h),g=Math.abs(this.vx*h-this.vz*l);if(this.flight&&r.duck&&v>.32&&p>.39&&p<=1.81&&this.vy<2.1&&this.vy>-14&&this.wallWait<=0&&!u.vault&&Math.max(u.w,u.d)>1.1&&this.hang(u,l,h)||this.flight&&p<=1.68&&this.vy<3.7&&this.vy>-13.5&&v>.37&&!r.duck&&(g<4.2||v>.7||p<.52)&&u.type!=="rail"&&u.type!=="beam"&&this.climb(u,l,h))return!0;p>.75&&u.type!=="rail"&&u.type!=="beam"&&(this.contact={nx:l,nz:h,b:u,ttl:.14},this.flight&&this.mode!=="wall"&&this.wallWait<=0&&u.id!==this.lastWall&&g>=4.5&&v>-.04&&p>1.12&&this.vy>-6.7&&!this.trick&&!r.duck&&(this.wall={nx:l,nz:h,b:u},this.wallSide=Math.sign(this.vx*h-this.vz*l),this.wallTime=0,this.mode="wall",this.vy=Bt(this.vy,.75,3.8),this.chain.push(["Carrera de pared",245,"wallrun"]),this.event("wall"))),this.flight&&Math.abs(this[c])>4.5&&this.mode!=="wall"&&(this.struck=!0),this[c]=0}return!1}update(t,e=jx){this.time+=t;for(let l of["wallWait","wallLock","land","slideWait","rollWait","faceLock","speedBoost","buffer"])this[l]=Math.max(0,this[l]-t*(l==="land"?4.45:1));if(this.contact&&(this.contact.ttl-=t)<=0&&(this.contact=null),this.mode==="swing"){this.moveSwing(t,e);return}if(this.mode==="hang"){this.moveGrip(t,e);return}if(this.mode==="vault"||this.mode==="climb"){this.driveAction(t,e);return}let i=Math.hypot(e.x||0,e.z||0),n=i>.02?e.x/i:0,r=i>.02?e.z/i:0,a=i>.02,o=(this.transfer>=0?9.85:e.sprint?11.65:9.1)*Math.min(i,1);this.speedBoost>0&&a&&(o+=this.speedBoost*2),this.speed=Math.hypot(this.vx,this.vz),e.trick&&this.trick&&this.extend(e.trick)?(this.queued="",this.buffer=0):(e.jump||e.trick)&&(this.buffer=.155,this.queued=e.trick||"jump"),e.duck&&(this.rollWait=.21),(this.mode==="slide"||this.mode==="roll")&&(this.action.t+=t,this.progress=Bt(this.action.t/this.action.duration),(this.progress>=1||!this.grounded||this.buffer>0&&(this.mode==="slide"||this.progress>.68))&&(this.mode="run",this.action=null,this.progress=0)),e.duck&&this.grounded&&this.mode==="run"&&this.speed>5.3&&this.slideWait<=0&&!this.buffer&&(this.mode="slide",this.action={t:0,duration:.66},this.progress=0,this.slideWait=1.5,this.event("slide"));let c=this.mode==="slide"||this.mode==="roll";if(this.mode==="wall"){let{b:l,nx:h,nz:u}=this.wall;this.wallTime+=t;let d=n*h+r*u;if(this.wallTime>.88||!Xi(l,this.x,this.z,.37)||l.y-this.y<.46||d>.62||e.duck)this.mode="air",this.lastWall=l.id,this.wall=null,this.wallWait=.23;else{let f=Math.max(7.4,this.speed-.55*t);this.vx=this.wallSide*u*f,this.vz=-this.wallSide*h*f,this.vy-=5.8*t}}if(this.mode!=="wall"){let l=this.grounded||a,h=this.wallLock>0?4:this.grounded?c?14:a?48:53:l?15.7:2.6;c&&(o=Math.max(this.speed-t*3.1,o*.72));let u=c&&!a?-Math.sin(this.yaw)*o:n*o,d=c&&!a?-Math.cos(this.yaw)*o:r*o,f=Math.hypot(u-this.vx,d-this.vz);if(f>1e-6){let p=Math.min(1,h*t/f);this.vx=Ht(this.vx,u,p),this.vz=Ht(this.vz,d,p)}}if(this.speed=Math.hypot(this.vx,this.vz),this.speed>.63&&this.faceLock<=0){let l=Si(this.vx,this.vz),h=ss(l-this.yaw);this.lean=Wi(this.lean,Bt(h*1.35,-1,1)*Bt(this.speed/6),9,t),this.yaw=Ks(this.yaw,l,1-Math.exp(-t*(this.trick?3.8:16)))}else this.lean=Wi(this.lean,0,9,t);if(a&&this.grounded&&!c){let l=this.obstacle(n,r,2.1);if(l&&l.b.vault&&l.component>.54&&l.depth<1.78&&l.b.y-this.y<=1.3&&(this.assist&&l.t<1.34&&this.speed>=3.5||this.buffer>0&&this.queued==="jump")&&this.vault(l,n,r,e.altVault?1:e.pass))return}if(this.buffer>0&&!c){let l=this.queued==="jump"?"":this.queued;this.grounded||this.coyote>0?this.jump(l):(this.wall||this.contact)&&this.wallWait<=0&&this.wallJumps<3&&this.air>.085&&(this.wall||this.contact.b.id!==this.lastWall)&&!this.trick?this.jump(l,!1,this.wall||this.contact):l&&this.flight&&!this.trick&&this.vy>-6.75&&(this.startTrick(l),this.buffer=0,this.queued="")}if(this.trick&&(this.trickT+=t),!(this.collide("x",this.vx*t,n,r,e)||this.collide("z",this.vz*t,n,r,e))){if(this.grounded){let l=this.city.ground(this.x,this.z,this.y+.3,.115);if(!l||this.y-l.y>.36)this.mode="air",this.launchY=this.peak=this.y,this.launchX=this.x,this.launchZ=this.z,this.launchBlock=this.ground,this.grounded=!1,this.ground=null,this.wallWait=.095,this.air=0,this.vy=0,this.trick="",this.chain.length=0;else if(this.y=l.y,this.ground=l,this.roof=l.roof,this.fallBase=l.y,this.coyote=.128,this.speed=Math.hypot(this.vx,this.vz),!c&&this.speed>.18){let h=this.stride;this.stride+=t*(2.85+1.23*this.speed),Math.floor((this.stride+.9)/Math.PI)!==Math.floor((h+.9)/Math.PI)&&this.event("step",{metal:["rail","bridge","duct","hvac","cargo"].includes(l.type),speed:this.speed})}}if(!this.grounded){this.coyote=Math.max(0,this.coyote-t),this.air+=t;let l=this.y;if(this.mode!=="wall"&&(this.vy-=os*t),this.y+=this.vy*t,this.vy>0){for(let h of this.city.near(this.x,this.z))if((h.type==="deck"||h.type==="bridge")&&h.base>=l+1.68&&h.base<this.y+1.68&&Xi(h,this.x,this.z,.14)){this.y=h.base-1.68,this.vy=0,this.struck=!0;break}}if(this.peak=Math.max(this.y,this.peak),this.mode==="air"&&this.catchBar(e))return;if(this.vy<0){let h=this.city.ground(this.x,this.z,l+.04,$l);if(h&&this.y<=h.y&&!Xi(h,this.x,this.z,.105)){let u=Bt(this.x,h.l,h.r),d=Bt(this.z,h.n,h.s);(u-this.x)*this.vx+(d-this.z)*this.vz>.005?(this.x=u,this.z=d):h=this.city.ground(this.x,this.z,l+.04,.105)}h&&this.y<=h.y&&this.touchDown(h,e,this.vy)}this.y<Math.max(-12,Math.min(this.fallBase,5)-8.5)&&this.event("fall")}}}snapshot(){let{x:t,y:e,z:i,yaw:n,mode:r,vy:a,speed:o,air:c,lean:l,stride:h,land:u,impact:d,progress:f,trick:p,spinSide:v,wallSide:g,time:m}=this;return{x:t,y:e,z:i,yaw:n,mode:r,vy:a,speed:o,air:c,lean:l,stride:h,land:u,impact:d,progress:f,trick:p,spinSide:v,wallSide:g,time:m,t:this.normalizedTrick,pass:this.action?.pass||0,side:this.action?.side||!1,h:this.action?.h||0,link:this.trick?this.link:null,bar:r==="swing"?(this.action.bar.z-i)*this.action.dir:r==="vault"?this.action.bar-this.progress*this.action.distance:0,support:r==="swing"?this.action.bar.y-e-.033:r==="air"?this.releasePitch:this.action?.h?this.action.oy+this.action.h-e:0}}};var va=[["Bengala","#ff4b14","#a71f0e","#ff8a2c"],["Atl\xE1ntico","#0bbeb7","#03506c","#6dfff5"],["\xC1mbar","#ffb611","#ab4809","#ffe87d"],["Caliza","#e8e3d8","#7d858b","#ffffff"],["Ultravioleta","#9653e4","#4d2ba0","#df98ff"],["Sombra","#252935","#121620","#ee3d19"]],ke="#121721",ls="#202632",Pf="#303641",pa="#555965",an="#0c1016",gi="#e9e9db",ma="#323843",on=1,ga=2,Hh=3,Vh=(s,t=0,e=0,i=0)=>{let n=new yi;return n.position.set(t,e,i),s.add(n),n};function Qx(s,t,e=0){let i=[],n=[];for(let o=0;o<s.length;o++){let[c,l,h,u=0,d=0]=s[o];for(let f=0;f<t;f++){let p=Ce*f/t,v=1+e*(Math.sin(5*p+o*.71)+.55*Math.cos(p*9-o*.54)+.3*Math.sin(o*3+p));if(i.push(d+l*Math.sin(p)*v,c+e*.19*Math.sin(3*p+o*.87),u+h*Math.cos(p)*v),o){let g=o*t+f,m=o*t+(f+1)%t;n.push(g-t,m-t,g,m-t,m,g)}}}let r=(s.length-1)*t;for(let o=1;o<t-1;o++)n.push(0,o+1,o,r,r+o,r+o+1);let a=new xe;return a.setAttribute("position",new $t(i,3)),a.setIndex(n),a.computeVertexNormals(),a}var Fi=class{constructor(t,e,i,n,r){this.owner=t,this.p=Vh(e,i,n,r),this.v=[],this.c=[],this.n=[],this.i=[],this.tint=[],t.parts.push(this)}add(t,e,i=0,n=0,r=0,a=0,o=0,c=0){let l=new Rt(typeof e=="number"?va[this.owner.suit][e]:e);(a||o||c)&&t.rotateX(a).rotateY(o).rotateZ(c),(i||n||r)&&t.translate(i,n,r);let h=t.attributes.position.array,u=t.attributes.normal.array,d=this.v.length/3;for(let p=0;p<h.length;p+=3)this.v.push(h[p],h[p+1],h[p+2]),this.n.push(u[p],u[p+1],u[p+2]),this.c.push(l.r,l.g,l.b),this.tint.push(typeof e=="number"?e:0);let f=t.index?.array;if(f)for(let p=0;p<f.length;p++)this.i.push(d+f[p]);else for(let p=0;p<h.length/3;p++)this.i.push(d+p);return t.dispose(),this}form(t,e,i=16,n=.016){return this.add(Qx(t,i,n),e)}oval(t,e,i,n,r,a,o,c=0,l=0,h=0){return this.add(new Yn(1,14,9).scale(n,r,a),o,t,e,i,c,l,h)}box(t,e,i,n,r,a,o,c=0,l=0,h=0,u=.005){let d=u>0?new Hl(n,r,a,1,Math.min(n/2,r/2,a/2,u)):new Xe(n,r,a);return this.add(d,o,t,e,i,c,l,h)}cord(t,e,i,n=5){let r=new Hs(t.map(([a,o,c])=>new P(a,o,c)));return this.add(new Xr(r,Math.max(3,t.length*2),e,n,!1),i)}finish(){let t=new xe;t.setAttribute("position",new $t(this.v,3)),t.setAttribute("normal",new $t(this.n,3)),t.setAttribute("color",new $t(this.c,3)),t.setIndex(this.i);let e=new Te(t,this.owner.mat);e.castShadow=!this.owner.ghost,e.receiveShadow=!0,this.p.add(e),this.colors=t.attributes.color,this.tint=new Uint8Array(this.tint),this.v=this.n=this.c=this.i=null}},Qs=class{constructor(t=0,e=!1){this.suit=t,this.ghost=e,this.root=new yi,this.pivot=Vh(this.root),this.body=Vh(this.pivot),this.parts=[],this.contactPoint=new P,this.mat=e?new He({color:6684643,transparent:!0,opacity:.3,depthWrite:!1}):new qn({vertexColors:!0,roughness:.81,metalness:.025}),e||(this.mat.onBeforeCompile=i=>{i.vertexShader=`varying vec3 vFiber;
`+i.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 vFiber = position;`),i.fragmentShader=`varying vec3 vFiber;
`+i.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
          vec3 q=floor(vFiber*570.);
          float f=fract(sin(dot(mod(q,64.),vec3(12.9898,78.233,37.719)))*43758.5453);
          diffuseColor.rgb *= .90+.2*f;
        `).replace("#include <opaque_fragment>",`
          float rim = pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);
          outgoingLight += vec3(.12,.137,.16)*rim;
          #include <opaque_fragment>`)}),this.makeTorso(),this.legs=[this.makeLeg(-1),this.makeLeg(1)],this.arms=[this.makeArm(-1),this.makeArm(1)];for(let i of this.parts)i.finish()}dress(t){if(!va[t])return;this.suit=t;let e=va[t].map((i,n)=>n?new Rt(i):null);for(let i of this.parts){for(let n=0;n<i.tint.length;n++){let r=e[i.tint[n]];r&&i.colors.setXYZ(n,r.r,r.g,r.b)}i.colors.needsUpdate=!0}}makeTorso(){let t=new Fi(this,this.body,0,0,0);this.pelvis=t.p,t.form([[-.103,.14,.091,.005],[-.07,.177,.122,.009],[-.02,.185,.135,.012],[.057,.172,.12,0],[.104,.163,.106]],ls),t.form([[.027,.179,.127,.005],[.065,.18,.124],[.084,.173,.117]],an),t=new Fi(this,this.body,0,.03,0),this.chest=t.p,t.form([[-.015,.181,.129,.012],[.025,.19,.135,.009],[.045,.197,.133,.008],[.069,.18,.118,.008],[.095,.197,.141,.008],[.13,.19,.135,.012],[.149,.182,.128,.01],[.178,.187,.134],[.25,.182,.13],[.294,.2,.143,-.003],[.351,.212,.149,-.005],[.411,.225,.143,-.006],[.465,.234,.136],[.496,.208,.125],[.526,.16,.112],[.559,.112,.104]],on,28,.022),t.form([[-.025,.18,.126,.012],[-.011,.19,.137,.012],[.009,.187,.132,.012]],ke,22,.012),t.form([[.373,.218,.153,-.004],[.428,.236,.149,-.004],[.48,.237,.139],[.493,.217,.132],[.53,.168,.117],[.55,.116,.11]],ls,24,.009),t.form([[.365,.218,.152,-.004],[.376,.224,.156,-.004]],gi,28,.006);for(let n of[-1,1])t.cord([[n*.151,.05,-.076],[n*.145,.205,-.082],[n*.159,.335,-.098],[n*.192,.465,-.064]],.003,ga),t.cord([[n*.159,.088,.079],[n*.148,.214,.084],[n*.167,.338,.087]],.0034,Hh),t.cord([[n*.143,.114,-.088],[n*.117,.177,-.108],[n*.087,.225,-.12]],.0048,ke),t.cord([[n*.072,.546,-.091],[n*.083,.481,-.131],[n*.078,.425,-.151]],.0035,gi),t.box(n*.078,.425,-.151,.008,.024,.009,ke);t.cord([[0,.01,-.127],[0,.107,-.138],[0,.185,-.133],[0,.295,-.149],[0,.384,-.158],[0,.484,-.134],[0,.54,-.108]],.005,ke),t.box(0,.485,-.143,.016,.034,.01,pa),t.box(.014,.3,.146,.069,.535,.029,ke,0,0,-.55,.01),t.box(.006,.289,-.157,.054,.539,.018,ke,0,0,-.57,.008),t.box(.135,.483,0,.063,.071,.241,ke,0,0,-.25,.025),t.box(-.127,.096,0,.073,.064,.243,ke,0,0,-.37,.024),t.box(.031,.305,-.171,.068,.045,.02,pa,0,0,-.57),t.box(-.093,.138,.167,.074,.052,.021,ma,0,0,-.55),t.box(.016,.3,.17,.273,.164,.073,an,.014,0,-.31,.033),t.box(.015,.315,.186,.265,.152,.073,Pf,.022,0,-.31,.025),t.box(.015,.298,.218,.251,.117,.045,ke,0,0,-.31,.017),t.box(.037,.363,.235,.215,.008,.008,pa,0,0,-.31),t.box(.132,.319,.241,.015,.045,.01,on,0,0,-.14);for(let n=0;n<3;n++)t.box(-.018+n*.029,.293-n*.005,.244,.017,.067-.011*n,.005,gi,0,0,-.72,0);t.box(.105,.271,.243,.047,.016,.006,on,0,0,-.31,0),t.box(-.141,.088,.111,.032,.049,.008,gi,0,0,-.04,0),t.form([[.493,.125,.118],[.54,.139,.129,.009],[.562,.134,.122,.009],[.593,.118,.112]],ga,22,.021);let e=new Fi(this,t.p,-.134,.129,.163);this.strap=e.p,e.box(0,-.097,0,.032,.194,.006,ke,0,0,0,0),e.box(0,-.179,.004,.033,.019,.008,Hh,0,0,0,0);let i=new Fi(this,this.chest,0,.525,-.003);this.head=i.p,i.form([[-.02,.112,.113,.016],[.012,.135,.131,.028],[.053,.14,.142,.037],[.09,.135,.148,.037],[.143,.134,.148,.031],[.198,.135,.151,.02],[.246,.128,.14,.014],[.28,.112,.129,.012],[.309,.083,.101,.01],[.329,.047,.066],[.336,.013,.024]],on,26,.012),i.oval(0,.164,-.102,.122,.145,.076,ke),i.oval(0,.166,-.139,.094,.103,.057,"#af6845"),i.oval(0,.117,-.145,.098,.069,.07,ls),i.oval(0,.216,-.129,.116,.042,.118,an,.035),i.oval(0,.213,-.184,.114,.013,.09,ke,.1),i.cord([[0,.055,.18],[0,.157,.181],[0,.243,.156],[0,.309,.111],[0,.337,.021],[0,.309,-.09]],.0026,ga);for(let n of[-1,1])i.oval(n*.039,.182,-.191,.019,.0045,.004,an,0,0,n*.14),i.cord([[n*.123,.065,-.028],[n*.136,.148,.014],[n*.121,.243,.054],[n*.086,.302,.058],[n*.029,.33,.041]],.0023,ga),i.cord([[n*.066,.017,-.103],[n*.11,.117,-.119],[n*.119,.199,-.118],[n*.094,.257,-.103],[n*.047,.284,-.11],[0,.29,-.108]],.009,on),i.cord([[n*.067,.07,-.19],[n*.085,.113,-.189],[n*.079,.15,-.185]],.0036,pa);i.box(0,.07,.186,.046,.023,.005,ke,0,0,0,0),i.box(0,.072,.19,.027,.005,.004,gi,0,0,0,0)}makeLeg(t){let e=new Fi(this,this.pelvis,t*.102,0,0),i=new Fi(this,e.p,0,-.427,0),n=new Fi(this,i.p,0,-.424,0);e.form([[-.451,.066,.074,-.005],[-.422,.076,.085,-.001],[-.4,.08,.096,-.003],[-.379,.077,.086],[-.349,.089,.092,.008],[-.3,.084,.093,.003],[-.235,.091,.099],[-.172,.092,.114,.007],[-.081,.106,.125,.007],[.012,.094,.111,.008],[.05,.081,.093]],ls,18,.024),e.box(t*.085,-.22,.002,.046,.179,.153,Pf,0,0,t*.035,.02),e.box(t*.105,-.18,.005,.021,.053,.155,ma,-.08,0,0,.009),e.box(t*.117,-.183,.025,.004,.014,.063,ke,-.08,0,0,0),e.box(t*.12,-.183,.03,.004,.007,.038,Hh,-.08,0,0,0),e.cord([[t*.094,-.054,-.057],[t*.078,-.162,-.075],[t*.071,-.295,-.062],[t*.06,-.391,-.066]],.0021,pa),e.form([[-.36,.091,.092,.009],[-.348,.093,.099,.009],[-.329,.09,.098,.006]],ke,18),i.form([[-.415,.046,.053],[-.37,.05,.058],[-.346,.055,.061,.003],[-.327,.071,.074,.006],[-.3,.062,.064,.003],[-.28,.074,.083,.012],[-.235,.069,.075,.015],[-.173,.078,.09,.018],[-.115,.08,.092,.022],[-.068,.076,.085,.011],[-.043,.08,.087,.006],[-.019,.076,.079],[.012,.073,.073],[.037,.067,.067]],ls,16,.028),i.form([[-.36,.054,.06],[-.327,.059,.069],[-.319,.065,.067]],an,16,.014),i.form([[-.389,.052,.059],[-.369,.054,.058]],gi,16,.004),i.cord([[t*.075,-.087,.01],[t*.076,-.155,.032],[t*.069,-.236,.03],[t*.063,-.29,.018]],.0027,ma),i.box(0,-.274,.091,.065,.016,.005,t>0?gi:on,0,0,.14,0),n.form([[-.101,.062,.141,-.059],[-.089,.07,.159,-.068],[-.076,.071,.159,-.068]],an,18,.002),n.form([[-.085,.071,.158,-.068],[-.066,.075,.168,-.068],[-.047,.07,.157,-.063],[-.034,.066,.144,-.055]],gi,18,.006),n.form([[-.055,.069,.16,-.066],[-.028,.069,.156,-.063],[-.005,.064,.126,-.035],[.034,.056,.09,-.014],[.056,.054,.067,.005]],ke,18,.009),n.oval(0,-.033,-.157,.062,.033,.077,ma,.12),n.box(0,-.018,.074,.1,.079,.03,on,.1,0,0,.014),n.box(0,.026,.076,.028,.068,.018,an,.06),n.box(0,.023,.086,.025,.01,.006,gi),n.box(t*.061,-.012,-.066,.013,.044,.111,on,.3,0,0,.006),n.box(t*.069,-.01,-.066,.006,.02,.062,gi,.56,0,0,0),n.box(0,-.054,-.22,.065,.028,.022,an,.03);for(let r=0;r<4;r++)n.cord([[-.036,.025-.012*r,-.063-.022*r],[0,.042-.012*r,-.067-.022*r],[.036,.025-.012*r,-.065-.022*r]],.0048,gi);return{hip:e.p,knee:i.p,ankle:n.p,s:t}}makeArm(t){let e=new Fi(this,this.chest,t*.22,.425,0),i=new Fi(this,e.p,0,-.304,0),n=new Fi(this,i.p,0,-.269,0);e.form([[-.32,.058,.06],[-.284,.072,.077,.002],[-.257,.073,.082],[-.222,.07,.078],[-.195,.078,.087],[-.135,.083,.086],[-.06,.091,.098],[0,.085,.094],[.04,.074,.078],[.068,.041,.045],[.074,.016,.02]],on,18,.02),e.form([[-.178,.087,.095],[-.153,.091,.096],[-.125,.094,.099]],ke),e.form([[-.156,.094,.099],[-.146,.094,.099]],gi),e.box(t*.087,-.081,0,.012,.06,.065,ls,0,0,-t*.045),e.box(t*.095,-.081,0,.005,.014,.039,gi,.31,0,0,0),i.form([[-.263,.043,.049],[-.239,.046,.048],[-.22,.056,.061],[-.192,.052,.053,.001],[-.173,.063,.064],[-.147,.058,.061,.002],[-.108,.066,.068,.007],[-.061,.071,.076,.009],[-.035,.069,.073,.009],[-.01,.076,.076,.006],[.023,.064,.069]],on,16,.034),i.form([[-.271,.042,.049],[-.242,.047,.052],[-.219,.056,.06]],ke),i.cord([[t*.066,-.017,.041],[t*.062,-.069,.046],[t*.05,-.178,.038],[t*.041,-.222,.031]],.003,ga),t===-1&&(i.box(-.05,-.239,0,.023,.061,.058,an),i.box(-.062,-.239,0,.005,.045,.043,"#447876")),n.oval(0,-.053,0,.037,.075,.051,ke),n.oval(-t*.024,-.062,-.041,.018,.039,.019,ls,.3),n.box(t*.032,-.059,0,.01,.038,.058,ma),n.box(t*.038,-.049,0,.005,.009,.05,gi);for(let r=0;r<4;r++){let a=.054-.007*Math.abs(r-1);n.oval(-t*.007,-.103,-.033+r*.022,.015,a*.86,.013,an,0,0,-t*.32),n.oval(-t*.027,-.131+Math.abs(r-1)*.006,-.033+r*.022,.016,.017,.011,"#ad6844",0,0,-t*.43)}return{upper:e.p,lower:i.p,hand:n.p,s:t}}brace(t,e,i,n){if(n<=0)return;let{upper:r,lower:a,hand:o,s:c}=t,l=this.root.localToWorld(new P(e,i.support+.033,-i.bar)),h=r.parent.worldToLocal(l).sub(r.position),u=.304,d=.359,f=Bt(h.length(),.119,u+d-1e-4);h.normalize();let p=new P(c*.61,.013,1);p.addScaledVector(h,-p.dot(h)).normalize();let v=Bt((u*u+f*f-d*d)/(2*u*f),-1,1),g=h.clone().multiplyScalar(v).addScaledVector(p,Math.sqrt(Math.max(0,1-v*v))),m=new P().crossVectors(g,h).normalize(),_=g.negate(),A=new P().crossVectors(m,_),y=new Ci().setFromRotationMatrix(new jt().makeBasis(m,_,A));r.quaternion.slerp(y,n);let T=Math.acos(Bt((f*f-u*u-d*d)/(2*u*d),-1,1));a.quaternion.slerp(y.setFromAxisAngle(m.set(1,0,0),T),n),o.quaternion.slerp(y.identity(),n)}pose(t,e=1){let{mode:i,speed:n,time:r,progress:a,trick:o,stride:c,lean:l,land:h}=t,u=Bt(n/7.8),d=Bt((n-7.8)/4),f=Math.sin(r*2.7),p=Math.cos(c*2-.5),v=i==="air",g=i==="wall",m=i==="swing",_=i==="hang",A=i==="climb",y=i==="vault",T=i==="slide",M=i==="roll",x=Math.sin(h*Math.PI)*t.impact,w=.015+.009*f+u*(.05+.042*p)+.19*x,I=-.058-.017*f-u*.24-d*.107-x*.54,R=u*Math.sin(c+.92)*.26+Math.sin(r*1.35)*.045,L=.02+l*.23,k=.035-I*.72,O=0,C=0,z=0,V=u*.011*Math.cos(c),$=.948,nt=t.t,G=Ae[o],tt=nt*nt*(3-2*nt),Y=G?Vt(.024,.28,nt)*Vt(.98,.7,nt):0,it=Math.sin(Math.PI*a),Dt=v&&a||0,W=v?(t.support||0)*Vt(.19,0,t.air):0;if(v||g){if(w=.025,I=-.15,R=-.24,L=0,k=.07,G){if(O=(G.pitch||0)*tt*Ce,C=(G.twist||0)*tt*Ce*t.spinSide,t.link){let q=Vt(t.link.t,1,nt)*Ce;O+=t.link.pitch*q,C+=t.link.twist*q*t.spinSide}z=(G.roll||0)*tt*Ce*t.spinSide,R=G.twist?-.3*Y:0;let J=["twist","twist2","butterfly"].includes(o);o==="cork"&&(z=-.7*Y*t.spinSide),o==="misty"&&(z=.52*Y*t.spinSide),o==="butterfly"&&(z=1.38*Y*t.spinSide),I=-.17-(J?.18:o==="gainer"?.26:.81)*Y,k=-.29*Y,w=-.02+.11*Y}else g&&(L=-t.wallSide*.4,R=t.wallSide*.17,I=-.18);O+=W-.66*Dt,I=Ht(I,-.02,Dt),k=Ht(k,.6,Dt),R*=1-Dt}else if(m){let J=Math.sqrt(Math.max(.01,1.119364-t.bar**2));O=Math.atan2(-t.bar,J),$=t.support+.033-J,I=.08-.21*Vt(.19,.92,a),k=-O*.72+.054,V=L=R=w=0}else if(_)w=.041+.013*Math.sin(c),I=-.072,R=0,k=.38,L=.038*Math.cos(c);else if(y)w=.082+it*(t.side?.4:.51),I=-.28-1.19*Vt(0,.24,a)*Vt(.98,.48,a),R=0,k=.16+.64*it,L=t.side?it*.94:0,t.pass===2?(w=.08+.802*it,I=-.21+.53*it,k=-.28*it,L=.06*it):t.pass===3&&(C=Ce*Vt(.012,.98,a),L=-.52*it,I=-.23-1.09*it,k=.36*it,R=.26*Math.sin(Ce*a),w=.12+it*.5);else if(A)I=-.12-it*1.05,R=-.09,w=.15+it*.24,k=.21;else if(M){let J=Vt(0,.21,a)*Vt(1,.79,a);w=.05+.44*J,I=-.32-J*.75,k=-.24,O=-Ce*Uh(a),z=.32*it,R=.26*it}else T&&(w=.08+.64*Vt(0,.23,a)*Vt(1,.77,a),I=.19,R=.48,L=-.34,k=-.16);let dt=y||M||m?1:1-Math.exp(-36*e),rt=(J,q,bt=0,Ut=0)=>{J.rotation.x=Ht(J.rotation.x,q,dt),J.rotation.y=Ht(J.rotation.y,bt,dt),J.rotation.z=Ht(J.rotation.z,Ut,dt)};this.root.position.set(t.x,t.y,t.z),this.root.rotation.y=t.yaw,this.pivot.position.y=Ht(this.pivot.position.y,$-w,dt),this.pivot.rotation.set(O,C,z,"YXZ"),rt(this.chest,I,R,L),this.body.position.x=V,rt(this.head,k,-R*.79+l*.24,g?0:-L*.42),rt(this.pelvis,0,-R*.36,-V*4),rt(this.strap,.25+.65*u+.21*Math.sin(r*17)+.36*Y,0,.15+Math.sin(r*8)*.16);for(let J=0;J<2;J++){let{hip:q,knee:bt,ankle:Ut,s:st}=this.legs[J],{upper:ee,lower:re,hand:Wt}=this.arms[J],Ee=((c/Ce+J*.5)%1+1)%1,we=If(Ee),$e=If((Ee+.5)%1),Xt=Ht(.14+st*.176,we[0]*(.93+d*.15),u)+x*.68,fe=Ht(-.29,we[1],u)-x*1.13,le=Bt(-Xt-fe+we[2]*u,-.84,.89),ie=Ht(-.11-st*.158,$e[3]+.25,u)+x*.38,ae=Ht(.445+st*.09,$e[4],u)+x*.44,pe=.175-.133*u,B=.21+st*.021+.077*u,ui=-.123,ne=0;if(v||g){let Yt=Vt(.03,.25,t.air)*Vt(-9,-2,t.vy);if(Xt=st<0?.06+Yt*1.41:-.31+.2*Yt,fe=st<0?-.63-.69*Yt:-.42-1.1*Yt,le=st<0?.01:.57,pe=.09+.14*Yt,ie=st<0?-.83:.73,ae=st<0?.23:1.04,B=.35+.75*Vt(2,-5,t.vy),g){let ce=st*Math.sin(r*14);Xt=.53+ce*.95,fe=-1.24+.51*ce,le=.09,ie=.02-ce*.82,ae=1.28,B=st===t.wallSide?1.52:.48,pe=.32}if(G){let ce=Math.sin(Math.PI*nt),At=o==="gainer"||o==="butterfly",Pt=o==="twist"||o==="twist2";Xt=Ht(.08,Pt?.21:At?st>0?1.88:-.69:1.88+st*.045,Y),fe=Ht(-.31,Pt?-.46:At?st>0?-.47:-1.41:-2.38,Y),pe=.075+(o==="side"||o==="butterfly"?.32:.044)*Y,le=.1-Y*.33,ie=Pt?.42:Ht((G.pitch||0)>0?2.35:1.79,At?1.08:-.23,Y),ae=Pt?1.94:.07+Y*(At?.39:1.99),B=Pt?.36:At?.31+ce*1.18:.21+.17*ce,(o==="cork"||o==="misty")&&(ie+=st*.85*Y,B+=st*.13*Y),ie*=Vt(1,.79,nt),B+=Vt(.7,.97,nt)*.68}let at=Math.max(Dt,W);at>0&&(Xt=Ht(Xt,W?.53:.06,at),fe=Ht(fe,-.48,at),B=Ht(B,.11,at),ie=Ht(ie,2.71,at),ae=Ht(ae,.24,at),pe=Ht(pe,.09,at))}else if(m){let Yt=Vt(.14,.79,a);Xt=-.05+Yt*.81+.09*st,fe=-.37-.45*Math.sin(Math.PI*Vt(0,.77,a))+.1*Yt,le=.37-.43*Yt,ie=2.87,B=.12,pe=.094,ae=.34}else if(_)Xt=.39+st*.1*Math.cos(c),fe=-.86,le=.28,ie=2.58+st*.054*Math.sin(c),ae=.42,B=.12+st*.095*Math.cos(c),ne=-.91;else if(y){let Yt=Vt(.1,.51,a)*Vt(1,.66,a);if(Xt=Ht(Ht(st>0?.23:-.5,st>0?.93:-.29,a),2.18,Yt),fe=-.66-1.88*(.39*it+.61*Yt),le=.015,ie=Ht(1.71,-.72,Vt(.17,.76,a)),ae=.25,B=.16+.13*it,ne=-.66*it,pe=.076,!t.pass&&!t.side&&a<.72){let at=Vt(.025,.19,a)*Vt(.72,.49,a),ce=(t.bar??1.32-a*2.65)+.425*Math.sin(I),At=$-w+.03+.425*Math.cos(I)-(t.support??1.05-1.22*it)-.035,Pt=.304,E=.36,b=Math.acos(Bt((ce*ce+At*At-Pt*Pt-E*E)/(2*Pt*E),-.97,.997)),N=Math.atan2(ce,At)-Math.atan2(E*Math.sin(b),Pt+E*Math.cos(b))-I;ie=Ht(ie,N,at),ae=Ht(ae,b,at),B=Ht(B,.14,at),ne=Ht(ne,-.13,at)}if(t.side)Xt-=st*.58*it,fe+=.64*it,pe=.37,st===1&&(ie=-.44,B=1.33,ae=.9);else if(t.pass===2){let at=Vt(.01,.27,a)*Vt(.98,.63,a);Xt=Ht(.17*st,1.9+st*.056,at),fe=-.58+at*.35,le=.08-.34*at,pe=.11,B=.24,ie=-.56*it,ae=.45,ne=-.52*it}else if(t.pass===3){let at=Vt(.1,.33,a)*Vt(.91,.64,a);Xt=Ht(st*.26,1.86+st*.26,at),fe=-.5-1.64*at,pe=.25,st===1?(ie=.53-.84*it,ae=.42,B=.18,ne=-.74*it):(ie=.36,ae=.51,B=1.53*it)}}else A?(Xt=st>0?1.38+.81*it:.22+.56*it,fe=st>0?-1.57-it*.41:-1.1,ie=2.85*(1-a)-.52*it,ae=.32+it*.38,B=.21,le=.075,ne=-.71):M?(Xt=1.65+.54*it,fe=-2.43,le=.11,pe=.14,ie=1.22,ae=1.13,B=.35):T&&(Xt=st>0?1.31:1.65,fe=st>0?-.17:-2.32,le=.05,pe=.29,ie=st>0?.35:-.97,ae=.34,B=.55);rt(q,Xt,-st*pe*.5,st*pe),rt(bt,fe),rt(Ut,le,-st*.058),rt(ee,ie,st*ui,st*B),rt(re,ae,0,-st*.093),rt(Wt,ne,0,-st*.078),m&&this.brace(this.arms[J],st*.276,t,1),y&&(t.pass===1&&st===-1&&this.brace(this.arms[J],-.46,t,Vt(.055,.242,a)*Vt(.77,.53,a)),t.pass===2&&this.brace(this.arms[J],st*.233-.022,t,Vt(.23,.49,a)*Vt(.86,.65,a)),t.pass===3&&st===1&&this.brace(this.arms[J],-.265,t,Vt(.085,.225,a)*Vt(.715,.5,a)))}if(!v&&!y&&!g&&!A&&!_&&!m){this.root.updateMatrixWorld(!0);let J=1/0,q=(Ut,st,ee,re,Wt=0)=>{let Ee=this.contactPoint.set(st,ee,re).applyMatrix4(Ut.matrixWorld);J=Math.min(J,Ee.y-Wt)};for(let Ut of this.legs)q(Ut.ankle,0,-.1,.061),q(Ut.ankle,0,-.1,-.191),(M||T)&&(q(Ut.knee,0,0,0,.088),q(Ut.hip,0,0,0,.11));if(M||T){q(this.head,0,.175,0,.16),q(this.chest,0,.37,0,.182),q(this.chest,0,.26,.115,.118);for(let Ut of this.arms)q(Ut.hand,0,-.072,0,.056),q(Ut.lower,0,0,0,.074)}let bt=t.y-J;this.pivot.position.y+=M||T||u<.08?bt:Bt(bt,-.019,.087)}}},Xl=[[0,.82,-.68,.02,.57,1.36],[.14,.47,-.84,-.015,.11,1.29],[.26,-.04,-.55,-.32,-.53,1.05],[.36,-.54,-.27,-1.03,-1.06,.77],[.49,-.68,-1.19,-1.32,-1.21,.91],[.61,-.12,-2.05,-1.08,-.75,1.46],[.75,.94,-1.94,-.39,.24,1.68],[.86,1.18,-1.23,-.04,.79,1.57],[1,.82,-.68,.02,.57,1.36]];function If(s){let t=0;for(;t<Xl.length-2&&Xl[t+1][0]<s;)t++;let e=Xl[t],i=Xl[t+1],n=(s-e[0])/(i[0]-e[0]);return[1,2,3,4,5].map(r=>Ht(e[r],i[r],n))}var Df="/proyecto/impetu/recursos/sky.webp";var Lf="/proyecto/impetu/recursos/concrete.webp";var Bf="/proyecto/impetu/recursos/loft.webp";var Ff="/proyecto/impetu/recursos/flats.webp";var kf="/proyecto/impetu/recursos/glass.webp";var Of="/proyecto/impetu/recursos/mural.webp";var Nf="/proyecto/impetu/recursos/ola.webp";var Uf="/proyecto/impetu/recursos/lince.webp";var zf="/proyecto/impetu/recursos/vuela.webp";var Hf="/proyecto/impetu/recursos/cement.webp";var Vf="/proyecto/impetu/recursos/bitumen.webp";var $f="/proyecto/impetu/recursos/olive.webp";var Gf="/proyecto/impetu/recursos/decking.webp";var $h="M2 5h80L64 19H22L2 5Zm25 20h40L51 39H39L27 25Zm15 19h12L83 21l14 1-8 9-9 1-32 31-6-19Z";function Jl(s,t,e,i,n){s.save(),s.translate(t-i*.5,e-i*.34),s.scale(i/100,i/100),s.fillStyle=n,s.fill(new Path2D($h)),s.restore()}function ei(s,t,e,i=!1){let n=document.createElement("canvas");n.width=s,n.height=t;let r=n.getContext("2d");e(r,s,t);let a=new Nr(n);return a.colorSpace=i?Gi:Ke,a.anisotropy=4,a.wrapS=a.wrapT=Zn,a}function xa(s,t,e,i=6e3){let n=Fe(842);s.save(),s.globalCompositeOperation="destination-out";for(let r=0;r<i;r++)s.fillStyle="rgba(0,0,0,"+(.25+n()*.75)+")",s.fillRect(n()*t,n()*e,1+n()**4*9,1+n()**3*3);s.restore()}function f1(){let s={};return s.arrows=ei(512,512,(t,e,i)=>{t.strokeStyle="#fcffef",t.lineJoin="miter",t.lineWidth=44;for(let n of[65,236])t.beginPath(),t.moveTo(40,n+138),t.lineTo(256,n),t.lineTo(472,n+138),t.stroke();xa(t,e,i)}),s.launch=ei(1024,256,(t,e,i)=>{t.fillStyle="#ff5614",t.fillRect(0,0,e,i),t.strokeStyle="#fff9da",t.lineWidth=25;for(let n=0;n<5;n++)t.beginPath(),t.moveTo(54+n*201,189),t.lineTo(130+n*201,65),t.lineTo(174+n*201,189),t.stroke();xa(t,e,i,5200)}),s.emblem=ei(512,512,(t,e,i)=>{t.lineWidth=10,t.strokeStyle="#ff5815",t.beginPath(),t.arc(256,256,239,0,Math.PI*2),t.stroke(),Jl(t,256,267,385,"#faf6e9"),xa(t,e,i)}),s.logo=ei(512,512,(t,e,i)=>{t.fillStyle="#ff4815",t.fillRect(0,0,e,i),Jl(t,256,277,402,"white"),xa(t,e,i,1400)}),s.start=ei(512,512,(t,e,i)=>Jl(t,e*.5,i*.52,480,"white")),s.sign=ei(1024,512,(t,e,i)=>{t.fillStyle="#202935",t.fillRect(0,0,e,i),t.fillStyle="#ff5414",t.fillRect(0,0,31,i),t.fillStyle="white",t.font="285px Anton, Impact, sans-serif",t.textAlign="center",t.fillText("\xCDMPETU",e/2,360),t.fillStyle="#ff6024",t.fillRect(104,402,810,15),xa(t,e,i,4100)}),s.label=ei(1024,256,(t,e,i)=>{t.fillStyle="#1d2531",t.fillRect(0,0,e,i),t.strokeStyle="#fff4d8",t.lineWidth=7,t.strokeRect(12,12,1e3,232),t.fillStyle="#ff581c",t.fillRect(24,24,241,208),Jl(t,148,142,201,"white"),t.fillStyle="#fff4d8",t.font="140px Anton, Impact, sans-serif",t.fillText("PUERTO  07",305,189)}),s.fan=ei(256,256,t=>{t.fillStyle="#18212c",t.fillRect(0,0,256,256),t.translate(128,128);for(let e=0;e<8;e++)t.rotate(Math.PI/4),t.fillStyle="#4b5760",t.beginPath(),t.ellipse(6,64,17,50,-.27,0,Math.PI*2),t.fill();t.strokeStyle="#86939a",t.lineWidth=2;for(let e=12;e<124;e+=7)t.beginPath(),t.arc(0,0,e,0,Math.PI*2),t.stroke();for(let e=0;e<8;e++)t.rotate(Math.PI/4),t.fillRect(-2,0,4,123);t.fillStyle="#a5adb0",t.beginPath(),t.arc(0,0,16,0,Math.PI*2),t.fill()}),s.vents=ei(256,256,(t,e,i)=>{t.fillStyle="#151f2a",t.fillRect(0,0,e,i);for(let n=0;n<i;n+=8)t.fillStyle="#748086",t.fillRect(0,n,e,4),t.fillStyle="#bdc4c0",t.fillRect(0,n,e,1.3);for(let n=0;n<e;n+=32)t.fillStyle="#889094",t.fillRect(n,0,2,i)}),s.door=ei(256,512,(t,e,i)=>{t.fillStyle="#414e57",t.fillRect(0,0,e,i),t.strokeStyle="#222b36",t.lineWidth=8,t.strokeRect(12,12,232,500),t.fillStyle="#ededdb",t.fillRect(50,72,160,56),t.fillStyle="#202933",t.font="33px Anton, Impact, sans-serif",t.fillText("ACCESO",77,115),t.fillStyle="#101820",t.fillRect(35,237,19,45),t.fillStyle="#c9c5b8",t.fillRect(37,242,42,10);for(let n=365;n<469;n+=10)t.fillStyle="#172334",t.fillRect(56,n,145,7),t.fillStyle="#929792",t.fillRect(56,n,145,1)}),s.ao=ei(128,128,(t,e,i)=>{let n=t.createImageData(e,i);for(let r=0;r<e*i;r++){let a=Math.abs(r%128-63.5)/64,o=Math.abs(Math.floor(r/128)-63.5)/64;n.data[r*4+3]=185*(1-a**5)*(1-o**5)}t.putImageData(n,0,0)}),s}async function Wf(){let s=new Zr,t={};await Promise.all(Object.entries({sky:Df,loft:Bf,glass:kf,concrete:Lf,flats:Ff,mural:Of,vuela:zf,ola:Nf,lince:Uf,cement:Hf,bitumen:Vf,olive:$f,decking:Gf}).map(async([o,c])=>{let l=t[o]=await s.loadAsync(c);l.colorSpace=Ke,l.anisotropy=o==="concrete"?8:4,l.wrapS=l.wrapT=o==="sky"||o==="olive"?Ai:Zn}));let e={},i={value:0},n={value:new P},r=(o={})=>new Ln({vertexColors:!0,...o});e.solid=r(),e.olive=r({map:t.olive,side:Re,alphaTest:.4,alphaToCoverage:!0}),e.decking=r({map:t.decking}),e.solar=new bn({map:t.glass,vertexColors:!0,specular:5732761,shininess:54}),e.steel=new bn({vertexColors:!0,shininess:30,specular:3950162}),e.glow=new He({vertexColors:!0}),e.concrete=r({map:t.concrete}),e.floor=new bn({vertexColors:!0,map:t.concrete,bumpMap:t.concrete,bumpScale:.0045,shininess:9,specular:2433831}),e.floor.onBeforeCompile=o=>{o.fragmentShader=o.fragmentShader.replace("#include <normal_fragment_maps>",`
      if (bumpScale>0. && vViewPosition.z<23.) {
        #include <normal_fragment_maps>
      }
    `).replace("#include <map_fragment>",`
      #include <map_fragment>
      vec2 uv=vMapUv;
      vec2 f=abs(fract(uv*1.35+.018)-.5);
      float seam=1.-smoothstep(.0,.004+fwidth(uv.x)+fwidth(uv.y),.5-max(f.x,f.y));
      float m=texture2D(map,uv*.31).g;
      diffuseColor.rgb *= (.76+m*.53)*(1.-seam*.45);
      diffuseColor.rgb *= vec3(.99,1.,1.056);
    `)},e.mural=r({map:t.mural}),e.ola=r({map:t.ola}),e.lince=r({map:t.lince}),e.timber=r({map:t.decking}),e.timber.onBeforeCompile=o=>{o.vertexShader=o.vertexShader.replace("#include <uv_vertex>",`#include <uv_vertex>
 vMapUv=vec2(uv.y,uv.x*3.);`)},e.paintSteel=new bn({map:t.cement,vertexColors:!0,shininess:27,specular:3425108}),e.vuela=r({map:t.vuela}),e.cement=r({map:t.cement}),e.bitumen=new bn({vertexColors:!0,map:t.bitumen,specular:3158070,shininess:13});for(let o of["loft","flats","glass"]){let c=o==="glass",l=e[o]=r({map:t[o]});l.customProgramCacheKey=()=>o,l.onBeforeCompile=h=>{h.uniforms.uNight=i,h.uniforms.uSun=n,h.fragmentShader=`uniform float uNight; uniform vec3 uSun;
`+h.fragmentShader.replace("#include <opaque_fragment>",`
        vec2 cell=floor(vMapUv*vec2(${c?"12.,6.":o==="loft"?"4.,3.":"6.,4."}));
        float rand=fract(sin(dot(mod(cell,133.),vec2(12.9898,78.233)))*43758.5453);
        float win=smoothstep(.002,.032,diffuseColor.b)*smoothstep(-.012,.025,diffuseColor.b-diffuseColor.r*.85);
        vec3 refl=inverseTransformDirection(reflect(-normalize(vViewPosition),normal),viewMatrix);
        float gloss=pow(max(0.,dot(refl,uSun)),45.)*.65;
        float angle=1.-abs(dot(normalize(vViewPosition),normal));
        float shine=.65+angle*angle*.58;
        outgoingLight+=win*(vec3(.12,.195,.28)*max(0.,.39+refl.y*.66)*shine+vec3(1.,.72,.38)*gloss)*(1.-uNight*.9);
        outgoingLight+=win*uNight*step(.60,rand)*mix(vec3(.86,.43,.12),vec3(.65,.86,1.),smoothstep(.86,.94,rand))*(.21+rand*.37);
        #include <opaque_fragment>
      `)}}let a=f1();for(let[o,c]of Object.entries(a))o==="ao"?e.ao=new He({map:c,color:792360,transparent:!0,opacity:.65,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}):e[o]=r({map:c,alphaTest:.43,side:Re});return{materials:e,maps:t,dec:a,night:i,sun:n}}var _a=[{name:"Hora dorada",clock:"19:42",sun:[.36,.307,-.91],key:16765843,power:4.15,top:13164543,bottom:12954794,ambient:1.52,haze:13488606,density:.0039,sky:0,night:0},{name:"Mediod\xEDa",clock:"13:10",sun:[.41,.84,.38],key:16774109,power:3.05,top:14215935,bottom:15322306,ambient:1.82,haze:12704751,density:.0042,sky:1,night:0},{name:"Hora azul",clock:"21:18",sun:[-.44,.38,-.9],key:16756635,power:1.26,top:10928383,bottom:12356767,ambient:1.57,haze:10395844,density:.0053,sky:2,night:.48},{name:"Medianoche",clock:"00:05",sun:[.55,.7,-.49],key:10536959,power:1.82,top:12111103,bottom:9862817,ambient:.88,haze:2438231,density:.00575,sky:3,night:1}],Zl=class{constructor(t,e){this.scene=t,this.bundle=e,this.skyLight=new qr,this.sun=new $s,this.rim=new $s(16770777,.44),this.rim.position.set(-5,3,7),this.sun.castShadow=!0,this.sun.shadow.normalBias=.021,this.sun.shadow.bias=-23e-5,this.sun.shadow.radius=2.2,this.sun.shadow.mapSize.set(2048,2048),Object.assign(this.sun.shadow.camera,{left:-23,right:23,top:23,bottom:-23,near:1,far:113}),this.sun.shadow.camera.updateProjectionMatrix(),this.sun.shadow.intensity=.93,t.add(this.skyLight,this.sun,this.sun.target,this.rim),this.sky=new Te(new Yn(640,48,30),new fi({depthWrite:!1,side:Je,uniforms:{tex:{value:e.maps.sky},vSun:e.sun,period:{value:0},elapsed:{value:0},rain:{value:0}},vertexShader:`
        varying vec3 vDir;
        void main(){
          vDir=position;
          vec4 pos=projectionMatrix*modelViewMatrix*vec4(position,1.);
          gl_Position=pos.xyww;
        }`,fragmentShader:`
        uniform sampler2D tex;
        uniform vec3 vSun;
        uniform float period,elapsed,rain;
        varying vec3 vDir;
        float hash(vec2 p){return fract(sin(dot(mod(p,512.),vec2(12.9898,78.233)))*43758.5453);}
        void main(){
          vec3 d=normalize(vDir);
          float theta=atan(d.x,-d.z);
          float s=fract((theta-.42)/6.2831853+elapsed*.000065);
          float u=abs(2.*s-1.);
          float h=asin(d.y)/.83;
          float v=clamp(.066+h*1.03,0.,1.);
          vec3 base=texture2D(tex,vec2(u,v)).rgb;
          float day=step(.5,period)*(1.-step(1.5,period));
          float dusk=step(1.5,period)*(1.-step(2.5,period));
          float night=step(2.5,period);
          vec3 color=mix(base,vec3(.013,.079,.239),smoothstep(.76,1.04,h));
          vec3 sunny=mix(vec3(.026,.26,.61),vec3(.86,.95,1.),pow(1.-clamp(d.y,0.,1.),4.6));
          color=mix(color,mix(sunny,vec3(.99,.97,.94),smoothstep(.28,.92,base.r))*.87+color.b*.16,day);
          color=mix(color,color*vec3(.65,.39,.73)+vec3(.036,.045,.155),dusk);
          vec3 deep=vec3(.004,.012,.042)+base*vec3(.039,.062,.105);
          vec2 pos=vec2(theta,asin(d.y))*256.;
          float stars=step(.995,hash(floor(pos)))*(1.-smoothstep(.03,.31,length(fract(pos)-.5)));
          deep+=stars*smoothstep(.04,.44,d.y)*.65;
          color=mix(color,deep,night);
          float sun=max(0.,dot(d,vSun));
          vec3 glow=mix(vec3(1.,.47,.105),vec3(.76,.91,1.),max(night,day));
          color+=glow*(pow(sun,9.)*.16+pow(sun,48.)*.32+pow(sun,500.)*.68)*(1.-night*.8)*(1.-dusk*.59);
          color+=mix(vec3(1.,.94,.76),vec3(.7,.82,1.),night)*smoothstep(.99951,.99964,sun)*1.7;
          vec3 fog=mix(vec3(.88,.68,.58),vec3(.6,.79,.91),day);
          fog=mix(fog,vec3(.43,.39,.62),dusk);
          fog=mix(fog,vec3(.021,.043,.095),night);
          color=mix(fog,color,smoothstep(-.075,.125,d.y));
          vec3 cloud=vec3(.29,.375,.51)*(.42+dot(base,vec3(.26,.64,.1)))*(1.-night*.88);
          color=mix(color,cloud,rain*.68);
          gl_FragColor=vec4(color,1.);
          #include <colorspace_fragment>
        }`})),this.sky.frustumCulled=!1,this.sky.renderOrder=120,t.add(this.sky),this.set(0)}set(t,e=!1){this.wet=e;let i=this.light=_a[t]||_a[0],{sun:n,night:r}=this.bundle;this.sun.color.set(i.key),this.sun.intensity=i.power,this.skyLight.color.set(i.top),this.skyLight.groundColor.set(i.bottom),this.skyLight.intensity=i.ambient,this.rim.intensity=.49+i.night*.25,this.rim.color.set(i.night>.7?16748643:16771535),n.value.fromArray(i.sun).normalize(),r.value=i.night,this.sky.material.uniforms.period.value=i.sky,this.sky.material.uniforms.rain.value=e?1:0,e&&(this.sun.intensity*=.66,this.skyLight.color.lerp(new Rt(11322850),.36),this.skyLight.intensity*=.97),this.scene.fog=new Er(i.haze,i.density*(e?1.39:1)),e&&this.scene.fog.color.lerp(new Rt(i.night>.7?1977937:9940944),.57),this.scene.background=new Rt(i.haze),this.bundle.materials.launch.emissive.set(16730635).multiplyScalar(i.night*.28),this.bundle.materials.arrows.emissive.set(15005695).multiplyScalar(i.night*.38),this.bundle.materials.logo.emissive.set(16723467).multiplyScalar(i.night*.18)}update(t,e,i){this.sky.position.copy(t.position),this.sky.material.uniforms.elapsed.value=i;let n=this.sun.position,r=this.sun.target.position;r.set(e.x,e.y,e.z),n.copy(r).addScaledVector(this.bundle.sun.value,59)}},Yl=class{constructor(t,e,i){this.flags=[];let n=Fe(147),r=new Ln({map:e.dec.logo,side:Re});for(let d of i){let f=new Te(new di(1.19,1.05,9,3),r);f.position.set(d.x+.595,d.y+3.65,d.z),this.flags.push(f),t.add(f)}let a=new xe;a.setAttribute("position",new $t([-.9,.2,0,-.35,.31,-.14,0,.03,.08,0,.03,.08,-.35,.31,-.14,0,0,-.18,.9,.2,0,.35,.31,-.14,0,.03,.08,0,.03,.08,.35,.31,-.14,0,0,-.18],3));let o=this.flock=new Dn(a,new He({color:4278357,side:Re}),36);t.add(o),o.frustumCulled=!1;let c=this.traffic=new Dn(new Xe(1.5,1.3,3.8),new Ln,63);for(let d=0;d<c.count;d++)c.setColorAt(d,new Rt([14607081,5858675,12404526,6914200,12627342][d%5]));t.add(c),c.frustumCulled=!1;let l=new xe,h=[];for(let d=0;d<660;d++)h.push((n()-.5)*68,n()*23-4,(n()-.5)*65);l.setAttribute("position",new $t(h,3));let u=this.dust=new kr(l,new zs({color:16767912,size:.027,transparent:!0,opacity:.61,depthWrite:!1,blending:wn}));t.add(u),this.dummy=new Me}update(t,e){let i=this.dummy;for(let n of this.flags){if(n.visible=n.position.distanceToSquared(e.position)<95**2,!n.visible)continue;let r=n.geometry.attributes.position;for(let a=0;a<r.count;a++){let o=a%10/9;r.setZ(a,o*(.22*Math.sin(6*o-5*t+n.position.x)+.09*Math.sin(o*11-10*t+a*.01))+.23*o),r.setY(a,.525-1.05*Math.floor(a/10)/3-.118*o+.035*o*Math.cos(t*6-8*o))}r.needsUpdate=!0}for(let n=0;n<this.flock.count;n++){let r=Math.floor(n/9),a=t*.135+n*.062+r*.68,o=26+Math.sin(n*18)*10;i.position.set(-30+r*21+Math.sin(a)*o,12+r*2.7+Math.sin(n*19)*2.3+Math.sin(a*4),-25-r*52+Math.cos(a)*o),i.rotation.set(.16,-a-1.56,Math.sin(a*3)*.42),i.scale.set(.93,.8+Math.sin(n+t*5)*.51,.85),i.updateMatrix(),this.flock.setMatrixAt(n,i.matrix)}this.flock.instanceMatrix.needsUpdate=!0,i.rotation.set(0,0,0),i.scale.set(1,1,1);for(let n=0;n<this.traffic.count;n++){let r=n%2===0?1:-1;i.position.set(n%8*24-84+r*.87,-35.28,((t*(5+n%4)+n*63)%282-141)*r-86),i.updateMatrix(),this.traffic.setMatrixAt(n,i.matrix)}this.traffic.instanceMatrix.needsUpdate=!0,this.dust.position.set(Math.round(e.position.x/21)*21+Math.sin(t*.23)*2,Math.sin(t*.48)*.5,Math.round(e.position.z/21)*21+t*.12%7),this.dust.rotation.y=t*.045}};var ql=(s,t=1,e=en)=>new He({color:s,transparent:t<1,opacity:t,side:e,depthWrite:t>=1}),ln=(s,t,e,i=0,n=0,r=0)=>{let a=new Te(t,e);return a.position.set(i,n,r),s.add(a),a},p1=()=>ei(128,128,s=>{let t=s.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,"#fff"),t.addColorStop(.14,"#ffffff95"),t.addColorStop(.52,"#ffffff23"),t.addColorStop(1,"#ffffff00"),s.fillStyle=t,s.fillRect(0,0,128,128)});function m1(s,t){let e=new yi,i=new Hr(.401,.401,.079,6),n=ln(e,i,t);n.rotation.x=Math.PI*.5,ln(e,new Wr(.441,.014,5,6),ql(16768892));let r=new He({map:s,color:16777215,alphaTest:.55,side:Re});for(let a of[-1,1]){let o=ln(e,new di(.52,.52),r,0,0,a*.044);a===-1&&(o.rotation.y=Math.PI)}return e}function Xf(){let s=new yi,t=ql(16736294,.96,Re),e=ql(16732183,.095,Re),i=ql(16775629,.96,Re),n=new He({map:ei(128,128,a=>{let o=a.createLinearGradient(0,0,0,128);o.addColorStop(0,"#fff0"),o.addColorStop(1,"#fff9"),a.fillStyle=o,a.fillRect(0,0,128,128)}),transparent:!0,color:16742431,depthWrite:!1,side:Re,blending:wn});for(let a of[-1,1]){ln(s,new Xe(.115,3.55,.125),t,2.77*a,1.77,0),ln(s,new Xe(.04,3.61,.14),i,2.67*a,1.8,0);for(let o=0;o<3;o++){let c=ln(s,new Xe(.12,.26,.14),t,a*(2.45+o*.18),3.35+.09*o,0);c.rotation.z=-a*.38}}ln(s,new di(5.47,2.1),n,0,1.05,0),ln(s,new di(5.47,1.6),e,0,.8,0),ln(s,new Xe(5.51,.045,.36),t,0,.048,0);let r=ln(s,new Gr(2.85,2.91,56),t,0,.038,0);return r.rotation.x=-Math.PI*.5,{grp:s,glow:t,M:n,trans:e}}var jl=class{constructor(t,e,i){this.scene=t,this.city=i,this.gate=Xf(),this.next=Xf();let n=this.glowTex=p1();t.add(this.gate.grp,this.next.grp);let r=new qn({color:16747029,emissive:16734989,emissiveIntensity:.67,roughness:.27,metalness:.6}),a=m1(e.dec.start,r);this.tokens=i.pickups.map(l=>{let h=a.clone();h.position.set(l.x,l.y,l.z),t.add(h);let u=new Dr(new Ns({map:n,transparent:!0,color:16748053,depthWrite:!1,blending:wn}));return u.scale.set(2.28,2.28,1),h.add(u),h}),this.rng=Fe(541),this.particles=[];let o=new di(.12,.12),c=new He({map:n,blending:wn,transparent:!0,opacity:.76,depthWrite:!1});this.components=new Dn(o,c,138),t.add(this.components),this.components.frustumCulled=!1,this.components.count=0,this.o=new Me,this.ghost=null,this.reset()}reset(){this.sceneActive=!1,this.gate.grp.visible=this.next.grp.visible=!1;for(let t of this.tokens)t.visible=!1;this.ghost&&(this.ghost.root.visible=!1),this.particles.length=0,this.components.count=0}puff(t,e=9,i=!1,n=!1){for(let r=0;r<e;r++){let a=this.rng()*Ce,o=(.56+this.rng()*1.34)*(n?1.9:1),c=.26+this.rng()*(n?.72:.32);this.particles.push({x:t.x+(this.rng()-.5)*.49,z:t.z+(this.rng()-.5)*.49,y:t.y+(n?.82:.087),vx:Math.sin(a)*o,vy:this.rng()*(n?4.7:1.75),vz:Math.cos(a)*o,t:c,d:c,bright:i,size:(i?.63:2.55)*(this.rng()+.5)})}this.particles.length>138&&this.particles.splice(0,this.particles.length-138)}update(t,e,i,n,r,a=!0){this.sceneActive=!0;let o=t.runner,c=t.target,l=t.course?.gates[t.gate+1],h=!1;for(let[u,d]of[[this.next,l],[this.gate,c]])u.grp.visible=!!d,d&&(h=d===t.course.gates.at(-1),u.grp.position.set(d.x,d.y+.023,d.z),u.grp.rotation.y=d.yaw,u.grp.scale.x=d.width?Math.min(1,d.width/5.5):1,u.glow.color.set(h?5177308:d===c?16736279:16760422),u.glow.opacity=d===c?.86+Math.sin(i*5)*.12:.35,u.M.color.copy(u.glow.color),u.trans.color.copy(u.glow.color),u.M.opacity=d===c?1:.27);for(let u of this.city.pickups){let d=this.tokens[u.id];d.visible=!t.course&&!t.lesson&&!t.pickupSet.has(u.id)&&d.position.distanceToSquared(e.position)<3721,d.visible&&(d.position.y=u.y+.116*Math.sin(i*2.35+u.id),d.rotation.set(0,i*1.63+u.id,.14))}if(this.ghost&&(this.ghost.root.visible=!1),r&&t.ghost.length){let u=t.ghostPose;u&&(this.ghost||(this.ghost=new Qs(1,!0),this.scene.add(this.ghost.root)),this.ghost.root.visible=Math.hypot(u.x-o.x,u.z-o.z,u.y-o.y)>.58,this.ghost.pose(u,n))}this.advance(e,n,a)}advance(t,e,i){if(!i){this.components.count=0;return}let n=this.o;for(let a=this.particles.length-1;a>=0;a--){let o=this.particles[a];if((o.t-=e)<=0){this.particles.splice(a,1);continue}o.x+=o.vx*e,o.z+=o.vz*e,o.y+=o.vy*e,o.vy-=e*(o.bright?6.6:1.1)}let r=new Rt;this.components.count=this.particles.length,this.particles.forEach((a,o)=>{let c=a.t/a.d;n.position.set(a.x,a.y,a.z),n.quaternion.copy(t.quaternion),n.scale.setScalar(a.size*(a.bright?1:.6+.58*(1-c))),n.updateMatrix(),this.components.setMatrixAt(o,n.matrix),this.components.setColorAt(o,r.set(a.bright?16755510:16112579).multiplyScalar((a.bright?4:.42)*c))}),this.components.instanceMatrix.needsUpdate=!0,this.components.instanceColor&&(this.components.instanceColor.needsUpdate=!0)}};var c2=new Rt,Gh=new Map;function Jf(s){return s?.isColor?s:(Gh.has(s)||Gh.set(s,new Rt(s)),Gh.get(s))}var Zf=[[0,0,1],[1,0,0],[0,0,-1],[-1,0,0],[0,1,0],[0,-1,0]],tr=class{constructor(t,e){this.scene=t,this.mats=e,this.buckets=new Map,this.meshes=[],this.a=new P,this.b=new P}use(t){this.buckets.has(t)||this.buckets.set(t,{p:[],n:[],uv:[],c:[],idx:[],spans:[]});let e=this.buckets.get(t);return this.zone&&e.spans.at(-1)?.box!==this.zone&&e.spans.push({start:e.idx.length,box:this.zone}),e}bounds(t,e,i,n,r,a,o=!1){let c=new Pi(new P(t-i/2,r,e-n/2),new P(t+i/2,a,e+n/2));c.detail=o,c.x=t,c.z=e,this.zone=c}quad(t,e,i,n,r,a,o=1,c=1,l=null,h=1,u=1,d=0,f=0){let p=this.use(t),v=p.p.length/3,g=Jf(e);if(p.p.push(...i,...n,...r,...a),p.idx.push(v,v+1,v+2,v,v+2,v+3),!l){let m=this.a.set(n[0]-i[0],n[1]-i[1],n[2]-i[2]);this.b.set(r[0]-i[0],r[1]-i[1],r[2]-i[2]),m.cross(this.b).normalize(),l=[m.x,m.y,m.z]}for(let m=0;m<4;m++){p.n.push(...l);let _=m<2?h:u;p.c.push(g.r*_,g.g*_,g.b*_)}p.uv.push(d,f,d+o,f,d+o,f+c,d,f+c)}face(t,e,i,n,r,a,o,c,l,h=1,u=1,d=1,f=1){let p=n-o*.5,v=n+o*.5,g=r-c*.5,m=r+c*.5,_=a-l*.5,A=a+l*.5,y;switch(t){case 0:y=[[p,g,A],[v,g,A],[v,m,A],[p,m,A]];break;case 1:y=[[v,g,A],[v,g,_],[v,m,_],[v,m,A]];break;case 2:y=[[v,g,_],[p,g,_],[p,m,_],[v,m,_]];break;case 3:y=[[p,g,_],[p,g,A],[p,m,A],[p,m,_]];break;case 4:y=[[p,m,A],[v,m,A],[v,m,_],[p,m,_]];break;case 5:y=[[p,g,_],[v,g,_],[v,g,A],[p,g,A]];break}this.quad(e,i,...y,h,u,Zf[t],d,f)}box(t,e,i,n,r,a,o,c="solid",l=4,h=.79,u=1,d=!0){for(let f=0;f<(d?6:5);f++){let p=f===1||f===3?a:n,v=f>=4?a:r;this.face(f,c,o,t,e,i,n,r,a,p/l,v/l,f<4?h:u,u)}}plane(t,e,i,n,r,a,o="solid",c=0,l=1,h=1){let u=Math.cos(c),d=Math.sin(c),f=n*.5,p=r*.5,v=(g,m)=>[t+g*f*u+m*p*d,e,i-g*f*d+m*p*u];this.quad(o,a,v(-1,1),v(1,1),v(1,-1),v(-1,-1),l,h,Zf[4])}beam(t,e,i,n,r="solid",a=6,o=i,c=!0){let l=e[0]-t[0],h=e[1]-t[1],u=e[2]-t[2],d=Math.hypot(l,h,u);if(d<1e-4)return;let f=new P(l/d,h/d,u/d),p=Math.abs(f.y)>.96?new P(1,0,0):new P(0,1,0),v=new P().crossVectors(f,p).normalize(),g=new P().crossVectors(f,v),m=this.use(r),_=Jf(n),A=m.p.length/3,y=(T,M)=>{let x=m.p.length/3;for(let w=0;w<a;w++){let I=(A+2*w+T)*3;m.p.push(m.p[I],m.p[I+1],m.p[I+2]),m.n.push(f.x*M,f.y*M,f.z*M),m.c.push(_.r,_.g,_.b),m.uv.push(0,0)}for(let w=1;w<a-1;w++)M>0?m.idx.push(x,x+w,x+w+1):m.idx.push(x,x+w+1,x+w)};for(let T=0;T<=a;T++){let M=T/a*Math.PI*2,x=Math.cos(M),w=Math.sin(M),I=v.x*x+g.x*w,R=v.y*x+g.y*w,L=v.z*x+g.z*w;if(m.p.push(t[0]+I*i,t[1]+R*i,t[2]+L*i,e[0]+I*o,e[1]+R*o,e[2]+L*o),m.n.push(I,R,L,I,R,L),m.uv.push(T/a,0,T/a,d/3),m.c.push(_.r*.82,_.g*.82,_.b*.82,_.r,_.g,_.b),T<a){let k=A+2*T;m.idx.push(k,k+2,k+1,k+1,k+2,k+3)}}c&&(y(0,-1),y(1,1))}post(t,e,i,n,r,a,o="solid",c=8,l=n){this.beam([t,e,i],[t,e+r,i],n,a,o,c,l)}cable(t,e,i,n=.024,r=2107184){let a=t;for(let o=1;o<=12;o++){let c=o/12,l=t.map((h,u)=>h+(e[u]-h)*c-(u===1?i*4*c*(1-c):0));this.beam(a,l,n,r,"solid",4,n,!1),a=l}}flush(t="near",e=null){for(let[i,n]of this.buckets){if(!n.p.length)continue;let r=new xe;for(let[o,c,l]of[["position","p",3],["normal","n",3],["color","c",3],["uv","uv",2]])r.setAttribute(o,new $t(n[c],l));r.setIndex(n.idx),r.computeBoundingSphere();let a=new Te(r,this.mats[i]);if(a.receiveShadow=!["ao","glow","windows","lights"].includes(i)&&t!=="far",a.castShadow=a.receiveShadow&&t!=="city"&&!["arrows","emblem","launch","mural","lince","ola","vuela","logo","sign","vents","fan","door","label","line","floor","start"].includes(i),a.renderOrder=i==="floor"||i==="bitumen"?-5:t==="city"?-2:t==="far"?12:t==="cranes"?5:0,a.name=t+"/"+i,a.userData={group:t,center:e,shadow:a.castShadow},n.idx.length>4200&&n.spans.length>1&&n.spans[0].start===0){let o=r.index.array.slice();r.index.setUsage(vh);let c=n.spans.map(({box:l,start:h},u)=>({box:l,data:o.subarray(h,n.spans[u+1]?.start??o.length),show:!0}));a.userData.parts=c}i==="ao"&&(a.renderOrder=1),this.meshes.push(a),this.scene.add(a)}this.buckets.clear(),this.zone=null}};function Wh(s,t,e,i,n){let r=s.userData.parts;if(!r)return;let a=!1;for(let c of r){let l=c.box;if(l.frame!==i){l.frame=i;let u=(t.position.x-l.x)**2+(t.position.z-l.z)**2;l.draw=(!l.detail||u<n*n)&&e.intersectsBox(l),l.close=u<1521}let h=l.draw||s.castShadow&&l.close;h!==c.show&&(a=!0,c.show=h)}let o=s.geometry;if(a){let c=0;for(let l of r)l.show&&(o.index.array.set(l.data,c),c+=l.data.length);o.setDrawRange(0,c),c&&(o.index.clearUpdateRanges(),o.index.addUpdateRange(0,c),o.index.needsUpdate=!0)}o.drawRange.count||(s.visible=!1)}var Kl=6122099,er=2372674,g1=[14437151,3373931,16101943,1604998],v1=[16024358,14400654,1983070,8645100],x1=[15133376,14611113,13429423,15397775,11257778,16777166];function ya(s,t,e,i,n,r,a=5){let o=Fe(r);for(let c=0;c<a;c++){let l=r+Ce*(c+o()*.48)/a,h=Math.sin(l),u=Math.cos(l),d=n*(.12+o()*.73),f=n*(.73+o()*.38),p=n*(.43+.16*o()),v=t+n*(o()-.5)*.24,g=i+n*(o()-.5)*.24,m=v+h*d,_=g+u*d,A=e+f;s.quad("olive",x1[Math.floor(o()*6)],[v-u*p,e,g+h*p],[v+u*p,e,g-h*p],[m+u*p,A,_-h*p],[m-u*p,A,_+h*p],1,1,[h*.6,.8,u*.6],.56,1.28)}}function _1(s,t,e,i,n){let r=Fe(n);s.box(t,e+.34,i,.87,.68,.87,9863787,"concrete"),s.box(t,e+.69,i,.92,.07,.92,6635826),s.beam([t,e+.6,i],[t+.11,e+2.03,i],.086,6506291,"solid",6,.052);for(let a=0;a<6;a++){let o=Ce*a/6+n,c=.42+r()*.52,l=t+.11+Math.sin(o)*c,h=i+Math.cos(o)*c,u=e+2.64+r()*.94;s.beam([t+.068,e+1.48+a*.082,i],[l,u,h],.056,6636850,"solid",5,.019),ya(s,l,u-.43,h,.97+r()*.41,n*29+a,8),ya(s,(t+l)*.5,u-.74,(i+h)*.5,.87+r()*.34,n*13+a)}}function y1(s,t,e,i,n,r){for(let a of[-1,1]){for(let o of[-1,1])s.box(t+a*n/2,e+2.18,i+o*r/2,.095,4.36,.095,er,"steel");s.box(t+a*n/2,e+4.37,i,.14,.16,r+.34,er,"steel")}for(let a=-r/2;a<r/2;a+=.42)s.box(t,e+4.51,i+a,n+.5,.1,.155,12946257,"decking")}function Yf(s,t){let{x:e,y:i,z:n,route:r,order:a,w:o,d:c}=t,l=c>o,h=l?c:o,u=l?o:c,d=g1[r],f=(m,_,A)=>[e+(l?m:A),i+_,n+(l?A:m)],p=(m,_,A,y,T,M,x,w="solid")=>s.box(...f(m,_,A),l?y:M,T,l?M:y,x,w),v=u/2-.14,g=h/2-.33;if(p(0,-.22,0,u,.28,h,d),r===1)p(0,-.061,0,u-.05,.115,h,10250821),s.plane(e,i,n,u-.05,h,16774888,"decking",l?0:Math.PI*.5,u/3.15,h/2.42);else if(r===3){p(0,-.07,0,u,.14,h,9025215,"bitumen");for(let m of[-1,1]){p(m*(v-.16),.003,0,.22,.009,h,3916224);for(let _=-g;_<g;_+=1.14)p(m*(v-.36),.003,_,.19,.009,.04,15790295)}}else if(r===0){p(0,-.061,0,u,.115,h,9600106,"concrete");for(let m=-v;m<v+.1;m+=.3)p(m,.005,0,.026,.016,h,6050120)}else{p(0,-.076,0,u,.155,h,9213077,"steel");for(let m=-g;m<g+.1;m+=.52)p(0,.006,m,u,.013,.024,4345435)}for(let m of[-1,1]){p(m*(v+.088),-.066,0,.104,.15,h,v1[r]),p(m*(v+.108),-.33,0,.14,.083,h,Kl);for(let _ of[-1,1])p(m*v,-.1,g*_,.205,.211,.42,er,"steel"),p(m*v,-.025,g*_,.152,.08,.36,r===2?6026492:16760947,"glow");if(r===1)for(let _=0;_<3;_++){let A=(_-1)*.34,y=a%2?g-.19:-g+.19;p(m*(v-.13),.125,A+y*.67,.32,.28,.32,12754302),ya(s,...f(m*(v-.13),.235,A+y*.67),.38+_*.095,_*29+a*31+m,4)}}if(l&&[0,1,2,3].includes(r))for(let m of[-1,1]){let _=Math.min(v,1.12);for(let A of[-1,1]){let y=A*g*.77;p(m*_,(ye-i)*.5,y,.18,i-ye-.23,.18,d),s.beam(f(m*_,-4,y),f(m*v,-.28,y),.087,er,"solid",4);for(let T=-4;T>ye-i;T-=5.9)s.beam(f(m*_,T,y),f(-m*_,T-5.8,y),.056,Kl,"solid",4)}p(m*_,-3.96,0,.19,.16,g*1.6,d),s.beam(f(m*_,-.29,g*.77),f(m*_,-4,-g*.77),.082,er,"solid",4)}else{for(let m of[-1,1]){p(0,-.98,m*g,u,.205,.21,d);for(let _ of[-1,1])s.beam(f(_*v,-.29,-m*g),f(_*v,-.98,m*g),.061,Kl,"solid",4)}if(r!==2||a!==7)for(let m of[-1,1]){let _=f(m*v,0,0);s.post(_[0],ye,_[2],.151,i-ye-.24,er,"steel",5)}}if(r===1&&((a%2===0||a===5)&&_1(s,e+o*.5-.53,i,n-.19*c,a+2),(a===2||a===6)&&y1(s,e,i,n,o-.35,c*.56)),r===2&&(a===1||a===5||t.terminal)){let m=e-o/2+.24,_=n-c*.29;s.post(m,i,_,.078,4.7,Kl,"steel");for(let A=0;A<3;A++)s.box(m,i+3.3+A*.55,_,.13,.084,1.86-A*.42,3226955);s.post(m,i+4.65,_,.093,.3,16727296,"glow")}(t.terminal||a===0)&&s.face(0,"label",16777215,e,i-.3,n+c*.5+.02,Math.min(o,2.4),.53,0)}var ir=16730639,Xh=16751399,Jh=2108470,ge=6977407,Zh=16775659,Yh=15657434,ba=1471617,be=3753296,b1=[15851472,16182239,15526367,14410466,15657956,14868958],w1=[16250613,13951476,16777215,15655380,16051949,14870239];function Ql(s,t,e,i,n,r,a,o,c,l=.32){let h=r-a,u=o==="loft"?[15,10.8]:o==="glass"?[19,19]:[19,13.6];for(let d=0;d<4;d++){let f=d%2?n:i;s.face(d,o,c,t,r-h/2,e,i,h,n,Math.max(.5,Math.round(f/u[0]*2)/2),Math.round(h/u[1]*3)/3,l,1)}}function S1(s,t,e){let{x:i,z:n,w:r,d:a,y:o,style:c}=t;s.bounds(i,n,r+1,a+1,ye,o+.5);let l=b1[t.roof%6],h=w1[(t.roof+2)%6];Ql(s,i,n,r,a,o-.6,ye,c,h),s.box(i,o-.59,n,r+.09,.32,a+.09,be,"solid",4,.54,1,!1),s.box(i,o-.269,n,r+.19,.39,a+.19,l,"concrete",3,.63,1,!1);let u=t.area===0||t.area===2&&t.roof%3!==0||t.c!==0&&t.area===1&&t.j%3===0;s.face(4,u?"bitumen":"floor",l,i,o,n,r,0,a,r/4.5,a/4.5);for(let d of[-1,1]){s.bounds(i,n,r+1,a+1,o-1,o+.5),s.box(i+d*(r/2-.068),o-.004,n,.195,.055,a+.09,ge,"steel"),s.box(i,o-.004,n+d*(a/2-.068),r+.08,.055,.195,ge,"steel"),s.bounds(i,n,r+3,a+3,ye,o+.2,!0);let f=i+d*(r/2-.27),p=n+d*(a/2-.27);if(s.box(f,o-4,n+(a*.5+.12)*d,.145,7.5,.165,be),s.box(i+d*(r/2+.1),o-6,p,.12,11,.17,be),t.area!==2){s.post(f-d*.25,ye,p+d*.53,.095,o-ye-.28,5656393,"steel");for(let v=1;v<o-ye-.2;v+=3.5)s.box(f-d*.25,o-v,p+d*.47,.255,.09,.38,ge)}for(let v=0;v<3;v++)s.box(i+(v-1)*r*.36,o-.51,n+d*(a/2+.123),1.25,.13,.08,11777715)}if(t.roof%4===0&&(s.face(0,"label",16777215,i,o-1.42,t.s+.012,4,.93,0),s.face(3,"logo",16777215,t.l-.023,o-2.37,n,0,3.2,3.2)),t.roof%3===0)for(let d=4;d<38;d+=7.1){s.box(i-r*.5-.51,o-d,n-.3,.95,.18,a*.58,be);for(let f=0;f<3;f++)s.box(i-r*.5-.92,o-d+.26+f*.34,n-.3,.06,.044,a*.58,ge)}for(let d=0;d<7;d++){let f=i+(e()-.5)*(r-4),p=n+(e()-.5)*(a-4);for(let v=0;v<6;v++){let g=f+e()*.49-.13,m=p+e()*.55-.28;s.quad("solid",7826274,[f,o+.005,p],[f+.015,o+.005,p-.02],[g+.012,o+.005,m-.01],[g,o+.005,m]),f=g,p=m}}}function qf(s,t,e,i,n){for(let r of[-1,1])s.post(t+r*.265,i+.14,e,.031,n+.42,ge,"steel");for(let r=.34;r<n+.15;r+=.31)s.box(t,i+r,e,.53,.042,.038,ge,"steel")}function M1(s,t,e,i,n,r,a,o,c=.16){let l=(h,u)=>[t+n*h,e+u,i+(1-n)*h];s.beam(l(-r/2,c),l(r/2,c),a,o,"steel",10);for(let h=-r/2+.22;h<r/2;h+=2.6)s.beam(l(h-.044,c),l(h+.044,c),a+.028,Jh,"solid",10),s.box(...l(h,c*.5),.18,c,.18,ge)}function T1(s,t){let{x:e,y:i,z:n,base:r,w:a,d:o}=t,c=a>o,l=Math.max(a,o),h=Math.ceil(l/1.82),u=(d,f)=>[e+(c?d:0),f,n+(c?0:d)];for(let d=0;d<=h;d++){let f=-l/2+d*l/h;s.beam(u(f,r),u(f,i),.044,be,"steel",8),s.box(...u(f,r+.04),.2,.08,.2,ge),s.beam(u(f,i-.25),u(f,i-.075),.049,Yh)}s.beam(u(-l*.5,i-.029),u(l*.5,i-.029),.061,ir,"steel",10),s.beam(u(-l*.5,i-.54),u(l*.5,i-.54),.034,ge,"steel",8);for(let d of[-1,1])for(let f=0;f<3;f++){let p=d*(l/2-.2-.195*f);s.beam(u(p-.06,i-.029),u(p+.06,i-.029),.063,Zh,"steel",10)}if(l>5){let d=l*.5-.92;s.box(...u(d,i-.3),c?.87:.034,.43,c?.034:.87,Jh);for(let f=0;f<2;f++){let p=c?f*2:f*2+1;s.face(p,"arrows",16777215,...u(d,i-.3),c?.53:.042,.37,c?.042:.53)}}}function A1(s,t){let{x:e,y:i,z:n,w:r,d:a,base:o,run:c}=t,l=i-o;for(let h=0;h<4;h++)s.face(h,"cement",15790319,e,o+l*.5,n,r,l,a,(h%2?a:r)/5.8,1,.71,1);if(s.box(e,i-.079,n,r+.023,.16,a+.023,ir,"steel"),c){let h=r>a;s.box(e,o+.85,n,r+.013,.26,a+.013,ba),s.box(e,o+1.052,n,r+.012,.044,a+.012,ba);for(let u of[-1,1])for(let d=0;d<4;d++){let f=(d-1.5)*.8,p=o+1.65,v=(g,m)=>[e+(h?g:u*(r/2+.02)),m,n+(h?u*(a/2+.02):g)];for(let g of[-1,1])s.beam(v(f+.21,p+g*.4),v(f-.12,p),.066,ir,"solid",4)}}else if(t.vault){s.box(e,i-.29,n,r+.02,.055,a+.02,be);for(let h of[-1,1])s.box(e+(r>a?h*(r/2-.37):0),o+.45,n+(r>a?0:h*(a/2-.37)),r>a?.16:r+.03,.8,r>a?a+.03:.16,Yh)}}function E1(s,t){let{x:e,y:i,z:n,w:r,d:a,base:o,l:c,r:l,s:h,n:u}=t,d=i-o,f=t.roof%3===0?16377028:16382452;for(let p=0;p<4;p++)s.face(p,"cement",f,e,o+d*.5,n,r,d,a,(p%2?a:r)/6,1,.56,1);s.box(e,i-.125,n,r+.19,.22,a+.19,be),s.box(e,i-.024,n,r+.21,.044,a+.21,ge),s.box(e,o+.2,n,r+.045,.4,a+.045,ge),s.face(0,"door",16777215,e-.54,o+1.21,h+.045,1.22,2.4,0),s.box(e-.54,o+2.56,h+.09,1,.14,.25,be),s.box(e-.54,o+2.49,h+.15,.65,.062,.105,16768404,"glow"),s.face(0,"vents",16777215,e+1.08,o+1.72,h+.032,1,.66,0);for(let p=0;p<2;p++)s.post(c+.36+p*.16,o,h+.08,.059,d-.18,p?11353881:be,"steel");if(qf(s,e+1,u-.16,o,d),t.mural){let p=[["mural","lince"],["ola","vuela"],["lince","vuela"],["ola","mural"]],v=t.roof===10?["mural","vuela"]:p[da(e,n)];for(let g of[1,3]){let m=v[((g===1?0:1)+t.roof)%2];s.face(g,m,16777215,g===1?l+.013:c-.013,o+d*.5,n,0,d-.54,a-.18)}}else{for(let p=0;p<3;p++)s.box(c-.027,o+.6+p*.6,n,.055,.045,a,ge);s.face(1,"sign",16777215,l+.015,o+1.6,n,0,2,Math.min(4,a-.1))}M1(s,e,i,n-.66,1,r*.86,.081,be)}function R1(s,t){let{x:e,y:i,z:n,w:r,d:a,base:o}=t,c=i-o;s.box(e,o+.105,n,r-.19,.21,a-.14,be),s.box(e,o+c*.5+.075,n,r,c-.15,a,11384761,"steel"),s.box(e,i-.048,n,r+.04,.08,a+.04,14276814),s.box(e,i-.15,n,r+.029,.06,a+.029,be);for(let l=0;l<4;l++)s.face(l,"vents",15986411,e,o+.66,n,r+(l%2?.02:-.32),.72,a+(l%2?-.31:.02),l%2?a:r,1);for(let l of[-1,1])s.plane(e+(r>a?l*.56:0),i+.008,n+(r>a?0:l*.56),.99,.99,15331055,"fan"),s.box(e+l*(r*.5-.09),o+c*.5,n,.072,c-.18,a+.065,12634051);s.box(e+r/2-.25,i-.23,n+a/2+.019,.26,.11,.025,Xh)}function C1(s,t){let{x:e,y:i,z:n,base:r}=t;for(let a=0;a<4;a++){let o=Ce*a/4+.785;s.post(e+1.43*Math.sin(o),r,n+1.43*Math.cos(o),.088,1.6,be,"solid",5),s.beam([e+1.43*Math.sin(o),r,n+1.43*Math.cos(o)],[e+1.43*Math.sin(o+1.57),r+1.46,n+1.43*Math.cos(o+1.57)],.053,ge)}s.box(e,r+1.4,n,2.99,.18,2.99,be),s.post(e,r+1.47,n,1.44,2.85,13349529,"timber",28);for(let a=0;a<28;a++){let o=Ce*a/28;s.post(e+1.44*Math.sin(o),r+1.48,n+1.44*Math.cos(o),.013,2.8,6177847,"solid",3)}for(let a=0;a<5;a++)s.post(e,r+1.54+a*.635,n,1.47,.067,be,"steel",28);s.post(e,i-.44,n,1.56,.52,be,"steel",28,.14),qf(s,e,n+1.53,r,i-r-.4)}function P1(s,t){let{x:e,y:i,z:n,base:r,d:a,w:o}=t,c=i-r,l=[13387555,2260620,4219525][t.color];s.box(e,i-c*.5,n,o,c,a,l,"paintSteel");for(let h=-a/2+.24;h<a/2;h+=.33)s.box(e,i-c*.5,n+h,o+.08,c-.32,.155,l,"paintSteel",3.3),s.box(e,i,n+h,o-.1,.042,.16,l,"steel");for(let h of[-1,1]){s.box(e,i-c*.5,n+h*a*.5,o+.08,c,.15,l,"steel");for(let u=0;u<4;u++)s.post(e+(u-1.5)*.57,r+.075,n+h*(a/2+.105),.037,c-.15,ge,"steel")}for(let h of[1,3])s.face(h,"label",16777215,e,i-1.4,n,o+.093,.81,3.2)}function I1(s,t){let{x:e,y:i,z:n,w:r,d:a,east:o,narrow:c}=t;s.box(e,i-.15,n,r,.3,a,11237184,"steel"),s.box(e,i-.048,n,r+.03,.07,a+.03,ge);let l=o?r:a;for(let h=0;h<l;h+=.36)s.box(e+(o?h-l/2:0),i,n+(o?0:h-l/2),o?.07:r,.04,o?a:.07,be);for(let h of[-1,1])s.box(e+(o?0:h*r/2),i-.018,n+(o?h*a/2:0),o?r:.082,.13,o?.082:a,c?ir:Xh)}function D1(s,t,e){let{x:i,y:n,z:r,w:a,d:o}=t;s.box(i,n-.31,r,a,.62,o,11766363,"concrete"),s.box(i,n-.06,r,a+.04,.115,o+.04,ge),s.box(i,n,r,a-.19,.06,o-.19,4800820);for(let c=0;c<Math.floor(a*o*4);c++){let l=i+(e()-.5)*(a-.32),h=r+(e()-.5)*(o-.32),u=.29+e()*.52;ya(s,l,n,h,u,t.id*63+c,3)}}function L1(s,t,e){let{x:i,y:n,z:r,type:a}=t;if(a==="flag")s.post(i,n,r,.057,4.27,ge,"steel"),s.box(i,n+.13,r,.44,.26,.44,be),s.post(i,n+4.27,r,.081,.12,Zh,"glow"),e.push(t);else if(a==="dish")s.post(i,n,r,.095,1.3,ge),s.beam([i,n+1,r],[i+.6,n+1.6,r+.21],.12,14934485,"solid",20,1.14),s.beam([i+.6,n+1.6,r+.21],[i+.63,n+1.63,r+.22],1.14,12042694,"solid",20),s.beam([i+.6,n+1.6,r+.21],[i+1.5,n+2.5,r+.55],.05,ge);else if(a==="mast"){s.post(i,n,r,.13,7.3,be,"steel",8,.05);for(let o=0;o<4;o++)s.box(i,n+5+o*.63,r,2-o*.23,.045,.066,ge),s.box(i+.7,n+3+o*.75,r,.45,.6,.35,14605004);for(let o of[-1,1])s.cable([i,n+5,r],[i+2*o,n,r+o],.13,.017);s.post(i,n+7.25,r,.085,.23,16727323,"glow")}else if(a==="solar")for(let o=-1;o<=1;o++){let c=r+o*1.29;s.box(i,n+.29,c,2.4,.51,.22,be);for(let l=-1;l<=1;l++){let h=i+l*1.1-.53;s.quad("solid",ge,[h,n+.27,c+.59],[h+1.07,n+.27,c+.59],[h+1.07,n+.95,c-.59],[h,n+.95,c-.59]),s.quad("solar",7444419,[h+.05,n+.31,c+.57],[h+1.02,n+.31,c+.57],[h+1.02,n+.96,c-.54],[h+.05,n+.96,c-.54],.5,1)}}else if(a==="drums")for(let o=0;o<2;o++){let c=i+o*.58-.29;s.post(c,n,r,.28,.93,o?ba:12535839,"steel",14);for(let l=0;l<4;l++)s.post(c,n+.3*l,r,.286,.034,be,"steel",14)}else if(a==="vents")for(let o of[-1,1])s.post(i+o*.42,n,r,.265,1.07,ge,"steel",12),s.post(i+o*.42,n+.85,r,.297,.31,be,"vents",12),s.post(i+o*.42,n+1.15,r,.39,.09,ge,"steel",12,.12)}function B1(s,t,e){let{x:i,z:n,y:r,base:a,dir:o}=t,c=e.bars.find(u=>u.z===n),l=e.platforms[c.stage+(t.entry?0:1)],h=t.entry?l.n+.28:l.s-.28;if(s.post(i,a,n,.101,r-a,be,"steel",10),s.post(i,a,n,.134,1.34,ba,"steel"),s.post(i,r-.47,n,.14,.48,ir),s.post(i,r-.09,n,.148,.095,8060927,"glow"),s.beam([i,l.y-.19,h],[i,a+.82,n],.128,ba,"solid",4),s.beam([i,l.y-1.2,h],[i,a+.11,n],.09,ge,"solid",4),s.beam([i,l.y-.23,h],[i,a+1.78,n],.082,ge),s.beam([i,l.y-1.2,h],[i,l.y-.17,h],.133,be,"solid",4),s.beam([i,l.y-.18,h],[i,a+.12,n],.073,be),s.cable([i,r-.09,n],[i,l.y+.08,h],.065,.018),o<0){let u=(d,f,p,v)=>s.beam([c.x+d,c.y,n],[c.x+f,c.y,n],p,v,"solid",12);u(-c.half,c.half,.052,ir);for(let d of[-1,1]){u(1.48*d,1.98*d,.065,Jh),u(1.39*d,1.48*d,.066,Zh),u(.13*d,.43*d,.056,16757592);for(let f=0;f<3;f++)u((.52+f*.095)*d,(.56+f*.095)*d,.055,Yh)}}}function jf(s,t,e){let i=new tr(s,t),n=Fe(473),r=[];for(let a of e.roofs)S1(i,a,n);i.flush("city");for(let a of e.marks){let{x:o,y:c,z:l,yaw:h,kind:u}=a,d=a.w??(u==="launch"?3.55:u==="emblem"?4:1.75);i.plane(o,c+.015,l,d,u==="launch"?.68:d,16777213,u,h)}i.flush("marks");for(let a of e.blocks)a.type==="upright"&&(i.bounds(a.x,a.z,12,12,a.base-1,a.y+.1,!1),B1(i,a,e.park));i.flush("bars",[e.park.spawn.x,e.park.bars[2].z]);for(let a=-1;a<=8;a+=2)for(let o=-3;o<=3;o+=3){let c=l=>{let h=e.roofs[l.roof];return h.j>=a&&h.j<a+2&&h.c>=o&&h.c<o+3};for(let l of e.blocks){if(!c(l)||l.type==="roof"||l.type==="upright")continue;let{x:h,y:u,z:d,w:f,d:p,base:v}=l,g=u-v,m=l.type==="deck";if(i.bounds(h,d,f+4,p+4,m?ye:v-.25,u+(m?5:3),!m),l.type!=="bridge"&&l.type!=="deck"){let _=l.type==="lip"?.27:l.type==="rail"?.38:.93;i.plane(h,v+.012,d,f+_,p+_,16777215,"ao")}switch(l.type){case"deck":Yf(i,l);break;case"rail":T1(i,l);break;case"wall":A1(i,l);break;case"hut":E1(i,l);break;case"hvac":R1(i,l);break;case"cargo":P1(i,l);break;case"tank":C1(i,l);break;case"garden":D1(i,l,n);break;case"bridge":I1(i,l);break;case"lip":i.box(h,u-g/2,d,f,g,p,14867921,"concrete",3,.37,1,!1),i.box(h,u-.009,d,f+.04,.035,p+.05,9673112,"steel");break;case"beam":i.box(h,u-.075,d,f,.15,p,Xh,"steel");for(let _ of[-1,1])i.box(h+f*_*.42,u-g/2,d,.17,g,.37,ge);break;case"duct":i.box(h,u-g/2,d,f,g,p,10266022,"steel");for(let _=-f/2+.09;_<f/2;_+=.85)i.box(h+_,u-g/2,d,.04,g+.06,p+.06,ge);break}}for(let l of e.decor)c(l)&&(i.bounds(l.x,l.z,8,8,l.y-1,l.y+8,!0),L1(i,l,r));i.flush("details",[(o+1)*24,-(a+.5)*24])}return{meshes:i.meshes,flags:r}}var Sa=5333876,wa=8885914,cs=2503494,nr=14542302,qh=14962972;function Kf(s,t,e,i,n,r,a,o,c=ye){s.bounds(e,i,n+2,r+2,c,a+28);let l=[12635611,14149354,14866118,12628901,16116703,15659763,11188938][Math.floor(t()*7)];Ql(s,e,i,n,r,a,c,o,l,.39),s.box(e,a-.05,i,n+.27,.4,r+.27,o==="glass"?Sa:wa,"solid",4,.78,1,!1);let h=o==="glass"?wa:12235948,u=t()<.45;for(let d of[-1,1])for(let f of[-1,1])(u||o==="glass")&&s.box(e+d*(n*.5-.16),c+(a-c)*.5,i+f*(r*.5-.16),.54,a-c,.54,h,"solid",4,.34,1,!1);if(u&&o==="glass")for(let d=c+11;d<a-1;d+=13)s.box(e,d,i,n+.42,.57,r+.42,cs);if(s.box(e+.15*n,a+1.6,i,n*.45,3.2,r*.46,Sa),t()<.56&&s.face(0,"vents",nr,e+.15*n,a+1.6,i+r*.231,n*.4,2.4,0,3,2),t()<.54){let d=7+t()*14;s.post(e,a,i,.29,d,cs,"solid",5,.12),s.post(e,a+d,i,.23,.47,16727322,"glow",5),s.box(e+n*-.22,a+1.2,i-.18*r,n*.15,2.6,.19*r,wa)}a>29&&(s.box(e,a+3.4,i,n*.65,6,r*.75,Sa),Ql(s,e,i,n*.62,r*.73,a+8,a+5,"glass",l),s.box(e,a+8.13,i,n*.65,.35,r*.75,wa),t()<.65&&s.post(e,a+8,i,.41,18,cs,"solid",6,.08),t()<.086&&s.face(0,"logo",nr,e,a-5.8,i+r*.5+.012,8,8,0))}function F1(s,t,e,i,n,r=1){let a=Math.cos(n),o=Math.sin(n),c=1.22*r,l=(d,f,p=0)=>[t+r*(a*d-o*p),i+r*f,e+r*(o*d+a*p)],h=(d,f,p=.083,v=qh)=>s.beam(d,f,p*r,v,"solid",4,p*r,!1),u=(i-ye)/r;for(let d of[-1,1])for(let f of[-1,1]){h(l(d,-u,f),l(d,8,f),.162);for(let p=0;p<u;p+=3.8)(f===1||f===-1)&&(h(l(d,-p,f),l(d,-p-1.9,-f),.098),h(l(-d,-p,f),l(d,-p-1.9,f),.098),h(l(d,-p-1.9,f),l(d,-p-3.8,-f),.098),h(l(-d,-p-1.9,f),l(d,-p-3.8,f),.098));h(l(d,8,f),l(0,12,0),.14),h(l(d,3,f),l(-d,8,f),.13)}for(let d of[-1,1]){h(l(-13,0,d*.83),l(39,0,d*.83),.17);for(let f=-13;f<39;f+=2)h(l(f,0,d*.83),l(f+1,1.52,0),.083),h(l(f+1,1.52,0),l(f+2,0,d*.83),.083),h(l(f,0,d*.83),l(f,0,-d*.83),.065);for(let f of[-12,19,37])h(l(0,12,0),l(f,.9,d*.63),.055,cs);h(l(27,.5,d*.66),l(27,-14,d*.11),.027,cs)}h(l(-13,1.52),l(39,1.52),.16),h(l(-13,-.02),l(-8,-.02),1.81,Sa),h(l(-12,1.45),l(-8,1.45),.86,qh),h(l(27,-13.6),l(27,-14.5),.38,16749090),h(l(27,-14.5),l(27,-15.27),.091,cs),s.box(...l(.4,2,1.88),2.1,2.2,1.63,nr),s.box(...l(.4,2.29,1.88),2.13,1.24,1.66,cs),s.box(...l(.4,3.1,1.88),2.21,.23,1.76,qh),s.box(...l(0,12,0),.4,.51,.4,16727331,"glow")}function k1(s){s.plane(0,ye,-84,950,900,3489867);for(let t=-1;t<9;t++){let e=-t*24-12;s.plane(0,ye+.08,e,258,4.4,2436151);for(let i=-43;i<=43;i++)s.plane(i*3,ye+.095,e,1.6,.11,10724765);for(let i=-4;i<4;i++){let n=i*24+12;t===-1&&s.plane(n,ye+.05,-85,4.45,309,2436151);for(let r=0;r<6;r++)s.plane(n,ye+.1,e+4+r*3,.095,1.61,11512995);for(let r=-2;r<=2;r++)s.plane(n+r*.75,ye+.11,e+2.55,.42,1.58,12564639)}}}function O1(s){s.box(-171,-12,-70,12,2.8,580,Sa);for(let i of[-1,1])s.box(-171+i*5.7,-12+1.5,-70,.6,1,580,wa);for(let i of[-253,-83,87])for(let n of[-1,1]){s.beam([-171+n*7,ye-2,i],[-171+n*7,14,i],2.55,nr,"solid",5,1.84),s.beam([-171+n*7,14,i],[-171+n*1.3,58,i],1.84,nr,"solid",5,.933);for(let r=1;r<=9;r++)for(let a of[-1,1])s.beam([-171+n*(5.4-r*.42),23+r*3.7,i],[-171+n*5,-10,i+a*(8+r*8.15)],.14,nr,"solid",4)}}function Qf(s,t){let e=new tr(s,t),i=Fe(480),n=[[43,-231,20,19,38,"glass"],[94,-227,18,23,31,"glass"],[-87,-243,16,19,48,"glass"],[132,-33,22,17,64,"glass"],[-99,-39,18,22,19,"flats"],[35,54,20,16,45,"loft"]];k1(e),O1(e),e.flush("far");for(let r=-12;r<=12;r++)for(let a=-14;a<=9;a++){let o=r*27.5+(i()-.5)*5,c=a*27.5+(i()-.5)*6;if(Math.abs(o)<96&&c>-216&&c<51||o<-125&&o>-219||Math.hypot(o,c+86)>372||i()<.22)continue;let l=Math.abs(o),h=Math.exp(-((o-55)**2+(c+261)**2)/10332)+Math.exp(-((o-184)**2+(c+65)**2)/5100),u=14+i()*9,d=14+i()*9,f=-17+i()*27+Math.pow(i(),2)*(23+h*91);c<-227&&Math.abs(o)<181&&(f+=i()*23),o<-210&&(f+=15),c>=50&&(f+=i()*31),l>160&&c>-210&&o>0&&(f+=14);let p=f>30||i()<.33?"glass":i()<.65?"flats":"loft";c<-213&&(f*=o>14&&o<132?.32:.57),f>=20&&c>42&&(f*=.68),n.some(([v,g,m,_])=>Math.abs(v-o)<(m+u)/2+1&&Math.abs(g-c)<(_+d)/2+1)?(i(),i(),i(),i()<.54&&i(),f>29&&(i(),i())):Kf(e,i,o,c,u,d,f,p)}for(let r of n)Kf(e,i,...r);e.flush("far");for(let r of[[36,-61,18,-.34,.83],[-37.6,-40,14,.34,.72],[-60,-133,19,-.7,.87],[84,-157,28,2.54,1.1],[12,-206,22,3.03,1],[-107,23,26,-1,1],[85,36,19,-2.61,.91]])F1(e,...r),e.flush("cranes");return e.meshes}var N1=`
  uniform vec4 rainState;
  uniform sampler2D waterMirror;
  uniform mat4 mirrorProject;
  uniform vec3 rainSun;
  uniform float mirrorStrength;
  varying vec3 rainWorld;
  float waterHash(vec2 c) {
    vec3 a=fract(c.xyx*vec3(.1031,.11369,.13787));
    a+=dot(a,a.yzx+19.19);
    return fract((a.x+a.y)*a.z);
  }
  float poolNoise(vec2 p){
    vec2 g=floor(p),u=fract(p);
    u=u*u*(3.-2.*u);
    return mix(mix(waterHash(g),waterHash(g+vec2(1.,0.)),u.x),
               mix(waterHash(g+vec2(0.,1.)),waterHash(g+vec2(1.,1.)),u.x),u.y);
  }
`,U1=`
  if(rainState.y>.5){
    vec3 d=rainWorld-cameraPosition;
    vec3 ray=normalize(d);
    float dim=rainState.z;
    vec2 q=rainWorld.xz;
    float pools=poolNoise(q*.63)*.71+poolNoise(q*1.6)*.23+poolNoise(q*4.2)*.06;
    float wet=smoothstep(.33,.56,pools);
    vec3 R=reflect(ray,vec3(0.,1.,0.));
    float face=1.-clamp(-ray.y,0.,1.);
    float f=.16+face*face*.66;
    float sheen=pow(max(0.,dot(R,rainSun)),48.);
    vec3 sky=mix(vec3(.33,.44,.61),vec3(.053,.102,.2),dim);
    vec3 ref=sky*max(.15,.55+R.y*.35)+vec3(1.,.73,.46)*sheen*(1.-dim*.77);
    float splash=0.;
    vec2 ripple=vec2(0.);
    if(dot(d,d)<269.){
      // La fase y el centro de cada gota dependen de la baldosa, nunca de la c\xE1mara.
      vec2 cell=q*1.73,id=floor(cell);
      float t=fract(rainState.x*1.83+waterHash(id));
      float seed=waterHash(id+floor(rainState.x*1.83+waterHash(id)));
      vec2 uv=fract(cell)-.5-(vec2(seed,fract(seed*7.9))-.5)*.51;
      float radius=length(uv);
      float band=1.-smoothstep(.007,.032,abs(radius-.25*t));
      splash=band*(1.-t)*(.4+seed*.8);
      ripple=uv*splash*.17;
    }
    if(mirrorStrength>.5&&abs(rainWorld.y-rainState.w)<.055){
      vec4 clip=mirrorProject*vec4(rainWorld,1.);
      vec2 uv=clip.xy/clip.w*.5+.5;
      vec2 shift=vec2(poolNoise(q*7.)-.5,pools-.5)*(.022-.019*wet);
      vec3 reflected=texture2D(waterMirror,clamp(uv+shift+ripple,.001,.999)).rgb;
      float edge=min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y));
      ref=mix(ref,reflected*(1.+dim*.26),smoothstep(.002,.04,edge)*(.68+.32*wet));
    }
    vec3 slab=outgoingLight*vec3(.51,.56,.64);
    outgoingLight=mix(slab,ref,clamp(f*(.16+.84*wet),0.,.78));
    outgoingLight+=splash*vec3(.118,.15,.206)*(1.-dim*.58)*(.24+wet*.76);
  }
  #include <opaque_fragment>
`,tc=class{constructor(t,e){this.scene=t,this.enabled=!1,this.height=0,this.params={value:new de(0,0,0,0)},this.map={value:null},this.matrix={value:new jt},this.strength={value:0},this.bundle=e;for(let c of["floor","bitumen","decking"]){let l=e.materials[c],h=l.onBeforeCompile;l.customProgramCacheKey=()=>c+"-wet",l.onBeforeCompile=(u,d)=>{h.call(l,u,d),Object.assign(u.uniforms,{rainState:this.params,waterMirror:this.map,mirrorProject:this.matrix,rainSun:e.sun,mirrorStrength:this.strength}),u.vertexShader=`varying vec3 rainWorld;
`+u.vertexShader.replace("#include <project_vertex>",`
          #include <project_vertex>
          rainWorld=(modelMatrix*vec4(transformed,1.)).xyz;
        `),u.fragmentShader=N1+u.fragmentShader.replace("#include <opaque_fragment>",U1)}}let i=Fe(24722),n=new xe,r=[],a=[];for(let c=0;c<2200;c++){let l=i()*34,h=i()*16,u=i()*34;r.push(l,h,u,l,h,u),a.push(0,.084+i()*.19)}n.setAttribute("position",new $t(r,3)),n.setAttribute("tail",new $t(a,1));let o=new fi({uniforms:{rainState:this.params},transparent:!0,depthWrite:!1,vertexShader:`
        attribute float tail;
        uniform vec4 rainState;
        varying float fade;
        void main(){
          vec3 a=position+vec3(1.05,-14.-position.z*.092,1.)*rainState.x;
          vec3 cell=vec3(34.,16.,34.);
          a=mod(a-cameraPosition+cell*.5,cell)-cell*.5;
          float d=length(a);
          fade=(1.-smoothstep(8.,17.,d))*smoothstep(.54,1.8,d)*(.09+tail*.82);
          vec3 p=a+cameraPosition+vec3(-.072,1.,-.062)*tail;
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,fragmentShader:`
        varying float fade;
        uniform vec4 rainState;
        void main(){
          gl_FragColor=vec4(mix(vec3(.61,.77,.91),vec3(.18,.32,.5),rainState.z),fade);
          #include <colorspace_fragment>
        }`});this.drops=new Fr(n,o),this.drops.visible=!1,this.drops.frustumCulled=!1,this.drops.renderOrder=12,t.add(this.drops),this.refCam=new We,this.fwd=new P,this.n=new P(0,1,0),this.point=new P,this.plane=new _i,this.clip=new de,this.q=new de}update(t,e){let{cam:i,renderer:n,quality:r,time:a}=t;if(this.drops.visible=this.enabled,this.strength.value=0,this.params.value.y=this.enabled?1:0,!this.enabled)return;let o=e?.type==="deck"||e?.type==="bridge"?e:t.city.roofs[e?.roof];o&&(this.height=o.y);let c=this.height;if(this.params.value.set(a,1,this.bundle.night.value,c),this.drops.geometry.setDrawRange(0,r===0?2400:4400),r<2||i.position.y<c+.16||i.position.y>c+8.1)return;this.buffer||(this.buffer=new oi(640,360,{depthBuffer:!0}));let l=this.refCam,h=i.getWorldDirection(this.fwd);l.copy(i,!1),l.position.y=2*c-i.position.y,h.y=-h.y,l.up.set(0,1,0).applyQuaternion(i.quaternion),l.up.y*=-1,l.lookAt(h.add(l.position)),l.updateMatrixWorld(),this.matrix.value.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse);let u=this.plane.setFromNormalAndCoplanarPoint(this.n,this.point.set(0,c+.031,0)).applyMatrix4(l.matrixWorldInverse),d=this.clip.set(u.normal.x,u.normal.y,u.normal.z,u.constant),f=l.projectionMatrix.elements;this.q.set(Math.sign(d.x)/f[0],Math.sign(d.y)/f[5],-1,(1+f[10])/f[14]),d.multiplyScalar(2/d.dot(this.q)),f[2]=d.x,f[6]=d.y,f[10]=d.z+1,f[14]=d.w;let p=n.getRenderTarget(),v=n.shadowMap.autoUpdate;this.drops.visible=!1,this.map.value=null,this.params.value.y=0,n.shadowMap.autoUpdate=!1,n.setRenderTarget(this.buffer),n.render(this.scene,l),n.setRenderTarget(p),n.shadowMap.autoUpdate=v,this.drops.visible=!0,this.params.value.y=1,this.map.value=this.buffer.texture,this.strength.value=1}};function z1(s,t){let e=s.clone();return e.transparent=!0,e.onBeforeCompile=i=>{i.uniforms.runnerFocus={value:t},i.vertexShader=`varying vec3 vFramePos;
`+i.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vFramePos = (modelMatrix * vec4(transformed,1.)).xyz;`),i.fragmentShader=`varying vec3 vFramePos; uniform vec3 runnerFocus;
`+i.fragmentShader.replace("#include <opaque_fragment>",`
        vec3 axis = cameraPosition - runnerFocus;
        vec3 offsetP = vFramePos - runnerFocus;
        float proj = dot(offsetP, axis) / max(0.01,dot(axis,axis));
        vec3 residual = (offsetP - proj * axis) * vec3(1.,.51,1.);
        float width = max(.26, .83 * (1.-proj));
        float cover = 1. - smoothstep(.47*width, width, length(residual));
        float nearRunner = smoothstep(.92,1.53,proj * length(axis));
        diffuseColor.a *= 1. - .94 * cover * nearRunner;
        #include <opaque_fragment>`)},e}var ec=class{constructor(t,e){this.city=t,this.canvas=e,this.renderer=new Nl({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=jn,this.scene=new Rr,this.cam=new We(54,1,.053,865),this.focus=new P,this.forward=new P,this.temp=new P,this.off=new P,this.testDir=new P,this.biasYaw=0,this.preferredSide=1,this.frustum=new tn,this.projectView=new jt,this.serial=0,this.ratio=1,this.quality=2,this.time=0,this.kick=0,this.resize()}async load(){let t=this.scene;await document.fonts.load("36px Anton");let e=this.bundle=await Wf();this.weather=new Zl(t,e),this.rain=new tc(t,e),this.horizon=Qf(t,e.materials);let i=jf(t,e.materials,this.city);this.env=i.meshes;for(let a of this.env)a.userData.group==="bars"&&(a.material=z1(a.material,this.focus));this.life=new Yl(t,e,i.flags),this.effects=new jl(t,e,this.city);let n=this.actor=new Qs;t.add(n.root);let r=ei(96,96,(a,o,c)=>{let l=a.createRadialGradient(48,48,1,48,48,48);l.addColorStop(0,"#000"),l.addColorStop(.35,"rgba(0,0,0,.81)"),l.addColorStop(.72,"rgba(0,0,0,.33)"),l.addColorStop(1,"#0000"),a.fillStyle=l,a.fillRect(0,0,o,c)});this.blob=new Te(new di(1,1),new He({map:r,color:858152,transparent:!0,opacity:.61,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2})),this.blob.rotation.x=-Math.PI*.5,t.add(this.blob),this.blob.renderOrder=3}resize(){let t=innerWidth,e=innerHeight;this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.8,Math.sqrt(295e4/(t*e)))*this.ratio),this.renderer.setSize(t,e,!1)}qualityMode(t,e){t=Bt(t,0,3);let i=[768,1280,2048,3072][t];this.quality=t,this.ratio=e||[.66,.84,1,1.12][t];let n=this.weather.sun.shadow;this.bundle.materials.floor.bumpScale=t===0?0:.0045,n.radius=[1.05,1.48,2.2,2.7][t],this.weather.sun.shadow.normalBias=[.042,.031,.021,.015][t];let r=[15,18,23,28][t];Object.assign(n.camera,{left:-r,right:r,top:r,bottom:-r}),n.camera.updateProjectionMatrix(),n.mapSize.width!==i&&(n.mapSize.set(i,i),n.map&&(n.map.dispose(),n.map=null)),this.resize()}wardrobe(t,e,i){let n={...t,x:.72,y:0,z:-9.66,yaw:-.31+i,mode:"run",lean:0,land:0,trick:"",speed:0,time:this.time,progress:0,stride:0};this.actor.pose(n,e);let r=this.cam,a=r.aspect<.94;r.fov=a?56:41;let o=a?3.51:3.18,c=a?Math.min(.86,.24*o*r.aspect*1.1):Math.min(1.63,.18*o*r.aspect*.82);r.position.set(n.x-c,1.05,n.z+o),this.focus.set(n.x-c,.91,n.z),r.lookAt(this.focus),r.updateProjectionMatrix(),this.finish(n)}menu(t,e){let i=this.time,n=this.cam.aspect<.93,r=n?-.26:-.36+Math.sin(i*.12)*.038,a={...t,x:1.04,y:0,z:n?-9.61:-9.02,yaw:n?-.49:-.72,mode:"run",lean:0,land:0,trick:"",speed:0,time:i,progress:0,stride:0};this.actor.pose(a,e);let o=this.focus.set(a.x,1.12,a.z),c=this.cam;c.fov=n?62:54;let l=n?3.46:3.12;c.position.set(a.x+Math.sin(r)*l,1.25+Math.sin(i*.22)*.032,a.z+Math.cos(r)*l),c.lookAt(o.x-(n?Math.min(.67,1.08*c.aspect):1.22)*Math.cos(r),o.y+(n?.055:0),o.z+(n?Math.min(.67,1.08*c.aspect):1.22)*Math.sin(r)),c.updateProjectionMatrix(),this.finish(a)}chase(t,e=0,i=.26,n=.016,r=!1,a=4){this.actor.pose(t,r?1:n);let o=this.cam,c=t.y+1.18-(t.mode==="vault"?.44*Math.sin(Math.PI*t.progress):0);this.focus.set(t.x,r?c:Math.max(t.y+.61,Wi(this.focus.y,c,14,n)),t.z),this.desired=a+.95+Bt(t.speed/11)*.36;let l=this.desired*Math.cos(i)-.83,h=this.desired*Math.sin(i),u=Math.hypot(l,h),d=y=>this.testDir.set(Math.sin(y)*l/u,h/u,Math.cos(y)*l/u),f=this.clip(this.focus,d(e),u),p=0,v=Math.min(2.87,u*.89);if(f<v){let y=f,T=f,M=Math.PI/24;for(let x=1;x<=16;x++){for(let w of[this.preferredSide,-this.preferredSide]){let I=x*M*w,R=this.clip(this.focus,d(e+I),u),L=Math.min(v+.24,R)-.2*Math.abs(I)-.045*Math.abs(I-this.biasYaw);L>T&&(T=L,y=R,p=I)}if(y>=v+.2)break}p!==0&&(this.preferredSide=Math.sign(p))}this.biasYaw=r?p:Wi(this.biasYaw,p,p?13:7,n),Math.abs(this.biasYaw)<.001&&(this.biasYaw=0),this.biasYaw&&(f=this.clip(this.focus,d(e+this.biasYaw),u)),f<1.55&&p!==this.biasYaw&&(this.biasYaw=p,f=this.clip(this.focus,d(e+p),u)),this.actualYaw=e+this.biasYaw;let g=this.off.copy(d(this.actualYaw));if(f<1.3){let y=this.clip(this.focus,this.testDir.set(0,1,0),3.12);y>f&&(g.set(.02*Math.sin(e),1,.02*Math.cos(e)).normalize(),f=y)}this.length=r?f:Math.min(f,Wi(this.length||f,f,10,n));let m=this.forward.set(-Math.sin(this.actualYaw),0,-Math.cos(this.actualYaw)),_=this.temp.copy(this.focus).addScaledVector(m,.83*Vt(1.32,3.8,this.length));o.position.copy(this.focus).addScaledVector(g,this.length),o.lookAt(_),o.rotateZ(.023*t.lean+Math.sin(this.time*55)*this.kick*.012),o.rotateX(this.kick*.022),this.kick=Wi(this.kick,0,12,n);let A=61+Bt(t.speed/12)*9+(o.aspect<1?9:0);o.fov=r?A:Wi(o.fov,A,6,n),o.updateProjectionMatrix(),this.finish(t)}clip(t,e,i){for(let n=.095;n<=i+.07;n+=.12){let r=t.x+e.x*n,a=t.z+e.z*n,o=t.y+e.y*n;for(let c of this.city.near(r,a)){if(c.type==="rail"||c.type==="beam"||c.type==="upright")continue;let l=.14+.54*Math.max(0,1-n/i);if(o<c.y+l&&o>c.base-.13&&Xi(c,r,a,.116))return Math.max(.12,n-.14)}}return i}finish(t){let e=this.cam,i=this.blob,n=this.city.ground(t.x,t.z,t.y+.32,.1);if(i.visible=!!n&&t.y-n.y<4,i.visible){let a=Math.max(0,t.y-n.y);i.position.set(t.x,n.y+.023,t.z),i.scale.setScalar(1.05+a*.25),i.material.opacity=.56/(1+a*1.65)}this.weather.update(e,this.focus,this.time),this.life.update(this.time,e),e.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(this.projectView.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse));let r=[44,61,90,134][this.quality];this.serial++;for(let a of this.env){let o=a.userData.center;if(a.visible=!0,o){let c=Math.hypot(o[0]-e.position.x,o[1]-e.position.z);a.visible=c<[63,80,110,155][this.quality],a.castShadow=a.userData.shadow&&c<[52,57,67,78][this.quality]}a.visible&&Wh(a,e,this.frustum,this.serial,r)}for(let a of this.horizon)a.userData.parts&&(a.visible=!0,Wh(a,e,this.frustum,this.serial,r));this.rain.enabled=this.weather.wet,this.life.dust.visible=!this.rain.enabled,this.rain.update(this,n),this.renderer.render(this.scene,this.cam)}};var Ma={free:"Modo libre",race:"Contrarreloj",style:"Reto de estilo",learn:"Escuela"},jh=3.45,Kh=90,Mi=[{name:"De techo a techo",goal:"gap",spawn:[0,-25,-.6],tip:"Corre de frente. Salta un paso antes de la franja naranja.",keys:"W + Espacio",pad:"\u2191 + A",touch:"Avanza y pulsa Salto"},{name:"Gato",goal:"vault",spawn:[0,5.2,0],tip:"Ve de frente a la valla. Pulsa salto a dos pasos de la barra para apoyar las manos.",keys:"W + Espacio",pad:"\u2191 + A",touch:"Avanza y pulsa Salto"},{name:"Gato + backflip",goal:"combo",spawn:[0,5.2,0],tip:"Corre hacia la valla y pulsa backflip durante el gato. Sigue hacia delante hasta aterrizar.",keys:"W \u2192 Q en la valla",pad:"\u2191 \u2192 LB en la valla",touch:"Avanza \u2192 Back en la valla"},{name:"Frontflip",goal:"front",spawn:[0,-19.5,-.6],tip:"Pulsa frontflip para despegar y girar hacia delante. Tambi\xE9n puedes hacerlo durante un salto.",keys:"W + E",pad:"\u2191 + RB",touch:"Avanza + Front"},{name:"Gainer",goal:"gainer",spawn:[0,-19.5,-.6],tip:"Toma impulso y lanza una pierna para girar hacia atr\xE1s mientras avanzas.",keys:"W + F",pad:"\u2191 + Y",touch:"Avanza + Gainer"},{name:"Rodada",goal:"roll",spawn:[0,-25,-.6],tip:"Salta corriendo y mant\xE9n agacharse antes de tocar el suelo para rodar.",keys:"W + Espacio \u2192 C",pad:"\u2191 + A \u2192 B",touch:"Avanza + Salto \u2192 Rodar"},{name:"Trepa",goal:"climb",spawn:[0,-112,1],tip:"Salta hacia el muro a unos dos metros de distancia. Mant\xE9n el avance para agarrarte al borde.",keys:"W + Espacio",pad:"\u2191 + A",touch:"Avanza + Salto"},{name:"Carrera de pared",goal:"wallrun",spawn:[2.2,-90.42,0],tip:"Salta en paralelo al muro derecho y ac\xE9rcate un poco hacia la derecha en el aire. Salta otra vez para rebotar.",keys:"W + Espacio \u2192 D breve \u2192 Espacio",pad:"\u2191 + A \u2192 \u2197 \u2192 A",touch:"Salto \u2192 roza el muro \u2192 Salto"},{name:"Rebote desde una cornisa",goal:"walljump",spawn:[0,-13.7149,-2.493],ledge:!0,tip:"Ya est\xE1s colgado. Despl\xE1zate un poco de lado, suelta la direcci\xF3n y haz un backflip para volver al edificio de atr\xE1s.",keys:"A o D \u2192 Q",pad:"\u2190 o \u2192 y despu\xE9s LB",touch:"Mueve de lado y toca Back"},{name:"Gainer full",goal:"gainerfull",spawn:[0,-19.5,-.6],tip:"Inicia un gainer y a\xF1ade un giro de 360\xB0 antes de la mitad del mortal. Puedes usar c\xE1mara lenta.",keys:"F \u2192 V mientras subes",pad:"Y \u2192 derecha en la cruceta",touch:"Gainer y luego 360\xB0 al subir"},{name:"Lach\xE9",goal:"swing",platform:0,tip:"Corre de frente y salta en la franja naranja. Mant\xE9n el avance para agarrarte, balancearte y salir hacia la pasarela.",keys:"W + Espacio en la franja",pad:"\u2191 + A en la franja",touch:"Avanza y toca Salto en la franja"},{name:"De barra a barra",goal:"transfer",platform:1,tip:"Salta en la franja. Avanza hasta cruzar las dos barras y aterriza. Prueba un frontflip en la primera y un gainer en la segunda.",keys:"W + Espacio \u2192 E \u2192 F",pad:"\u2191 + A \u2192 RB \u2192 Y",touch:"Salto \u2192 Front \u2192 Gainer"}],sr=[["Despegue","Aterriza un truco a\xE9reo",s=>s.tricks.length>=1],["De una pieza","Enlaza un gato y un backflip",s=>s.combo],["Sin frenos","Suma 3.000 puntos en una cadena",s=>s.bestChain>=3e3],["Halc\xF3n","Consigue los 24 emblemas",s=>s.coins.length===24],["Acr\xF3bata","Aterriza los 11 trucos a\xE9reos",s=>s.tricks.length===11],["A ras de pared","Completa una carrera de pared",s=>s.wallrun],["Sin atajos","Termina los cuatro circuitos urbanos",s=>s.times.slice(0,4).filter(t=>t>0).length===4],["Cielo de oro","Gana cuatro oros en contrarreloj",s=>s.gold.length>=4],["En las nubes","Termina las tres l\xEDneas elevadas",s=>s.times.slice(4,7).filter(t=>t>0).length===3],["A contrarreloj","Supera los 12.000 puntos en 90 s",s=>s.bestStyle>=12e3],["Graduaci\xF3n","Supera las doce lecciones",s=>s.lessons.length===Mi.length]];function rr(){return{times:Array(7).fill(null),routes:[null,null,null],locals:[null,null,null],bestStyle:0,bestChain:0,coins:[],tricks:[],lessons:[],gold:[],combo:!1,wallrun:!1,settings:{time:0,suit:0,assist:!0,autoSprint:!1,quality:-1,sound:68,music:36,mute:!1,sensitivity:1,invert:!1,distance:4,effects:!0,hints:!0,map:!0,ghost:!0,autoCam:!1,rain:!1,pass:0}}}var Un="impetu.1";function ep(){let s=rr();try{let t=JSON.parse(localStorage.getItem(Un));return!t||!Array.isArray(t.coins)?s:{...s,...t,settings:{...s.settings,...t.settings}}}catch{return s}}function Qh(s){try{return localStorage.setItem(Un,JSON.stringify(s)),!0}catch{return!1}}var nc=["run","air","vault","wall","climb","roll","slide","hang","swing"],ip=["",...Object.keys(Ae)],hi=Math.round,H1=["clock","points","mult","chain","best","left","count","falls","comboTime","previous","idleCount","lastSpot","landings","lastDeath","checkpoint","pinned","safeRoof","secure","capture","camYaw","camPitch"];function V1(s){return[hi(s.x*100),hi(s.y*100),hi(s.z*100),hi(s.yaw*100),nc.indexOf(s.mode),ip.indexOf(s.trick),hi(s.t*100),hi(s.stride*10),hi(s.speed*10),hi(s.vy*10),hi(s.progress*100),hi(s.air*30),hi(s.lean*10),s.spinSide,s.wallSide,s.pass??(s.side?1:0),hi(s.land*10),hi(s.bar*100),hi(s.support*100),...s.link?[hi(s.link.t*100),s.link.pitch,s.link.twist]:[]]}function tp(s,t){return{x:s[0]/100,y:s[1]/100,z:s[2]/100,yaw:s[3]/100,mode:nc[s[4]],trick:ip[s[5]],t:s[6]/100,link:s.length>19?{t:s[19]/100,pitch:s[20],twist:s[21]}:null,stride:s[7]/10,speed:s[8]/10,vy:s[9]/10,progress:s[10]/100,air:s[11]/30,lean:s[12]/10,spinSide:s[13],wallSide:s[14],pass:s[15],side:s[15]===1,land:s[16]/10,impact:.8,time:t,bar:s[17]/100,support:s[18]/100}}function tu(s,t,e=!1){if(!s.length)return null;let i=Math.floor(Bt(t,0,s.length-1)),n=s[i],r=s[Math.min(i+1,s.length-1)],a=Bt(t-i);if(e&&(n=tp(n,i/15),r=tp(r,(i+1)/15)),li(n,r)>2.35||Math.abs(n.y-r.y)>2)return n;let o={...n};for(let c of["x","y","z","speed","vy","lean","air","land","time","stride"])Number.isFinite(r[c])&&(o[c]=Ht(n[c],r[c],a));if(o.yaw=Ks(n.yaw,r.yaw,a),n.mode===r.mode)for(let c of["bar","support","progress"])o[c]=Ht(n[c],r[c],a);return n.trick===r.trick&&(o.t=Ht(n.t,r.t,a)),o}var ic=class{constructor(t,e=rr(),i=()=>{}){this.city=t,this.profile=e,this.emit=i,this.runner=new Gl(t,n=>this.onMotion(n)),this.begin("free")}begin(t,e=0){this.replaySounds=[],this.rewindHold=0,this.mode=t,this.index=e,this.course=t==="race"?e>=7?rs(this.city,this.profile.routes[e-7],e-7):this.city.courses[e]:null,this.lesson=t==="learn"?Mi[e]:null;let i=this.course?.spawn||this.city.start,n=this.lesson?.spawn;if(this.checkpoint=n?{x:n[0],z:n[1],y:n[2],yaw:0}:{...i},this.lesson?.platform!=null){let{x:r,y:a,z:o}=this.city.park.platforms[this.lesson.platform];this.checkpoint={x:r,y:a,z:o,yaw:0}}if(this.placeRunner(),this.runner.assist=this.profile.settings.assist||t==="learn",this.clock=this.points=this.mult=this.chain=this.best=this.left=this.count=this.falls=this.gate=this.comboTime=0,this.streak=[],this.variety=[],this.previous="",this.sessionTricks=new Set,this.waiting=!0,this.over=!1,this.lessonPassed=!1,this.mustReset=!1,this.result=null,this.lastSpot=null,this.idleCount=0,this.pinned=!1,this.safeRoof=this.runner.roof,this.secure=0,this.ghost=[],this.tape=[],this.replay=[],this.ghostKey=Un+".ghost."+e,this.course&&this.profile.settings.ghost&&typeof window<"u")try{this.ghost=JSON.parse(localStorage.getItem(this.ghostKey))||[]}catch{}this.capture=0,this.landings=0,this.lastDeath=-100,this.pickupSet=new Set(this.profile.coins),this.completed=sr.map(([,r,a])=>!!a(this.profile))}save(){let t=this.profile;sr.forEach(([e,i,n],r)=>{n(t)&&!this.completed[r]&&(this.completed[r]=!0,this.emit({type:"achievement",name:e}))}),this.emit({type:"save"})}goHigh(t){let e=t==="park"?this.city.park:this.city.courses[t];this.mode!=="free"||t!=="park"&&!e?.high||(this.checkpoint={...e.spawn},this.respawn(!1,!0),this.replay=[],this.waiting=!0)}setStart(){let t=this.runner;return this.mode!=="free"||!t.grounded||t.mode!=="run"||!t.ground?!1:(this.checkpoint={x:t.x,y:t.y,z:t.z,yaw:t.yaw},this.safeRoof=t.roof,this.secure=0,this.pinned=!0,!0)}teleport(t){if(this.mode!=="free"||!t)return;let e=this.city.start;this.checkpoint=t===this.city.at(0,0)?{...e}:this.safePoint(t,t.j>=7?Math.PI:0),this.respawn(!1,!0),this.replay=[],this.waiting=!0}safePoint(t,e){for(let[i,n]of[[0,0],[0,2],[0,-2],[2,0],[-2,0],[1,3],[-1,-3],[0,4],[-3,0]]){let r=t.x+i,a=t.z+n;if(this.city.ground(r,a,t.y+2.25,.87)===t)return{x:r,z:a,y:t.y,yaw:e}}return{x:t.x,z:t.z,y:t.y,yaw:e}}placeRunner(){let t=this.runner;t.reset(this.checkpoint),this.lesson?.ledge&&t.hang(this.city.at(0,1),0,1)&&(t.action.t=.25)}respawn(t=!1,e=!1){this.over||(this.rewindHold=0,t&&this.falls++,e&&(this.pinned=!1),this.replaySounds=[],this.placeRunner(),this.safeRoof=this.runner.roof,this.secure=0,this.lastDeath=this.clock,this.endChain(),!e&&this.course&&!this.waiting&&(this.clock+=2),this.emit({type:"reset",fell:t,warp:e}))}endChain(){this.count>1&&this.emit({type:"bank",points:this.chain,count:this.count}),this.left=this.count=this.chain=this.mult=0,this.streak=[],this.variety=[],this.previous=""}addScore(t){let{key:e,name:i,points:n}=t,r=this.previous,a=Ae[e];if(a){let u=li(this.runner,{x:this.runner.launchX,z:this.runner.launchZ}),d=this.lastSpot&&li(this.runner,this.lastSpot)<2.35;this.idleCount=d||u<1.6?this.idleCount+1:0,this.idleCount>0&&(n=Math.round(n*(this.idleCount===1?.4:.035))),this.idleCount>1&&this.endChain(),this.lastSpot={x:this.runner.x,z:this.runner.z}}let o=this.variety.filter(u=>u===e).length;if(e!=="gap"&&(this.previous=e),e==="gap"&&this.streak.length>0&&this.comboTime===this.clock)this.points+=n,this.chain+=n;else{this.count++,this.count===1?this.mult=1:this.mult=Bt(Math.round((1+Math.min(3.5,new Set(this.variety.concat([e])).size*.21+(this.count-2)*.08))*10)/10,1,4.5);let u=Math.round(n*this.mult*(o>=2?.42:o===1?.78:1));this.points+=u,this.chain+=u,this.streak.push(i),this.variety.push(e),this.streak.length>4&&this.streak.shift(),this.variety.length>13&&this.variety.shift(),this.emit({type:"reward",value:u,name:i,key:e,count:this.count})}this.comboTime=this.clock,this.left=jh,this.best=Math.max(this.best,this.chain);let c=!1,l=!1,h=this.profile;if(this.best>h.bestChain&&(h.bestChain=this.best,c=!0),a&&(this.sessionTricks.add(e),h.tricks.includes(e)||(h.tricks.push(e),c=!0),r==="vault"&&e==="back"&&(this.runner.fromVault||this.runner.speedBoost>.09)&&(l=!0,h.combo||(h.combo=!0,c=!0))),e==="wallrun"&&!h.wallrun&&(h.wallrun=!0,c=!0),this.lesson){let{goal:u}=this.lesson;(u===e||u==="combo"&&l||u==="gainerfull"&&e==="gainer"&&this.runner.link?.twist)&&(this.lessonPassed=!0)}c&&this.save()}onMotion(t){["step","jump","vault","grip","swing","climb","wall","slide","trick","land","stumble"].includes(t.type)&&this.replaySounds.push(t),t.type==="score"?this.addScore(t):t.type==="fall"?this.mustReset=!0:t.type==="stumble"?this.endChain():t.type==="land"&&this.landings++,this.emit(t)}finish(){if(this.over)return;this.captureFrame(),this.over=!0;let t=this.profile,e="",i=!1;if(this.course){let n=this.index,r=this.course.times.findIndex(c=>this.clock<=c);e=["Oro","Plata","Bronce"][r]||"Meta";let a=this.course.custom?t.locals:t.times,o=this.course.custom?this.course.slot:n;if(r===0&&!this.course.custom&&!t.gold.includes(n)&&t.gold.push(n),(!a[o]||this.clock<a[o])&&(a[o]=this.clock,i=!0,typeof window<"u"))try{localStorage.setItem(this.ghostKey,JSON.stringify(this.tape))}catch{}}else this.mode==="style"?(this.points>t.bestStyle&&(t.bestStyle=this.points,i=!0),e=this.points>=12e3?"Oro":this.points>=7500?"Plata":this.points>=3500?"Bronce":"Fin"):this.lesson&&(t.lessons.includes(this.index)||t.lessons.push(this.index));this.save(),this.result={medal:e,pb:i},this.emit({type:"finish",medal:e,pb:i})}get canRewind(){return!this.over&&(this.mode==="free"||this.mode==="learn")}savePractice(){let t={};for(let e of H1)t[e]=this[e];return{state:t,body:this.runner.saveMotion(),streak:this.streak.slice(),variety:this.variety.slice(),tricks:[...this.sessionTricks]}}rewind(t){if(!this.canRewind||!Number.isFinite(t))return!1;let e=Math.round(t),i=this.replay[e]?.practice;return i?(Object.assign(this,i.state),this.runner.restoreMotion(i.body),this.streak=i.streak.slice(),this.variety=i.variety.slice(),this.sessionTricks=new Set(i.tricks),this.replaySounds=[],this.replay.length=e+1,this.waiting=this.lessonPassed=this.mustReset=!1,this.rewindHold=1.25,!0):!1}captureFrame(){let t=this.runner.snapshot();this.canRewind&&(t.practice=this.savePractice()),this.replaySounds.length&&(t.sounds=this.replaySounds.splice(0)),this.replay.push(t),this.replay.length>480&&this.replay.shift()}update(t,e){if(this.over)return;let i=this.runner,n=Math.abs(e.x)+Math.abs(e.z)>.02||e.jump||e.trick;if(!(this.rewindHold>0&&(this.rewindHold=n||e.duck?0:Math.max(0,this.rewindHold-t),this.rewindHold>0))){if(this.camYaw=e.camYaw??i.yaw,this.camPitch=e.camPitch??.264,n&&(this.waiting=!1),this.waiting||(this.clock+=t),this.lesson&&["vault","combo"].includes(this.lesson.goal)?i.update(t,{...e,pass:0,altVault:!1}):i.update(t,e),this.mustReset){this.mustReset=!1,this.respawn(!0);return}if(this.left>0&&(this.left=Math.max(0,this.left-t),this.left||this.endChain()),this.lesson){if(this.lessonPassed){this.lessonPassed=!1,this.finish();return}if(li(this.checkpoint,i)>30||i.y<this.checkpoint.y-5){this.respawn(!1);return}}else if(this.course){let r=this.course.gates[this.gate],a=this.course.high?Math.min(r?.width*.48+1,2.85):3.05;if(r&&li(r,i)<a&&i.y>=r.y-(this.course.high?.18:.79)&&i.y<r.y+4.8&&(this.gate++,this.checkpoint=this.course.high?{x:r.x,z:r.z,y:r.y,yaw:r.exit}:this.safePoint(this.city.roofs[r.roof],r.exit),this.replaySounds.push({type:"gate"}),this.emit({type:"gate",i:this.gate}),this.gate===this.course.gates.length)){this.finish();return}if(!this.waiting)for(;this.tape.length<=Math.floor(this.clock*15)&&this.tape.length<10800;)this.tape.push(V1(i.snapshot()))}else{!this.pinned&&i.grounded&&i.ground?.type==="deck"&&zh(i.ground,i.x,i.z)>.66?(this.checkpoint={x:i.ground.x,y:i.y,z:i.ground.z,yaw:i.yaw},this.safeRoof=-1):!this.pinned&&i.grounded&&i.ground?.type==="roof"&&i.roof!==this.safeRoof&&zh(i.ground,i.x,i.z)>1.1?(this.secure+=t,this.secure>.105&&(this.safeRoof=i.roof,this.secure=0,this.checkpoint=this.safePoint(i.ground,i.yaw))):this.secure=0;for(let r of this.city.pickups)!this.waiting&&!this.pickupSet.has(r.id)&&Math.abs(r.x-i.x)<1.36&&li(r,i)<1.35&&Math.abs(r.y-i.y-.93)<1.5&&(this.pickupSet.add(r.id),this.profile.coins.push(r.id),this.save(),this.replaySounds.push({type:"token"}),this.emit({type:"token",id:r.id}),this.addScore({key:"token",name:"Emblema",points:450}));if(this.mode==="style"&&this.clock>=Kh){this.finish();return}}this.waiting||(this.capture+=t,this.capture>=1/40-1e-5&&(this.capture-=1/40,this.captureFrame()))}}get ghostPose(){return!this.ghost.length||this.clock*15>=this.ghost.length?null:tu(this.ghost,this.clock*15,!0)}get target(){return this.course?.gates[this.gate]}};var np=s=>Un+".ghost."+s,hs=(s,t)=>Number.isInteger(s)&&s>=0&&s<t,Ta=(s,t,e)=>Number.isFinite(s)&&s>=t&&s<=e;function Ji(s){if(!s)throw new Error("Partida no v\xE1lida")}function rc(s,t,e){return Ji(Array.isArray(s)&&s.length<=t&&s.every(e)),[...s]}function sc(s,t,e){let i=rc(s,t,e);return Ji(new Set(i).size===i.length),i}function sp(s){return s===null?null:rc(s,10800,t=>!Array.isArray(t)||![19,22].includes(t.length)?!1:t.every(e=>Number.isSafeInteger(e)&&Math.abs(e)<1e9)&&hs(t[4],nc.length)&&hs(t[5],12)&&hs(t[15],ci.length)&&Ta(t[0],-2e4,2e4)&&Ta(t[1],-3e3,6e3)&&Ta(t[2],-27e3,13e3))}function rp(s,t){let e=Array.from({length:10},(i,n)=>{try{return sp(JSON.parse(t.getItem(np(n))))}catch{return null}});return JSON.stringify({game:"impetu",version:1,profile:s,ghosts:e})}function ap(s){let t=JSON.parse(s);Ji(t?.game==="impetu"&&t.version===1&&t.profile?.settings);let e=t.profile,i=rr();for(let a of["times","locals"]){let o=i[a].length;i[a]=rc(e[a],o,c=>c===null||Ta(c,.01,999999)),Ji(i[a].length===o)}for(let a of["bestChain","bestStyle"])Ji(Number.isSafeInteger(e[a])&&e[a]>=0),i[a]=e[a];for(let a of["combo","wallrun"])Ji(typeof e[a]=="boolean"),i[a]=e[a];let n=Object.keys(Ae);i.tricks=sc(e.tricks,n.length,a=>n.includes(a)),i.gold=sc(e.gold,7,a=>hs(a,7)),i.lessons=sc(e.lessons,Mi.length,a=>hs(a,Mi.length)),i.coins=sc(e.coins,24,a=>hs(a,24)),i.routes=rc(e.routes,3,a=>a===null||Array.isArray(a)&&a.length>=2&&a.length<=25&&a.every((o,c)=>hs(o,70)&&a[c-1]!==o)),Ji(i.routes.length===3);let r={time:[0,3],suit:[0,5],quality:[-1,3],pass:[0,ci.length-1],sensitivity:[.3,2.4],distance:[2.8,6],sound:[0,100],music:[0,100]};for(let[a,o]of Object.entries(i.settings)){let c=e.settings[a]??o;typeof o=="boolean"?Ji(typeof c=="boolean"):(Ji(Ta(c,...r[a])),["sensitivity","distance"].includes(a)||Ji(Number.isInteger(c))),i.settings[a]=c}return Ji(Array.isArray(t.ghosts)&&t.ghosts.length===10),{profile:i,ghosts:t.ghosts.map(sp)}}function op(s,t){let e=[Un,...s.ghosts.map((a,o)=>np(o))],i=e.map(a=>t.getItem(a)),n=[JSON.stringify(s.profile),...s.ghosts.map(a=>a?.length?JSON.stringify(a):null)],r=a=>{for(let o of e)t.removeItem(o);a.forEach((o,c)=>{o!==null&&t.setItem(e[c],o)})};try{r(n)}catch(a){throw r(i),a}}var $1={rain:'<path d="M7 15a4.5 4.5 0 0 1-.7-8.94A6.2 6.2 0 0 1 18 7a4 4 0 1 1 0 8M9 15l-1 3m5-4-2 7m6-4-1 3"/>',video:'<rect x="2" y="5" width="14" height="14" rx="2"/><path d="M16 10l6-4v12l-6-4"/><circle cx="7" cy="10" r="1" fill="currentColor"/>',stop:'<rect x="4" y="4" width="16" height="16" fill="currentColor" rx="2"/>',play:'<path fill="currentColor" stroke="none" d="M5 3 21 12 5 21Z"/>',pause:'<path stroke-width="4" d="M8 4v16M16 4v16"/>',time:'<circle cx="12" cy="14" r="8"/><path d="M10 2h4M12 6V3m6 5 2-2m-8 8 3-4"/>',style:'<path d="M14 2 4 14h7l-1 8 10-13h-7z"/>',learn:'<path d="m2 8 10-5 10 5-10 5L2 8ZM6 10v7l6 3 6-3v-7m4-1v6"/>',shirt:'<path d="m8 3-6 3 2 6 3-1v10h10V11l3 1 2-6-6-3c0 5-8 5-8 0Z"/>',settings:'<circle cx="12" cy="12" r="3.1"/><path d="m9 4 1-2h4l1 2 2 1 2-.3 2 3.5-1.6 1.7v4.2l1.6 1.7-2 3.5-2-.3-2 1-1 2h-4l-1-2-2-1-2 .3-2-3.5 1.6-1.7V9.9L3 8.2l2-3.5 2 .3z"/>',keyboard:'<rect x="1.5" y="5" width="21" height="14" rx="2"/><path d="M5 9h.1M9.6 9h.1M14.4 9h.1M19 9h.1M5 12h.1M9.6 12h.1M14.4 12h.1M19 12h.1M8 15.5h8"/>',pad:'<path d="M6 6h12c2 0 3 5 4 11 .3 4-3 4-6-1H8c-3 5-6.3 5-6 1 1-6 2-11 4-11Z"/><path d="M6 11h4m-2-2v4m7-1h.1m3-2h.1"/>',sound:'<path d="m3 9 4 0 5-5v16l-5-5H3zM16 8c2.4 2.4 2.4 5.6 0 8m3-11c4 4 4 10 0 14"/>',mute:'<path d="m3 9 4 0 5-5v16l-5-5H3zM16 9l6 6m-6 0 6-6"/>',fullscreen:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',exitfull:'<path d="M9 3v6H3m18 0h-6V3m0 18v-6h6M3 15h6v6"/>',left:'<path d="m15 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',enter:'<path d="M21 5v9H4m6-6-6 6 6 6"/>',arrow:'<path d="M3 12h18m-8-8 8 8-8 8"/>',return:'<path d="M21 12H3m8-8-8 8 8 8"/>',pin:'<path d="M12 22S4.5 14.3 4.5 9a7.5 7.5 0 1 1 15 0c0 5.3-7.5 13-7.5 13Z"/><circle cx="12" cy="9" r="2.6"/>',sun:'<circle cx="12" cy="12" r="5"/><path d="M12 1v2m0 18v2M1 12h2m18 0h2M4 4l1.5 1.5m13 13L20 20M4 20l1.5-1.5m13-13L20 4"/>',evening:'<path d="M2 17h20M6 21h12m-12-7a6 6 0 1 1 12 0M12 2v2m-9 2 2 2m14 0 2-2M2 13h1m18 0h1"/>',moon:'<path d="M20 14.5A9 9 0 1 1 9.5 4 8.1 8.1 0 0 0 20 14.5Z"/>',map:'<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2V5Zm6-2v15m6-12v15"/>',trophy:'<path d="M7 3h10v5c0 9-10 9-10 0V3Zm5 12v5m-4 1h8M7 5H3c0 5 1 6 5 7m9-7h4c0 5-1 6-5 7"/>',repeat:'<path d="M4 11a8 8 0 1 1 2 7M4 4v7h7"/>',replay:'<circle cx="12" cy="12" r="9"/><path d="m10 8 6 4-6 4Z"/>',flag:'<path d="M5 21V4C12 0 13 8 21 4v10c-8 4-9-4-16 0"/>',home:'<path d="M3 11 12 3l9 8v10h-6v-8H9v8H3Z"/>',done:'<path d="m4 12 5 5L20 6"/>',close:'<path d="m5 5 14 14m0-14L5 19"/>',jump:'<path d="M12 21V4m-7 7 7-7 7 7"/>',roll:'<path d="m5 6 7 7 7-7M5 12l7 7 7-7"/>',camera:'<rect x="2" y="6" width="20" height="14" rx="3"/><circle cx="12" cy="13" r="4"/><path d="m8 6 2-3h4l2 3"/>',target:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4"/><path d="M12 1v4m0 14v4M1 12h4m14 0h4"/>',bolt:'<path d="m4 6 6 6-6 6m8-12 6 6-6 6"/>'};function kt(s,t=22){return s==="wing"?'<svg class="icon" aria-hidden="true" width="'+t+'" height="'+t*.7+'" viewBox="0 0 100 70"><path fill="currentColor" d="'+$h+'"/></svg>':'<svg class="icon" aria-hidden="true" width="'+t+'" height="'+t+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">'+($1[s]||"")+"</svg>"}function Ve(s,t,e,i=""){return'<button class="icbtn '+i+'" type="button" aria-label="'+e+'" title="'+e+'" data-act="'+s+'">'+kt(t)+"</button>"}var Nt=s=>document.getElementById(s),Zi=(s,t)=>{s.textContent!==t&&(s.textContent=t)},cn=(s,t,e="",i="")=>`<button type="button" class="padBtn ${i}" data-press="${s}">${e?kt(e):""}<b>${t}</b></button>`,lp=["side","cork","twist","front2","back2","twist2","butterfly","misty"],Yi=s=>`<kbd>${s}</kbd>`,ac=class{constructor(t){this.city=t,this.tip="",this.prompt="",this.timer=0,this.noticeTime=0,this.q=new P,this.token=0,this.next=0,Nt("ui").innerHTML=`<div id="scene-fx"></div><div id="flash"></div>
      <div id="hud" hidden>
      <div class="status">
        <div class="modeTag"><span id="modeIcon"></span><strong id="modeName"></strong></div>
        <div class="metric"><span id="metric"></span><em id="units"></em></div>
        <span id="submetric"></span>
      </div>
      <div class="utility"><span id="tokens">${kt("wing",22)}<b></b></span>${Ve("reset","repeat","Reaparecer (R)","respawn")}${Ve("pause","pause","Pausa (Esc)")}</div>
      <div id="combo" hidden><div id="trickName"></div><div class="points"><b id="gain"></b><span id="mult"></span></div><div class="drain"><i id="timebar"></i></div><div id="chain"></div></div>
      <div id="goal" hidden><div id="goalIcon">${kt("flag",19)}</div><span id="goalText"></span></div>
      <div id="radar"><canvas id="mini" width="360" height="360"></canvas><div id="hood"></div></div>
      <div id="velocity"><div><strong id="kmh">0</strong><span>KM/H</span></div><i><b id="speedbar"></b></i></div>
      <div id="slow" hidden>${kt("time",19)} C\xE1mara lenta</div>
      <button id="tip" data-act="controls" hidden></button>
      <div id="lesson" hidden><span class="overline" id="lessonName"></span><span id="lessonTip"></span><b id="lessonKeys"></b></div>
      </div><div id="mobile" hidden>
        <div id="stick" role="group" aria-label="Movimiento"><div></div></div>
        <div id="touchLeft">${cn("sprint","Esprint","bolt")}${cn("slow","Tiempo","time")}${cn("pass","Gato","","pass-btn")}</div>
        <div id="touchRight">
          ${cn("back","Back","","back-btn")}${cn("front","Front","","front-btn")}${cn("gainer","Gainer","","gainer-btn")}
          ${cn("side","Sideflip","","special-btn")}${cn("cycle","\u21C4","","cycle-btn")}
          ${cn("jump","Salto","jump","jump-btn")}${cn("duck","Rodar","roll","duck-btn")}
        </div></div>
      <div id="notify"><div id="toast" hidden></div><div id="award" hidden></div></div><div id="menus"></div>`,this.ctx=Nt("mini").getContext("2d"),this.mapTimer=0,this.token=0,this.lastChain=0,this.rewards=[],this.awardTime=0}cycle(){this.token=(this.token+1)%lp.length;let t=lp[this.token],e=document.querySelector(".special-btn");e.dataset.press=t,e.querySelector("b").textContent=Ae[t].label}mode(t,e){this.mapTimer=0,Nt("combo").hidden=!0,this.lastChain=0,this.timer=0,this.next=0,Nt("modeIcon").innerHTML=kt({free:"wing",race:"flag",style:"style",learn:"learn"}[t.mode],t.mode==="free"?26:19),Nt("modeName").textContent=t.course?.name||Ma[t.mode],Nt("lesson").hidden=!t.lesson,t.lesson&&(Nt("lessonName").textContent=`${t.index+1} / ${Mi.length} \xB7 ${t.lesson.name}`,Nt("lessonTip").textContent=t.lesson.tip),Nt("tokens").hidden=!!t.course||!!t.lesson,Nt("tip").hidden=!0,this.tip="",this.device(t,e)}device(t,e){let i=document.querySelector(".pass-btn");i.hidden=!!t.lesson,i.querySelector("b").textContent=ci[t.profile.settings.pass][0],t.lesson&&(Nt("lessonKeys").textContent=e==="pad"?t.lesson.pad:e==="touch"?t.lesson.touch:t.lesson.keys)}toast(t,e=1.5){Nt("toast").hidden=!1,Nt("toast").textContent=t,this.noticeTime=e,Nt("toast").animate([{opacity:0,transform:"translate(-50%,9px)"},{opacity:1,transform:"translate(-50%,0)"}],{duration:160})}achievement(t){this.rewards.push(t)}tick(t){this.noticeTime>0&&(this.noticeTime-=t)<=0&&(Nt("toast").hidden=!0),this.awardTime>0&&(this.awardTime-=t)<=0&&(Nt("award").hidden=!0),this.rewards.length&&this.awardTime<=0&&["play","result"].includes(document.body.dataset.state)&&(this.awardTime=3,Nt("award").innerHTML=`${kt("trophy",25)}<div><span>Logro desbloqueado</span><strong>${this.rewards.shift()}</strong></div>`,Nt("award").hidden=!1)}event(t,e){(t.type==="reward"||t.type==="trick")&&(this.prompt=t.name,Nt("trickName").textContent=t.name,Nt("combo").hidden=!1,Nt("trickName").animate([{transform:"scale(1.16) skew(-7deg)",opacity:.43},{transform:"scale(1) skew(-7deg)",opacity:1}],{duration:190,easing:"ease-out"}),this.timer=1.9),t.type==="reset"&&(this.mapTimer=0,Nt("combo").hidden=!0,this.timer=0,Nt("flash").animate([{opacity:.85},{opacity:0}],{duration:380}),this.toast(t.warp?"Viaje r\xE1pido":e.course&&!e.waiting?"Punto de control  \xB7  +2 s":t.fell?"Vuelve a intentarlo":"De vuelta",1.23)),t.type==="bank"&&t.points>=400&&!e.over&&this.toast(`Cadena  +${mi(t.points)} pts`,1.35),t.type==="achievement"&&this.achievement(t.name),t.type==="gate"&&this.toast(`Control ${t.i} / ${e.course.gates.length}`,.84),t.type==="token"&&this.toast(`Emblema ${e.pickupSet.size} / 24`,1.26),t.type==="stumble"&&this.toast("Aterrizaje forzado",.9)}resumeTrick(t){let e=t.runner,i=e.link&&e.trick?e.link.title:Ae[e.trick]?.label||t.streak.at(-1);Nt("trickName").textContent=i||"",this.timer=i?1.3:0}hints(t){let e=t.game,i=e.runner,n=t.input.device==="touch",r=t.input.device==="pad",a="",o=(l,h,u)=>Yi(n?u:r?h:l),c=o("Espacio","A","Salto");if(!e.lesson&&t.opts.hints)if(i.mode==="swing")a=`Lach\xE9 &nbsp; ${o("E","RB","Front")} Frontflip &nbsp; ${o("F","Y","Gainer")} Gainer`;else if(i.ground?.type==="deck"&&i.ground.route===3&&!i.ground.terminal)a=`${c} Salta en la franja naranja \xB7 Mant\xE9n el avance`;else if(e.waiting)e.course?a="Cruza las puertas \xB7 El tiempo empieza al moverte":e.mode==="style"?a="Encadena trucos durante 90 segundos":a=n?"Usa la palanca para correr \xB7 Arrastra para mirar":r?`${Yi("L")} Mover &nbsp; ${Yi("R")} C\xE1mara &nbsp; ${Yi("A")} Saltar`:`${Yi("WASD")} Mover &nbsp; ${Yi("Rat\xF3n")} C\xE1mara &nbsp; ${c} Saltar &nbsp; ${Yi("K")} Trucos`;else if(i.mode==="vault")a=`${o("Q","LB","Back")} Backflip de salida`;else if(i.mode==="hang")a=`${o("A D","\u2194","\u2194")} Mover &nbsp; ${c} Subir &nbsp; ${o("Q","LB","Back")} Rebotar &nbsp; ${o("S","\u2193","\u2193")} Soltar`;else if(i.mode==="wall")a=`${c} Imp\xFAlsate`;else if(i.mode==="climb")a=`${c} Salta al subir`;else if(i.mode==="air"&&!i.trick&&i.vy<-.5)a=`${o("C","B","Rodar")} Rodar al caer`;else if(i.mode==="run"&&i.speed>1){let l=i.vx/i.speed,h=i.vz/i.speed,u=i.obstacle(l,h,5.6);if(u?.b.vault){let d=ci[t.opts.pass][0];a=t.opts.assist?`${d} &nbsp; ${o("Q","LB","Back")} al apoyar las manos`:`${c} ${d}`}else u&&u.b.y-i.y>1.3?a=`${c} Saltar y trepar`:this.city.ground(i.x+l*3.1,i.z+h*3.1,i.y+.32)||(a=`${c} Saltar &nbsp; ${o("E","RB","Front")} Frontflip &nbsp; ${o("F","Y","Gainer")} Gainer`)}else i.mode==="run"&&i.speed<.3&&!n&&!r&&(a=`${Yi("Q")} Backflip &nbsp; ${Yi("E")} Frontflip &nbsp; ${Yi("F")} Gainer &nbsp; ${Yi("K")} M\xE1s`);a!==this.tip&&(this.tip=a,Nt("tip").hidden=!a,Nt("tip").innerHTML=a)}update(t,e){let i=t.game,n=i.runner,r=t.opts,a=t.view.cam,o=t.input.device==="touch";this.timer-=e,o&&(Zi(document.querySelector(".cycle-btn b"),n.canTwist?"360\xB0":"\u21C4"),document.querySelector(".cycle-btn").classList.toggle("canTwist",n.canTwist));let c=!!i.course,l=i.mode==="style",h=!!i.lesson;Zi(Nt("metric"),c?Bi(i.clock):l?Bi(Math.max(0,Kh-i.clock)):h?i.lesson.name:mi(i.points)),Nt("metric").classList.toggle("sm",h),Zi(Nt("units"),c?` / ${i.gate} de ${i.course.gates.length}`:l||h?"":"pts"),Zi(Nt("submetric"),c?`${mi(i.points)} pts`:l?`${mi(i.points)} pts \xB7 R\xE9cord ${mi(i.profile.bestStyle)}`:""),Zi(Nt("tokens").querySelector("b"),i.pickupSet.size+" / 24"),Nt("combo").hidden=this.timer<=0&&i.count===0,Nt("combo").hidden||(Zi(Nt("gain"),i.count?"+"+mi(i.chain):""),Zi(Nt("mult"),i.count?"\xD7"+i.mult.toFixed(1).replace(".",","):""),Nt("timebar").style.transform="scaleX("+i.left/jh+")",Zi(Nt("chain"),i.streak.length>1?i.streak.slice(0,-1).slice(-2).join(" + "):"")),Zi(Nt("kmh"),String(Math.round(n.speed*3.6))),Nt("speedbar").style.transform="scaleX("+Bt(n.speed/12)+")",Nt("slow").hidden=!(t.input.slow&&["free","learn"].includes(i.mode)),Nt("goal").hidden=!i.target,i.target&&this.goal(i,a,t.view.actualYaw??t.input.yaw),Nt("radar").hidden=!r.map||h,r.map&&!h&&(this.mapTimer-=e)<=0&&(this.radar(i,t.view.actualYaw??t.input.yaw),this.mapTimer=.042,Zi(Nt("hood"),as[da(n.x,n.z)])),this.hints(t)}goal(t,e,i){let n=t.target,r=this.q.set(n.x,n.y+4.3,n.z),a=t.runner,o=li(n,a),c=ss(i-Si(n.x-a.x,n.z-a.z));r.project(e);let l=(r.x+1)*.5,h=(1-r.y)*.5,u=Math.abs(c)>1.42||r.z>1||l<.08||l>.92;u&&(l=c<0?.08:.92,h=.42);let d=Nt("goal");d.style.left=Bt(l,.08,.92)*100+"%",d.style.top=Bt(h,.15,.69)*100+"%";let f=u?c<0?"left":"right":"flag";d.dataset.dir!==f&&(d.dataset.dir=f,Nt("goalIcon").innerHTML=kt(f,19)),Zi(Nt("goalText"),Math.round(o)+" m")}radar(t,e){let i=this.ctx,n=t.runner,r=3;i.clearRect(0,0,360,360),i.save(),i.translate(180,180),i.beginPath(),i.arc(0,0,171,0,Ce),i.clip(),i.fillStyle="rgba(10,19,25,.75)",i.fillRect(-180,-180,360,360),i.rotate(e),i.save(),i.scale(r,r),i.translate(-n.x,-n.z),i.lineWidth=.36;for(let a of this.city.roofs)Math.abs(n.x-a.x)>72||Math.abs(n.z-a.z)>72||(i.fillStyle=n.roof===a.roof?"#9ca8a7":"#62717a",i.strokeStyle="#c6cdcb",i.fillRect(a.l,a.n,a.w,a.d),i.strokeRect(a.l,a.n,a.w,a.d));for(let a of this.city.blocks)a.type==="roof"||a.type==="lip"||Math.abs(n.x-a.x)>63||Math.abs(n.z-a.z)>63||(i.fillStyle=a.type==="deck"?["#ff7b5d","#6eeac6","#ffcc5e","#38d6df"][a.route]:a.type==="bridge"?"#ff8b45":a.type==="rail"?"#ede7d3":"#384b55",i.fillRect(a.l,a.n,Math.max(a.w,.65),Math.max(a.d,.65)));for(let a of this.city.park.bars)i.fillStyle="#ff944e",i.fillRect(a.x-a.half,a.z-.44,2*a.half,.88);if(t.course){if(t.target){i.strokeStyle="#ffb351",i.lineWidth=1.61,i.beginPath(),i.moveTo(n.x,n.z);for(let a of t.course.gates.slice(t.gate,t.gate+4))i.lineTo(a.x,a.z);i.stroke(),i.beginPath(),i.arc(t.target.x,t.target.z,3.8,0,Ce),i.fillStyle="#ff6127",i.fill(),i.lineWidth=.84,i.strokeStyle="white",i.stroke()}}else for(let a of this.city.pickups)t.pickupSet.has(a.id)||(i.fillStyle="#ffcb59",i.strokeStyle="#443324",i.beginPath(),i.moveTo(a.x,a.z-2.8),i.lineTo(a.x+2.35,a.z),i.lineTo(a.x,a.z+2.8),i.lineTo(a.x-2.35,a.z),i.closePath(),i.fill(),i.stroke());i.restore(),i.restore(),i.save(),i.translate(180,180),i.strokeStyle="#ecf4f4aa",i.lineWidth=2,i.beginPath(),i.arc(0,0,172,0,Ce),i.stroke(),i.fillStyle="#fff",i.font="700 25px Cond",i.textAlign="center",i.fillText("N",Math.sin(e)*147,-Math.cos(e)*147+7),i.beginPath(),i.moveTo(0,-25),i.lineTo(16,18),i.lineTo(0,11),i.lineTo(-16,18),i.closePath(),i.fillStyle="#ff571f",i.fill(),i.strokeStyle="white",i.lineWidth=3.5,i.stroke(),i.restore()}};function oc(s,t){if(!s?.size)return!1;let e=URL.createObjectURL(s),i=document.createElement("a");return i.href=e,i.download="Impetu-"+Date.now()+"."+t,i.click(),setTimeout(()=>URL.revokeObjectURL(e),2e4),!0}var ar=class s{static get available(){return typeof MediaRecorder<"u"&&typeof HTMLCanvasElement.prototype.captureStream=="function"}constructor(t,e,i){this.canvas=t,this.sound=e,this.report=i,this.active=!1}start(){if(!s.available||this.active)return!1;let{canvas:t,sound:e,report:i}=this,n,r,a=()=>{if(r)try{e.limiter.disconnect(r)}catch{}n?.getTracks().forEach(o=>o.stop())};try{if(n=t.captureStream(30),e.ctx&&!e.cfg.mute&&e.limiter&&e.ctx.createMediaStreamDestination){r=e.ctx.createMediaStreamDestination(),e.limiter.connect(r);for(let f of r.stream.getAudioTracks())n.addTrack(f)}let c=["video/webm;codecs=vp8"+(r?",opus":""),"video/webm","video/mp4"].find(f=>MediaRecorder.isTypeSupported(f)),l={videoBitsPerSecond:Math.max(5e6,Math.min(16e6,t.width*t.height*7))};c&&(l.mimeType=c);let h=this.recorder=new MediaRecorder(n,l),u=[],d=!1;return h.ondataavailable=f=>{f.data?.size&&u.push(f.data)},h.onerror=()=>{d=!0,this.active=!1,a(),i("No se pudo grabar el v\xEDdeo")},h.onstop=()=>{if(a(),this.active=!1,d)return;let f=h.mimeType||c||u[0]?.type||"video/webm",p=oc(new Blob(u,{type:f}),f.includes("mp4")?"mp4":"webm");i(p?"V\xEDdeo preparado":"No se pudo guardar el v\xEDdeo")},h.start(1e3),this.active=!0,!0}catch{return a(),i("V\xEDdeo no disponible en este navegador"),!1}}stop(){this.active&&(this.active=!1,this.recorder?.state!=="inactive"&&this.recorder.stop())}};var eu=Object.fromEntries(Object.entries(Ae).map(([s,t])=>[(t.code.match(/[0-9]/)?"Digit":"Key")+t.code,s])),G1=new Set(["Space","ShiftLeft","ShiftRight","AltLeft","AltRight","KeyW","KeyS","KeyA","KeyD","KeyC","KeyR","KeyB","KeyT","KeyM","KeyH","KeyP","KeyL","KeyK","KeyJ","KeyI","KeyN","KeyG","Tab","Escape","Enter","ArrowLeft","ArrowRight","ArrowUp","ArrowDown",...Object.keys(eu)]),lc=class{constructor(t,e,i,n){this.canvas=t,this.opts=e,this.action=i,this.state=n,this.device=matchMedia("(pointer:coarse)").matches?"touch":"keyboard",this.keys=new Set,this.padButtons=[],this.pulses=[],this.yaw=0,this.pitch=.264,this.drag=null,this.lastLook=0,this.pad={x:0,z:0,lx:0,ly:0},this.stick={x:0,z:0},this.touch=new Set,this.stickStart=null,this.turn=null,this.zero(),this.armed=!1,addEventListener("keydown",r=>this.down(r)),addEventListener("keyup",r=>this.keys.delete(r.code)),addEventListener("blur",()=>{this.zero(),this.action("blur")}),document.addEventListener("visibilitychange",()=>{document.hidden&&this.action("blur")}),document.addEventListener("pointerlockchange",()=>{let r=document.pointerLockElement===t;!r&&this.armed&&this.state()==="play"&&this.action("pause"),this.armed=r}),document.addEventListener("pointerlockerror",()=>{this.armed=!1}),document.addEventListener("mousemove",r=>{["play","replay"].includes(this.state())&&(document.pointerLockElement===t||this.drag!==null)&&(this.select("keyboard"),this.look(r.movementX,r.movementY))}),t.addEventListener("pointerdown",r=>{if(["play","replay"].includes(this.state())){r.pointerType==="touch"||r.pointerType==="pen"?(this.select("touch"),this.turn={id:r.pointerId,x:r.clientX,y:r.clientY}):r.button===0&&this.state()==="play"?(this.select("keyboard"),this.lock()):this.drag=r.pointerId;try{t.setPointerCapture(r.pointerId)}catch{}}}),t.addEventListener("contextmenu",r=>r.preventDefault()),window.addEventListener("pointermove",r=>{r.pointerId===this.turn?.id&&(this.look((r.clientX-this.turn.x)*1.69,(r.clientY-this.turn.y)*1.65),this.turn.x=r.clientX,this.turn.y=r.clientY),r.pointerId===this.stickStart?.id&&this.updateStick(r)});for(let r of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(r,a=>{a.pointerId===this.turn?.id&&(this.turn=null),a.pointerId===this.drag&&(this.drag=null),a.pointerId===this.stickStart?.id&&(this.stickStart.el.style.transform="",this.stickStart=null,this.stick.x=this.stick.z=0)});window.addEventListener("wheel",r=>{["play","replay"].includes(this.state())&&this.action("zoom",Math.sign(r.deltaY)*.31)},{passive:!0}),document.addEventListener("pointerdown",r=>{r.pointerType==="touch"&&this.select("touch")},!0)}select(t){t!==this.device&&(t!=="keyboard"&&document.pointerLockElement===this.canvas&&(this.armed=!1,document.exitPointerLock()),this.device=t,this.action("device",t))}resetCam(t=0){this.yaw=t,this.pitch=.264,this.lastLook=0}look(t,e){this.yaw-=t*this.opts.sensitivity*.00265,this.pitch=Bt(this.pitch+e*.00212*this.opts.sensitivity*(this.opts.invert?-1:1),-.56,1.22),this.lastLook=performance.now()}zero(){this.keys.clear(),this.pulses=[],this.pad.x=this.pad.z=this.pad.lx=this.pad.ly=0,this.touch.clear(),this.drag=this.turn=null,this.stick.x=this.stick.z=0,this.stickStart&&(this.stickStart.el.style.transform=""),this.stickStart=null,document.querySelectorAll(".pressed").forEach(t=>t.classList.remove("pressed"))}lock(){if(!(this.device!=="keyboard"||!this.canvas.requestPointerLock||document.pointerLockElement===this.canvas))try{this.canvas.requestPointerLock()?.catch(()=>{this.armed=!1})}catch{}}release(){this.armed=!1,document.pointerLockElement&&document.exitPointerLock(),this.zero()}down(t){if(t.ctrlKey||t.metaKey||!G1.has(t.code)||t.target.matches("input,select")&&t.code!=="Escape"&&!["play","replay"].includes(this.state()))return;this.select("keyboard");let e=t.code,i=this.state()==="play";if((e!=="Tab"||i)&&t.preventDefault(),t.repeat)return;if(!i){if(e==="Tab")return;this.action("key",e);return}this.keys.add(e),e==="Space"&&this.press("jump"),e==="KeyN"&&this.action("pass:1"),eu[e]&&this.press(eu[e]);let n={Escape:"pause",KeyP:"pause",KeyR:"reset",KeyT:"restart",KeyH:"replay",KeyM:"map",Tab:"map",KeyL:"sound",KeyK:"controls",KeyG:"center",KeyI:"hud",KeyJ:"pin"}[e];n&&this.action(n)}press(t){(t==="jump"||Ae[t])&&this.pulses.push(t)}bindTouch(){let t=document.querySelector("#stick");t.addEventListener("pointerdown",e=>{e.preventDefault(),this.select("touch");let i=t.getBoundingClientRect();this.stickStart={id:e.pointerId,x:i.left+i.width/2,y:i.top+i.height/2,r:i.width*.36,el:t.firstElementChild},t.setPointerCapture(e.pointerId),this.updateStick(e)});for(let e of document.querySelectorAll("[data-press]")){let i=null,n="";e.addEventListener("pointerdown",a=>{if(a.preventDefault(),this.select("touch"),e.setPointerCapture(a.pointerId),i=a.pointerId,e.dataset.press==="cycle"){this.action("cycle");return}if(e.dataset.press==="pass"){this.action("pass:1");return}n=e.dataset.press,this.press(n),this.touch.add(n),e.classList.add("pressed")});let r=a=>{a.pointerId===i&&(this.touch.delete(n),e.classList.remove("pressed"),i=null)};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("lostpointercapture",r)}}updateStick(t){let e=this.stickStart,i=(t.clientX-e.x)/e.r,n=(t.clientY-e.y)/e.r,r=Math.max(1,Math.hypot(i,n));this.stick.x=i/r,this.stick.z=n/r,e.el.style.transform="translate("+e.r*this.stick.x+"px,"+e.r*this.stick.z+"px)"}pollPad(){let t=navigator.getGamepads?.(),e=t&&Array.from(t).find(u=>u?.connected);if(!e){this.device==="pad"&&(this.select("keyboard"),this.zero()),this.padButtons=[];return}let i=u=>Math.abs(u||0)<.16?0:Math.sign(u)*(Math.abs(u)-.16)/.84,[n,r,a,o]=e.axes.map(i);Object.assign(this.pad,{x:n||0,z:r||0,lx:a||0,ly:o||0});let c=this.padButtons,l=e.buttons.map(u=>u.pressed),h=u=>l[u]&&!c[u];if(this.padButtons=l,!(!n&&!r&&!a&&!o&&!l.some((u,d)=>u&&h(d))))if(this.select("pad"),this.state()==="play"){if(h(9)){this.action("pause");return}if(h(8)){this.action("map");return}h(10)&&this.action("reset"),h(11)&&this.action("center"),l[6]&&h(13)&&this.action("pass:1");let u=l[6]?[[12,"butterfly"],[14,"misty"],[15,"twist2"]]:[[12,"front2"],[13,"back2"],[14,"cork"],[15,"twist"]];for(let[d,f]of[[0,"jump"],[2,"side"],[3,"gainer"],[4,"back"],[5,"front"],...u])h(d)&&this.press(f)}else if(this.state()==="replay"){if(h(6)){this.action("rewind");return}if(h(1)||h(9)){this.action("back");return}h(0)&&this.action("key","Space"),h(2)&&this.action("angle"),h(3)&&this.action("photo"),h(7)&&this.action("clip"),(h(4)||h(14))&&this.action("key","ArrowLeft"),(h(5)||h(15))&&this.action("key","ArrowRight"),(h(12)||h(13))&&this.action("rate")}else for(let[u,d]of[[0,"Enter"],[1,"Escape"],[9,"Escape"],[12,"ArrowUp"],[13,"ArrowDown"],[14,"ArrowLeft"],[15,"ArrowRight"]])h(u)&&this.action("key",d)}rotate(t,e){let i=a=>this.keys.has(a)?1:0,n=i("ArrowRight")-i("ArrowLeft")+this.pad.lx,r=i("ArrowDown")-i("ArrowUp")+this.pad.ly;if((n||r)&&this.look(1160*t*n,822*t*r),this.opts.autoCam&&e&&e.speed>4&&performance.now()-this.lastLook>1300&&!e.trick){let a=ss(e.yaw-this.yaw);Math.abs(a)<1.9&&(this.yaw=Ks(this.yaw,e.yaw,1-Math.exp(-t*1.6)))}}get slow(){return this.keys.has("KeyB")||this.padButtons[6]||this.touch.has("slow")}read(){let t=l=>this.keys.has(l)?1:0,e=t("KeyD")-t("KeyA")+this.pad.x+this.stick.x,i=t("KeyS")-t("KeyW")+this.pad.z+this.stick.z,n=Math.max(1,Math.hypot(e,i));e/=n,i/=n;let r=Math.sin(this.yaw),a=Math.cos(this.yaw),o=this.pulses.splice(0),c=t("ShiftLeft")||t("ShiftRight")||this.padButtons[7]||this.touch.has("sprint");return{x:e*a+i*r,z:-e*r+i*a,strafe:e,camYaw:this.yaw,camPitch:this.pitch,drop:i>.56,pass:this.opts.pass,jump:o.includes("jump"),trick:o.find(l=>Ae[l])||"",sprint:this.opts.autoSprint?!c:!!c,duck:!!(t("KeyC")||this.padButtons[1]||this.touch.has("duck")),altVault:!!(t("AltLeft")||t("AltRight")||this.padButtons[1]||this.touch.has("duck"))}}};var us=s=>440*Math.pow(2,(s-69)/12),cc=class{constructor(t){this.cfg=t,this.ctx=null,this.playing=!1,this.hoverTime=0,this.rng=Fe(9981),this.tempo=103,this.step=0,this.next=0,this.intensity=0}init(t=null){try{if(!this.ctx){let e=this.ctx=t||new AudioContext,i=this.master=e.createGain(),n=this.limiter=e.createDynamicsCompressor();n.threshold.value=-12,n.ratio.value=5,i.connect(n),n.connect(e.destination),this.music=e.createGain(),this.music.connect(i),this.fx=e.createGain(),this.fx.connect(i),this.echo=e.createDelay(.9),this.echo.delayTime.value=60/this.tempo*.75;let r=e.createGain(),a=e.createBiquadFilter();a.frequency.value=1850,r.gain.value=.29,this.echo.connect(a),a.connect(r),r.connect(this.echo),r.connect(this.music),this.noise=e.createBuffer(1,e.sampleRate*3,e.sampleRate);let o=this.noise.getChannelData(0);for(let p=0;p<o.length;p++)o[p]=this.rng()*2-1;let c=e.createBufferSource();c.buffer=this.noise,c.loop=!0;let l=this.windFilter=e.createBiquadFilter();l.type="lowpass",l.Q.value=.47;let h=this.wind=e.createGain();h.gain.value=0,c.connect(l),l.connect(h),h.connect(this.fx),c.start();let u=e.createBufferSource(),d=e.createBiquadFilter(),f=this.rain=e.createGain();u.buffer=this.noise,u.loop=!0,u.playbackRate.value=.893,d.type="bandpass",d.frequency.value=3120,d.Q.value=.49,f.gain.value=0,u.connect(d),d.connect(f),f.connect(this.fx),u.start(),this.next=e.currentTime+.085,this.apply()}!t&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}catch{this.ctx=null}}apply(){if(!this.ctx)return;let t=this.ctx.currentTime,e=this.cfg;this.master.gain.setTargetAtTime(e.mute?0:.79,t,.03),this.fx.gain.setTargetAtTime(e.sound/100,t,.05),this.rain.gain.setTargetAtTime(e.rain?.064:0,t,.26),this.music.gain.setTargetAtTime(e.music/100*(this.playing?.72:.4),t,.3)}setPlay(t){this.playing=t,this.apply()}tone(t,e,i,n=.16,r="sine",a=null,o=0,c=.003,l=!1){let h=this.ctx;if(!h)return;let u=o||h.currentTime,d=h.createOscillator(),f=h.createGain();d.type=r,d.frequency.setValueAtTime(t,u),t!==e&&d.frequency.exponentialRampToValueAtTime(e,u+i*.84),f.gain.setValueAtTime(0,u),f.gain.linearRampToValueAtTime(n,u+c),f.gain.exponentialRampToValueAtTime(1e-4,u+i),d.connect(f),f.connect(a||this.fx),l&&f.connect(this.echo),d.start(u),d.stop(u+i+.015)}sound(t,e,i,n,r=.66,a=0,o=null,c=.006){let l=this.ctx;if(!l)return;let h=l.createBufferSource(),u=l.createGain(),d=l.createBiquadFilter(),f=a||l.currentTime;h.buffer=this.noise,d.type="bandpass",d.Q.value=r,d.frequency.setValueAtTime(t,f),d.frequency.exponentialRampToValueAtTime(e,f+i),u.gain.setValueAtTime(0,f),u.gain.linearRampToValueAtTime(n,f+c),u.gain.exponentialRampToValueAtTime(1e-4,f+i),h.connect(d),d.connect(u),u.connect(o||this.fx),h.start(f,this.rng()*1.28),h.stop(f+i+.01)}event(t){if(!this.ctx||this.cfg.mute||this.cfg.sound<1)return;let e=this.ctx.currentTime,i=this.rng();switch(t.type){case"hover":e-this.hoverTime>.065&&(this.tone(748,523,.058,.044,"triangle"),this.hoverTime=e);break;case"ui":this.tone(380,260,.093,.092,"triangle"),this.tone(840,720,.078,.045,"triangle",null,e+.038);break;case"step":this.sound(1050+i*477,320,.122,.121+i*.048),this.tone(109+i*29,44,.12,.17,"sine"),this.sound(4213,817,.064,.053),t.metal&&this.tone(505+i*61,457,.16,.063,"triangle");break;case"jump":this.sound(519,1457,.31,.16,.69,0,null,.044),this.tone(115,43,.19,.28),t.wall&&this.sound(1870,410,.13,.33);break;case"swing":this.sound(1660,770,.13,.31,.95),this.sound(585,540,.33,.22,.4,e+.04),this.tone(788,765,.32,.053,"sine",null,e+.02),this.tone(1242,1220,.21,.026,"sine",null,e+.064);break;case"vault":case"climb":case"grip":for(let n=0;n<2;n++)this.sound(1807,530,.126,.31,1.3,e+.079+n*.055),this.tone(232,108,.14,.12,"triangle",null,e+.08+n*.055);t.type==="vault"&&this.tone(677,663,.25,.058,"sine",null,e+.092);break;case"wall":this.sound(921,330,.52,.33,.41);break;case"trick":this.sound(283,2259,.45,.25,.74,0,null,.172),this.sound(1552,358,.55,.21,.65,e+.236,null,.05);break;case"slide":this.sound(1906,420,.82,.39,.39);break;case"land":this.tone(146,41,.25,.39*t.impact),this.sound(1573,118,.306,.54*t.impact),this.sound(380,89,.35,.31),t.roll&&this.sound(558,2200,.55,.37,.45,e+.11);break;case"stumble":case"fall":this.sound(800,60,.66,.54),this.tone(218,44,.59,.22,"triangle");break;case"bank":this.tone(523,523,.18,.059),this.tone(660,660,.19,.053,"sine",null,e+.068);break;case"gate":case"token":[0,7,12].forEach((n,r)=>this.tone(us(72+n),us(72+n),.31,.114/(r+1),"triangle",null,e+r*.051));break;case"finish":case"achievement":[60,64,67,71,76].forEach((n,r)=>this.tone(us(n),us(n),1.16,.124,"triangle",null,e+r*.085,.011,!0));break}}beat(t,e){let i=Math.floor(t/16)%16,n=t%16,r=[[38,53,57,60,64,69],[34,53,57,62,65,69],[41,52,57,60,65,72],[36,52,55,62,67,69]][i%4],a=this.music,o=this.playing?1:.52,c=60/this.tempo/4;if(n===0||n===10)for(let u of r.slice(1,5)){let d=us(u);this.tone(d,d*1.001,n?1.26:2.33,.092,"sine",a,e,.091,n===0),this.tone(d*1.005,d*.999,n?.88:1.75,.041,"triangle",a,e,.105)}let l=[1,4,3,5,4,2,3,5],h=l[Math.floor(n/2)+i&7];if(n%2===0&&[1,2,4,6].includes((n/2+i)%8)&&i%4!==3){let u=us(r[h]+(i%8>3?12:0));this.tone(u*1.001,u,.73,.081,"triangle",a,e,.009,!0),this.tone(u*2,u*2,.24,.021,"sine",a,e,.005)}if([0,6,10,14].includes(n)){let u=us(r[0]+(n===14?7:0));this.tone(u,u-.6,n===0?.81:.47,.4*o,"sine",a,e,.012),this.tone(u*2,u*2,.35,.083,"triangle",a,e,.017)}!this.playing&&i%4===0||(([0,7,10].includes(n)||n===14&&this.intensity>.5)&&(this.tone(157,40,.34,.65*o,"sine",a,e),this.sound(2700,490,.055,.12*o,.48,e,a)),(n===4||n===12)&&(this.sound(2651,1471,.22,.33*o,.6,e,a),this.sound(2074,1280,.17,.22*o,1.1,e+.022,a),this.tone(220,133,.18,.134*o,"triangle",a,e)),(!(n%2)||this.intensity>.45)&&this.sound(10410,7307,n%4===2?.147:.065,(n%2?.041:.122)*o,.8,e+(n%2?c*.11:0),a,.002))}update(t,e){if(!this.ctx||this.ctx.state!=="running")return;let i=this.ctx.currentTime;for(this.intensity=this.playing?Bt(t/11):0,this.wind.gain.setTargetAtTime(this.playing?.048+this.intensity*.18+(e?.13:0):.02,i,.11),this.windFilter.frequency.setTargetAtTime(359+this.intensity*680,i,.12),this.next<i-.2&&(this.next=i+.04);this.next<i+.17;)this.cfg.music&&!this.cfg.mute&&this.beat(this.step,this.next),this.step++,this.next+=60/this.tempo/4}};var su={};vp(su,{btn:()=>Pe,confirmSave:()=>e_,controls:()=>Q1,editor:()=>r_,home:()=>X1,map:()=>n_,mini:()=>qi,pause:()=>J1,poseName:()=>nu,races:()=>Z1,records:()=>t_,replay:()=>s_,result:()=>i_,school:()=>Y1,settings:()=>K1,styleInfo:()=>q1,suit:()=>j1});var Pe=(s,t,e="",i="",n="")=>`<button type="button" class="menuItem ${i}" data-act="${s}"><span>${e?kt(e,24):""}${t}</span>${n}</button>`,qi=(s,t,e)=>`<button type="button" data-act="${s}" class="mini">${kt(e,19)}${t}</button>`,ii=s=>`<span class="overline">${s}</span>`,W1=s=>`<kbd>${s}</kbd>`,cp=s=>`<div class="top-tools">
  ${Ve("records","trophy","Progreso y marcas")}
  ${Ve("toggle:rain","rain",s.rain?"Quitar lluvia":"Activar lluvia",s.rain?"raining":"")}
  ${Ve("sound",s.mute?"mute":"sound",s.mute?"Activar sonido":"Silenciar")}
  ${Ve("fullscreen",document.fullscreenElement?"exitfull":"fullscreen","Pantalla completa")}
  </div>`,hp=s=>{let t=_a[s.time];return`<div class="day">
    <div class="place">${kt("pin",17)} Puerto Alba</div>
    <div class="cycle">${Ve("time:-1","left","Luz anterior")}<div>${kt(["evening","sun","evening","moon"][s.time],21)} <span>${t.name}</span> <b>${t.clock}</b></div>${Ve("time:1","right","Luz siguiente")}</div></div>`};function X1(s){let t=s.opts;return`<div class="screen home">
    ${cp(t)}
    <div class="mainmenu">
      <div class="brand">
        <h1 aria-label="\xCDmpetu"><span aria-hidden="true">IMPETU</span></h1>
        <div class="game-tag">${kt("wing",30)} Parkour <em></em> Freerunning</div>
      </div>
      <nav class="modeList" aria-label="Modos de juego">
        ${Pe("free","Jugar libre","play","primary",kt("arrow",26))}
        ${Pe("races","Contrarreloj","time")}
        ${Pe("styleInfo","Reto de estilo","style")}
        ${Pe("school","Escuela de parkour","learn")}
      </nav>
    </div>
    <div class="foot-actions">${qi("suit","Vestuario","shirt")}${qi("controls","Controles","keyboard")}${qi("settings","Ajustes","settings")}</div>
    ${hp(t)}
  </div>`}function J1(s){let t=s.game,e=t.course?.name||t.lesson?.name||Ma[t.mode];return`<div class="screen pause">
    ${cp(s.opts)}
    <div class="mainmenu">
      ${ii(e)}<h2>Pausa</h2>
      <nav class="modeList">
        ${Pe("resume","Continuar","play","primary",kt("arrow",25))}
        ${t.replay.length>=12?Pe("replay","Repetici\xF3n","replay"):""}
        ${Pe("map",t.mode==="free"?"Mapa y viaje r\xE1pido":"Mapa","map")}
        ${t.mode==="free"?Pe("pin",t.pinned?"Soltar salida":"Fijar salida","pin"):""}
        ${Pe("restart",t.mode==="free"?"Volver al inicio":"Reintentar","repeat")}
        ${t.lesson?Pe("school","Ver lecciones","learn"):""}
        ${t.course?Pe("races","Cambiar carrera","flag"):""}
        ${Pe("home","Men\xFA principal","home")}
      </nav>
    </div>
    <div class="foot-actions">${qi("suit","Vestuario","shirt")}${qi("controls","Controles","keyboard")}${qi("settings","Ajustes","settings")}</div>
    ${hp(s.opts)}
  </div>`}function zn(s,t,e="",i=""){return`<div class="screen pane ${i}"><section class="sheet">
      <button type="button" data-act="back" class="back">${kt("return",19)} Volver</button>
      <div class="pane-title"><h2>${s}</h2>${e?`<p>${e}</p>`:""}</div>${t}
    </section></div>`}function Z1(s){let t=s.profile,e=s.raceGroup||0,i='<div class="tabs raceTabs">'+["Ciudad","Altura","Mis l\xEDneas"].map((r,a)=>'<button data-act="group:'+a+'" class="'+(e===a?"sel":"")+'">'+r+"</button>").join("")+"</div>";if(e===2){let r=t.routes.map((a,o)=>{let c=rs(s.city,a,o);return c?'<div class="own"><button class="row" data-act="race:'+(o+7)+'">'+kt("play")+'<div class="info"><strong>'+c.name+"</strong><span>"+c.distance+" m \xB7 "+c.gates.length+" controles</span><small>Oro en "+Bi(c.times[0])+'</small></div><b class="record">'+(t.locals[o]?Bi(t.locals[o]):"\u2014")+'</b></button><button class="editRoute" data-act="editor:'+o+'">'+kt("map",20)+"Editar</button></div>":'<button class="row newRoute" data-act="editor:'+o+'">'+kt("map")+"<strong>Crear mi l\xEDnea "+(o+1)+'</strong><span class="flex"></span>'+kt("right")+"</button>"}).join("");return zn("Contrarreloj",i+'<div class="rows">'+r+'</div><p class="note">Traza una l\xEDnea de azotea en azotea y compite contra tu mejor tiempo. Tienes tres recorridos personales.</p>',"","wide")}let n=s.city.courses.map((r,a)=>{if(e===1!=!!r.high)return"";let o=t.times[a],c=r.times.findIndex(l=>o&&o<=l);return`<button type="button" class="raceItem row" data-act="race:${a}">
      <div class="num">0${a+1}</div><div class="info"><strong>${r.name}</strong><span>${r.difficulty} \xB7 ${r.distance} m \xB7 ${r.gates.length} controles</span>
      <small><i class="medal gold"></i>${Bi(r.times[0])} <i class="medal silver"></i>${Bi(r.times[1])} <i class="medal copper"></i>${Bi(r.times[2])}</small></div>
      <div class="record">${c>=0?kt("trophy",17):""}${o?Bi(o):"\u2014"}</div>${kt("right",19)}
    </button>`}).join("");return zn("Contrarreloj",`${i}<div class="rows">${n}</div><p class="note">Cruza las puertas en orden. Cada ca\xEDda o vuelta al \xFAltimo control suma dos segundos.</p>`,"Elige una carrera. El cron\xF3metro empieza al moverte.","wide")}function Y1(s){let t=s.profile,e=Mi.map((i,n)=>`<button type="button" class="row lesson ${t.lessons.includes(n)?"pass":""}" data-act="learn:${n}">
    <span class="num">${String(n+1).padStart(2,"0")}</span><strong>${i.name}</strong><span class="flex"></span>${t.lessons.includes(n)?kt("done",21):kt("right",18)}
  </button>`).join("");return zn("Escuela",`<div class="rows">${e}</div>`,t.lessons.length+" de "+Mi.length+" lecciones completadas. Practica en cualquier orden.")}function q1(s){return zn("Reto de estilo",`<div class="challenge">
    <div class="grades">
      ${[["gold","12.000","Oro"],["silver","7.500","Plata"],["copper","3.500","Bronce"]].map(([t,e,i])=>`<div><i class="medal ${t}"></i>${i}<b>${e}</b></div>`).join("")}
    </div>
    <p>Enlaza trucos, saltos y pasos de valla. Var\xEDa los movimientos para aumentar el multiplicador hasta \xD74,5. Si repites saltos en el mismo sitio o pasan m\xE1s de 3,45 segundos sin puntuar, la cadena se cierra.</p>
    <div class="bestline">${kt("trophy",22)} R\xE9cord personal <b>${mi(s.profile.bestStyle)} pts</b></div>
    ${Pe("style","Empezar","play","primary",kt("arrow",25))}</div>`,"90 segundos para sumar todos los puntos que puedas.")}function j1(s){return`<div class="screen pane suit"><section class="sheet"><button type="button" data-act="back" class="back">${kt("return",19)} Volver</button>
    <h2>Vestuario</h2><p>Elige tu cortavientos. Puedes cambiarlo en cualquier momento.</p>
    <div class="rows swatches">${va.map(([t,e,i],n)=>`<button class="row swatch ${n===s.opts.suit?"pass":""}" data-act="dress:${n}"><i style="--col:${e};--shade:${i}"></i><strong>${t}</strong><span class="flex"></span>${n===s.opts.suit?kt("done"):""}</button>`).join("")}</div>
    <div class="turns">${Ve("spin:-1","left","Girar a la izquierda")} <span>Girar</span> ${Ve("spin:1","right","Girar a la derecha")}</div>
    </section></div>`}function hn(s,t,e){return`<button class="option" data-act="toggle:${t}" role="switch" aria-checked="${s[t]}">${e}<span class="switch"></span></button>`}function iu(s,t,e){return`<div class="option"><span>${t}</span><div class="stepper">${Ve(s+":-1","left",t+" anterior")}<b>${e}</b>${Ve(s+":1","right",t+" siguiente")}</div></div>`}function hc(s,t,e,i,n,r,a=""){return`<label class="option"><span>${e}</span><span class="ranger"><input type="range" min="${i}" max="${n}" step="${r}" data-range="${t}" value="${s[t]}"><b>${s[t]}${a}</b></span></label>`}function K1(s){let t=s.opts;return zn("Ajustes",`<div class="options">
    ${ii("Imagen y c\xE1mara")}
    ${iu("quality","Calidad",["Autom\xE1tica","Rendimiento","Equilibrada","Alta","Ultra"][t.quality+1])}
    ${iu("time","Iluminaci\xF3n",_a[t.time].name)}
    ${hn(t,"rain","Lluvia y suelo mojado")}
    ${hc(t,"distance","C\xE1mara",2.8,6,.1," m")}
    ${hc(t,"sensitivity","Sensibilidad",.3,2.4,.1,"\xD7")}
    ${hn(t,"invert","Invertir eje vertical")}
    ${hn(t,"autoCam","Girar la c\xE1mara al correr")}
    ${hn(t,"effects","Part\xEDculas y sacudidas")}
    ${ii("Juego")}
    ${iu("pass","Paso de valla",ci[t.pass][0])}
    ${hn(t,"assist","Paso de valla autom\xE1tico")}
    ${hn(t,"autoSprint","Esprintar por defecto")}
    ${hn(t,"hints","Pistas de movimiento")}
    ${hn(t,"map","Minimapa")}
    ${hn(t,"ghost","Fantasma de tu mejor tiempo")}
    ${ii("Sonido")}
    ${hc(t,"sound","Efectos",0,100,1,"%")}
    ${hc(t,"music","M\xFAsica",0,100,1,"%")}
    ${hn(t,"mute","Silenciar todo")}
    <button class="restore" data-act="defaults">Restaurar ajustes</button>
  </div>`,"Los cambios se aplican al instante.")}function Q1(s){let t=s.guide||s.input.device,i=[["keyboard","Teclado"],["pad","Mando"],["touch","T\xE1ctil"]].map(([c,l])=>`<button class="${c===t?"sel":""}" data-act="guide:${c}">${l}</button>`).join(""),n=[["Movimiento","W A S D","Stick izquierdo","Palanca izquierda"],["C\xE1mara","Rat\xF3n o flechas","Stick derecho","Arrastra la vista"],["Esprint","May\xFAs","RT","Esprint"],["Salto / valla","Espacio","A","Salto"],["Cambiar paso de valla","N","LT + cruceta \u2193","Toca Gato"],["Lateral directo","Alt + valla","B + A en la valla","Rodar + Salto"],["Rodar al caer / deslizar","C","B","Rodar"],["C\xE1mara lenta en libre","B","LT","Tiempo"],["C\xE1mara al frente","G","Pulsa stick derecho","Gira la vista"]],r=Object.values(Ae).map((c,l)=>[c.label,c.code,["LB","RB","Y","X","Cruceta \u2190","Cruceta \u2192","Cruceta \u2191","Cruceta \u2193","LT + cruceta \u2192","LT + cruceta \u2191","LT + cruceta \u2190"][l],["Back","Front","Gainer"][l]||"Elegir con \u21C4"]),a=[["Fijar o soltar salida en libre","J","En pausa","En pausa"],["Reaparecer","R","Pulsa stick izquierdo","Bot\xF3n \u21BA"],["Reiniciar","T","En pausa","En pausa"],["Mapa","M o Tab","Vista","En pausa"],["Pausa","Esc o P","Men\xFA","Bot\xF3n \u2161"],["Repetici\xF3n","H","En pausa","En pausa"],["Jugar desde la repetici\xF3n","J","LT","Jugar desde aqu\xED"],["Mostrar u ocultar HUD","I","\u2014","\u2014"],["Silenciar","L","En pausa","En pausa"],["Esta gu\xEDa","K","En pausa","En pausa"]],o=c=>c.map(([l,h,u,d])=>`<div class="ctrl"><span>${l}</span>${W1(t==="touch"?d:t==="pad"?u:h)}</div>`).join("");return zn("Controles",`<div class="tabs">${i}</div>
    <p>${t==="keyboard"?"Haz clic en el juego para capturar el rat\xF3n o arrastra con el bot\xF3n derecho. Usa la rueda para acercar la c\xE1mara.":t==="pad"?"Usa un mando con distribuci\xF3n est\xE1ndar. En los men\xFAs, navega con la cruceta, acepta con A y vuelve con B.":"Usa la palanca para correr. Arrastra la parte libre de la pantalla para mirar y toca \u21C4 para cambiar el cuarto truco. Durante el giro, ese bot\xF3n permite a\xF1adir 360\xB0."}</p>
    <div class="options guide">
    ${ii("Desplazamiento")}${o(n)}
    <p>Antes de llegar a una valla elige gato, lateral, dash o reverso. Pulsa un truco cuando pases por encima para enlazarlo al salir.</p>
    <p>En el Patio de barras, salta desde la franja naranja con el avance pulsado. El agarre y la salida son autom\xE1ticos. Pulsa un truco durante cada balanceo para lanzarte girando, incluso entre dos barras.</p>
    <p>Salta en paralelo a una pared y ac\xE9rcate lateralmente para correr por ella. Vuelve a saltar para impulsarte. Si llegas de frente y alcanzas el borde, trepar\xE1s.</p>
    ${ii("En la cornisa")}
    <p>Si te quedas corto, mant\xE9n el avance y el bot\xF3n de rodar en el aire para agarrarte al borde. Desde ah\xED puedes moverte, subir o volver con un mortal a la azotea de enfrente.</p>
    ${o([["Agarrarse","W + C","\u2191 + B","Avanza + Rodar"],["Moverse de lado","A o D","\u2190 o \u2192","\u2190 o \u2192"],["Subir","Espacio","A","Salto"],["Impulsarse hacia atr\xE1s","Cualquier truco","Cualquier truco","Cualquier truco"],["Soltarse","S","\u2193","\u2193"]])}
    ${ii("Trucos a\xE9reos")}<p>Pulsa un truco para saltar con \xE9l o el\xEDgelo durante la subida. Pulsa backflip mientras haces un gato para salir de la valla girando.</p>
    ${o(r)}
    ${ii("Combinaciones en el aire")}
    <p>Haz la segunda pulsaci\xF3n antes de la mitad del giro. Repite backflip, frontflip o 360\xB0 para a\xF1adir otra vuelta. A\xF1ade 360\xB0 a un mortal para girar tambi\xE9n sobre tu eje.</p>
    ${o([["Cork","Q \u2192 V","LB y cruceta \u2192","Back \u2192 360\xB0"],["Misty","E \u2192 V","RB y cruceta \u2192","Front \u2192 360\xB0"],["Gainer full","F \u2192 V","Y y cruceta \u2192","Gainer \u2192 360\xB0"],["Side full","X \u2192 V","X y cruceta \u2192","Sideflip \u2192 360\xB0"],["Butterfly doble","4 \u2192 V","LT + \u2191, suelta LT y pulsa \u2192","Butterfly \u2192 360\xB0"]])}
    ${ii("Partida")}${o(a)}
    <p>En libre y en la escuela, arrastra la barra de la repetici\xF3n para elegir un instante. Pulsa \xABJugar desde aqu\xED\xBB y vuelve a intentar ese salto. Se conserva el impulso y se descarta el final de la repetici\xF3n.</p>
    ${t==="pad"?"<p>En repetici\xF3n usa A para reproducir, X para cambiar de c\xE1mara, Y para guardar una foto y RT para grabar v\xEDdeo. Cambia la velocidad con la cruceta vertical y avanza fotograma a fotograma con la horizontal.</p>":""}
    </div>`,"","wide")}function t_(s){let t=s.profile,e=sr.filter(([i,n,r])=>r(t)).length;return zn("Progreso",`<div class="stats">
    <div>Emblemas<strong>${t.coins.length} / 24</strong></div><div>Trucos<strong>${t.tricks.length} / 11</strong></div><div>Logros<strong>${e} / ${sr.length}</strong></div></div>
    <div class="options">
    ${ii("Marcas personales")}
    <div class="ctrl">Mejor cadena <b>${mi(t.bestChain)} pts</b></div>
    <div class="ctrl">Reto de estilo <b>${mi(t.bestStyle)} pts</b></div>
    ${s.city.courses.map((i,n)=>`<div class="ctrl">${i.name}<b>${t.times[n]?Bi(t.times[n]):"\u2014"}</b></div>`).join("")}
    ${ii("Logros")}
    ${sr.map(([i,n,r])=>`<div class="badge ${r(t)?"pass":""}">${kt(r(t)?"trophy":"target",24)}<div><strong>${i}</strong><span>${n}</span></div></div>`).join("")}
    ${ii("Trucos aterrizados")}
    <div class="checklist">${Object.entries(Ae).map(([i,n])=>`<span class="${t.tricks.includes(i)?"got":""}">${n.label}</span>`).join("")}</div>
    ${ii("Copia de la partida")}
    <p>Guarda tus marcas, fantasmas, rutas y ajustes en un archivo para llevarlos a otro equipo.${s.playing?" Para restaurar una copia, vuelve al men\xFA principal.":""}</p>
    <div class="backup-actions">
      ${qi("backup","Guardar copia","arrow")}
      ${s.playing?"":qi("import","Abrir copia","return")}
    </div>
    <input id="saveFile" type="file" accept=".json,application/json" hidden>
    </div>`,"Tus marcas se guardan en este navegador.","wide")}function e_(s){let t=s.pending.profile;return zn("Restaurar partida",`
    <div class="stats">
    <div>Emblemas<strong>${t.coins.length} / 24</strong></div><div>Trucos<strong>${t.tricks.length} / 11</strong></div><div>Lecciones<strong>${t.lessons.length} / ${Mi.length}</strong></div></div>
    <div class="options">
      <div class="ctrl">Mejor cadena <b>${mi(t.bestChain)} pts</b></div>
      <div class="ctrl">Rutas personales <b>${t.routes.filter(Boolean).length} / 3</b></div>
      <p class="warning">Se sustituir\xE1n la partida, las rutas, los fantasmas y los ajustes de este navegador por los de la copia.</p>
      <div class="backup-actions">${qi("back","Cancelar","return")}${qi("restore","Sustituir partida","done")}</div>
    </div>`,"Este es el progreso que contiene el archivo.","wide")}function i_(s){let t=s.game,e=t.lesson,i=t.course,n=t.result?.medal,r=e&&Mi[t.index+1],a=e?"\xA1Conseguido!":i?"\xA1Meta!":"Tiempo",o=i?Bi(t.clock):mi(t.points)+" pts";return`<div class="screen pause result"><div class="mainmenu">
    ${ii(e?.name||i?.name||Ma[t.mode])}<h2>${a}</h2>
    ${e?`<p>Lecci\xF3n ${t.index+1} de ${Mi.length} completada.</p>`:`<div class="final-score">${o}</div>
      <div class="final-medal">${kt("trophy",24)} ${n} ${t.result.pb?" \xB7 Nueva marca personal":""}</div>
      <div class="final-stats">${i?t.gate+" controles \xB7 "+t.falls+" ca\xEDdas":"Cadena m\xE1xima de "+mi(t.best)+" pts \xB7 "+t.sessionTricks.size+" trucos"}</div>`}
    <nav class="modeList">
      ${r?Pe("learn:"+(t.index+1),"Siguiente lecci\xF3n","arrow","primary"):e?Pe("free","Jugar libre","play","primary"):Pe("restart","Reintentar","repeat","primary")}
      ${e?Pe("restart","Repetir","repeat"):""}
      ${t.replay.length>=12?Pe("replay","Ver repetici\xF3n","replay"):""}
      ${i?Pe("races","M\xE1s carreras","flag"):e?Pe("school","Ver lecciones","learn"):""}
      ${Pe("home","Men\xFA principal","home")}
    </nav></div></div>`}function n_(s){let t=s.game,e=t.mode==="free",i=s.city,n=l=>`<${e?'button type="button"':"div"} class="tile area${l.area} ${l.roof===t.runner.roof?"here":""}" style="left:${(l.x-l.w/2+84)/168*100}%;top:${(l.z-l.d/2+204)/240*100}%;width:${l.w/168*100}%;height:${l.d/240*100}%" ${e?`data-act="travel:${l.roof}" title="${as[l.area]} \xB7 ${l.roof+1}" aria-label="Viajar a ${as[l.area]}, azotea ${l.roof+1}"`:""}></${e?"button":"div"}>`,r=`<span class="you" style="left:${(t.runner.x+84)/168*100}%;top:${(t.runner.z+204)/240*100}%;transform:translate(-50%,-50%) rotate(${-t.runner.yaw}rad)"></span>`,a=t.course?t.course.gates.map((l,h)=>`<span class="point ${h===t.gate?"active":h<t.gate?"past":""}" style="left:${(l.x+84)/168*100}%;top:${(l.z+204)/240*100}%">${h+1}</span>`).join(""):t.lesson?"":i.pickups.filter(l=>!t.pickupSet.has(l.id)).map(l=>`<i class="coin" style="left:${(l.x+84)/168*100}%;top:${(l.z+204)/240*100}%"></i>`).join(""),o=as.map((l,h)=>`<span><i class="area${h}"></i>${l}</span>`).join(""),c=t.course?`<p>${t.gate} de ${t.course.gates.length} controles</p>`:t.lesson?"":`<div class="badge">${kt("wing",28)} ${t.pickupSet.size} / 24 emblemas</div>`;return`<div class="screen map-page"><section class="atlas"><aside><button type="button" data-act="back" class="back">${kt("return",19)} Volver</button>
    <div>${ii("Mapa")}<h2>Puerto Alba</h2><p>${e?"Elige una azotea para viajar.":t.course?.name||t.lesson?.name}</p></div>
    <div class="legend">${o}</div>${c}
    ${e?'<div class="highlinks">'+i.courses.slice(4).map((l,h)=>'<button data-act="high:'+(h+4)+'">'+kt("jump",16)+l.name+"</button>").join("")+'<button data-act="high:park">'+kt("jump",16)+i.park.name+"</button></div>":""}
    </aside><div class="grid-map">${i.roofs.map(n).join("")}${a}${r}</div></section></div>`}function nu(s){return s.trick?s.link?.title||Ae[s.trick].label:s.mode==="vault"?ci[s.pass][0]:{wall:"Carrera de pared",swing:"Lach\xE9",climb:"Trepa",hang:"Cornisa",slide:"Deslizamiento",roll:"Rodada",air:s.vy>0?"Salto":"Descenso"}[s.mode]||(s.land>.3?"Aterrizaje":s.speed>.3?"Carrera":"En pie")}function s_(s){let t=s.game.canRewind?`<div class="branch" ${s.clip.active?"hidden":""}>
    <span class="branch-info"><b id="branchTime"></b><span id="branchName"></span></span>
    <button data-act="rewind">${kt("repeat",19)}Jugar desde aqu\xED<kbd class="kb-branch">J</kbd><kbd class="pad-branch">LT</kbd></button>
  </div>`:"";return`<div class="tape flex-row"><button data-act="back" class="back">${kt("return",19)} Volver</button>
    ${t}
    <div class="tape-label">${kt("replay",20)}Repetici\xF3n</div>
    ${Ve("togglePlay",s.replay.play?"pause":"play","Reproducir o pausar")}
    <input type="range" min="0" max="${s.game.replay.length-1}" step=".05" value="${s.replay.frame}" data-range="replay" aria-label="Posici\xF3n">
    <button class="rate" data-act="rate">${s.replay.rate}\xD7</button>
    ${Ve("angle","camera","Cambiar c\xE1mara")}${Ve("photo","target","Guardar foto")}
    ${ar.available?Ve("clip",s.clip.active?"stop":"video",s.clip.active?"Terminar y guardar":"Grabar la repetici\xF3n desde el inicio"):""}
  </div>`}function r_(s){let t=s.city,e=s.draft,i=s.slot,n=e.map(h=>t.roofs[h]),r=rs(t,e,i),a=s.profile.routes[i],o=t.roofs.map(h=>{let u=e.indexOf(h.roof);return`<button type="button" class="tile area${h.area} ${u<0?"":u===0?"begin":"used"}" style="left:${(h.x-h.w/2+84)/168*100}%;top:${(h.z-h.d/2+204)/240*100}%;width:${h.w/168*100}%;height:${h.d/240*100}%" data-act="plot:${h.roof}" title="${as[h.area]} \xB7 ${h.roof+1}" aria-label="Azotea ${h.roof+1}">${u===0?kt("flag",17):u>=1?u:""}</button>`}).join(""),c=n.map(h=>h.x+84+","+(h.z+204)).join(" "),l=a&&a.join()!==e.join();return`<div class="screen map-page"><section class="atlas route-editor"><aside>
    <button data-act="back" class="back">${kt("return",19)} Volver</button>
    <div>${ii("Editor de recorrido")}<h2>Mi l\xEDnea ${i+1}</h2>
      <p>${e.length?"Marca los controles en orden. El \xFAltimo ser\xE1 la meta.":"Elige la azotea de salida."}</p>
      <div class="editor-count">${Math.max(e.length-1,0)} / 24 controles <span>${r?.distance||0} m</span></div>
    </div>
    <div class="edit-actions">
      <button data-act="undo" ${e.length?"":"disabled"}>${kt("return",15)} Deshacer</button>
      <button data-act="clear" ${e.length?"":"disabled"}>${kt("repeat",15)} Limpiar</button>
    </div>
    ${l?'<p class="warning">Guardar otra l\xEDnea reinicia la marca de este espacio.</p>':""}
    <button data-act="runline" class="save-route" ${r?"":"disabled"}>${kt("play",18)} Guardar y correr</button>
    </aside>
    <div class="grid-map">${o}<svg class="trace" viewBox="0 0 168 240"><polyline points="${c}" fill="none" stroke="#ffe3a2" stroke-width="1" stroke-dasharray="2 2" /></svg>
      ${n.map((h,u)=>`<span class="point ${u===n.length-1?"active":""}" style="top:${(h.z+204)/240*100}%;left:${(h.x+84)/168*100}%">${u||"S"}</span>`).join("")}
    </div></section></div>`}var ni=s=>document.getElementById(s),ru=class{async init(){this.profile=ep(),this.opts=this.profile.settings,this.state="load",this.stack=[],this.playing=!1,this.hudOff=!1,this.slack=0,this.sceneDirty=!0,this.autoMeter=0,this.frameCount=0,this.oldYaw=0,this.rotate=0,this.targetRotate=0,this.snap=!0,this.city=Af(),this.hud=new ac(this.city),this.audio=new cc(this.opts),this.game=new ic(this.city,this.profile,e=>this.event(e));let t=ni("view");this.clip=new ar(t,this.audio,e=>{this.hud.toast(e),this.state==="replay"&&this.replayButtons()}),this.input=new lc(t,this.opts,(e,i)=>this.action(e,i),()=>this.state),this.input.bindTouch(),this.device(),this.view=new ec(this.city,t),await this.view.load(),this.view.weather.set(this.opts.time,this.opts.rain),this.view.actor.dress(this.opts.suit),this.setQuality(),this.menus=ni("menus"),this.bind(),this.show("home"),this.loop=this.loop.bind(this),this.last=performance.now(),this.lastMenu=0,this.draw(1),ni("load").hidden=!0,this.last=performance.now(),requestAnimationFrame(this.loop)}bind(){addEventListener("resize",()=>{this.view.resize(),this.sceneDirty=!0}),addEventListener("pagehide",()=>Qh(this.profile)),document.addEventListener("visibilitychange",()=>{!document.hidden&&this.audio.ctx?.state==="suspended"&&this.audio.init()}),document.addEventListener("pointerdown",()=>this.audio.init(),{once:!0}),document.addEventListener("keydown",()=>this.audio.init(),{once:!0}),document.addEventListener("fullscreenchange",()=>this.refresh()),document.addEventListener("click",t=>{let e=t.target.closest("button[data-act]");e&&!e.disabled&&(this.audio.init(),this.audio.event({type:"ui"}),this.action(e.dataset.act))}),this.menus.addEventListener("pointerover",t=>{let e=t.target.closest("button[data-act]");e&&!e.contains(t.relatedTarget)&&this.audio.event({type:"hover"})}),this.menus.addEventListener("change",t=>{t.target.id==="saveFile"&&this.selectBackup(t.target.files[0])}),this.menus.addEventListener("input",t=>{let e=t.target,i=e.dataset.range;if(i){if(i==="replay"){this.replay.frame=+e.value,this.replay.play=!1,this.replay.manual=!0,this.view.effects.reset(),this.snap=!0,this.sceneDirty=!0,this.replayButtons();return}this.opts[i]=+e.value,e.nextElementSibling.textContent=e.value+({sound:"%",music:"%",distance:" m",sensitivity:"\xD7"}[i]||""),this.audio.apply(),this.persist(),this.sceneDirty=!0}}),ni("view").addEventListener("webglcontextlost",t=>{t.preventDefault(),this.action("pause"),this.hud.toast("Recuperando el motor 3D\u2026",6)}),ni("view").addEventListener("webglcontextrestored",()=>{this.sceneDirty=!0,this.hud.toast("Motor recuperado")})}persist(){!Qh(this.profile)&&!this.failedSave&&(this.failedSave=!0,this.hud.toast("No se pudo guardar en este navegador",3))}async selectBackup(t){if(!(!t||this.playing))try{if(t.size>11e6)throw new Error("Partida demasiado grande");let e=ap(await t.text());if(this.state!=="records")return;this.pending=e,this.show("confirmSave",!0)}catch{this.hud.toast("El archivo no contiene una partida v\xE1lida de \xCDmpetu",3.4)}finally{let e=ni("saveFile");e&&(e.value="")}}restore(){if(!(this.state!=="confirmSave"||this.playing||!this.pending)){try{op(this.pending,localStorage)}catch{this.hud.toast("No se pudo restaurar. Comprueba el espacio del navegador.",3);return}Object.assign(this.opts,this.pending.profile.settings),Object.assign(this.profile,this.pending.profile,{settings:this.opts}),this.pending=null,this.audio.apply(),this.view.actor.dress(this.opts.suit),this.view.weather.set(this.opts.time,this.opts.rain),this.setQuality(),this.game.begin("free"),this.show("home"),this.hud.toast("Partida restaurada",2)}}device(){document.body.dataset.device=this.input.device,this.hud.device(this.game,this.input.device),ni("mobile").hidden=this.state!=="play"||this.input.device!=="touch",this.input.device==="touch"&&(document.querySelector('[data-press="slow"]').hidden=!["free","learn"].includes(this.game.mode))}setQuality(){let t=this.opts.quality,e=this.input.device==="touch";this.view.qualityMode(t===-1?e?1:2:t),this.autoMeter=this.frameCount=0,this.untilSample=performance.now()+1200}adaptive(t){if(this.opts.quality!==-1||performance.now()<this.untilSample||(this.frameCount++,this.autoMeter+=Math.min(.113,t),this.autoMeter<1.6))return;let e=this.frameCount/this.autoMeter,i=this.view.ratio;this.frameCount=this.autoMeter=0,this.fps=e;let n=i;e<42&&i>.56&&(n=Math.max(.56,i*(e<26?.77:.898))),e>58&&i<1&&(n=Math.min(1,i+.048)),n!==i&&(this.view.qualityMode(n>.9?2:n>.68?1:0,n),this.untilSample=performance.now()+1350)}event(t){this.audio.event(t);let e=this.view,i=this.game,n=i.runner;switch(t.type){case"save":this.persist();return;case"land":this.opts.effects&&(e.kick=t.impact,e.effects.puff(n,Math.ceil(t.impact*13)));break;case"jump":case"slide":this.opts.effects&&e.effects.puff(n,7);break;case"trick":this.opts.effects&&(e.kick=-.31);break;case"token":case"gate":this.opts.effects&&e.effects.puff(n,34,!0,!0);break;case"reset":this.input.resetCam(i.checkpoint.yaw),this.snap=!0,e.effects.reset();break;case"finish":this.show("result");return}this.hud.event(t,i)}begin(t,e=0){t==="race"&&(this.raceGroup=e>6?2:e>3?1:0),this.playing=!0,this.hudOff=!1,this.view.effects.reset(),this.game.begin(t,e),this.stack=[],this.hud.mode(this.game,this.input.device),this.input.resetCam(this.game.checkpoint.yaw),this.snap=!0,this.show("play")}show(t,e=!1){this.state==="replay"&&t!=="replay"&&this.clip.stop(),e&&this.stack.push(this.state),this.state=t,document.body.dataset.state=t,t!=="play"&&t!=="result"&&(ni("toast").hidden=!0,ni("award").hidden=!0,this.hud.noticeTime=this.hud.awardTime=0),t==="home"&&(this.hud.rewards=[]),this.sceneDirty=!0,t!=="play"?(this.input.release(),t==="home"&&(this.stack=[],this.playing=!1,this.view.effects.reset(),this.input.resetCam(),this.snap=!0),t==="suit"&&(this.rotate=this.targetRotate=0,this.view.effects.reset()),t==="controls"&&(this.guide=this.input.device)):(this.input.zero(),this.stack=[],this.last=performance.now(),this.slack=0,this.input.lock(),this.snap=!0,this.untilSample=performance.now()+780),this.audio.setPlay(t==="play"||t==="replay"),this.device(),ni("hud").hidden=t!=="play"||this.hudOff,this.renderPage()}renderPage(){let t=su[this.state];this.menus.innerHTML=typeof t=="function"?t(this):"",this.input.device==="pad"&&this.state!=="play"&&(this.menus.querySelector(".primary,.row,.tile.here")||this.menus.querySelector("button.tile,.back"))?.focus({preventScroll:!0})}refresh(){if(!this.menus||this.state==="play")return;let t=this.menus.querySelector(".sheet")?.scrollTop||0,e=document.activeElement?.dataset.act;this.renderPage();let i=this.menus.querySelector(".sheet");t&&i&&(i.scrollTop=t),e&&this.menus.querySelector('button[data-act="'+e+'"]')?.focus({preventScroll:!0})}back(){if(this.state==="home")return;if(this.state==="confirmSave"&&(this.pending=null),this.state==="pause"){this.show("play");return}if(this.state==="result"){this.show("home");return}this.state==="replay"&&(this.input.yaw=this.oldYaw,this.input.pitch=this.oldPitch,this.view.effects.reset(),this.view.time=this.replay.endTime,this.snap=!0);let t=this.stack.pop()||(this.playing?"pause":"home");this.show(t)}keys(t){if(this.state==="load")return;if(t==="Escape"||t==="KeyP"&&this.state==="pause"){this.back();return}if(t==="KeyL"){this.action("sound");return}if(t==="KeyM"&&this.state==="map"){this.back();return}if(t==="KeyK"&&this.state==="controls"){this.back();return}if(this.state==="replay"){if(this.clip.active&&["ArrowLeft","ArrowRight","Space"].includes(t))return;if(t==="Space"){this.action("togglePlay");return}if(t==="KeyH"){this.back();return}if(t==="KeyJ"){this.action("rewind");return}if(t.startsWith("Arrow")){t==="ArrowLeft"||t==="ArrowRight"?(this.replay.frame=Bt(Math.round(this.replay.frame)+(t==="ArrowLeft"?-1:1),0,this.game.replay.length-1),this.view.effects.reset(),this.replay.play=!1,this.replayButtons(),this.snap=!0):this.action("angle");return}}if(this.state==="suit"&&["ArrowLeft","ArrowRight"].includes(t)){this.action(t==="ArrowLeft"?"spin:-1":"spin:1");return}let e=Array.from(this.menus.querySelectorAll("button:not(:disabled),input[type=range]")).filter(c=>c.offsetWidth>0),i=document.activeElement,n=e.indexOf(i);if(t==="Enter"||t==="Space"){(n>=0?i:this.menus.querySelector(".primary,.row,.back"))?.click();return}if(!t.startsWith("Arrow")||!e.length)return;let r=t==="ArrowDown"||t==="ArrowRight"?1:-1;if(i?.matches('input[type="range"]')&&(t==="ArrowLeft"||t==="ArrowRight")){r>0?i.stepUp():i.stepDown(),i.dispatchEvent(new Event("input",{bubbles:!0}));return}if(i?.classList.contains("tile")){let c=e.filter(d=>d.classList.contains("tile")),l=c.indexOf(i),h=t==="ArrowDown"||t==="ArrowUp",u=l+r*(h?-7:1);c[u]&&(h||Math.floor(u/7)===Math.floor(l/7))?c[u].focus():e[e.indexOf(c[0])-1]?.focus();return}let a=this.menus.querySelector(".primary,.row");(n===-1&&a?a:e[(n+r+e.length)%e.length])?.focus(),this.audio.event({type:"hover"})}async fullscreen(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen()}catch{this.hud.toast("Pantalla completa no disponible aqu\xED")}}startReplay(){if(this.game.replay.length<12){this.hud.toast("Corre unos segundos para grabar");return}this.oldYaw=this.input.yaw,this.oldPitch=this.input.pitch,this.input.yaw=0,this.input.pitch=.22,this.replay={play:!0,frame:0,rate:.5,angle:0,manual:!1,endTime:this.view.time},this.snap=!0,this.view.effects.reset(),this.show("replay",!0)}replayButtons(){let t=this.menus.querySelector(".branch");t&&(t.hidden=this.clip.active);let e=this.menus.querySelector('[data-act="togglePlay"]');e&&(e.innerHTML=kt(this.replay.play?"pause":"play"));let i=this.menus.querySelector(".rate");i&&(i.textContent=this.replay.rate+"\xD7");let n=this.menus.querySelector('[data-act="clip"]');if(n){let r=this.clip.active;n.innerHTML=kt(r?"stop":"video"),n.title=r?"Terminar y guardar":"Grabar la repetici\xF3n desde el inicio",n.setAttribute("aria-label",n.title),n.classList.toggle("recording",r);for(let a of this.menus.querySelectorAll('.tape .rate,.tape input,[data-act="togglePlay"]'))a.disabled=r}}rewind(){if(this.state!=="replay"||this.clip.active)return;let t=this.game,e=Math.round(this.replay.frame),i=(t.replay.length-1-e)/40;t.rewind(e)&&(this.view.time=this.replay.endTime-i,this.view.effects.reset(),this.view.kick=0,this.input.resetCam(t.camYaw),this.input.pitch=t.camPitch,this.input.lastLook=performance.now(),this.hud.mode(t,this.input.device),this.hud.resumeTrick(t),this.show("play"),this.hud.toast("Mu\xE9vete para continuar",1.15))}record(){this.clip.active?(this.clip.stop(),this.replay.play=!1):this.clip.start()&&(this.view.effects.reset(),this.replay.frame=0,this.replay.play=!0,this.snap=!0,this.hud.toast("Grabando desde el inicio \xB7 Puedes girar la c\xE1mara",2.4)),this.replayButtons()}photo(){let t=this.view;t.renderer.render(t.scene,t.cam),t.canvas.toBlob(e=>{this.hud.toast(oc(e,"png")?"Foto guardada":"No se pudo crear la foto")})}action(t,e){if(this.state==="load")return;let[i,n]=t.split(":"),r=Number(n),a=this.game,o=this.opts;switch(i){case"device":this.device();return;case"backup":try{let c=rp(this.profile,localStorage);oc(new Blob([c],{type:"application/json"}),"partida.json")}catch{this.hud.toast("No se pudo guardar la copia")}return;case"import":this.playing||ni("saveFile")?.click();return;case"restore":this.restore();return;case"key":this.keys(e);return;case"home":this.show("home");return;case"back":this.back();return;case"free":case"style":case"race":case"learn":this.begin(i,r||0);return;case"restart":this.begin(a.mode,a.index);return;case"reset":this.state==="play"&&a.respawn();return;case"resume":this.show("play");return;case"blur":this.state==="replay"&&(this.clip.stop(),this.replay.play=!1,this.replayButtons()),document.hidden&&this.audio.ctx&&this.audio.ctx.suspend().catch(()=>{}),this.state==="play"&&this.show("pause");return;case"pause":this.state==="play"&&this.show("pause");return;case"settings":case"styleInfo":case"school":case"races":case"controls":case"map":case"records":case"suit":this.show(i,!0);return;case"fullscreen":this.fullscreen();return;case"cycle":a.runner.canTwist?this.input.press("twist"):this.hud.cycle();return;case"pass":if(this.state==="play"&&a.lesson){this.hud.toast("Paso fijo en la escuela");return}o.pass=(o.pass+r+ci.length)%ci.length,this.device(),this.state==="play"&&this.hud.toast("Valla \xB7 "+ci[o.pass][0],1.2);break;case"travel":a.teleport(this.city.roofs[r]),this.show("play");return;case"high":a.goHigh(n==="park"?"park":r),this.show("play");return;case"pin":{if(a.mode!=="free")return;let c=a.pinned,l;c?(a.pinned=!1,a.safeRoof=-1,l="Vuelven los puntos de control autom\xE1ticos"):a.setStart()?(a.checkpoint.yaw=this.input.yaw,l="Salida fijada \xB7 Reaparece aqu\xED con R",this.input.device!=="keyboard"&&(l="Salida fijada")):l="Ponte sobre una superficie firme",this.state==="pause"&&this.show("play"),this.hud.toast(l);return}case"group":this.raceGroup=r,this.refresh();return;case"editor":this.slot=r,this.draft=[...this.profile.routes[r]||[]],this.show("editor",!0);return;case"plot":if(this.draft.at(-1)===r)return;if(this.draft.length>=25){this.hud.toast("L\xEDmite de 24 controles");return}this.draft.push(r),this.refresh();return;case"undo":this.draft.pop(),this.refresh();return;case"clear":this.draft=[],this.refresh();return;case"runline":{if(!rs(this.city,this.draft,this.slot))return;let l=this.profile.routes[this.slot];if(!l||l.join()!==this.draft.join()){this.profile.routes[this.slot]=[...this.draft],this.profile.locals[this.slot]=null;try{localStorage.removeItem(Un+".ghost."+(7+this.slot))}catch{}this.persist()}this.begin("race",7+this.slot);return}case"zoom":this.state==="replay"?this.replay.zoom=Bt((this.replay.zoom||3.8)+e,1.3,9):(o.distance=Math.round(Bt(o.distance+e,2.8,6)*10)/10,this.persist());return;case"center":this.input.resetCam(a.runner.yaw);return;case"hud":this.hudOff=!this.hudOff,ni("hud").hidden=this.hudOff;return;case"guide":this.guide=n,this.refresh();return;case"spin":this.targetRotate+=r*Math.PI*.5;return;case"replay":this.startReplay();return;case"rewind":this.rewind();return;case"photo":this.photo();return;case"clip":this.record();return;case"angle":this.replay.angle=(this.replay.angle+1)%4,this.input.yaw=0,this.snap=!0;return;case"togglePlay":this.replay.play=!this.replay.play,this.replay.frame>=a.replay.length-1&&(this.view.effects.reset(),this.replay.frame=0,this.snap=!0),this.replayButtons();return;case"rate":if(this.clip.active)return;this.replay.rate={.25:.5,.5:1,1:.25}[this.replay.rate],this.replayButtons();return;case"sound":o.mute=!o.mute,this.audio.apply();break;case"toggle":if(o[n]=!o[n],this.audio.apply(),n==="rain"&&this.view.weather.set(o.time,o.rain),n==="assist"&&(a.runner.assist=o.assist||a.mode==="learn"),n==="ghost"&&o.ghost&&a.course)try{a.ghost=JSON.parse(localStorage.getItem(a.ghostKey))||[]}catch{}break;case"dress":o.suit=r,this.view.actor.dress(r);break;case"quality":o.quality=(o.quality+r+6)%5-1,this.setQuality();break;case"time":o.time=(o.time+r+4)%4,this.view.weather.set(o.time,o.rain);break;case"defaults":Object.assign(o,rr().settings,{suit:o.suit}),this.audio.apply(),this.setQuality(),this.view.weather.set(o.time,o.rain),a.runner.assist=o.assist||a.mode==="learn";break;default:return}this.sceneDirty=!0,this.persist(),this.refresh()}draw(t){let e=this.game,i=e.runner,n=this.view,r=this.input,a=this.state==="play";if(this.state==="replay"){let o=this.replay;if(o.play){let d=o.frame===0?0:Math.floor(o.frame)+1;o.frame=Math.min(e.replay.length-1,o.frame+t*40*o.rate);for(let f=d;f<=Math.floor(o.frame);f++){let p=e.replay[f];for(let v of p.sounds||[])this.audio.event(v),this.opts.effects&&((v.type==="jump"||v.type==="slide")&&n.effects.puff(p,7),v.type==="land"&&n.effects.puff(p,Math.ceil(v.impact*13)),(v.type==="token"||v.type==="gate")&&n.effects.puff(p,28,!0,!0))}o.frame>=e.replay.length-1&&(o.play=!1,this.replayButtons())}n.time=o.endTime-(e.replay.length-1-o.frame)/40,n.effects.advance(n.cam,o.play?t*o.rate:0,this.opts.effects);let c=this.menus.querySelector("input");c&&(c.value=o.frame);let l=tu(e.replay,o.frame),h=ni("branchName");if(h&&!this.clip.active){let d=nu(e.replay[Math.round(o.frame)]);h.textContent!==d&&(h.textContent=d),ni("branchTime").textContent="\u2212"+((e.replay.length-1-o.frame)/40).toFixed(2).replace(".",",")+" s"}let u=e.replay[0].yaw+[.98,0,-1.58,Math.PI][o.angle]+r.yaw;n.chase(l,u,r.pitch,o.play?t:1,this.snap,o.zoom||3.8),!o.play&&this.clip.active&&(this.clip.stop(),this.replayButtons())}else this.state==="suit"?(this.rotate=Wi(this.rotate,this.targetRotate,7,t),n.wardrobe(i.snapshot(),t,this.rotate)):this.playing?(n.effects.update(e,n.cam,n.time,a?t:0,this.opts.ghost,this.opts.effects),n.chase(i.snapshot(),r.yaw,r.pitch,t,this.snap,this.opts.distance),a&&this.hud.update(this,t)):n.menu(i.snapshot(),t);this.snap=!1,this.sceneDirty=!1}loop(t){requestAnimationFrame(this.loop);let e=Math.max(0,(t-this.last)/1e3),i=Math.min(.103,e);if(this.last=t,document.hidden)return;let n=this.input,r=this.game,a=this.view;n.pollPad(),this.hud.tick(i),this.audio.update(r.runner.speed,r.runner.flight);let o=this.state==="play",c=this.state==="replay";if(o||c){n.rotate(i,o?r.runner:null);let l=n.slow&&(r.mode==="free"||r.mode==="learn"),h=o&&l?i*.35:i;if(o)for(this.adaptive(e),this.slack+=h;this.slack>=Wl&&this.state==="play";)r.update(Wl,n.read()),this.slack-=Wl;a.time+=h,this.draw(h)}else if(this.sceneDirty||(!this.playing||this.state==="suit")&&t-this.lastMenu>=1e3/26){let l=Bt((t-this.lastMenu)/1e3,.002,.11);this.lastMenu=t,a.time+=l,this.draw(l)}}};new ru().init().catch(s=>{console.error(s),ni("load").hidden=!1,ni("load span").textContent="No se ha podido iniciar el juego. Comprueba que WebGL 2 est\xE9 activo y vuelve a abrirlo."});})();
