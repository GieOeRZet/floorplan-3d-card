(()=>{var Zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},np=0,Wu=1,ip=2;var br=1,sp=2,Eo=3,Ks=0,Yn=1,we=2,Mr=0,To=1,cs=2,Xu=3,qu=4,Rc=5;var Sr=100,rp=101,op=102,ap=103,lp=104,Cc=200,Pc=201,cp=202,hp=203,Yu=204,$u=205,up=206,fp=207,dp=208,pp=209,mp=210,gp=211,xp=212,Ic=213,Lc=214,$l=0,Zl=1,jl=2,so=3,Kl=4,Jl=5,Ql=6,tc=7,Zu=0,_p=1,yp=2,hs=0,ju=1,Ku=2,Ju=3,Qu=4,tf=5,ef=6,nf=7;var sf=300,Ps=301,Js=302,Na=303,Ua=304,Tn=1e3,ss=1001,ec=1002,vn=1003,Dc=1004;var rf=1005;var bn=1006,vp=1007;var wr=1008;var xi=1009,of=1010,af=1011,Ao=1012,Nc=1013,Yi=1014,hi=1015,$i=1016,Uc=1017,Oc=1018,Er=1020,lf=35902,cf=35899,hf=1021,uf=1022,Zi=1023,as=1026,us=1027,Fc=1028,Bc=1029,Qs=1030,zc=1031;var kc=1033,Oa=33776,Fa=33777,Ba=33778,za=33779,Hc=35840,Gc=35841,Vc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,$c=37488,Zc=37489,ka=37490,jc=37491,Kc=37808,Jc=37809,Qc=37810,th=37811,eh=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,lh=37819,ch=37820,hh=37821,uh=36492,fh=36494,dh=36495,ph=36283,mh=36284,Ha=36285,gh=36286;var sa=2300,nc=2301,Xl=2302,Iu=2303,Lu=2400,Du=2401,Nu=2402;var bp=3200;var xh=0,Mp=1,Is="",fe="srgb",ra="srgb-linear",oa="linear",en="srgb";var ql=7680;var Sp=519,wp=512,Ep=513,Tp=514,ff=515,Ap=516,Rp=517,df=518,pf=519,mf=35044;var gf="300 es",Di=2e3,ro=2001;function Eg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Tg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Tg.Float16Array=Float16Array);function Ag(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cp(){let i=oo("canvas");return i.style.display="block",i}var ld={},ao=null;function aa(...i){let t="THREE."+i.shift();ao?ao("log",t,...i):console.log(t,...i)}function Pp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ae(...i){i=Pp(i);let t="THREE."+i.shift();if(ao)ao("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Te(...i){i=Pp(i);let t="THREE."+i.shift();if(ao)ao("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function rs(...i){let t=i.join(" ");t in ld||(ld[t]=!0,Ae(...i))}function Ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lp={[$l]:$l,[jl]:Ql,[Kl]:Kl,[so]:Jl,[Zl]:Zl,[Ql]:jl,[tc]:tc,[Jl]:so},Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,ta=Math.PI/180,lo=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function xf(i,t){return(i%t+t)%t}function Rg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Cg(i,t,e){return i!==t?(e-i)/(t-i):0}function ea(i,t,e){return(1-e)*i+e*t}function Pg(i,t,e,n){return ea(i,t,1-Math.exp(-e*n))}function Ig(i,t=1){return t-Math.abs(xf(i,t*2)-t)}function Lg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Dg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ng(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ug(i,t){return i+Math.random()*(t-i)}function Og(i){return i*(.5-Math.random())}function Fg(i){i!==void 0&&(cd=i);let t=cd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Bg(i){return i*ta}function zg(i){return i*lo}function kg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Hg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ga(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Gg(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*d,a*p,l*c);break;case"YXY":i.set(a*p,l*h,a*d,l*c);break;case"ZYZ":i.set(a*d,a*p,l*h,l*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var In={DEG2RAD:ta,RAD2DEG:lo,generateUUID:Ls,clamp:Ie,euclideanModulo:xf,mapLinear:Rg,inverseLerp:Cg,lerp:ea,damp:Pg,pingpong:Ig,smoothstep:Lg,smootherstep:Dg,randInt:Ng,randFloat:Ug,randFloatSpread:Og,seededRandom:Fg,degToRad:Bg,radToDeg:zg,isPowerOfTwo:kg,ceilPowerOfTwo:Hg,floorPowerOfTwo:Ga,setQuaternionFromProperEuler:Gg,normalize:yf,denormalize:_f},Nt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},li=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],_=r[o+3];if(u!==_||a!==f||c!==p||h!==d){let m=a*f+c*p+h*d+u*_;m<0&&(f=-f,p=-p,d=-d,_=-_,m=-m);let g=1-l;if(m<.9995){let y=Math.acos(m),A=Math.sin(y);g=Math.sin(g*y)/A,l=Math.sin(l*y)/A,a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+_*l}else{a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+_*l;let y=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=y,c*=y,h*=y,u*=y}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=l*d+h*u+a*p-c*f,t[e+1]=a*d+h*f+c*u-l*p,t[e+2]=c*d+h*p+l*f-a*u,t[e+3]=h*d-l*u-a*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),p=a(s/2),d=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ot=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return iu.copy(this).projectOnVector(t),this.sub(iu)}reflect(t){return this.sub(iu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new ot,hd=new li,Ne=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],_=s[0],m=s[3],g=s[6],y=s[1],A=s[4],v=s[7],T=s[2],w=s[5],x=s[8];return r[0]=o*_+l*y+a*T,r[3]=o*m+l*A+a*w,r[6]=o*g+l*v+a*x,r[1]=c*_+h*y+u*T,r[4]=c*m+h*A+u*w,r[7]=c*g+h*v+u*x,r[2]=f*_+p*y+d*T,r[5]=f*m+p*A+d*w,r[8]=f*g+p*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,p=c*r-o*a,d=e*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/d;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(l*n-s*o)*_,t[3]=f*_,t[4]=(h*e-s*a)*_,t[5]=(s*r-l*e)*_,t[6]=p*_,t[7]=(n*a-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return rs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(t,e)),this}rotate(t){return rs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-t)),this}translate(t,e){return rs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},su=new Ne,ud=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vg(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===en&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(s.r=io(s.r),s.g=io(s.g),s.b=io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:ud,fromXYZ:fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:t,whitePoint:n,transfer:en,toXYZ:ud,fromXYZ:fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}}),i}var Xe=Vg();function ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function io(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,ic=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=oo("canvas")),Or.width=t.width,Or.height=t.height;let s=Or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ws(e[n]/255)*255):e[n]=ws(e[n]);return{data:e,width:t.width,height:t.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wg=0,co=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(ru(s[o].image)):r.push(ru(s[o]))}else r=ru(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var Xg=0,ou=new ot,ei=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ss,s=ss,r=bn,o=wr,l=Zi,a=xi,c=i.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Ls(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Nt(0,0),this.repeat=new Nt(1,1),this.center=new Nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tn:t.x=t.x-Math.floor(t.x);break;case ss:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tn:t.y=t.y-Math.floor(t.y);break;case ss:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=sf;ei.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Ie(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],p=a[5],d=a[9],_=a[2],m=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,v=(p+1)/2,T=(g+1)/2,w=(h+f)/4,x=(u+_)/4,M=(d+m)/4;return A>v&&A>T?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=w/n,r=x/n):v>T?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=M/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=M/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-d)*(m-d)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(u-_)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ie(this.x,t.x,e.x),this.y=Ie(this.y,t.y,e.y),this.z=Ie(this.z,t.z,e.z),this.w=Ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ie(this.x,t,e),this.y=Ie(this.y,t,e),this.z=Ie(this.z,t,e),this.w=Ie(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ie(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new co(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=ss,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,_,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=l*h,_=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=p+d*c,e[5]=f-_*c,e[9]=-l*a,e[2]=_-f*c,e[6]=d+p*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*u,d=c*h,_=c*u;e[0]=f+_*l,e[4]=d*l-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=p*l-d,e[6]=_+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*u,d=c*h,_=c*u;e[0]=f-_*l,e[4]=-o*u,e[8]=d+p*l,e[1]=p+d*l,e[5]=o*h,e[9]=_-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=l*h,_=l*u;e[0]=a*h,e[4]=d*c-p,e[8]=f*c+_,e[1]=a*u,e[5]=_*c+f,e[9]=p*c-d,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*c,d=l*a,_=l*c;e[0]=a*h,e[4]=_-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-_*u}else if(t.order==="XZY"){let f=o*a,p=o*c,d=l*a,_=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+_,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=l*h,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qg,t,Yg)}lookAt(t,e,n){let s=this.elements;return Si.subVectors(t,e),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Bs.crossVectors(n,Si),Bs.lengthSq()===0&&(Math.abs(n.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Bs.crossVectors(n,Si)),Bs.normalize(),cl.crossVectors(Si,Bs),s[0]=Bs.x,s[4]=cl.x,s[8]=Si.x,s[1]=Bs.y,s[5]=cl.y,s[9]=Si.y,s[2]=Bs.z,s[6]=cl.z,s[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],_=n[6],m=n[10],g=n[14],y=n[3],A=n[7],v=n[11],T=n[15],w=s[0],x=s[4],M=s[8],Z=s[12],b=s[1],P=s[5],k=s[9],N=s[13],U=s[2],C=s[6],R=s[10],L=s[14],D=s[3],E=s[7],B=s[11],q=s[15];return r[0]=o*w+l*b+a*U+c*D,r[4]=o*x+l*P+a*C+c*E,r[8]=o*M+l*k+a*R+c*B,r[12]=o*Z+l*N+a*L+c*q,r[1]=h*w+u*b+f*U+p*D,r[5]=h*x+u*P+f*C+p*E,r[9]=h*M+u*k+f*R+p*B,r[13]=h*Z+u*N+f*L+p*q,r[2]=d*w+_*b+m*U+g*D,r[6]=d*x+_*P+m*C+g*E,r[10]=d*M+_*k+m*R+g*B,r[14]=d*Z+_*N+m*L+g*q,r[3]=y*w+A*b+v*U+T*D,r[7]=y*x+A*P+v*C+T*E,r[11]=y*M+A*k+v*R+T*B,r[15]=y*Z+A*N+v*L+T*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],_=t[7],m=t[11],g=t[15],y=a*p-c*f,A=l*p-c*u,v=l*f-a*u,T=o*p-c*h,w=o*f-a*h,x=o*u-l*h;return e*(_*y-m*A+g*v)-n*(d*y-m*T+g*w)+s*(d*A-_*T+g*x)-r*(d*v-_*w+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],_=t[13],m=t[14],g=t[15],y=e*l-n*o,A=e*a-s*o,v=e*c-r*o,T=n*a-s*l,w=n*c-r*l,x=s*c-r*a,M=h*_-u*d,Z=h*m-f*d,b=h*g-p*d,P=u*m-f*_,k=u*g-p*_,N=f*g-p*m,U=y*N-A*k+v*P+T*b-w*Z+x*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/U;return t[0]=(l*N-a*k+c*P)*C,t[1]=(s*k-n*N-r*P)*C,t[2]=(_*x-m*w+g*T)*C,t[3]=(f*w-u*x-p*T)*C,t[4]=(a*b-o*N-c*Z)*C,t[5]=(e*N-s*b+r*Z)*C,t[6]=(m*v-d*x-g*A)*C,t[7]=(h*x-f*v+p*A)*C,t[8]=(o*k-l*b+c*M)*C,t[9]=(n*b-e*k-r*M)*C,t[10]=(d*w-_*v+g*y)*C,t[11]=(u*v-h*w-p*y)*C,t[12]=(l*Z-o*P-a*M)*C,t[13]=(e*P-n*Z+s*M)*C,t[14]=(_*A-d*T-m*y)*C,t[15]=(h*T-u*A+f*y)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,p=r*h,d=r*u,_=o*h,m=o*u,g=l*u,y=a*c,A=a*h,v=a*u,T=n.x,w=n.y,x=n.z;return s[0]=(1-(_+g))*T,s[1]=(p+v)*T,s[2]=(d-A)*T,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(f+g))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(d+A)*x,s[9]=(m-y)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length(),l=Fr.set(s[4],s[5],s[6]).length(),a=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),zi.copy(this);let c=1/o,h=1/l,u=1/a;return zi.elements[0]*=c,zi.elements[1]*=c,zi.elements[2]*=c,zi.elements[4]*=h,zi.elements[5]*=h,zi.elements[6]*=h,zi.elements[8]*=u,zi.elements[9]*=u,zi.elements[10]*=u,e.setFromRotationMatrix(zi),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Di,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,_;if(a)d=r/(o-r),_=o*r/(o-r);else if(l===Di)d=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===ro)d=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Di,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,_;if(a)d=1/(o-r),_=o/(o-r);else if(l===Di)d=-2/(o-r),_=-(o+r)/(o-r);else if(l===ro)d=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new ot,zi=new Oe,qg=new ot(0,0,0),Yg=new ot(1,1,1),Bs=new ot,cl=new ot,Si=new ot,dd=new Oe,pd=new li,Wi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pd.setFromEuler(this),this.setFromQuaternion(pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Wi.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$g=0,md=new ot,Br=new li,ys=new Oe,hl=new ot,Vo=new ot,Zg=new ot,jg=new li,gd=new ot(1,0,0),xd=new ot(0,1,0),_d=new ot(0,0,1),yd={type:"added"},Kg={type:"removed"},zr={type:"childadded",child:null},au={type:"childremoved",child:null},lu=!0,cu=!0,An=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$g++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ot,e=new Wi,n=new li,s=new ot(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ne}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=lu,this.matrixWorldAutoUpdate=cu,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(gd,t)}rotateY(t){return this.rotateOnAxis(xd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return md.copy(t).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gd,t)}translateY(t){return this.translateOnAxis(xd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hl.copy(t):hl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Vo,hl,this.up):ys.lookAt(hl,Vo,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(ys),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yd),zr.child=t,this.dispatchEvent(zr),zr.child=null):Te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kg),au.child=t,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yd),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,Zg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,jg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return rs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){rs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return rs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){rs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu=t}};An.DEFAULT_UP=new ot(0,1,0);var ve=class extends An{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},ur={h:0,s:0,l:0};function hu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xe.workingColorSpace){if(t=xf(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hu(o,r,t+1/3),this.g=hu(o,r,t),this.b=hu(o,r,t-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(t,e=fe){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){let n=Dp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=io(t.r),this.g=io(t.g),this.b=io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return Xe.workingToColorSpace(Qn.copy(this),t),Math.round(Ie(Qn.r*255,0,255))*65536+Math.round(Ie(Qn.g*255,0,255))*256+Math.round(Ie(Qn.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xe.workingColorSpace){Xe.workingToColorSpace(Qn.copy(this),e);let n=Qn.r,s=Qn.g,r=Qn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Xe.workingColorSpace){return Xe.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=fe){Xe.workingToColorSpace(Qn.copy(this),t);let e=Qn.r,n=Qn.g,s=Qn.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(ur),ki.s===0&&(ki.h=ur.h),ur.s===0&&(ur.h=ki.h);let n=ea(ki.h,ur.h,e),s=ea(ki.s,ur.s,e),r=ea(ki.l,ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new oe;oe.NAMES=Dp;var gr=class extends An{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Wi,this.environmentIntensity=1,this.environmentRotation=new Wi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Hi=new ot,vs=new ot,uu=new ot,bs=new ot,kr=new ot,Hr=new ot,vd=new ot,fu=new ot,du=new ot,pu=new ot,mu=new Ke,gu=new Ke,xu=new Ke,Gs=class i{constructor(t=new ot,e=new ot,n=new ot){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Hi.subVectors(t,e),s.cross(Hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Hi.subVectors(s,e),vs.subVectors(n,e),uu.subVectors(t,e);let o=Hi.dot(Hi),l=Hi.dot(vs),a=Hi.dot(uu),c=vs.dot(vs),h=vs.dot(uu),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*a-l*h)*f,d=(o*h-l*a)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,bs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,bs.x),a.addScaledVector(o,bs.y),a.addScaledVector(l,bs.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return mu.setScalar(0),gu.setScalar(0),xu.setScalar(0),mu.fromBufferAttribute(t,e),gu.fromBufferAttribute(t,n),xu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mu,r.x),o.addScaledVector(gu,r.y),o.addScaledVector(xu,r.z),o}static isFrontFacing(t,e,n,s){return Hi.subVectors(n,e),vs.subVectors(t,e),Hi.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Hi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Hi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;kr.subVectors(s,n),Hr.subVectors(r,n),fu.subVectors(t,n);let a=kr.dot(fu),c=Hr.dot(fu);if(a<=0&&c<=0)return e.copy(n);du.subVectors(t,s);let h=kr.dot(du),u=Hr.dot(du);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(kr,o);pu.subVectors(t,r);let p=kr.dot(pu),d=Hr.dot(pu);if(d>=0&&p<=d)return e.copy(r);let _=p*c-a*d;if(_<=0&&c>=0&&d<=0)return l=c/(c-d),e.copy(n).addScaledVector(Hr,l);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return vd.subVectors(r,s),l=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(vd,l);let g=1/(m+_+f);return o=_*g,l=f*g,e.copy(n).addScaledVector(kr,o).addScaledVector(Hr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ni=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Gi):Gi.fromBufferAttribute(r,o),Gi.applyMatrix4(t.matrixWorld),this.expandByPoint(Gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ul.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox)),ul.applyMatrix4(t.matrixWorld),this.union(ul)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Gi),Gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wo),fl.subVectors(this.max,Wo),Gr.subVectors(t.a,Wo),Vr.subVectors(t.b,Wo),Wr.subVectors(t.c,Wo),!_u(Qg,Gr,Vr,Wr,fl)))return!1;zs.subVectors(Vr,Gr),ks.subVectors(Wr,Vr),fr.subVectors(Gr,Wr);let e=[0,-zs.z,zs.y,0,-ks.z,ks.y,0,-fr.z,fr.y,zs.z,0,-zs.x,ks.z,0,-ks.x,fr.z,0,-fr.x,-zs.y,zs.x,0,-ks.y,ks.x,0,-fr.y,fr.x,0];return _u(e,Gr,Vr,Wr,fl)?(dl.crossVectors(zs,ks),e=[dl.x,dl.y,dl.z],_u(e,Gr,Vr,Wr,fl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ms=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Gi=new ot,ul=new Ni,Gr=new ot,Vr=new ot,Wr=new ot,zs=new ot,ks=new ot,fr=new ot,Wo=new ot,fl=new ot,dl=new ot,dr=new ot,Qg=[1,0,0,0,1,0,0,0,1];function _u(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){dr.fromArray(i,r);let l=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),a=t.dot(dr),c=e.dot(dr),h=n.dot(dr);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Cn=new ot,pl=new Nt,tx=0,mi=class extends Vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:tx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mf,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?_h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pl.fromBufferAttribute(this,e),pl.applyMatrix3(t),this.setXY(e,pl.x,pl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix3(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var fo=class extends mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var po=class extends mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends mi{constructor(t,e,n){super(new Float32Array(t),e,n)}},ex=new Ni,Xo=new ot,yu=new ot,ls=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ex.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);let e=Xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(yu)),this.expandByPoint(Xo.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},nx=0,Li=new Oe,vu=new An,Xr=new ot,wi=new Ni,qo=new Ni,ns=new ot,ml=new ot,gl=new ot,Be=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:nx++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Eg(t)?po:fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,n){return Li.makeTranslation(t,e,n),this.applyMatrix4(Li),this}scale(t,e,n){return Li.makeScale(t,e,n),this.applyMatrix4(Li),this}lookAt(t){return vu.lookAt(t),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ni);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(ml.addVectors(this.boundingBox.min,wi.min),gl.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(ml),this.boundingBox.expandByPoint(gl)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let n=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];qo.setFromBufferAttribute(l),this.morphTargetsRelative?(ml.addVectors(wi.min,qo.min),gl.addVectors(wi.max,qo.max),wi.expandByPoint(ml),wi.expandByPoint(gl)):(wi.expandByPoint(qo.min),wi.expandByPoint(qo.max))}wi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)ns.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ns));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)ns.fromBufferAttribute(l,c),a&&(Xr.fromBufferAttribute(t,c),ns.add(Xr)),s=Math.max(s,n.distanceToSquared(ns))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let Z=0;Z<n.count;Z++)l[Z]=new ot,a[Z]=new ot;let h=new ot,u=new ot,f=new ot,p=new Nt,d=new Nt,_=new Nt,m=new ot,g=new ot;function y(Z,b,P){c[Z]=c[b]=c[P]=1,h.fromBufferAttribute(n,Z),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,P),p.fromBufferAttribute(r,Z),d.fromBufferAttribute(r,b),_.fromBufferAttribute(r,P),u.sub(h),f.sub(h),d.sub(p),_.sub(p);let k=1/(d.x*_.y-_.x*d.y);isFinite(k)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-d.y).multiplyScalar(k),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-_.x).multiplyScalar(k),l[Z].add(m),l[b].add(m),l[P].add(m),a[Z].add(g),a[b].add(g),a[P].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let Z=0,b=A.length;Z<b;++Z){let P=A[Z],k=P.start,N=P.count;for(let U=k,C=Math.min(t.count,k+N);U<C;U+=3)y(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let v=new ot,T=new ot,w=new ot,x=new ot;function M(Z){w.fromBufferAttribute(s,Z),x.copy(w);let b=l[Z];v.copy(b),v.sub(w.multiplyScalar(w.dot(b))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),T.crossVectors(x,b);let k=T.dot(a[Z])<0?-1:1;o.setXYZW(Z,v.x,v.y,v.z,k)}for(let Z=0,b=n.count;Z<b;++Z)c[Z]&&M(Z);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new ot,r=new ot,o=new ot,l=new ot,a=new ot,c=new ot,h=new ot,u=new ot;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ns.fromBufferAttribute(t,e),ns.normalize(),t.setXYZ(e,ns.x,ns.y,ns.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),p=0,d=0;for(let _=0,m=a.length;_<m;_++){l.isInterleavedBufferAttribute?p=a[_]*l.data.stride+l.offset:p=a[_]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new mi(f,h,u)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mf,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ai=new ot,mo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?_h(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.data.array)}},bu=new ot,ix=new ot,sx=new Ne,Xn=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bu.subVectors(n,e).cross(ix.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||sx.getNormalMatrix(t),s=this.coplanarPoint(bu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},rx=0,Xi=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:rx++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=To,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=$u,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ql,this.stencilZFail=ql,this.stencilZPass=ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Nt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},go=class extends Xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr,Yo=new ot,Yr=new ot,$r=new ot,Zr=new Nt,$o=new Nt,Np=new Oe,xl=new ot,Zo=new ot,_l=new ot,Md=new Nt,Mu=new Nt,Sd=new Nt,ha=class extends An{constructor(t=new go){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ca(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new mo(n,3,0,!1)),qr.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new Nt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Np.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-$r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;yl(xl.set(-.5,-.5,0),$r,o,Yr,s,r),yl(Zo.set(.5,-.5,0),$r,o,Yr,s,r),yl(_l.set(.5,.5,0),$r,o,Yr,s,r),Md.set(0,0),Mu.set(1,0),Sd.set(1,1);let l=t.ray.intersectTriangle(xl,Zo,_l,!1,Yo);if(l===null&&(yl(Zo.set(-.5,.5,0),$r,o,Yr,s,r),Mu.set(0,1),l=t.ray.intersectTriangle(xl,_l,Zo,!1,Yo),l===null))return;let a=t.ray.origin.distanceTo(Yo);a<t.near||a>t.far||e.push({distance:a,point:Yo.clone(),uv:Gs.getInterpolation(Yo,xl,Zo,_l,Md,Mu,Sd,new Nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function yl(i,t,e,n,s,r){Zr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($o.x=r*Zr.x-s*Zr.y,$o.y=s*Zr.x+r*Zr.y):$o.copy(Zr),i.copy(t),i.x+=$o.x,i.y+=$o.y,i.applyMatrix4(Np)}var Ss=new ot,Su=new ot,vl=new ot,bl=new ot,Es=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Su.copy(t).add(e).multiplyScalar(.5),vl.copy(e).sub(t).normalize(),bl.copy(this.origin).sub(Su);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vl),l=bl.dot(this.direction),a=-bl.dot(vl),c=bl.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*a-l,f=o*l-a,d=r*h,u>=0)if(f>=-d)if(f<=d){let _=1/h;u*=_,f*=_,p=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f<=-d?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Su).addScaledVector(vl,f),p}intersectSphere(t,e){if(t.radius<0)return null;Ss.subVectors(t.center,this.origin);let n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,_=e.y-o.y,m=e.z-o.z,g=n.x-o.x,y=n.y-o.y,A=n.z-o.z,v=Math.abs(a),T=Math.abs(c),w=Math.abs(h),x,M,Z,b,P,k,N,U,C,R,L,D;if(v>=T&&v>=w?(Z=a,k=u,C=d,D=g,a>=0?(x=c,M=h,b=f,P=p,N=_,U=m,R=y,L=A):(x=h,M=c,b=p,P=f,N=m,U=_,R=A,L=y)):T>=w?(Z=c,k=f,C=_,D=y,c>=0?(x=h,M=a,b=p,P=u,N=m,U=d,R=A,L=g):(x=a,M=h,b=u,P=p,N=d,U=m,R=g,L=A)):(Z=h,k=p,C=m,D=A,h>=0?(x=a,M=c,b=u,P=f,N=d,U=_,R=g,L=y):(x=c,M=a,b=f,P=u,N=_,U=d,R=y,L=g)),Z===0)return null;let E=x/Z,B=M/Z,q=1/Z,F=b-E*k,Y=P-B*k,z=N-E*C,$=U-B*C,V=R-E*D,J=L-B*D,st=V*$-J*z,ut=F*J-Y*V,gt=z*Y-$*F;if(s){if(st<0||ut<0||gt<0)return null}else if((st<0||ut<0||gt<0)&&(st>0||ut>0||gt>0))return null;let pt=st+ut+gt;if(pt===0)return null;let Mt=q*(st*k+ut*C+gt*D);return(pt>0?Mt<0:Mt>0)?null:this.at(Mt/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wd=new Oe,pr=new Es,Ml=new ls,Ed=new ot,Sl=new ot,wl=new ot,El=new ot,Td=new ot,Ad=new ot,Rd=new ot,Tl=new Nt,Al=new Nt,Rl=new Nt,wu=new Ke,Cl=new Ke,Cd=new ot,Pl=new ot,Ge=class extends An{constructor(t=new Be,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Cl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(wu.fromBufferAttribute(o[c],e),l?Cl.addScaledVector(wu,u):Cl.addScaledVector(wu.sub(n),u))}n.add(Cl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(r),pr.copy(t.ray).recast(t.near),!(Ml.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Ml,Ed)===null||pr.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(wd.copy(r).invert(),pr.copy(t.ray).applyMatrix4(wd),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],y=Math.max(m.start,p.start),A=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,T=A;v<T;v+=3){let w=l.getX(v),x=l.getX(v+1),M=l.getX(v+2);s=Il(this,g,t,n,c,h,u,w,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let y=l.getX(m),A=l.getX(m+1),v=l.getX(m+2);s=Il(this,o,t,n,c,h,u,y,A,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let d=0,_=f.length;d<_;d++){let m=f[d],g=o[m.materialIndex],y=Math.max(m.start,p.start),A=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,T=A;v<T;v+=3){let w=v,x=v+1,M=v+2;s=Il(this,g,t,n,c,h,u,w,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let m=d,g=_;m<g;m+=3){let y=m,A=m+1,v=m+2;s=Il(this,o,t,n,c,h,u,y,A,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ox(i,t,e,n,s,r,o,l){let a;if(t.side===Yn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Ks,l),a===null)return null;Pl.copy(l),Pl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pl);return c<e.near||c>e.far?null:{distance:c,point:Pl.clone(),object:i}}function Il(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,Sl),i.getVertexAttribute("position",a,wl),i.getVertexAttribute("position",c,El);let h=ox(i,t,e,n,Sl,wl,El,Cd);if(h){let u=new ot;Gs.getBarycoord(Cd,Sl,wl,El,u),s&&(i.getVertexAttribute("uv",l,Tl),i.getVertexAttribute("uv",a,Al),i.getVertexAttribute("uv",c,Rl),h.uv=new Nt().addScaledVector(Tl,u.x).addScaledVector(Al,u.y).addScaledVector(Rl,u.z)),r&&(i.getVertexAttribute("uv1",l,Tl),i.getVertexAttribute("uv1",a,Al),i.getVertexAttribute("uv1",c,Rl),h.uv1=new Nt().addScaledVector(Tl,u.x).addScaledVector(Al,u.y).addScaledVector(Rl,u.z)),o&&(i.getVertexAttribute("normal",l,Td),i.getVertexAttribute("normal",a,Ad),i.getVertexAttribute("normal",c,Rd),h.normal=new ot().addScaledVector(Td,u.x).addScaledVector(Ad,u.y).addScaledVector(Rd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new ot,materialIndex:0};Gs.getNormal(Sl,wl,El,f.normal),h.face=f,h.barycoord=u}return h}var ci=class extends ei{constructor(t=null,e=1,n=1,s,r,o,l,a,c=vn,h=vn,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xo=class extends mi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new Oe,Pd=new Oe,Ll=[],Id=new Ni,ax=new Oe,jo=new Ge,Ko=new ls,ni=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ax)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ni),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),Id.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(Id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ls),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),Ko.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),t.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),Pd.multiplyMatrices(n,jr),jo.matrixWorld=Pd,jo.raycast(t,Ll);for(let o=0,l=Ll.length;o<l;o++){let a=Ll[o];a.instanceId=r,a.object=this,e.push(a)}Ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(s*this.count),s,this.count,Fc,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mr=new ls,lx=new Nt(.5,.5),Dl=new ot,Vs=class{constructor(t=new Xn,e=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Di,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],_=r[9],m=r[10],g=r[11],y=r[12],A=r[13],v=r[14],T=r[15];if(s[0].setComponents(c-o,p-h,g-d,T-y).normalize(),s[1].setComponents(c+o,p+h,g+d,T+y).normalize(),s[2].setComponents(c+l,p+u,g+_,T+A).normalize(),s[3].setComponents(c-l,p-u,g-_,T-A).normalize(),n)s[4].setComponents(a,f,m,v).normalize(),s[5].setComponents(c-a,p-f,g-m,T-v).normalize();else if(s[4].setComponents(c-a,p-f,g-m,T-v).normalize(),e===Di)s[5].setComponents(c+a,p+f,g+m,T+v).normalize();else if(e===ro)s[5].setComponents(a,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){mr.center.set(0,0,0);let e=lx.distanceTo(t.center);return mr.radius=.7071067811865476+e,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dl.x=s.normal.x>0?t.max.x:t.min.x,Dl.y=s.normal.y>0?t.max.y:t.min.y,Dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new Oe,oc=class i{constructor(){this.coordinateSystem=Di,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vs),n[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _o=class extends Xi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ac=new ot,lc=new ot,Dd=new Oe,Jo=new Es,Nl=new ls,Eu=new ot,Nd=new ot,cc=class extends An{constructor(t=new Be,e=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ac.fromBufferAttribute(e,s-1),lc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ac.distanceTo(lc);t.setAttribute("lineDistance",new he(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;Dd.copy(s).invert(),Jo.copy(t.ray).applyMatrix4(Dd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=h.getX(_),y=h.getX(_+1),A=Ul(this,t,Jo,a,g,y,_);A&&e.push(A)}if(this.isLineLoop){let _=h.getX(d-1),m=h.getX(p),g=Ul(this,t,Jo,a,_,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let _=p,m=d-1;_<m;_+=c){let g=Ul(this,t,Jo,a,_,_+1,_);g&&e.push(g)}if(this.isLineLoop){let _=Ul(this,t,Jo,a,d-1,p,d-1);_&&e.push(_)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ul(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(ac.fromBufferAttribute(l,s),lc.fromBufferAttribute(l,r),e.distanceSqToSegment(ac,lc,Eu,Nd)>n)return;Eu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eu);if(!(c<t.near||c>t.far))return{distance:c,point:Nd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ud=new ot,Od=new ot,ua=class extends cc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ud.fromBufferAttribute(e,s),Od.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ud.distanceTo(Od);t.setAttribute("lineDistance",new he(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ws=class extends Xi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new Oe,Uu=new Es,Ol=new ls,Fl=new ot,xr=class extends An{constructor(t=new Be,e=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,t.ray.intersectsSphere(Ol)===!1)return;Fd.copy(s).invert(),Uu.copy(t.ray).applyMatrix4(Fd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,_=p;d<_;d++){let m=c.getX(d);Fl.fromBufferAttribute(u,m),Bd(Fl,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,_=p;d<_;d++)Fl.fromBufferAttribute(u,d),Bd(Fl,d,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Bd(i,t,e,n,s,r,o){let l=Uu.distanceSqToPoint(i);if(l<e){let a=new ot;Uu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fa=class extends ei{constructor(t=[],e=Ps,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Nn=class extends ei{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends ei{constructor(t,e,n=Yi,s,r,o,l=vn,a=vn,c,h=as,u=1){if(h!==as&&h!==us)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Ts{constructor(t,e=Yi,n=Ps,s,r,o=vn,l=vn,a,c=as){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},De=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function d(_,m,g,y,A,v,T,w,x,M,Z){let b=v/x,P=T/M,k=v/2,N=T/2,U=w/2,C=x+1,R=M+1,L=0,D=0,E=new ot;for(let B=0;B<R;B++){let q=B*P-N;for(let F=0;F<C;F++){let Y=F*b-k;E[_]=Y*y,E[m]=q*A,E[g]=U,c.push(E.x,E.y,E.z),E[_]=0,E[m]=0,E[g]=w>0?1:-1,h.push(E.x,E.y,E.z),u.push(F/x),u.push(1-B/M),L+=1}}for(let B=0;B<M;B++)for(let q=0;q<x;q++){let F=f+q+C*B,Y=f+q+C*(B+1),z=f+(q+1)+C*(B+1),$=f+(q+1)+C*B;a.push(F,Y,$),a.push(Y,z,$),D+=6}l.addGroup(p,D,Z),p+=D,f+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_r=class i extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,_=s+1,m=new ot,g=new ot;for(let y=0;y<=d;y++){let A=0,v=0,T=0,w=0;if(y<=n){let Z=y/n,b=Z*Math.PI/2;v=-h-t*Math.cos(b),T=t*Math.sin(b),w=-t*Math.cos(b),A=Z*u}else if(y<=n+r){let Z=(y-n)/r;v=-h+Z*e,T=t,w=0,A=u+Z*f}else{let Z=(y-n-r)/n,b=Z*Math.PI/2;v=h+t*Math.sin(b),T=t*Math.cos(b),w=t*Math.sin(b),A=u+f+Z*u}let x=Math.max(0,Math.min(1,A/p)),M=0;y===0?M=-.5/s:y===d&&(M=.5/s);for(let Z=0;Z<=s;Z++){let b=Z/s,P=b*Math.PI*2,k=Math.sin(P),N=Math.cos(P);g.x=-T*N,g.y=v,g.z=T*k,l.push(g.x,g.y,g.z),m.set(-T*N,w,T*k),m.normalize(),a.push(m.x,m.y,m.z),c.push(b+M,x)}if(y>0){let Z=(y-1)*_;for(let b=0;b<s;b++){let P=Z+b,k=Z+b+1,N=y*_+b,U=y*_+b+1;o.push(P,k,N),o.push(k,U,N)}}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ti=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new ot,h=new Nt;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,_=[],m=n/2,g=0;y(),o===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(p,2));function y(){let v=new ot,T=new ot,w=0,x=(e-t)/n;for(let M=0;M<=r;M++){let Z=[],b=M/r,P=b*(e-t)+t;for(let k=0;k<=s;k++){let N=k/s,U=N*a+l,C=Math.sin(U),R=Math.cos(U);T.x=P*C,T.y=-b*n+m,T.z=P*R,u.push(T.x,T.y,T.z),v.set(C,x,R).normalize(),f.push(v.x,v.y,v.z),p.push(N,1-b),Z.push(d++)}_.push(Z)}for(let M=0;M<s;M++)for(let Z=0;Z<r;Z++){let b=_[Z][M],P=_[Z+1][M],k=_[Z+1][M+1],N=_[Z][M+1];(t>0||Z!==0)&&(h.push(b,P,N),w+=3),(e>0||Z!==r-1)&&(h.push(P,k,N),w+=3)}c.addGroup(g,w,0),g+=w}function A(v){let T=d,w=new Nt,x=new ot,M=0,Z=v===!0?t:e,b=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),d++;let P=d;for(let k=0;k<=s;k++){let U=k/s*a+l,C=Math.cos(U),R=Math.sin(U);x.x=Z*R,x.y=m*b,x.z=Z*C,u.push(x.x,x.y,x.z),f.push(0,b,0),w.x=C*.5+.5,w.y=R*.5*b+.5,p.push(w.x,w.y),d++}for(let k=0;k<s;k++){let N=T+k,U=P+k;v===!0?h.push(U,U+1,N):h.push(U+1,U,N),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class i extends _e{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let A=new ot,v=new ot,T=new ot;for(let w=0;w<e.length;w+=3)p(e[w+0],A),p(e[w+1],v),p(e[w+2],T),a(A,v,T,y)}function a(y,A,v,T){let w=T+1,x=[];for(let M=0;M<=w;M++){x[M]=[];let Z=y.clone().lerp(v,M/w),b=A.clone().lerp(v,M/w),P=w-M;for(let k=0;k<=P;k++)k===0&&M===w?x[M][k]=Z:x[M][k]=Z.clone().lerp(b,k/P)}for(let M=0;M<w;M++)for(let Z=0;Z<2*(w-M)-1;Z++){let b=Math.floor(Z/2);Z%2===0?(f(x[M][b+1]),f(x[M+1][b]),f(x[M][b])):(f(x[M][b+1]),f(x[M+1][b+1]),f(x[M+1][b]))}}function c(y){let A=new ot;for(let v=0;v<r.length;v+=3)A.x=r[v+0],A.y=r[v+1],A.z=r[v+2],A.normalize().multiplyScalar(y),r[v+0]=A.x,r[v+1]=A.y,r[v+2]=A.z}function h(){let y=new ot;for(let A=0;A<r.length;A+=3){y.x=r[A+0],y.y=r[A+1],y.z=r[A+2];let v=m(y)/2/Math.PI+.5,T=g(y)/Math.PI+.5;o.push(v,1-T)}d(),u()}function u(){for(let y=0;y<o.length;y+=6){let A=o[y+0],v=o[y+2],T=o[y+4],w=Math.max(A,v,T),x=Math.min(A,v,T);w>.9&&x<.1&&(A<.2&&(o[y+0]+=1),v<.2&&(o[y+2]+=1),T<.2&&(o[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,A){let v=y*3;A.x=t[v+0],A.y=t[v+1],A.z=t[v+2]}function d(){let y=new ot,A=new ot,v=new ot,T=new ot,w=new Nt,x=new Nt,M=new Nt;for(let Z=0,b=0;Z<r.length;Z+=9,b+=6){y.set(r[Z+0],r[Z+1],r[Z+2]),A.set(r[Z+3],r[Z+4],r[Z+5]),v.set(r[Z+6],r[Z+7],r[Z+8]),w.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),T.copy(y).add(A).add(v).divideScalar(3);let P=m(T);_(w,b+0,y,P),_(x,b+2,A,P),_(M,b+4,v,P)}}function _(y,A,v,T){T<0&&y.x===1&&(o[A]=y.x-1),v.x===0&&v.z===0&&(o[A]=T/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function g(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Nt:new ot);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new ot,s=[],r=[],o=[],l=new ot,a=new Oe;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new ot)}r[0]=new ot,o[0]=new ot;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(Ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(a.makeRotationAxis(l,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(a.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yo=class extends Ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Nt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,p=c-this.aY;a=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hc=class extends yo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,p=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,p*=h,s(o,l,f,p)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var zd=new ot,kd=new ot,Tu=new vf,Au=new vf,Ru=new vf,qn=class extends Ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ot){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(kd.subVectors(s[0],s[1]).add(s[0]),c=kd);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);_<1e-4&&(_=1),d<1e-4&&(d=_),m<1e-4&&(m=_),Tu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,_,m),Au.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,_,m),Ru.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,_,m)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Au.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ru.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Tu.calc(a),Au.calc(a),Ru.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function cx(i,t){let e=1-i;return e*e*t}function hx(i,t){return 2*(1-i)*i*t}function ux(i,t){return i*i*t}function na(i,t,e,n){return cx(i,t)+hx(i,e)+ux(i,n)}function fx(i,t){let e=1-i;return e*e*e*t}function dx(i,t){let e=1-i;return 3*e*e*i*t}function px(i,t){return 3*(1-i)*i*i*t}function mx(i,t){return i*i*i*t}function ia(i,t,e,n,s){return fx(i,t)+dx(i,e)+px(i,n)+mx(i,s)}var ga=class extends Ai{constructor(t=new Nt,e=new Nt,n=new Nt,s=new Nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ia(t,s.x,r.x,o.x,l.x),ia(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uc=class extends Ai{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ia(t,s.x,r.x,o.x,l.x),ia(t,s.y,r.y,o.y,l.y),ia(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Ai{constructor(t=new Nt,e=new Nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Ai{constructor(t=new ot,e=new ot){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Ai{constructor(t=new Nt,e=new Nt,n=new Nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Nt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Ai{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cs=class extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Nt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Hd(l,a.x,c.x,h.x,u.x),Hd(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Nt().fromArray(s))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:qn,CubicBezierCurve:ga,CubicBezierCurve3:uc,EllipseCurve:yo,LineCurve:xa,LineCurve3:Rs,QuadraticBezierCurve:_a,QuadraticBezierCurve3:ya,SplineCurve:Cs}),dc=class extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Sn=class extends dc{constructor(t){super(),this.type="Path",this.currentPoint=new Nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xa(this.currentPoint.clone(),new Nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new ga(this.currentPoint.clone(),new Nt(t,e),new Nt(n,s),new Nt(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Cs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new yo(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Me=class extends Sn{constructor(t){super(t),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Sn().fromJSON(s))}return this}};function gx(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Up(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=bx(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<l&&(l=p),d<a&&(a=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return va(r,o,e,l,a,c,0),o}function Up(i,t,e,n,s){let r;if(s===Lx(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gd(o/n|0,i[o],i[o+1],r);return r&&vo(r,r.next)&&(Ma(r),r=r.next),r}function yr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vo(e,e.next)||yn(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function va(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Tx(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?_x(i,n,s,r):xx(i)){t.push(a.i,i.i,c.i),Ma(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=yx(yr(i),t),va(i,t,e,n,s,r,2)):o===2&&vx(i,t,e,n,s,r):va(yr(i),t,e,n,s,r,1);break}}}function xx(i){let t=i.prev,e=i,n=i.next;if(yn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),p=Math.max(l,a,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Qo(s,l,r,a,o,c,d.x,d.y)&&yn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function _x(i,t,e,n){let s=i.prev,r=i,o=i.next;if(yn(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(l,a,c),d=Math.min(h,u,f),_=Math.max(l,a,c),m=Math.max(h,u,f),g=Ou(p,d,t,e,n),y=Ou(_,m,t,e,n),A=i.prevZ,v=i.nextZ;for(;A&&A.z>=g&&v&&v.z<=y;){if(A.x>=p&&A.x<=_&&A.y>=d&&A.y<=m&&A!==s&&A!==o&&Qo(l,h,a,u,c,f,A.x,A.y)&&yn(A.prev,A,A.next)>=0||(A=A.prevZ,v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&Qo(l,h,a,u,c,f,v.x,v.y)&&yn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;A&&A.z>=g;){if(A.x>=p&&A.x<=_&&A.y>=d&&A.y<=m&&A!==s&&A!==o&&Qo(l,h,a,u,c,f,A.x,A.y)&&yn(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=_&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&Qo(l,h,a,u,c,f,v.x,v.y)&&yn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function yx(i,t){let e=i;do{let n=e.prev,s=e.next.next;!vo(n,s)&&Fp(n,e,e.next,s)&&ba(n,s)&&ba(s,n)&&(t.push(n.i,e.i,s.i),Ma(e),Ma(e.next),e=i=s),e=e.next}while(e!==i);return yr(e)}function vx(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&Cx(o,l)){let a=Bp(o,l);o=yr(o,o.next),a=yr(a,a.next),va(o,t,e,n,s,r,0),va(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function bx(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=Up(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(Rx(c))}s.sort(Mx);for(let r=0;r<s.length;r++)e=Sx(s[r],e);return e}function Mx(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Sx(i,t){let e=wx(i,t);if(!e)return t;let n=Bp(e,i);return yr(n,n.next),yr(e,e.next)}function wx(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(vo(i,e))return e;do{if(vo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&Op(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ba(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&Ex(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function Ex(i,t){return yn(i.prev,i,t.prev)<0&&yn(t.next,i,i.next)<0}function Tx(i,t,e,n){let s=i;do s.z===0&&(s.z=Ou(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ax(s)}function Ax(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ou(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Rx(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Op(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Qo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&Op(i,t,e,n,s,r,o,l)}function Cx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Px(i,t)&&(ba(i,t)&&ba(t,i)&&Ix(i,t)&&(yn(i.prev,i,t.prev)||yn(i,t.prev,t))||vo(i,t)&&yn(i.prev,i,i.next)>0&&yn(t.prev,t,t.next)>0)}function yn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vo(i,t){return i.x===t.x&&i.y===t.y}function Fp(i,t,e,n){let s=zl(yn(i,t,e)),r=zl(yn(i,t,n)),o=zl(yn(e,n,i)),l=zl(yn(e,n,t));return!!(s!==r&&o!==l||s===0&&Bl(i,e,t)||r===0&&Bl(i,n,t)||o===0&&Bl(e,i,n)||l===0&&Bl(e,t,n))}function Bl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zl(i){return i>0?1:i<0?-1:0}function Px(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ba(i,t){return yn(i.prev,i,i.next)<0?yn(i,t,i.next)>=0&&yn(i,i.prev,t)>=0:yn(i,t,i.prev)<0||yn(i,i.next,t)<0}function Ix(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bp(i,t){let e=Fu(i.i,i.x,i.y),n=Fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gd(i,t,e,n){let s=Fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lx(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Bu=class{static triangulate(t,e,n=2){return gx(t,e,n)}},os=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vd(t),Wd(n,t);let o=t.length;e.forEach(Vd);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,Wd(n,e[a]);let l=Bu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Vd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ue=class i extends Be{constructor(t=new Me([new Nt(.5,.5),new Nt(-.5,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Dx,A,v=!1,T,w,x,M;if(g){A=g.getSpacedPoints(h),v=!0,f=!1;let W=g.isCatmullRomCurve3?g.closed:!1;T=g.computeFrenetFrames(h,W),w=new ot,x=new ot,M=new ot}f||(m=0,p=0,d=0,_=0);let Z=l.extractPoints(c),b=Z.shape,P=Z.holes;!os.isClockWise(b)&&(b=b.reverse());for(let W=0,G=P.length;W<G;W++){let O=P[W];os.isClockWise(O)&&(P[W]=O.reverse())}function N(W){let O=10000000000000001e-36,H=W[0];for(let nt=1;nt<=W.length;nt++){let it=nt%W.length,et=W[it],mt=et.x-H.x,Et=et.y-H.y,dt=mt*mt+Et*Et,K=Math.max(Math.abs(et.x),Math.abs(et.y),Math.abs(H.x),Math.abs(H.y)),Yt=O*K*K;if(dt<=Yt){W.splice(it,1),nt--;continue}H=et}}N(b),P.forEach(N);let U=P.length,C=b;for(let W=0;W<U;W++){let G=P[W];b=b.concat(G)}function R(W,G,O){return G||Te("ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(G,O)}let L=b.length;function D(W,G,O){let H,nt,it,et=W.x-G.x,mt=W.y-G.y,Et=O.x-W.x,dt=O.y-W.y,K=et*et+mt*mt,Yt=et*dt-mt*Et;if(Math.abs(Yt)>Number.EPSILON){let kt=Math.sqrt(K),Vt=Math.sqrt(Et*Et+dt*dt),Ht=G.x-mt/kt,Zt=G.y+et/kt,Kt=O.x-dt/Vt,se=O.y+Et/Vt,I=((Kt-Ht)*dt-(se-Zt)*Et)/(et*dt-mt*Et);H=Ht+et*I-W.x,nt=Zt+mt*I-W.y;let S=H*H+nt*nt;if(S<=2)return new Nt(H,nt);it=Math.sqrt(S/2)}else{let kt=!1;et>Number.EPSILON?Et>Number.EPSILON&&(kt=!0):et<-Number.EPSILON?Et<-Number.EPSILON&&(kt=!0):Math.sign(mt)===Math.sign(dt)&&(kt=!0),kt?(H=-mt,nt=et,it=Math.sqrt(K)):(H=et,nt=mt,it=Math.sqrt(K/2))}return new Nt(H/it,nt/it)}let E=[];for(let W=0,G=C.length,O=G-1,H=W+1;W<G;W++,O++,H++)O===G&&(O=0),H===G&&(H=0),E[W]=D(C[W],C[O],C[H]);let B=[],q,F=E.concat();for(let W=0,G=U;W<G;W++){let O=P[W];q=[];for(let H=0,nt=O.length,it=nt-1,et=H+1;H<nt;H++,it++,et++)it===nt&&(it=0),et===nt&&(et=0),q[H]=D(O[H],O[it],O[et]);B.push(q),F=F.concat(q)}let Y;if(m===0)Y=os.triangulateShape(C,P);else{let W=[],G=[];for(let O=0;O<m;O++){let H=O/m,nt=p*Math.cos(H*Math.PI/2),it=d*Math.sin(H*Math.PI/2)+_;for(let et=0,mt=C.length;et<mt;et++){let Et=R(C[et],E[et],it);ut(Et.x,Et.y,-nt),H===0&&W.push(Et)}for(let et=0,mt=U;et<mt;et++){let Et=P[et];q=B[et];let dt=[];for(let K=0,Yt=Et.length;K<Yt;K++){let kt=R(Et[K],q[K],it);ut(kt.x,kt.y,-nt),H===0&&dt.push(kt)}H===0&&G.push(dt)}}Y=os.triangulateShape(W,G)}let z=Y.length,$=d+_;for(let W=0;W<L;W++){let G=f?R(b[W],F[W],$):b[W];v?(x.copy(T.normals[0]).multiplyScalar(G.x),w.copy(T.binormals[0]).multiplyScalar(G.y),M.copy(A[0]).add(x).add(w),ut(M.x,M.y,M.z)):ut(G.x,G.y,0)}for(let W=1;W<=h;W++)for(let G=0;G<L;G++){let O=f?R(b[G],F[G],$):b[G];v?(x.copy(T.normals[W]).multiplyScalar(O.x),w.copy(T.binormals[W]).multiplyScalar(O.y),M.copy(A[W]).add(x).add(w),ut(M.x,M.y,M.z)):ut(O.x,O.y,u/h*W)}for(let W=m-1;W>=0;W--){let G=W/m,O=p*Math.cos(G*Math.PI/2),H=d*Math.sin(G*Math.PI/2)+_;for(let nt=0,it=C.length;nt<it;nt++){let et=R(C[nt],E[nt],H);ut(et.x,et.y,u+O)}for(let nt=0,it=P.length;nt<it;nt++){let et=P[nt];q=B[nt];for(let mt=0,Et=et.length;mt<Et;mt++){let dt=R(et[mt],q[mt],H);v?ut(dt.x,dt.y+A[h-1].y,A[h-1].x+O):ut(dt.x,dt.y,u+O)}}}V(),J();function V(){let W=s.length/3;if(f){let G=0,O=L*G;for(let H=0;H<z;H++){let nt=Y[H];gt(nt[2]+O,nt[1]+O,nt[0]+O)}G=h+m*2,O=L*G;for(let H=0;H<z;H++){let nt=Y[H];gt(nt[0]+O,nt[1]+O,nt[2]+O)}}else{for(let G=0;G<z;G++){let O=Y[G];gt(O[2],O[1],O[0])}for(let G=0;G<z;G++){let O=Y[G];gt(O[0]+L*h,O[1]+L*h,O[2]+L*h)}}n.addGroup(W,s.length/3-W,0)}function J(){let W=s.length/3,G=0;st(C,G),G+=C.length;for(let O=0,H=P.length;O<H;O++){let nt=P[O];st(nt,G),G+=nt.length}n.addGroup(W,s.length/3-W,1)}function st(W,G){let O=W.length;for(;--O>=0;){let H=O,nt=O-1;nt<0&&(nt=W.length-1);for(let it=0,et=h+m*2;it<et;it++){let mt=L*it,Et=L*(it+1),dt=G+H+mt,K=G+nt+mt,Yt=G+nt+Et,kt=G+H+Et;pt(dt,K,Yt,kt)}}}function ut(W,G,O){a.push(W),a.push(G),a.push(O)}function gt(W,G,O){Mt(W),Mt(G),Mt(O);let H=s.length/3,nt=y.generateTopUV(n,s,H-3,H-2,H-1);ht(nt[0]),ht(nt[1]),ht(nt[2])}function pt(W,G,O,H){Mt(W),Mt(G),Mt(H),Mt(G),Mt(O),Mt(H);let nt=s.length/3,it=y.generateSideWallUV(n,s,nt-6,nt-3,nt-2,nt-1);ht(it[0]),ht(it[1]),ht(it[3]),ht(it[1]),ht(it[2]),ht(it[3])}function Mt(W){s.push(a[W*3+0]),s.push(a[W*3+1]),s.push(a[W*3+2])}function ht(W){r.push(W.x),r.push(W.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Nx(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fc[s.type]().fromJSON(s)),new i(n,t.options)}},Dx={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Nt(r,o),new Nt(l,a),new Nt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],_=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new Nt(o,1-a),new Nt(c,1-u),new Nt(f,1-d),new Nt(_,1-g)]:[new Nt(l,1-a),new Nt(h,1-u),new Nt(p,1-d),new Nt(m,1-g)]}};function Nx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vr=class i extends ma{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},qi=class i extends Be{constructor(t=[new Nt(0,-.5),new Nt(.5,0),new Nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new ot,f=new Nt,p=new ot,d=new ot,_=new ot,m=0,g=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,_.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),a.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,g=t[y+1].y-t[y].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),a.push(p.x,p.y,p.z),_.copy(d)}for(let y=0;y<=e;y++){let A=n+y*h*s,v=Math.sin(A),T=Math.cos(A);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*T,o.push(u.x,u.y,u.z),f.x=y/e,f.y=w/(t.length-1),l.push(f.x,f.y);let x=a[3*w+0]*v,M=a[3*w+1],Z=a[3*w+0]*T;c.push(x,M,Z)}}for(let y=0;y<e;y++)for(let A=0;A<t.length-1;A++){let v=A+y*t.length,T=v,w=v+t.length,x=v+t.length+1,M=v+1;r.push(T,w,M),r.push(x,M,w)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(l,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Sa=class i extends ma{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ke=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,p=[],d=[],_=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let A=0;A<c;A++){let v=A*u-r;d.push(v,-y,0),_.push(0,0,1),m.push(A/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let y=0;y<l;y++){let A=y+c*g,v=y+c*(g+1),T=y+1+c*(g+1),w=y+1+c*g;p.push(A,v,w),p.push(v,T,w)}this.setIndex(p),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ui=class i extends Be{constructor(t=new Me([new Nt(0,.5),new Nt(-.5,-.5),new Nt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;os.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let y=d[m];os.isClockWise(y)===!0&&(d[m]=y.reverse())}let _=os.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let y=d[m];p=p.concat(y)}for(let m=0,g=p.length;m<g;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=_.length;m<g;m++){let y=_[m],A=y[0]+u,v=y[1]+u,T=y[2]+u;n.push(A,v,T),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Ux(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Ux(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Se=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new ot,f=new ot,p=[],d=[],_=[],m=[];for(let g=0;g<=n;g++){let y=[],A=g/n,v=o+A*l,T=t*Math.cos(v),w=Math.sqrt(t*t-T*T),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let Z=M/e,b=s+Z*r;u.x=-w*Math.cos(b),u.y=T,u.z=w*Math.sin(b),d.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(Z+x,1-A),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<e;y++){let A=h[g][y+1],v=h[g][y],T=h[g+1][y],w=h[g+1][y+1];(g!==0||o>0)&&p.push(A,v,w),(g!==n-1||a<Math.PI)&&p.push(v,T,w)}this.setIndex(p),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(_,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ln=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new ot,p=new ot,d=new ot;for(let _=0;_<=n;_++){let m=o+_/n*l;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(y),p.y=(t+e*Math.cos(m))*Math.sin(y),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(y),f.y=t*Math.sin(y),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let g=(s+1)*_+m-1,y=(s+1)*(_-1)+m-1,A=(s+1)*(_-1)+m,v=(s+1)*_+m;a.push(g,y,v),a.push(y,A,v)}this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Pn=class i extends Be{constructor(t=new ya(new ot(-1,-1,0),new ot(-1,1,0),new ot(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new ot,a=new ot,c=new Nt,h=new ot,u=[],f=[],p=[],d=[];_(),this.setIndex(d),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(p,2));function _(){for(let A=0;A<e;A++)m(A);m(r===!1?e:0),y(),g()}function m(A){h=t.getPointAt(A/e,h);let v=o.normals[A],T=o.binormals[A];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,M=Math.sin(x),Z=-Math.cos(x);a.x=Z*v.x+M*T.x,a.y=Z*v.y+M*T.y,a.z=Z*v.z+M*T.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,u.push(l.x,l.y,l.z)}}function g(){for(let A=1;A<=e;A++)for(let v=1;v<=s;v++){let T=(s+1)*(A-1)+(v-1),w=(s+1)*A+(v-1),x=(s+1)*A+v,M=(s+1)*(A-1)+v;d.push(T,w,M),d.push(w,x,M)}}function y(){for(let A=0;A<=e;A++)for(let v=0;v<=s;v++)c.x=A/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new fc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xd(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ii(i){let t={};for(let e=0;e<i.length;e++){let n=Tr(i[e]);for(let s in n)t[s]=n[s]}return t}function Xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ox(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var zp={clone:Tr,merge:ii},Fx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bx=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fx,this.fragmentShader=Bx,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=Ox(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Nt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pc=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},le=class extends Xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new Nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Wi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mc=class extends Xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends Xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Kr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Du:r=t,l=2*e-n;break;case Nu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Du:o=t,a=2*n-e;break;case Nu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),_=d*d,m=_*d,g=-f*m+2*f*_-f*d,y=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*d+1,A=(-1-p)*m+(1.5+p)*_+.5*d,v=p*m-p*_;for(let T=0;T!==l;++T)r[T]=g*o[h+T]+y*o[c+T]+A*o[a+T]+v*o[u+T];return r}},_c=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},yc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vc=class extends Xs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),_=1-d;for(let m=0;m!==l;++m)r[m]=o[c+m]*_+o[a+m]*d;return r}let f=l*2,p=t-1;for(let d=0;d!==l;++d){let _=o[c+d],m=o[a+d],g=p*f+d*2,y=u[g],A=u[g+1],v=t*f+d*2,T=h[v],w=h[v+1],x=kx(n,e,y,T,s);r[d]=kp(x,_,A,w,m)}return r}};function kp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function zx(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function kx(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=kp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=zx(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Ri=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),kl(t.settings)&&(n.settings={inTangents:Kr(t.settings.inTangents,Array),outTangents:Kr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case Xl:e=this.InterpolantFactoryMethodSmooth;break;case Iu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return Xl;case this.InterpolantFactoryMethodBezier:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;kl(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;kl(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Te("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Te("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Ag(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Te("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let _=e[u+d];if(_!==e[f+d]||_!==e[p+d]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ri.prototype.ValueTypeName="";Ri.prototype.TimeBufferType=Float32Array;Ri.prototype.ValueBufferType=Float32Array;Ri.prototype.DefaultInterpolation=nc;var qs=class extends Ri{constructor(t,e,n){super(t,e,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=sa;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="color";var Mc=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="number";var Sc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)li.slerpFlat(r,0,o,c-l,o,c,a);return r}},wa=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends Ri{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=sa;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Ri{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="vector";var Yl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&($d(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!$d(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $d(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ec=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hp=new Ec,bo=class{constructor(t){this.manager=t!==void 0?t:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=new WeakMap,Tc=class extends bo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Yl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Jr.get(o);u===void 0&&(u=[],Jr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=oo("img");function a(){h(),e&&e(this);let u=Jr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Jr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Yl.remove(`image:${t}`);let f=Jr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}Jr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Yl.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Ea=class extends bo{constructor(t){super(t)}load(t,e,n,s){let r=new ei,o=new Tc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Mo=class extends An{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ta=class extends Mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cu=new Oe,Zd=new ot,jd=new ot,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Nt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new Nt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zd),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ro||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hl=new ot,Gl=new li,is=new ot,Ra=class extends An{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hl,Gl,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,is.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Hl,Gl,is),is.x===1&&is.y===1&&is.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,is.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hs=new ot,Kd=new Nt,Jd=new Nt,ti=class extends Ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,Kd,Jd),e.subVectors(Jd,Kd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zu=class extends Aa{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}},Ca=class extends Mo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pa=class extends Ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends Aa{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},So=class extends Mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(An.DEFAULT_UP),this.updateMatrix(),this.target=new An,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qr=-90,to=1,wo=class extends An{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(Qr,to,t,e);s.layers=this.layers,this.add(s);let r=new ti(Qr,to,t,e);r.layers=this.layers,this.add(r);let o=new ti(Qr,to,t,e);o.layers=this.layers,this.add(o);let l=new ti(Qr,to,t,e);l.layers=this.layers,this.add(l);let a=new ti(Qr,to,t,e);a.layers=this.layers,this.add(a);let c=new ti(Qr,to,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Di)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ac=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mf="\\[\\]\\.:\\/",Hx=new RegExp("["+Mf+"]","g"),Sf="[^"+Mf+"]",Gx="[^"+Mf.replace("\\.","")+"]",Vx=/((?:WC+[\/:])*)/.source.replace("WC",Sf),Wx=/(WCOD+)?/.source.replace("WCOD",Gx),Xx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sf),qx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sf),Yx=new RegExp("^"+Vx+Wx+Xx+qx+"$"),$x=["material","materials","bones","map"],Vl=["__proto__","constructor","prototype"],Hu=class{constructor(t,e,n){let s=n||mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},mn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hx,"")}static parseTrackName(t){let e=Yx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);$x.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vl.includes(n)||Vl.includes(e.objectIndex)||Vl.includes(s)||Vl.includes(r)){Te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=Hu;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lM=new Float32Array(1);var Qd=new Oe,Ia=class{constructor(t,e,n=0,s=1/0){this.ray=new Es(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(t,e=!0,n=[]){return Gu(t,this,n,e),n.sort(tp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gu(t[s],this,n,e);return n.sort(tp),n}};function tp(i,t){return i.distance-t.distance}function Gu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Gu(r[o],t,e,!0)}}var $s=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Ie(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Ie(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ep=new ot,Wl=new ot,eo=new ot,no=new ot,Pu=new ot,Zx=new ot,jx=new ot,La=class{constructor(t=new ot,e=new ot){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){ep.subVectors(t,this.start),Wl.subVectors(this.end,this.start);let n=Wl.dot(Wl);if(n===0)return 0;let r=Wl.dot(ep)/n;return e&&(r=Ie(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=Zx,n=jx){let s=10000000000000001e-32,r,o,l=this.start,a=t.start,c=this.end,h=t.end;eo.subVectors(c,l),no.subVectors(h,a),Pu.subVectors(l,a);let u=eo.dot(eo),f=no.dot(no),p=no.dot(Pu);if(u<=s&&f<=s)return e.copy(l),n.copy(a),e.distanceToSquared(n);if(u<=s)r=0,o=p/f,o=Ie(o,0,1);else{let d=eo.dot(Pu);if(f<=s)o=0,r=Ie(-d/u,0,1);else{let _=eo.dot(no),m=u*f-_*_;m!==0?r=Ie((_*p-d*f)/m,0,1):r=0,o=(_*r+p)/f,o<0?(o=0,r=Ie(-d/u,0,1)):o>1&&(o=1,r=Ie((_-d)/u,0,1))}}return e.copy(l).addScaledVector(eo,r),n.copy(a).addScaledVector(no,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Da=class extends Vi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function wf(i,t,e,n){let s=Kx(n);switch(e){case hf:return i*t;case Fc:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case Qs:return i*t*2/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case uf:return i*t*3/s.components*s.byteLength;case Zi:return i*t*4/s.components*s.byteLength;case kc:return i*t*4/s.components*s.byteLength;case Oa:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Hc:case Vc:return Math.max(i,8)*Math.max(t,8)/2;case Xc:case qc:case $c:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:case ka:case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uh:case fh:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ph:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kx(i){switch(i){case xi:case of:return{byteLength:1,components:1};case Ao:case af:case $i:return{byteLength:2,components:1};case Uc:case Oc:return{byteLength:2,components:4};case Yi:case Nc:case hi:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function cm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function n1(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let _=f[p],m=f[d];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,_=f.length;d<_;d++){let m=f[d];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var i1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,s1=`#ifdef USE_ALPHAHASH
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
#endif`,r1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,o1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,a1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,l1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,h1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,u1=`#ifdef USE_BATCHING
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
#endif`,f1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,d1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,p1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,m1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,g1=`#ifdef USE_IRIDESCENCE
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
#endif`,x1=`#ifdef USE_BUMPMAP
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
#endif`,_1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,v1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,b1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,M1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,S1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,w1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,E1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,T1=`#define PI 3.141592653589793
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
} // validated`,A1=`vec3 transformedNormal = objectNormal;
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
#endif`,R1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,C1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,P1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,I1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,L1="gl_FragColor = linearToOutputTexel( gl_FragColor );",D1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,N1=`#ifdef USE_ENVMAP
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
#endif`,U1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,O1=`#ifdef USE_ENVMAP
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
#endif`,F1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,B1=`#ifdef USE_ENVMAP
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
#endif`,z1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,k1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,H1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,G1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,V1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,W1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,X1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,$1=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Z1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,j1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,K1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Q1=`PhysicalMaterial material;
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
#endif`,t_=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,e_=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,n_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,s_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,r_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,a_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,c_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,h_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,u_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,f_=`#if defined( USE_POINTS_UV )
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
#endif`,d_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,p_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,m_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,g_=`#if defined( USE_MORPHCOLORS )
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
#endif`,x_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,__=`#ifdef USE_MORPHTARGETS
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
#endif`,y_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,v_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,b_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,M_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,E_=`#ifdef USE_NORMALMAP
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
#endif`,T_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,A_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,R_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,P_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,I_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,L_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,D_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,N_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,U_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,O_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,F_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,B_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,H_=`float getShadowMask() {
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
}`,G_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,V_=`#ifdef USE_SKINNING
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
#endif`,W_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,X_=`#ifdef USE_SKINNING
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
#endif`,q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Y_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Z_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,j_=`#ifdef USE_TRANSMISSION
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
#endif`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ny=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,iy=`uniform sampler2D t2D;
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
}`,sy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ry=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ay=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ly=`#include <common>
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
}`,cy=`#if DEPTH_PACKING == 3200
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
}`,hy=`#define DISTANCE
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
}`,uy=`#define DISTANCE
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
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,dy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`uniform float scale;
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
}`,my=`uniform vec3 diffuse;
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
}`,gy=`#include <common>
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
}`,xy=`uniform vec3 diffuse;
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
}`,_y=`#define LAMBERT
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
}`,yy=`#define LAMBERT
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
}`,vy=`#define MATCAP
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
}`,by=`#define MATCAP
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
}`,My=`#define NORMAL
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
}`,Sy=`#define NORMAL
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
}`,wy=`#define PHONG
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
}`,Ey=`#define PHONG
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
}`,Ty=`#define STANDARD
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
}`,Ay=`#define STANDARD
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
}`,Ry=`#define TOON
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
}`,Cy=`#define TOON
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
}`,Py=`uniform float size;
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
}`,Iy=`uniform vec3 diffuse;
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
}`,Ly=`#include <common>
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
}`,Dy=`uniform vec3 color;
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
}`,Ny=`uniform float rotation;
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
}`,Uy=`uniform vec3 diffuse;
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
}`,Pe={alphahash_fragment:i1,alphahash_pars_fragment:s1,alphamap_fragment:r1,alphamap_pars_fragment:o1,alphatest_fragment:a1,alphatest_pars_fragment:l1,aomap_fragment:c1,aomap_pars_fragment:h1,batching_pars_vertex:u1,batching_vertex:f1,begin_vertex:d1,beginnormal_vertex:p1,bsdfs:m1,iridescence_fragment:g1,bumpmap_pars_fragment:x1,clipping_planes_fragment:_1,clipping_planes_pars_fragment:y1,clipping_planes_pars_vertex:v1,clipping_planes_vertex:b1,color_fragment:M1,color_pars_fragment:S1,color_pars_vertex:w1,color_vertex:E1,common:T1,defaultnormal_vertex:A1,displacementmap_pars_vertex:R1,displacementmap_vertex:C1,emissivemap_fragment:P1,emissivemap_pars_fragment:I1,colorspace_fragment:L1,colorspace_pars_fragment:D1,envmap_fragment:N1,envmap_common_pars_fragment:U1,envmap_pars_fragment:O1,envmap_pars_vertex:F1,envmap_physical_pars_fragment:$1,envmap_vertex:B1,fog_vertex:z1,fog_pars_vertex:k1,fog_fragment:H1,fog_pars_fragment:G1,gradientmap_pars_fragment:V1,lightmap_pars_fragment:W1,lights_lambert_fragment:X1,lights_lambert_pars_fragment:q1,lights_pars_begin:Y1,lights_toon_fragment:Z1,lights_toon_pars_fragment:j1,lights_phong_fragment:K1,lights_phong_pars_fragment:J1,lights_physical_fragment:Q1,lights_physical_pars_fragment:t_,lights_fragment_begin:e_,lights_fragment_maps:n_,lights_fragment_end:i_,lightprobes_pars_fragment:s_,logdepthbuf_fragment:r_,logdepthbuf_pars_fragment:o_,logdepthbuf_pars_vertex:a_,logdepthbuf_vertex:l_,map_fragment:c_,map_pars_fragment:h_,map_particle_fragment:u_,map_particle_pars_fragment:f_,metalnessmap_fragment:d_,metalnessmap_pars_fragment:p_,morphinstance_vertex:m_,morphcolor_vertex:g_,morphnormal_vertex:x_,morphtarget_pars_vertex:__,morphtarget_vertex:y_,normal_fragment_begin:v_,normal_fragment_maps:b_,normal_pars_fragment:M_,normal_pars_vertex:S_,normal_vertex:w_,normalmap_pars_fragment:E_,clearcoat_normal_fragment_begin:T_,clearcoat_normal_fragment_maps:A_,clearcoat_pars_fragment:R_,iridescence_pars_fragment:C_,opaque_fragment:P_,packing:I_,premultiplied_alpha_fragment:L_,project_vertex:D_,dithering_fragment:N_,dithering_pars_fragment:U_,roughnessmap_fragment:O_,roughnessmap_pars_fragment:F_,shadowmap_pars_fragment:B_,shadowmap_pars_vertex:z_,shadowmap_vertex:k_,shadowmask_pars_fragment:H_,skinbase_vertex:G_,skinning_pars_vertex:V_,skinning_vertex:W_,skinnormal_vertex:X_,specularmap_fragment:q_,specularmap_pars_fragment:Y_,tonemapping_fragment:$_,tonemapping_pars_fragment:Z_,transmission_fragment:j_,transmission_pars_fragment:K_,uv_pars_fragment:J_,uv_pars_vertex:Q_,uv_vertex:ty,worldpos_vertex:ey,background_vert:ny,background_frag:iy,backgroundCube_vert:sy,backgroundCube_frag:ry,cube_vert:oy,cube_frag:ay,depth_vert:ly,depth_frag:cy,distance_vert:hy,distance_frag:uy,equirect_vert:fy,equirect_frag:dy,linedashed_vert:py,linedashed_frag:my,meshbasic_vert:gy,meshbasic_frag:xy,meshlambert_vert:_y,meshlambert_frag:yy,meshmatcap_vert:vy,meshmatcap_frag:by,meshnormal_vert:My,meshnormal_frag:Sy,meshphong_vert:wy,meshphong_frag:Ey,meshphysical_vert:Ty,meshphysical_frag:Ay,meshtoon_vert:Ry,meshtoon_frag:Cy,points_vert:Py,points_frag:Iy,shadow_vert:Ly,shadow_frag:Dy,sprite_vert:Ny,sprite_frag:Uy},Xa=class extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new De(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:Mr});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),l=e.minFilter;return e.minFilter===wr&&(e.minFilter=bn),new wo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wo(1,10,null),this._boxMesh=new Ge(new De(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ps||t.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mh(i,t,e){return new Xa(i,{minFilter:wr,generateMipmaps:t,type:$i,colorSpace:ra,depthBuffer:e})}function Co(i,t,e){return new gi({name:i,uniforms:t,vertexShader:Pe.cube_vert,fragmentShader:e,side:Yn,blending:Mr,depthTest:!1,depthWrite:!1})}function Gp(i){return Co(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Vp(i){return Co(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Oy=256,Wp=256,Fy=512,Af=class{constructor(t){this._cubeMapGenerator=new bh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ga(6/r),16),Oy),l=Math.min(2*o,Wp),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Mh(o,!1,!1),n.texture.minFilter=bn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=By());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ps||t.mapping===Js?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ga(s),Wp),Fy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function By(){return Co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ce={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},ds={basic:{uniforms:ii([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Pe.meshbasic_vert,fragmentShader:Pe.meshbasic_frag},lambert:{uniforms:ii([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Pe.meshlambert_vert,fragmentShader:Pe.meshlambert_frag},phong:{uniforms:ii([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphong_vert,fragmentShader:Pe.meshphong_frag},standard:{uniforms:ii([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag},toon:{uniforms:ii([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new oe(0)}}]),vertexShader:Pe.meshtoon_vert,fragmentShader:Pe.meshtoon_frag},matcap:{uniforms:ii([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Pe.meshmatcap_vert,fragmentShader:Pe.meshmatcap_frag},points:{uniforms:ii([ce.points,ce.fog]),vertexShader:Pe.points_vert,fragmentShader:Pe.points_frag},dashed:{uniforms:ii([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pe.linedashed_vert,fragmentShader:Pe.linedashed_frag},depth:{uniforms:ii([ce.common,ce.displacementmap]),vertexShader:Pe.depth_vert,fragmentShader:Pe.depth_frag},normal:{uniforms:ii([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Pe.meshnormal_vert,fragmentShader:Pe.meshnormal_frag},sprite:{uniforms:ii([ce.sprite,ce.fog]),vertexShader:Pe.sprite_vert,fragmentShader:Pe.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pe.background_vert,fragmentShader:Pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:Pe.backgroundCube_vert,fragmentShader:Pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pe.cube_vert,fragmentShader:Pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pe.equirect_vert,fragmentShader:Pe.equirect_frag},distance:{uniforms:ii([ce.common,ce.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pe.distance_vert,fragmentShader:Pe.distance_frag},shadow:{uniforms:ii([ce.lights,ce.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Pe.shadow_vert,fragmentShader:Pe.shadow_frag}};ds.physical={uniforms:ii([ds.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:Pe.meshphysical_vert,fragmentShader:Pe.meshphysical_frag};var yh={r:0,b:0,g:0},zy=new Oe,hm=new Ne;hm.set(-1,0,0,0,1,0,0,0,1);function ky(i,t,e,n,s,r){let o=new oe(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,p=new WeakMap,d=null;function _(T){let w=T.isScene===!0?T.background:null;if(w&&w.isTexture){let x=w.mapping;(x===Ps||x===Js||x===Na||x===Ua)&&T.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=m(T):w=t.get(w)}return w}function m(T){let w=T.background,x=p.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(T,x));let M=T.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==M){let Z=w.image;if(!(Z&&(w.isCubeTexture===!0?Z.length===6&&Z.includes(void 0)===!1:Z.height>0)))return null;d===null&&(d=new Af(i)),x.renderTarget=d.fromTexture(w,M,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(T){let w=!1,x=_(T);x===null?A(o,l):x&&x.isColor&&(A(x,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,w){let x=_(w);x&&x.isCubeTexture?(c===void 0&&(c=new Ge(new De(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Tr(ds.backgroundCube.uniforms),vertexShader:ds.backgroundCube.vertexShader,fragmentShader:ds.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,Z,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zy.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(hm),c.material.toneMapped=Xe.getTransfer(x.colorSpace)!==en,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new Ge(new ke(2,2),new gi({name:"BackgroundMaterial",uniforms:Tr(ds.background.uniforms),vertexShader:ds.background.vertexShader,fragmentShader:ds.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,a.material.toneMapped=Xe.getTransfer(x.colorSpace)!==en,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),a.layers.enableAll(),T.unshift(a,a.geometry,a.material,0,0,null))}function A(T,w){T.getRGB(yh,bf(i)),e.buffers.color.setClear(yh.r,yh.g,yh.b,w,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(T,w=1){o.set(T),l=w,A(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,A(o,l)},render:g,addToRenderList:y,dispose:v}}function Hy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(P,k,N,U,C){let R=!1,L=u(P,U,N,k);r!==L&&(r=L,c(r.object)),R=p(P,U,N,C),R&&d(P,U,N,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(R||o)&&(o=!1,v(P,k,N,U),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function a(){return i.createVertexArray()}function c(P){return i.bindVertexArray(P)}function h(P){return i.deleteVertexArray(P)}function u(P,k,N,U){let C=U.wireframe===!0,R=n[k.id];R===void 0&&(R={},n[k.id]=R);let L=P.isInstancedMesh===!0?P.id:0,D=R[L];D===void 0&&(D={},R[L]=D);let E=D[N.id];E===void 0&&(E={},D[N.id]=E);let B=E[C];return B===void 0&&(B=f(a()),E[C]=B),B}function f(P){let k=[],N=[],U=[];for(let C=0;C<e;C++)k[C]=0,N[C]=0,U[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:U,object:P,attributes:{},index:null}}function p(P,k,N,U){let C=r.attributes,R=k.attributes,L=0,D=N.getAttributes();for(let E in D)if(D[E].location>=0){let q=C[E],F=R[E];if(F===void 0&&(E==="instanceMatrix"&&P.instanceMatrix&&(F=P.instanceMatrix),E==="instanceColor"&&P.instanceColor&&(F=P.instanceColor)),q===void 0||q.attribute!==F||F&&q.data!==F.data)return!0;L++}return r.attributesNum!==L||r.index!==U}function d(P,k,N,U){let C={},R=k.attributes,L=0,D=N.getAttributes();for(let E in D)if(D[E].location>=0){let q=R[E];q===void 0&&(E==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),E==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));let F={};F.attribute=q,q&&q.data&&(F.data=q.data),C[E]=F,L++}r.attributes=C,r.attributesNum=L,r.index=U}function _(){let P=r.newAttributes;for(let k=0,N=P.length;k<N;k++)P[k]=0}function m(P){g(P,0)}function g(P,k){let N=r.newAttributes,U=r.enabledAttributes,C=r.attributeDivisors;N[P]=1,U[P]===0&&(i.enableVertexAttribArray(P),U[P]=1),C[P]!==k&&(i.vertexAttribDivisor(P,k),C[P]=k)}function y(){let P=r.newAttributes,k=r.enabledAttributes;for(let N=0,U=k.length;N<U;N++)k[N]!==P[N]&&(i.disableVertexAttribArray(N),k[N]=0)}function A(P,k,N,U,C,R,L){L===!0?i.vertexAttribIPointer(P,k,N,C,R):i.vertexAttribPointer(P,k,N,U,C,R)}function v(P,k,N,U){_();let C=U.attributes,R=N.getAttributes(),L=k.defaultAttributeValues;for(let D in R){let E=R[D];if(E.location>=0){let B=C[D];if(B===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(B=P.instanceColor)),B!==void 0){let q=B.normalized,F=B.itemSize,Y=t.get(B);if(Y===void 0)continue;let z=Y.buffer,$=Y.type,V=Y.bytesPerElement,J=$===i.INT||$===i.UNSIGNED_INT||B.gpuType===Nc;if(B.isInterleavedBufferAttribute){let st=B.data,ut=st.isInterleavedBuffer===!0?st.stride:st.itemSize,gt=B.offset;if(st.isInstancedInterleavedBuffer||st.isInstancedBufferAttribute){for(let pt=0;pt<E.locationSize;pt++)g(E.location+pt,st.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let pt=0;pt<E.locationSize;pt++)m(E.location+pt);i.bindBuffer(i.ARRAY_BUFFER,z);for(let pt=0;pt<E.locationSize;pt++)A(E.location+pt,F/E.locationSize,$,q,ut*V,(gt+F/E.locationSize*pt)*V,J)}else{if(B.isInstancedBufferAttribute){for(let st=0;st<E.locationSize;st++)g(E.location+st,B.meshPerAttribute);P.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let st=0;st<E.locationSize;st++)m(E.location+st);i.bindBuffer(i.ARRAY_BUFFER,z);for(let st=0;st<E.locationSize;st++)A(E.location+st,F/E.locationSize,$,q,F*V,F/E.locationSize*st*V,J)}}else if(L!==void 0){let q=L[D];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(E.location,q);break;case 3:i.vertexAttrib3fv(E.location,q);break;case 4:i.vertexAttrib4fv(E.location,q);break;default:i.vertexAttrib1fv(E.location,q)}}}}y()}function T(){Z();for(let P in n){let k=n[P];for(let N in k){let U=k[N];for(let C in U){let R=U[C];for(let L in R)h(R[L].object),delete R[L];delete U[C]}}delete n[P]}}function w(P){if(n[P.id]===void 0)return;let k=n[P.id];for(let N in k){let U=k[N];for(let C in U){let R=U[C];for(let L in R)h(R[L].object),delete R[L];delete U[C]}}delete n[P.id]}function x(P){for(let k in n){let N=n[k];for(let U in N){let C=N[U];if(C[P.id]===void 0)continue;let R=C[P.id];for(let L in R)h(R[L].object),delete R[L];delete C[P.id]}}}function M(P){for(let k in n){let N=n[k],U=P.isInstancedMesh===!0?P.id:0,C=N[U];if(C!==void 0){for(let R in C){let L=C[R];for(let D in L)h(L[D].object),delete L[D];delete C[R]}delete N[U],Object.keys(N).length===0&&delete n[k]}}}function Z(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Z,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Gy(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Vy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==Zi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===$i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xi&&x!==hi&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:y,maxVaryings:A,maxFragmentUniforms:v,maxSamples:T,samples:w}}function Wy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Xn,l=new Ne,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,A=y*4,v=g.clippingState||null;a.value=v,v=h(d,f,A,p);for(let T=0;T!==A;++T)v[T]=e[T];g.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=a.value,d!==!0||m===null){let g=p+_*4,y=f.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<g)&&(m=new Float32Array(g));for(let A=0,v=p;A!==_;++A,v+=4)o.copy(u[A]).applyMatrix4(y,l),o.normal.toArray(m,v),m[v+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var Xp=256,Xy=3,qy=20,um=256,fm=16,Yy=3,$y=new ot,Zy=new oe,Sh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=$y}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,d=a.autoClearStencil,_=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,_===null&&(t.background=a.getClearColor(Zy));let m=new wo(n,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=d,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xp,Ga(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===Js?this._setSize(t.image.length===0?Xp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mh(t,!1,!1),n=Math.log2(t)-Xy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=jy(),this._integrationMaterial=Ky());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fm);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-Yy)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(um*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Jy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function jy(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${um}u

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
	`)}function Ky(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fm}},`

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
	`)}function Jy(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${qy}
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
	`)}function Qy(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Na||p===Ua)if(t.has(f)){let d=t.get(f).texture;return l(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let _=new Xa(d.height);return _.fromEquirectangularTexture(i,f),t.set(f,_),f.addEventListener("dispose",c),l(_.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Na||p===Ua,_=p===Ps||p===Js;if(d||_){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Sh(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let y=f.image;return d&&y&&y.height>0||_&&y&&a(y)?(n===null&&(n=new Sh(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,p){return p===Na?f.mapping=Ps:p===Ua&&(f.mapping=Js),f}function a(f){let p=0,d=6;for(let _=0;_<d;_++)f[_]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function tv(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&rs("WebGLRenderer: "+n+" extension not supported."),s}}}function ev(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function l(d){a(d.target)}function a(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",l),delete s[d.id],o.unregister(d);let _=r.get(d);_&&(t.remove(_),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(d){let _=d.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function u(d){let _=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,A=m.count>=65535?po:fo,v=new A(Math.ceil(y/3)*6,1),T=v.array;if(_!==null){let x=_.array;g=_.version;for(let M=0,Z=0;M<y;M+=3){let b=x[M+0],P=x[M+1],k=x[M+2];T[Z++]=b,T[Z++]=P,T[Z++]=P,T[Z++]=k,T[Z++]=k,T[Z++]=b}}else{g=m.version;for(let x=0,M=0;x<y;x+=3){let Z=x+0,b=x+1,P=x+2;T[M++]=Z,T[M++]=b,T[M++]=b,T[M++]=P,T[M++]=P,T[M++]=Z}}v.version=g;let w=r.get(d);w&&t.remove(w),r.set(d,v)}function f(d){let _=r.get(d);if(_){let m=d.index;m!==null&&_.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let _=s[d].deref();_!==void 0&&a(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function nv(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let _=0;for(let m=0;m<p;m++)_+=f[m];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function iv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function sv(i,t,e){let n=new WeakMap,s=new Ke;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let Z=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",Z)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],A=0;p===!0&&(A=1),d===!0&&(A=2),_===!0&&(A=3);let v=l.attributes.position.count*A,T=1;v>t.maxTextureSize&&(T=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*T*4*u),x=new la(w,v,T,u);x.type=hi,x.needsUpdate=!0;let M=A*4;for(let b=0;b<u;b++){let P=m[b],k=g[b],N=y[b],U=v*T*4*b;for(let C=0;C<P.count;C++){let R=C*M;p===!0&&(s.fromBufferAttribute(P,C),w[U+R+0]=s.x,w[U+R+1]=s.y,w[U+R+2]=s.z,w[U+R+3]=0),d===!0&&(s.fromBufferAttribute(k,C),w[U+R+4]=s.x,w[U+R+5]=s.y,w[U+R+6]=s.z,w[U+R+7]=0),_===!0&&(s.fromBufferAttribute(N,C),w[U+R+8]=s.x,w[U+R+9]=s.y,w[U+R+10]=s.z,w[U+R+11]=N.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Nt(v,T)},n.set(l,f),l.addEventListener("dispose",Z)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<c.length;_++)p+=c[_];let d=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",d),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function rv(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var ov={[ju]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[Qu]:"ACES_FILMIC_TONE_MAPPING",[ef]:"AGX_TONE_MAPPING",[nf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};function av(i,t,e,n,s,r){let o=new Ei(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Be;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let u=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ge(h,u),p=new Pa(-1,1,1,-1,0,1),d=null,_=null,m=!1,g,y=null,A=[],v=!1,T=performance.now();this.setSize=function(w,x){o.setSize(w,x),l!==null&&l.setSize(w,x),a!==null&&a.setSize(w,x);for(let M=0;M<A.length;M++){let Z=A[M];Z.setSize&&Z.setSize(w,x)}},this.setEffects=function(w){A=w,v=A.length>0&&A[0].isRenderPass===!0;let x=o.width,M=o.height;A.length>0&&l===null&&(l=new Ei(x,M,{type:$i,depthBuffer:!1,stencilBuffer:!1}),a=new Ei(x,M,{type:$i,depthBuffer:!1,stencilBuffer:!1}));let Z=s===!0&&A.some(b=>b.needsDepthTexture===!0);Z!==(o.depthTexture!==null)&&(Z===!0&&c===null&&(c=new Ts(x,M),r===!0&&(c.format=us,c.type=Er)),o.dispose(),o.depthTexture=Z?c:null,o.resolveDepthBuffer=Z,o.storeMultisampledDepthBuffer=Z);for(let b=0;b<A.length;b++){let P=A[b];P.setSize&&P.setSize(x,M),Z&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(c)}},this.begin=function(w,x){if(m||w.toneMapping===hs&&A.length===0)return!1;if(y=x,x!==null){let M=x.width,Z=x.height;(o.width!==M||o.height!==Z)&&this.setSize(M,Z)}return v===!1&&w.setRenderTarget(o),g=w.toneMapping,w.toneMapping=hs,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=g,m=!0;let x=performance.now(),M=(x-T)/1e3;T=x;let Z=o,b=l;for(let P=0;P<A.length;P++){let k=A[P];k.enabled!==!1&&(k.render(w,b,Z,M),k.needsSwap!==!1&&(Z=b,b=b===l?a:l))}if(d!==w.outputColorSpace||_!==w.toneMapping){d=w.outputColorSpace,_=w.toneMapping,u.defines={},Xe.getTransfer(d)===en&&(u.defines.SRGB_TRANSFER="");let P=ov[_];P&&(u.defines[P]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=Z.texture,w.setRenderTarget(y),w.render(f,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var dm=new ei,pm=new Ts(1,1),mm=new da(1),gm=new la,xm=new rc,_m=new fa,qp=[],Yp=[],$p=new Float32Array(16),Zp=new Float32Array(9),jp=new Float32Array(4);function Po(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qp[s];if(r===void 0&&(r=new Float32Array(s),qp[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function On(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eh(i,t){let e=Yp[t];e===void 0&&(e=new Int32Array(t),Yp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2fv(this.addr,t),On(e,t)}}function hv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Un(e,t))return;i.uniform3fv(this.addr,t),On(e,t)}}function uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4fv(this.addr,t),On(e,t)}}function fv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),On(e,t)}else{if(Un(e,n))return;jp.set(n),i.uniformMatrix2fv(this.addr,!1,jp),On(e,n)}}function dv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),On(e,t)}else{if(Un(e,n))return;Zp.set(n),i.uniformMatrix3fv(this.addr,!1,Zp),On(e,n)}}function pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),On(e,t)}else{if(Un(e,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),On(e,n)}}function mv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2iv(this.addr,t),On(e,t)}}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;i.uniform3iv(this.addr,t),On(e,t)}}function _v(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4iv(this.addr,t),On(e,t)}}function yv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Un(e,t))return;i.uniform2uiv(this.addr,t),On(e,t)}}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Un(e,t))return;i.uniform3uiv(this.addr,t),On(e,t)}}function Mv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Un(e,t))return;i.uniform4uiv(this.addr,t),On(e,t)}}function Th(i){return i.version===0&&(i.compareFunction=pf,i.needsUpdate=!0),i}function Sv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Th(pm):r=dm,e.setTexture2D(t||r,s)}function wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xm,s)}function Ev(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Th(mm):r=_m,e.setTextureCube(t||r,s)}function Tv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gm,s)}function Av(i){switch(i){case 5126:return lv;case 35664:return cv;case 35665:return hv;case 35666:return uv;case 35674:return fv;case 35675:return dv;case 35676:return pv;case 5124:case 35670:return mv;case 35667:case 35671:return gv;case 35668:case 35672:return xv;case 35669:case 35673:return _v;case 5125:return yv;case 36294:return vv;case 36295:return bv;case 36296:return Mv;case 35678:case 36198:case 36298:case 36306:case 35682:return Sv;case 35679:case 36299:case 36307:return wv;case 35680:case 36300:case 36308:case 36293:return Ev;case 36289:case 36303:case 36311:case 36292:return Tv}}function Rv(i,t){i.uniform1fv(this.addr,t)}function Cv(i,t){let e=Po(t,this.size,2);i.uniform2fv(this.addr,e)}function Pv(i,t){let e=Po(t,this.size,3);i.uniform3fv(this.addr,e)}function Iv(i,t){let e=Po(t,this.size,4);i.uniform4fv(this.addr,e)}function Lv(i,t){let e=Po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dv(i,t){let e=Po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nv(i,t){let e=Po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Uv(i,t){i.uniform1iv(this.addr,t)}function Ov(i,t){i.uniform2iv(this.addr,t)}function Fv(i,t){i.uniform3iv(this.addr,t)}function Bv(i,t){i.uniform4iv(this.addr,t)}function zv(i,t){i.uniform1uiv(this.addr,t)}function kv(i,t){i.uniform2uiv(this.addr,t)}function Hv(i,t){i.uniform3uiv(this.addr,t)}function Gv(i,t){i.uniform4uiv(this.addr,t)}function Vv(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Th(pm):o=dm;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function Wv(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||xm,r[o])}function Xv(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Th(mm):o=_m;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function qv(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Un(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gm,r[o])}function Yv(i){switch(i){case 5126:return Rv;case 35664:return Cv;case 35665:return Pv;case 35666:return Iv;case 35674:return Lv;case 35675:return Dv;case 35676:return Nv;case 5124:case 35670:return Uv;case 35667:case 35671:return Ov;case 35668:case 35672:return Fv;case 35669:case 35673:return Bv;case 5125:return zv;case 36294:return kv;case 36295:return Hv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Vv;case 35679:case 36299:case 36307:return Wv;case 35680:case 36300:case 36308:case 36293:return Xv;case 36289:case 36303:case 36311:case 36292:return qv}}var Rf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Av(e.type)}},Cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Yv(e.type)}},Pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ef=/(\w+)(\])?(\[|\.)?/g;function Kp(i,t){i.seq.push(t),i.map[t.id]=t}function $v(i,t,e){let n=i.name,s=n.length;for(Ef.lastIndex=0;;){let r=Ef.exec(n),o=Ef.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Kp(e,c===void 0?new Rf(l,i,t):new Cf(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Pf(l),Kp(e,u)),e=u}}}var Ro=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);$v(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Jp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zv=37297,jv=0;function Kv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Qp=new Ne;function Jv(i){Xe._getMatrix(Qp,Xe.workingColorSpace,i);let t=`mat3( ${Qp.elements.map(e=>e.toFixed(4))} )`;switch(Xe.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Kv(i.getShaderSource(t),l)}else return r}function Qv(i,t){let e=Jv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var t2={[ju]:"Linear",[Ku]:"Reinhard",[Ju]:"Cineon",[Qu]:"ACESFilmic",[ef]:"AgX",[nf]:"Neutral",[tf]:"Custom"};function e2(i,t){let e=t2[t];return e===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vh=new ot;function n2(){Xe.getLuminanceCoefficients(vh);let i=vh.x.toFixed(4),t=vh.y.toFixed(4),e=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i2(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function s2(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function r2(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Wa(i){return i!==""}function em(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function nm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var o2=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(i){return i.replace(o2,a2)}function a2(i,t){let e=Pe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return If(e)}var l2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function im(i){return i.replace(l2,c2)}function c2(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sm(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var h2={[br]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function u2(i){return h2[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var f2={[Js]:"ENVMAP_MODE_REFRACTION"};function d2(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":f2[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var p2={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[yp]:"ENVMAP_BLENDING_ADD"};function m2(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":p2[i.combine]||"ENVMAP_BLENDING_NONE"}function g2(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=u2(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=d2(e),u=m2(e),f=i2(e),p=s2(r),d=s.createProgram(),_,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wa).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(_=[sm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[sm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hs?"#define TONE_MAPPING":"",e.toneMapping!==hs?Pe.tonemapping_pars_fragment:"",e.toneMapping!==hs?e2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pe.colorspace_pars_fragment,Qv("linearToOutputTexel",e.outputColorSpace),n2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),o=If(o),o=em(o,e),o=nm(o,e),l=If(l),l=em(l,e),l=nm(l,e),o=im(o),l=im(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+_+o,A=g+m+l,v=Jp(s,s.VERTEX_SHADER,y),T=Jp(s,s.FRAGMENT_SHADER,A);s.attachShader(d,v),s.attachShader(d,T),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function w(b){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(d)||"",k=s.getShaderInfoLog(v)||"",N=s.getShaderInfoLog(T)||"",U=P.trim(),C=k.trim(),R=N.trim(),L=!0,D=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,T);else{let E=tm(s,v,"vertex"),B=tm(s,T,"fragment");Te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+U+`
`+E+`
`+B)}else U!==""?Ae("WebGLProgram: Program Info Log:",U):(C===""||R==="")&&(D=!1);D&&(b.diagnostics={runnable:L,programLog:U,vertexShader:{log:C,prefix:_},fragmentShader:{log:R,prefix:m}})}s.deleteShader(v),s.deleteShader(T),x=new Ro(s,d),M=r2(s,d)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let Z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Z===!1&&(Z=s.getProgramParameter(d,Zv)),Z},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=jv++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=T,this}var x2=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Df(t),e.set(t,n)),n}},Df=class{constructor(t){this.id=x2++,this.code=t,this.usedTimes=0}};function _2(i){return i===Qs||i===ka||i===Ha}function y2(i,t,e,n,s,r){let o=new ho,l=new Lf,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return a.add(x),x===0?"uv":`uv${x}`}function d(x,M,Z,b,P,k){let N=b.fog,U=P.geometry,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,R=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=t.get(x.envMap||C,R),D=f[x.type],E=n.precision;x.precision!==null&&(E=n.getMaxPrecision(x.precision),E!==x.precision&&Ae("WebGLProgram.getParameters:",x.precision,"not supported, using",E,"instead."));let B=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,q=B!==void 0?B.length:0,F=0;U.morphAttributes.position!==void 0&&(F=1),U.morphAttributes.normal!==void 0&&(F=2),U.morphAttributes.color!==void 0&&(F=3);let Y,z,$,V;if(D){let Wt=ds[D];Y=Wt.vertexShader,z=Wt.fragmentShader}else{Y=x.vertexShader,z=x.fragmentShader;let Wt=l.getVertexShaderStage(x),$t=l.getFragmentShaderStage(x);l.update(x,Wt,$t),$=Wt.id,V=$t.id}let J=i.getRenderTarget(),st=i.state.buffers.depth.getReversed(),ut=P.isInstancedMesh===!0,gt=P.isBatchedMesh===!0,pt=!!x.map,Mt=!!x.matcap,ht=!!L,W=ht&&L.isPMREMTexture===!0,G=!!x.aoMap,O=!!x.lightMap,H=!!x.bumpMap&&x.wireframe===!1,nt=!!x.normalMap,it=!!x.displacementMap,et=!!x.emissiveMap,mt=!!x.metalnessMap,Et=!!x.roughnessMap,dt=x.anisotropy>0,K=x.clearcoat>0,Yt=x.diffuseRoughness>0,kt=x.dispersion>0,Vt=x.retroreflectivity>0,Ht=x.iridescence>0,Zt=x.sheen>0,Kt=x.transmission>0,se=dt&&!!x.anisotropyMap,I=K&&!!x.clearcoatMap,S=K&&!!x.clearcoatNormalMap,lt=K&&!!x.clearcoatRoughnessMap,tt=Yt&&!!x.diffuseRoughnessMap,j=Ht&&!!x.iridescenceMap,ct=Ht&&!!x.iridescenceThicknessMap,_t=Zt&&!!x.sheenColorMap,at=Zt&&!!x.sheenRoughnessMap,ft=!!x.specularMap,Tt=!!x.specularColorMap,Bt=!!x.specularIntensityMap,rt=Kt&&!!x.transmissionMap,yt=Kt&&!!x.thicknessMap,vt=!!x.gradientMap,Ft=!!x.alphaMap,Ut=x.alphaTest>0,Jt=!!x.alphaHash,te=!!x.extensions,Ot=hs;x.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(Ot=i.toneMapping);let Pt=W?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Dt={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:Y,fragmentShader:z,defines:x.defines,customVertexShaderID:$,customFragmentShaderID:V,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:E,batching:gt,batchingColor:gt&&P._colorsTexture!==null,instancing:ut,instancingColor:ut&&P.instanceColor!==null,instancingMorph:ut&&P.morphTexture!==null,outputColorSpace:J===null?i.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:Mt,envMap:ht,envMapMode:ht&&L.mapping,envMapPMREM:W,envMapMaxLod:W?Pt.length-1:null,envMapSize:W?Pt[0].width:null,aoMap:G,lightMap:O,bumpMap:H,normalMap:nt,displacementMap:it,emissiveMap:et,normalMapObjectSpace:nt&&x.normalMapType===Mp,normalMapTangentSpace:nt&&x.normalMapType===xh,packedNormalMap:nt&&x.normalMapType===xh&&_2(x.normalMap.format),metalnessMap:mt,roughnessMap:Et,anisotropy:dt,anisotropyMap:se,clearcoat:K,clearcoatMap:I,clearcoatNormalMap:S,clearcoatRoughnessMap:lt,diffuseRoughness:Yt,diffuseRoughnessMap:tt,dispersion:kt,retroreflection:Vt,iridescence:Ht,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:Zt,sheenColorMap:_t,sheenRoughnessMap:at,specularMap:ft,specularColorMap:Tt,specularIntensityMap:Bt,transmission:Kt,transmissionMap:rt,thicknessMap:yt,gradientMap:vt,opaque:x.transparent===!1&&x.blending===To&&x.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Ut,alphaHash:Jt,combine:x.combine,mapUv:pt&&p(x.map.channel),aoMapUv:G&&p(x.aoMap.channel),lightMapUv:O&&p(x.lightMap.channel),bumpMapUv:H&&p(x.bumpMap.channel),normalMapUv:nt&&p(x.normalMap.channel),displacementMapUv:it&&p(x.displacementMap.channel),emissiveMapUv:et&&p(x.emissiveMap.channel),metalnessMapUv:mt&&p(x.metalnessMap.channel),roughnessMapUv:Et&&p(x.roughnessMap.channel),anisotropyMapUv:se&&p(x.anisotropyMap.channel),clearcoatMapUv:I&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:lt&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:_t&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:at&&p(x.sheenRoughnessMap.channel),specularMapUv:ft&&p(x.specularMap.channel),specularColorMapUv:Tt&&p(x.specularColorMap.channel),specularIntensityMapUv:Bt&&p(x.specularIntensityMap.channel),transmissionMapUv:rt&&p(x.transmissionMap.channel),thicknessMapUv:yt&&p(x.thicknessMap.channel),alphaMapUv:Ft&&p(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(nt||dt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!U.attributes.uv&&(pt||Ft),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&nt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:st,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:F,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Wt=>Wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&Z.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ot,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&Xe.getTransfer(x.map.colorSpace)===en,decodeVideoTextureEmissive:et&&x.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(x.emissiveMap.colorSpace)===en,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===Yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Dt.vertexUv1s=a.has(1),Dt.vertexUv2s=a.has(2),Dt.vertexUv3s=a.has(3),a.clear(),Dt}function _(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let Z in x.defines)M.push(Z),M.push(x.defines[Z]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let M=f[x.type],Z;if(M){let b=ds[M];Z=zp.clone(b.uniforms)}else Z=x.uniforms;return Z}function A(x,M){let Z=h.get(M);return Z!==void 0?++Z.usedTimes:(Z=new g2(i,M,x,s),c.push(Z),h.set(M,Z)),Z}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function T(x){l.remove(x)}function w(){l.dispose()}return{getParameters:d,getProgramCacheKey:_,getUniforms:y,acquireProgram:A,releaseProgram:v,releaseShaderCache:T,programs:c,dispose:w}}function v2(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function b2(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function rm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function om(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,d,_,m,g){let y=i[t];return y===void 0?(y={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:g},i[t]=y):(y.id=f.id,y.object=f,y.geometry=p,y.material=d,y.materialVariant=o(f),y.groupOrder=_,y.renderOrder=f.renderOrder,y.z=m,y.group=g),t++,y}function a(f,p,d,_,m,g,y){y.reversedDepth===!0&&(m=-m);let A=l(f,p,d,_,m,g);d.transmission>0?n.push(A):d.transparent===!0?s.push(A):e.push(A)}function c(f,p,d,_,m,g){let y=l(f,p,d,_,m,g);d.transmission>0?n.unshift(y):d.transparent===!0?s.unshift(y):e.unshift(y)}function h(f,p){e.length>1&&e.sort(f||b2),n.length>1&&n.sort(p||rm),s.length>1&&s.sort(p||rm)}function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function M2(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new om,i.set(n,[o])):s>=r.length?(o=new om,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function S2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ot,color:new oe};break;case"SpotLight":e={position:new ot,direction:new ot,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return i[t.id]=e,e}}}function w2(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var E2=0;function T2(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function A2(i){let t=new S2,e=w2(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ot,r=new Oe,o=new Oe;function l(c){let h=0,u=0,f=0,p=0,d=0,_=0,m=0,g=0,y=0,A=0,v=0,T=0,w=0,x=0,M=0,Z=0;c.sort(T2);for(let P=0,k=c.length;P<k;P++){let N=c[P],U=N.color,C=N.intensity,R=N.distance,L=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Qs?L=N.shadow.map.texture:L=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*C,u+=U.g*C,f+=U.b*C;else if(N.isSunLight){let D=t.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let E=N.shadow,B=e.get(N);B.shadowIntensity=E.intensity,B.shadowBias=E.bias,B.shadowNormalBias=E.normalBias,B.shadowRadius=E.radius,B.shadowMapSize.copy(E.mapSize).multiply(E.getFrameExtents()),n.sunShadow[d]=B,n.sunShadowMap[d]=L;let q=E.getViewportCount();for(let F=0;F<q;F++)n.sunShadowMatrix[_+F]=E.getMatrix(F),n.sunShadowCascade[_+F]=E._cascadeData[F];_+=q,d++}n.sun[p]=D,p++}else if(N.isDirectionalLight){let D=t.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let E=N.shadow,B=e.get(N);B.shadowIntensity=E.intensity,B.shadowBias=E.bias,B.shadowNormalBias=E.normalBias,B.shadowRadius=E.radius,B.shadowMapSize=E.mapSize,n.directionalShadow[m]=B,n.directionalShadowMap[m]=L,n.directionalShadowMatrix[m]=N.shadow.matrix,T++}n.directional[m]=D,m++}else if(N.isSpotLight){let D=t.get(N);D.position.setFromMatrixPosition(N.matrixWorld),D.color.copy(U).multiplyScalar(C),D.distance=R,D.coneCos=Math.cos(N.angle),D.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),D.decay=N.decay,n.spot[y]=D;let E=N.shadow;if(N.map&&(n.spotLightMap[M]=N.map,M++,E.updateMatrices(N),N.castShadow&&Z++),n.spotLightMatrix[y]=E.matrix,N.castShadow){let B=e.get(N);B.shadowIntensity=E.intensity,B.shadowBias=E.bias,B.shadowNormalBias=E.normalBias,B.shadowRadius=E.radius,B.shadowMapSize=E.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=L,x++}y++}else if(N.isRectAreaLight){let D=t.get(N);D.color.copy(U).multiplyScalar(C),D.halfWidth.set(N.width*.5,0,0),D.halfHeight.set(0,N.height*.5,0),n.rectArea[A]=D,A++}else if(N.isPointLight){let D=t.get(N);if(D.color.copy(N.color).multiplyScalar(N.intensity),D.distance=N.distance,D.decay=N.decay,N.castShadow){let E=N.shadow,B=e.get(N);B.shadowIntensity=E.intensity,B.shadowBias=E.bias,B.shadowNormalBias=E.normalBias,B.shadowRadius=E.radius,B.shadowMapSize=E.mapSize,B.shadowCameraNear=E.camera.near,B.shadowCameraFar=E.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=L,n.pointShadowMatrix[g]=N.shadow.matrix,w++}n.point[g]=D,g++}else if(N.isHemisphereLight){let D=t.get(N);D.skyColor.copy(N.color).multiplyScalar(C),D.groundColor.copy(N.groundColor).multiplyScalar(C),n.hemi[v]=D,v++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==y||b.rectAreaLength!==A||b.hemiLength!==v||b.numSunShadows!==d||b.numDirectionalShadows!==T||b.numPointShadows!==w||b.numSpotShadows!==x||b.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=A,n.point.length=g,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-Z,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=Z,b.sunLength=p,b.directionalLength=m,b.pointLength=g,b.spotLength=y,b.rectAreaLength=A,b.hemiLength=v,b.numSunShadows=d,b.numDirectionalShadows=T,b.numPointShadows=w,b.numSpotShadows=x,b.numSpotMaps=M,n.version=E2++)}function a(c,h){let u=0,f=0,p=0,d=0,_=0,m=0,g=h.matrixWorldInverse;for(let y=0,A=c.length;y<A;y++){let v=c[y];if(v.isSunLight){let T=n.sun[u];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let T=n.directional[f];T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),f++}else if(v.isSpotLight){let T=n.spot[d];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),T.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let T=n.rectArea[_];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),T.halfWidth.set(v.width*.5,0,0),T.halfHeight.set(0,v.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(v.isPointLight){let T=n.point[p];T.position.setFromMatrixPosition(v.matrixWorld),T.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let T=n.hemi[m];T.direction.setFromMatrixPosition(v.matrixWorld),T.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function am(i){let t=new A2(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function R2(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new am(i),t.set(s,[l])):r>=o.length?(l=new am(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var C2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P2=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,I2=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],L2=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],lm=new Oe,Va=new ot,Tf=new ot;function D2(i,t,e){let n=new Vs,s=new Nt,r=new Nt,o=new Ke,l=new mc,a=new gc,c={},h=e.maxTextureSize,u={[Ks]:Yn,[Yn]:Ks,[we]:we},f=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Nt},radius:{value:4}},vertexShader:C2,fragmentShader:P2}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Be;d.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let g=this.type;this.render=function(w,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===sp&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);let Z=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),k=i.state;k.setBlending(Mr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=g!==this.type;N&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(C=>C.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,C=w.length;U<C;U++){let R=w[U],L=R.shadow;if(L===void 0){Ae("WebGLShadowMap:",R,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let D=L.getFrameExtents();s.multiply(D),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,L.mapSize.y=r.y));let E=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=E,L.map===null||N===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Eo){if(R.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Ei(s.x,s.y,{format:Qs,type:$i,minFilter:bn,magFilter:bn,generateMipmaps:!1}),L.map.texture.name=R.name+".shadowMap",L.map.depthTexture=new Ts(s.x,s.y,hi),L.map.depthTexture.name=R.name+".shadowMapDepth",L.map.depthTexture.format=as,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=vn,L.map.depthTexture.magFilter=vn}else R.isPointLight?(L.map=new Xa(s.x),L.map.depthTexture=new da(s.x,Yi)):(L.map=new Ei(s.x,s.y),L.map.depthTexture=new Ts(s.x,s.y,Yi)),L.map.depthTexture.name=R.name+".shadowMap",L.map.depthTexture.format=as,this.type===br?(L.map.depthTexture.compareFunction=E?df:ff,L.map.depthTexture.minFilter=bn,L.map.depthTexture.magFilter=bn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=vn,L.map.depthTexture.magFilter=vn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let B=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();R.isPointLight!==!0&&L.updateMatrices(R,M);let q=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:M.layers;for(let F=0;F<B;F++){let Y=L.getCamera(F);if(R.isPointLight){let z=L.camera,$=L.matrix,V=R.distance||z.far;V!==z.far&&(z.far=V,z.updateProjectionMatrix()),Va.setFromMatrixPosition(R.matrixWorld),z.position.copy(Va),Tf.copy(z.position),Tf.add(I2[F]),z.up.copy(L2[F]),z.lookAt(Tf),z.updateMatrixWorld(),$.makeTranslation(-Va.x,-Va.y,-Va.z),lm.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),L._frustum.setFromProjectionMatrix(lm,z.coordinateSystem,z.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,F),i.clear();else{F===0&&(i.setRenderTarget(L.map),i.clear());let z=L.getViewport(F);o.set(r.x*z.x,r.y*z.y,r.x*z.z,r.y*z.w),k.viewport(o)}n=L.getFrustum(F),v(x,M,Y,R,q,this.type)}L.isPointLightShadow!==!0&&this.type===Eo&&y(L,M),L.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(Z,b,P)};function y(w,x){let M=t.update(_);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ei(s.x,s.y,{format:Qs,type:$i}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),f.uniforms.shadow_pass.value=w.map.depthTexture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,_,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value.set(w.map.width,w.map.height),p.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,M,p,_,null)}function A(w,x,M,Z){let b=null,P=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(P!==void 0)b=P;else if(b=M.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=b.uuid,N=x.uuid,U=c[k];U===void 0&&(U={},c[k]=U);let C=U[N];C===void 0&&(C=b.clone(),U[N]=C,x.addEventListener("dispose",T)),b=C}if(b.visible=x.visible,b.wireframe=x.wireframe,Z===Eo?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let k=i.properties.get(b);k.light=M}return b}function v(w,x,M,Z,b,P){if(w.visible===!1)return;if(w.layers.test(b)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&P===Eo)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let U=t.update(w),C=w.material;if(Array.isArray(C)){let R=U.groups;for(let L=0,D=R.length;L<D;L++){let E=R[L],B=C[E.materialIndex];if(B&&B.visible){let q=A(w,B,Z,P);w.onBeforeShadow(i,w,x,M,U,q,E),i.renderBufferDirect(M,null,U,q,w,E),w.onAfterShadow(i,w,x,M,U,q,E)}}}else if(C.visible){let R=A(w,C,Z,P);w.onBeforeShadow(i,w,x,M,U,R,null),i.renderBufferDirect(M,null,U,R,w,null),w.onAfterShadow(i,w,x,M,U,R,null)}}let N=w.children;for(let U=0,C=N.length;U<C;U++)v(N[U],x,M,Z,b,P)}function T(w){w.target.removeEventListener("dispose",T);for(let M in c){let Z=c[M],b=w.target.uuid;b in Z&&(Z[b].dispose(),delete Z[b])}}}function N2(i,t){function e(){let rt=!1,yt=new Ke,vt=null,Ft=new Ke(0,0,0,0);return{setMask:function(Ut){vt!==Ut&&!rt&&(i.colorMask(Ut,Ut,Ut,Ut),vt=Ut)},setLocked:function(Ut){rt=Ut},setClear:function(Ut,Jt,te,Ot,Pt){Pt===!0&&(Ut*=Ot,Jt*=Ot,te*=Ot),yt.set(Ut,Jt,te,Ot),Ft.equals(yt)===!1&&(i.clearColor(Ut,Jt,te,Ot),Ft.copy(yt))},reset:function(){rt=!1,vt=null,Ft.set(-1,0,0,0)}}}function n(){let rt=!1,yt=!1,vt=null,Ft=null,Ut=null;return{setReversed:function(Jt){if(yt!==Jt){let te=t.get("EXT_clip_control");Jt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),yt=Jt;let Ot=Ut;Ut=null,this.setClear(Ot)}},getReversed:function(){return yt},setTest:function(Jt){Jt?st(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Jt){vt!==Jt&&!rt&&(i.depthMask(Jt),vt=Jt)},setFunc:function(Jt){if(yt&&(Jt=Lp[Jt]),Ft!==Jt){switch(Jt){case $l:i.depthFunc(i.NEVER);break;case Zl:i.depthFunc(i.ALWAYS);break;case jl:i.depthFunc(i.LESS);break;case so:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case Ql:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ft=Jt}},setLocked:function(Jt){rt=Jt},setClear:function(Jt){Ut!==Jt&&(Ut=Jt,yt&&(Jt=1-Jt),i.clearDepth(Jt))},reset:function(){rt=!1,vt=null,Ft=null,Ut=null,yt=!1}}}function s(){let rt=!1,yt=null,vt=null,Ft=null,Ut=null,Jt=null,te=null,Ot=null,Pt=null;return{setTest:function(Dt){rt||(Dt?st(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Dt){yt!==Dt&&!rt&&(i.stencilMask(Dt),yt=Dt)},setFunc:function(Dt,Wt,$t){(vt!==Dt||Ft!==Wt||Ut!==$t)&&(i.stencilFunc(Dt,Wt,$t),vt=Dt,Ft=Wt,Ut=$t)},setOp:function(Dt,Wt,$t){(Jt!==Dt||te!==Wt||Ot!==$t)&&(i.stencilOp(Dt,Wt,$t),Jt=Dt,te=Wt,Ot=$t)},setLocked:function(Dt){rt=Dt},setClear:function(Dt){Pt!==Dt&&(i.clearStencil(Dt),Pt=Dt)},reset:function(){rt=!1,yt=null,vt=null,Ft=null,Ut=null,Jt=null,te=null,Ot=null,Pt=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],_=null,m=!1,g=null,y=null,A=null,v=null,T=null,w=null,x=null,M=new oe(0,0,0),Z=0,b=!1,P=null,k=null,N=null,U=null,C=null,R=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,D=0,E=i.getParameter(i.VERSION);E.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(E)[1]),L=D>=1):E.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(E)[1]),L=D>=2);let B=null,q={},F=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),z=new Ke().fromArray(F),$=new Ke().fromArray(Y);function V(rt,yt,vt,Ft){let Ut=new Uint8Array(4),Jt=i.createTexture();i.bindTexture(rt,Jt),i.texParameteri(rt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(rt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<vt;te++)rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Ft,0,i.RGBA,i.UNSIGNED_BYTE,Ut):i.texImage2D(yt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ut);return Jt}let J={};J[i.TEXTURE_2D]=V(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=V(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=V(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=V(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),st(i.DEPTH_TEST),o.setFunc(so),nt(!1),it(Wu),st(i.CULL_FACE),O(Mr);function st(rt){h[rt]!==!0&&(i.enable(rt),h[rt]=!0)}function ut(rt){h[rt]!==!1&&(i.disable(rt),h[rt]=!1)}function gt(rt,yt){return rt===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===yt&&f[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),f[i.DRAW_FRAMEBUFFER]=yt,f[i.READ_FRAMEBUFFER]=yt,!0):f[rt]===yt?!1:(i.bindFramebuffer(rt,yt),f[rt]=yt,!0)}function pt(rt){return rt===i.FRAMEBUFFER&&(rt=i.DRAW_FRAMEBUFFER),f[rt]||null}function Mt(rt,yt){let vt=d,Ft=!1;if(rt){vt=p.get(yt),vt===void 0&&(vt=[],p.set(yt,vt));let Ut=rt.textures;if(vt.length!==Ut.length||vt[0]!==i.COLOR_ATTACHMENT0){for(let Jt=0,te=Ut.length;Jt<te;Jt++)vt[Jt]=i.COLOR_ATTACHMENT0+Jt;vt.length=Ut.length,Ft=!0}}else vt[0]!==i.BACK&&(vt[0]=i.BACK,Ft=!0);Ft&&i.drawBuffers(vt)}function ht(rt){return _!==rt?(i.useProgram(rt),_=rt,!0):!1}let W={[Sr]:i.FUNC_ADD,[rp]:i.FUNC_SUBTRACT,[op]:i.FUNC_REVERSE_SUBTRACT};W[ap]=i.MIN,W[lp]=i.MAX;let G={[Cc]:i.ZERO,[Pc]:i.ONE,[cp]:i.SRC_COLOR,[Yu]:i.SRC_ALPHA,[mp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[up]:i.DST_ALPHA,[hp]:i.ONE_MINUS_SRC_COLOR,[$u]:i.ONE_MINUS_SRC_ALPHA,[pp]:i.ONE_MINUS_DST_COLOR,[fp]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[xp]:i.ONE_MINUS_CONSTANT_COLOR,[Ic]:i.CONSTANT_ALPHA,[Lc]:i.ONE_MINUS_CONSTANT_ALPHA};function O(rt,yt,vt,Ft,Ut,Jt,te,Ot,Pt,Dt){if(rt===Mr){m===!0&&(ut(i.BLEND),m=!1);return}if(m===!1&&(st(i.BLEND),m=!0),rt!==Rc){if(rt!==g||Dt!==b){if((y!==Sr||T!==Sr)&&(i.blendEquation(i.FUNC_ADD),y=Sr,T=Sr),Dt)switch(rt){case To:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Te("WebGLState: Invalid blending: ",rt);break}else switch(rt){case To:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case cs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:Te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:Te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Te("WebGLState: Invalid blending: ",rt);break}A=null,v=null,w=null,x=null,M.set(0,0,0),Z=0,g=rt,b=Dt}return}Ut=Ut||yt,Jt=Jt||vt,te=te||Ft,(yt!==y||Ut!==T)&&(i.blendEquationSeparate(W[yt],W[Ut]),y=yt,T=Ut),(vt!==A||Ft!==v||Jt!==w||te!==x)&&(i.blendFuncSeparate(G[vt],G[Ft],G[Jt],G[te]),A=vt,v=Ft,w=Jt,x=te),(Ot.equals(M)===!1||Pt!==Z)&&(i.blendColor(Ot.r,Ot.g,Ot.b,Pt),M.copy(Ot),Z=Pt),g=rt,b=!1}function H(rt,yt){rt.side===we?ut(i.CULL_FACE):st(i.CULL_FACE);let vt=rt.side===Yn;yt&&(vt=!vt),nt(vt),rt.blending===To&&rt.transparent===!1?O(Mr):O(rt.blending,rt.blendEquation,rt.blendSrc,rt.blendDst,rt.blendEquationAlpha,rt.blendSrcAlpha,rt.blendDstAlpha,rt.blendColor,rt.blendAlpha,rt.premultipliedAlpha),o.setFunc(rt.depthFunc),o.setTest(rt.depthTest),o.setMask(rt.depthWrite),r.setMask(rt.colorWrite);let Ft=rt.stencilWrite;l.setTest(Ft),Ft&&(l.setMask(rt.stencilWriteMask),l.setFunc(rt.stencilFunc,rt.stencilRef,rt.stencilFuncMask),l.setOp(rt.stencilFail,rt.stencilZFail,rt.stencilZPass)),mt(rt.polygonOffset,rt.polygonOffsetFactor,rt.polygonOffsetUnits),rt.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function nt(rt){P!==rt&&(rt?i.frontFace(i.CW):i.frontFace(i.CCW),P=rt)}function it(rt){rt!==np?(st(i.CULL_FACE),rt!==k&&(rt===Wu?i.cullFace(i.BACK):rt===ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),k=rt}function et(rt){rt!==N&&(L&&i.lineWidth(rt),N=rt)}function mt(rt,yt,vt){rt?(st(i.POLYGON_OFFSET_FILL),(U!==yt||C!==vt)&&(U=yt,C=vt,o.getReversed()&&(yt=-yt,vt=-vt),i.polygonOffset(yt,vt))):ut(i.POLYGON_OFFSET_FILL)}function Et(rt){rt?st(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function dt(rt){rt===void 0&&(rt=i.TEXTURE0+R-1),B!==rt&&(i.activeTexture(rt),B=rt)}function K(rt,yt,vt){vt===void 0&&(B===null?vt=i.TEXTURE0+R-1:vt=B);let Ft=q[vt];Ft===void 0&&(Ft={type:void 0,texture:void 0},q[vt]=Ft),(Ft.type!==rt||Ft.texture!==yt)&&(B!==vt&&(i.activeTexture(vt),B=vt),i.bindTexture(rt,yt||J[rt]),Ft.type=rt,Ft.texture=yt)}function Yt(){let rt=q[B];rt!==void 0&&rt.type!==void 0&&(i.bindTexture(rt.type,null),rt.type=void 0,rt.texture=void 0)}function kt(){try{i.compressedTexImage2D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function Vt(){try{i.compressedTexImage3D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function Ht(){try{i.texSubImage2D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function Zt(){try{i.texSubImage3D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function I(){try{i.texStorage2D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function S(){try{i.texStorage3D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function lt(){try{i.texImage2D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function tt(){try{i.texImage3D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function j(rt){return u[rt]!==void 0?u[rt]:i.getParameter(rt)}function ct(rt,yt){u[rt]!==yt&&(i.pixelStorei(rt,yt),u[rt]=yt)}function _t(rt){z.equals(rt)===!1&&(i.scissor(rt.x,rt.y,rt.z,rt.w),z.copy(rt))}function at(rt){$.equals(rt)===!1&&(i.viewport(rt.x,rt.y,rt.z,rt.w),$.copy(rt))}function ft(rt,yt){let vt=c.get(yt);vt===void 0&&(vt=new WeakMap,c.set(yt,vt));let Ft=vt.get(rt);Ft===void 0&&(Ft=i.getUniformBlockIndex(yt,rt.name),i.uniformBlockBinding(yt,Ft,Ft),vt.set(rt,Ft))}function Tt(rt,yt,vt){let Ut=c.get(yt).get(rt);a[Ut]!==vt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ut,vt),a[Ut]=vt)}function Bt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},B=null,q={},f={},a={},p=new WeakMap,d=[],_=null,m=!1,g=null,y=null,A=null,v=null,T=null,w=null,x=null,M=new oe(0,0,0),Z=0,b=!1,P=null,k=null,N=null,U=null,C=null,z.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:st,disable:ut,bindFramebuffer:gt,getBoundFramebuffer:pt,drawBuffers:Mt,useProgram:ht,setBlending:O,setMaterial:H,setFlipSided:nt,setCullFace:it,setLineWidth:et,setPolygonOffset:mt,setScissorTest:Et,activeTexture:dt,bindTexture:K,unbindTexture:Yt,compressedTexImage2D:kt,compressedTexImage3D:Vt,texImage2D:lt,texImage3D:tt,pixelStorei:ct,getParameter:j,updateUBOMapping:ft,uniformBlockBinding:Tt,texStorage2D:I,texStorage3D:S,texSubImage2D:Ht,texSubImage3D:Zt,compressedTexSubImage2D:Kt,compressedTexSubImage3D:se,scissor:_t,viewport:at,reset:Bt}}function U2(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Nt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,_=new FinalizationRegistry(I=>d.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(I,S){return m?new OffscreenCanvas(I,S):oo("canvas")}function y(I,S,lt){let tt=1,j=se(I);if((j.width>lt||j.height>lt)&&(tt=lt/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ct=Math.floor(tt*j.width),_t=Math.floor(tt*j.height);f===void 0&&(f=g(ct,_t));let at=S?g(ct,_t):f;return at.width=ct,at.height=_t,at.getContext("2d").drawImage(I,0,0,ct,_t),Ae("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+_t+")."),at}else return"data"in I&&Ae("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),I;return I}function A(I){return I.type===hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function v(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,S,lt,tt,j,ct=!1){if(I!==null){if(i[I]!==void 0)return i[I];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let _t;tt&&(_t=t.get("EXT_texture_norm16"),_t||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let at=S;if(S===i.RED&&(lt===i.FLOAT&&(at=i.R32F),lt===i.HALF_FLOAT&&(at=i.R16F),lt===i.UNSIGNED_BYTE&&(at=i.R8),lt===i.UNSIGNED_SHORT&&_t&&(at=_t.R16_EXT),lt===i.SHORT&&_t&&(at=_t.R16_SNORM_EXT)),S===i.RED_INTEGER&&(lt===i.UNSIGNED_BYTE&&(at=i.R8UI),lt===i.UNSIGNED_SHORT&&(at=i.R16UI),lt===i.UNSIGNED_INT&&(at=i.R32UI),lt===i.BYTE&&(at=i.R8I),lt===i.SHORT&&(at=i.R16I),lt===i.INT&&(at=i.R32I)),S===i.RG&&(lt===i.FLOAT&&(at=i.RG32F),lt===i.HALF_FLOAT&&(at=i.RG16F),lt===i.UNSIGNED_BYTE&&(at=i.RG8),lt===i.UNSIGNED_SHORT&&_t&&(at=_t.RG16_EXT),lt===i.SHORT&&_t&&(at=_t.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(lt===i.UNSIGNED_BYTE&&(at=i.RG8UI),lt===i.UNSIGNED_SHORT&&(at=i.RG16UI),lt===i.UNSIGNED_INT&&(at=i.RG32UI),lt===i.BYTE&&(at=i.RG8I),lt===i.SHORT&&(at=i.RG16I),lt===i.INT&&(at=i.RG32I)),S===i.RGB_INTEGER&&(lt===i.UNSIGNED_BYTE&&(at=i.RGB8UI),lt===i.UNSIGNED_SHORT&&(at=i.RGB16UI),lt===i.UNSIGNED_INT&&(at=i.RGB32UI),lt===i.BYTE&&(at=i.RGB8I),lt===i.SHORT&&(at=i.RGB16I),lt===i.INT&&(at=i.RGB32I)),S===i.RGBA_INTEGER&&(lt===i.UNSIGNED_BYTE&&(at=i.RGBA8UI),lt===i.UNSIGNED_SHORT&&(at=i.RGBA16UI),lt===i.UNSIGNED_INT&&(at=i.RGBA32UI),lt===i.BYTE&&(at=i.RGBA8I),lt===i.SHORT&&(at=i.RGBA16I),lt===i.INT&&(at=i.RGBA32I)),S===i.RGB&&(lt===i.UNSIGNED_SHORT&&_t&&(at=_t.RGB16_EXT),lt===i.SHORT&&_t&&(at=_t.RGB16_SNORM_EXT),lt===i.UNSIGNED_INT_5_9_9_9_REV&&(at=i.RGB9_E5),lt===i.UNSIGNED_INT_10F_11F_11F_REV&&(at=i.R11F_G11F_B10F)),S===i.RGBA){let ft=ct?oa:Xe.getTransfer(j);lt===i.FLOAT&&(at=i.RGBA32F),lt===i.HALF_FLOAT&&(at=i.RGBA16F),lt===i.UNSIGNED_BYTE&&(at=ft===en?i.SRGB8_ALPHA8:i.RGBA8),lt===i.UNSIGNED_SHORT&&_t&&(at=_t.RGBA16_EXT),lt===i.SHORT&&_t&&(at=_t.RGBA16_SNORM_EXT),lt===i.UNSIGNED_SHORT_4_4_4_4&&(at=i.RGBA4),lt===i.UNSIGNED_SHORT_5_5_5_1&&(at=i.RGB5_A1)}return(at===i.R16F||at===i.R32F||at===i.RG16F||at===i.RG32F||at===i.RGBA16F||at===i.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function x(I,S){let lt;return I?S===null||S===Yi||S===Er?lt=i.DEPTH24_STENCIL8:S===hi?lt=i.DEPTH32F_STENCIL8:S===Ao&&(lt=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Yi||S===Er?lt=i.DEPTH_COMPONENT24:S===hi?lt=i.DEPTH_COMPONENT32F:S===Ao&&(lt=i.DEPTH_COMPONENT16),lt}function M(I,S){return A(I)===!0||I.isFramebufferTexture&&I.minFilter!==vn&&I.minFilter!==bn?Math.log2(Math.max(S.width,S.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?S.mipmaps.length:1}function Z(I){let S=new WeakRef(I);n.get(I).__ref=S,d.add(S),_.register(I,S,S)}function b(I){let S=n.get(I).__ref;S!==void 0&&(d.delete(S),_.unregister(S))}function P(I){N(I.target)}function k(I){U(I.target)}function N(I){I.removeEventListener("dispose",P),b(I),R(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function U(I){I.removeEventListener("dispose",k),b(I),D(I)}function C(){for(let I of d){let S=I.deref();S!==void 0&&(S.isRenderTarget===!0?U(S):N(S))}d.clear(),u.clear()}function R(I){let S=n.get(I);if(S.__webglInit===void 0)return;let lt=I.source,tt=p.get(lt);if(tt){let j=tt[S.__cacheKey];j.usedTimes--,j.usedTimes===0&&L(I),Object.keys(tt).length===0&&p.delete(lt)}n.remove(I)}function L(I){let S=n.get(I);i.deleteTexture(S.__webglTexture);let lt=I.source,tt=p.get(lt);delete tt[S.__cacheKey],o.memory.textures--}function D(I){let S=n.get(I);S.__depthDisposeCallback&&S.__depthDisposeCallback();let lt=I.depthTexture;if(lt&&lt.renderTarget===I&&N(lt),I.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(S.__webglFramebuffer[j]))for(let ct=0;ct<S.__webglFramebuffer[j].length;ct++)i.deleteFramebuffer(S.__webglFramebuffer[j][ct]);else i.deleteFramebuffer(S.__webglFramebuffer[j]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[j])}else{if(Array.isArray(S.__webglFramebuffer))for(let j=0;j<S.__webglFramebuffer.length;j++)i.deleteFramebuffer(S.__webglFramebuffer[j]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let j=0;j<S.__webglColorRenderbuffer.length;j++)S.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[j]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let tt=I.textures;for(let j=0,ct=tt.length;j<ct;j++){let _t=n.get(tt[j]);_t.__webglTexture&&(i.deleteTexture(_t.__webglTexture),o.memory.textures--),n.remove(tt[j])}n.remove(I)}let E=0;function B(){E=0}function q(){return E}function F(I){E=I}function Y(){let I=E;return I>=s.maxTextures&&Ae("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),E+=1,I}function z(I){let S=[];return S.push(I.wrapS),S.push(I.wrapT),S.push(I.wrapR||0),S.push(I.magFilter),S.push(I.minFilter),S.push(I.anisotropy),S.push(I.internalFormat),S.push(I.format),S.push(I.type),S.push(I.generateMipmaps),S.push(I.mipmapsAutoUpdate),S.push(I.premultiplyAlpha),S.push(I.flipY),S.push(I.unpackAlignment),S.push(I.colorSpace),S.join()}function $(I,S){let lt=n.get(I);if(I.isVideoTexture&&Zt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&lt.__version!==I.version){let tt=I.image;if(tt===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{O(lt,I,S);return}}else I.isExternalTexture&&(lt.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,lt.__webglTexture,i.TEXTURE0+S)}function V(I,S){let lt=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&lt.__version!==I.version){O(lt,I,S);return}else I.isExternalTexture&&(lt.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,lt.__webglTexture,i.TEXTURE0+S)}function J(I,S){let lt=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&lt.__version!==I.version){O(lt,I,S);return}e.bindTexture(i.TEXTURE_3D,lt.__webglTexture,i.TEXTURE0+S)}function st(I,S){let lt=n.get(I);if(I.version>0&&lt.__version!==I.version){H(lt,I,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture,i.TEXTURE0+S)}let ut={[Tn]:i.REPEAT,[ss]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},gt={[vn]:i.NEAREST,[Dc]:i.NEAREST_MIPMAP_NEAREST,[rf]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[vp]:i.LINEAR_MIPMAP_NEAREST,[wr]:i.LINEAR_MIPMAP_LINEAR},pt={[wp]:i.NEVER,[pf]:i.ALWAYS,[Ep]:i.LESS,[ff]:i.LEQUAL,[Tp]:i.EQUAL,[df]:i.GEQUAL,[Ap]:i.GREATER,[Rp]:i.NOTEQUAL};function Mt(I,S){let lt=S.magFilter,tt=S.minFilter;if(S.type===hi&&S.format!==as&&S.format!==us&&t.has("OES_texture_float_linear")===!1&&((lt!==vn||tt!==vn&&tt!==Dc)&&rs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),lt=vn,tt=tt!==vn&&tt!==bn&&S.mipmaps.length>0?Dc:vn),i.texParameteri(I,i.TEXTURE_WRAP_S,ut[S.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ut[S.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ut[S.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,gt[lt]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,gt[tt]),S.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===vn||S.minFilter!==rf&&S.minFilter!==wr||S.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ht(I,S){let lt=!1;I.__webglInit===void 0&&(I.__webglInit=!0,S.addEventListener("dispose",P),Z(S));let tt=S.source,j=p.get(tt);j===void 0&&(j={},p.set(tt,j));let ct=z(S);if(ct!==I.__cacheKey){j[ct]===void 0&&(j[ct]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,lt=!0),j[ct].usedTimes++;let _t=j[I.__cacheKey];_t!==void 0&&(j[I.__cacheKey].usedTimes--,_t.usedTimes===0&&L(S)),I.__cacheKey=ct,I.__webglTexture=j[ct].texture}return lt}function W(I,S,lt){return Math.floor(Math.floor(I/lt)/S)}function G(I,S,lt,tt){let ct=I.updateRanges;if(ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,lt,tt,S.data);else{ct.sort((Bt,rt)=>Bt.start-rt.start);let _t=0;for(let Bt=1;Bt<ct.length;Bt++){let rt=ct[_t],yt=ct[Bt],vt=rt.start+rt.count,Ft=W(yt.start,S.width,4),Ut=W(rt.start,S.width,4);yt.start<=vt+1&&Ft===Ut&&W(yt.start+yt.count-1,S.width,4)===Ft?rt.count=Math.max(rt.count,yt.start+yt.count-rt.start):(++_t,ct[_t]=yt)}ct.length=_t+1;let at=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Bt=0,rt=ct.length;Bt<rt;Bt++){let yt=ct[Bt],vt=Math.floor(yt.start/4),Ft=Math.ceil(yt.count/4),Ut=vt%S.width,Jt=Math.floor(vt/S.width),te=Ft,Ot=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,Ut,Jt,te,Ot,lt,tt,S.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,at),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function O(I,S,lt){let tt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(tt=i.TEXTURE_3D);let j=ht(I,S),ct=S.source;e.bindTexture(tt,I.__webglTexture,i.TEXTURE0+lt);let _t=n.get(ct);if(ct.version!==_t.__version||j===!0){if(e.activeTexture(i.TEXTURE0+lt),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Ot=Xe.getPrimaries(Xe.workingColorSpace),Pt=S.colorSpace===Is?null:Xe.getPrimaries(S.colorSpace),Dt=S.colorSpace===Is||Ot===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let ft=y(S.image,!1,s.maxTextureSize);ft=Kt(S,ft);let Tt=r.convert(S.format,S.colorSpace),Bt=r.convert(S.type),rt=w(S.internalFormat,Tt,Bt,S.normalized,S.colorSpace,S.isVideoTexture);Mt(tt,S);let yt,vt=S.mipmaps,Ft=S.isVideoTexture!==!0,Ut=_t.__version===void 0||j===!0,Jt=ct.dataReady,te=M(S,ft);if(S.isDepthTexture)rt=x(S.format===us,S.type),Ut&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,rt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,rt,ft.width,ft.height,0,Tt,Bt,null));else if(S.isDataTexture)if(vt.length>0){Ft&&Ut&&e.texStorage2D(i.TEXTURE_2D,te,rt,vt[0].width,vt[0].height);for(let Ot=0,Pt=vt.length;Ot<Pt;Ot++)yt=vt[Ot],Ft?Jt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,yt.width,yt.height,Tt,Bt,yt.data):e.texImage2D(i.TEXTURE_2D,Ot,rt,yt.width,yt.height,0,Tt,Bt,yt.data);S.generateMipmaps=!1}else Ft?(Ut&&e.texStorage2D(i.TEXTURE_2D,te,rt,ft.width,ft.height),Jt&&G(S,ft,Tt,Bt)):e.texImage2D(i.TEXTURE_2D,0,rt,ft.width,ft.height,0,Tt,Bt,ft.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,rt,vt[0].width,vt[0].height,ft.depth);for(let Ot=0,Pt=vt.length;Ot<Pt;Ot++)if(yt=vt[Ot],S.format!==Zi)if(Tt!==null)if(Ft){if(Jt)if(S.layerUpdates.size>0){let Dt=wf(yt.width,yt.height,S.format,S.type);for(let Wt of S.layerUpdates){let $t=yt.data.subarray(Wt*Dt/yt.data.BYTES_PER_ELEMENT,(Wt+1)*Dt/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,Wt,yt.width,yt.height,1,Tt,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,yt.width,yt.height,ft.depth,Tt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ot,rt,yt.width,yt.height,ft.depth,0,yt.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Ot,0,0,0,yt.width,yt.height,ft.depth,Tt,Bt,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Ot,rt,yt.width,yt.height,ft.depth,0,Tt,Bt,yt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Ft&&Ut&&e.texStorage2D(i.TEXTURE_2D,te,rt,vt[0].width,vt[0].height);for(let Ot=0,Pt=vt.length;Ot<Pt;Ot++)yt=vt[Ot],S.format!==Zi?Tt!==null?Ft?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Ot,0,0,yt.width,yt.height,Tt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,Ot,rt,yt.width,yt.height,0,yt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?Jt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,yt.width,yt.height,Tt,Bt,yt.data):e.texImage2D(i.TEXTURE_2D,Ot,rt,yt.width,yt.height,0,Tt,Bt,yt.data)}else if(S.isDataArrayTexture)if(Ft){if(Ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,rt,ft.width,ft.height,ft.depth),Jt)if(S.layerUpdates.size>0){let Ot=wf(ft.width,ft.height,S.format,S.type);for(let Pt of S.layerUpdates){let Dt=ft.data.subarray(Pt*Ot/ft.data.BYTES_PER_ELEMENT,(Pt+1)*Ot/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,ft.width,ft.height,1,Tt,Bt,Dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Bt,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,ft.width,ft.height,ft.depth,0,Tt,Bt,ft.data);else if(S.isData3DTexture)Ft?(Ut&&e.texStorage3D(i.TEXTURE_3D,te,rt,ft.width,ft.height,ft.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Tt,Bt,ft.data)):e.texImage3D(i.TEXTURE_3D,0,rt,ft.width,ft.height,ft.depth,0,Tt,Bt,ft.data);else if(S.isFramebufferTexture){if(Ut)if(Ft)e.texStorage2D(i.TEXTURE_2D,te,rt,ft.width,ft.height);else{let Ot=ft.width,Pt=ft.height;for(let Dt=0;Dt<te;Dt++)e.texImage2D(i.TEXTURE_2D,Dt,rt,Ot,Pt,0,Tt,Bt,null),Ot>>=1,Pt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Ot=i.canvas;if(Ot.getAttribute("content")!=="drawable"&&Ot.setAttribute("content","drawable"),ft.hasAttribute("drawable")||ft.setAttribute("drawable",""),ft.parentNode!==Ot){Ot.appendChild(ft),u.add(S),Ot.onpaint=$t=>{let de=$t.changedElements;for(let Qt of u)de.includes(Qt.image)&&(Qt.needsUpdate=!0)},Ot.requestPaint();return}let Pt;try{Pt=Ot.getElementImageDefaultSize(ft)}catch($t){if($t.name!=="InvalidStateError")throw $t;Ot.requestPaint();return}let Dt=Math.ceil(Pt.width),Wt=Math.ceil(Pt.height);if(Dt===0||Wt===0)return;(Ut||I.__width!==Dt||I.__height!==Wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Dt,Wt,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Dt,I.__height=Wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,ft,{width:Dt,height:Wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(vt.length>0){if(Ft&&Ut){let Ot=se(vt[0]);e.texStorage2D(i.TEXTURE_2D,te,rt,Ot.width,Ot.height)}for(let Ot=0,Pt=vt.length;Ot<Pt;Ot++)yt=vt[Ot],Ft?Jt&&e.texSubImage2D(i.TEXTURE_2D,Ot,0,0,Tt,Bt,yt):e.texImage2D(i.TEXTURE_2D,Ot,rt,Tt,Bt,yt);S.generateMipmaps=!1}else if(Ft){if(Ut){let Ot=se(ft);e.texStorage2D(i.TEXTURE_2D,te,rt,Ot.width,Ot.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Bt,ft)}else e.texImage2D(i.TEXTURE_2D,0,rt,Tt,Bt,ft);A(S)&&S.mipmapsAutoUpdate===!0&&v(tt),_t.__version=ct.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function H(I,S,lt){if(S.image.length!==6)return;let tt=ht(I,S),j=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+lt);let ct=n.get(j);if(j.version!==ct.__version||tt===!0){e.activeTexture(i.TEXTURE0+lt);let _t=Xe.getPrimaries(Xe.workingColorSpace),at=S.colorSpace===Is?null:Xe.getPrimaries(S.colorSpace),ft=S.colorSpace===Is||_t===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Tt=S.isCompressedTexture||S.image[0].isCompressedTexture,Bt=S.image[0]&&S.image[0].isDataTexture,rt=[];for(let Wt=0;Wt<6;Wt++)!Tt&&!Bt?rt[Wt]=y(S.image[Wt],!0,s.maxCubemapSize):rt[Wt]=Bt?S.image[Wt].image:S.image[Wt],rt[Wt]=Kt(S,rt[Wt]);let yt=rt[0],vt=r.convert(S.format,S.colorSpace),Ft=r.convert(S.type),Ut=w(S.internalFormat,vt,Ft,S.normalized,S.colorSpace),Jt=S.isVideoTexture!==!0,te=ct.__version===void 0||tt===!0,Ot=j.dataReady,Pt=M(S,yt);Mt(i.TEXTURE_CUBE_MAP,S);let Dt;if(S.isDepthTexture){if(Ut=x(S.format===us,S.type),te)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ut,yt.width,yt.height);else for(let Wt=0;Wt<6;Wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ut,yt.width,yt.height,0,vt,Ft,null)}else if(Tt){Jt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ut,yt.width,yt.height);for(let Wt=0;Wt<6;Wt++){Dt=rt[Wt].mipmaps;for(let $t=0;$t<Dt.length;$t++){let de=Dt[$t];S.format!==Zi?vt!==null?Jt?Ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t,0,0,de.width,de.height,vt,de.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t,Ut,de.width,de.height,0,de.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t,0,0,de.width,de.height,vt,Ft,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t,Ut,de.width,de.height,0,vt,Ft,de.data)}}}else{if(Dt=S.mipmaps,Jt&&te){Dt.length>0&&Pt++;let Wt=se(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ut,Wt.width,Wt.height)}for(let Wt=0;Wt<6;Wt++)if(Bt){Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,rt[Wt].width,rt[Wt].height,vt,Ft,rt[Wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ut,rt[Wt].width,rt[Wt].height,0,vt,Ft,rt[Wt].data);for(let $t=0;$t<Dt.length;$t++){let Qt=Dt[$t].image[Wt].image;Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t+1,0,0,Qt.width,Qt.height,vt,Ft,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t+1,Ut,Qt.width,Qt.height,0,vt,Ft,Qt.data)}}else{Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,0,0,vt,Ft,rt[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,0,Ut,vt,Ft,rt[Wt]);for(let $t=0;$t<Dt.length;$t++){let de=Dt[$t];Jt?Ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t+1,0,0,vt,Ft,de.image[Wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Wt,$t+1,Ut,vt,Ft,de.image[Wt])}}}A(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ct.__version=j.version,S.onUpdate&&S.onUpdate(S)}I.__version=S.version}function nt(I,S,lt,tt,j,ct){let _t=r.convert(lt.format,lt.colorSpace),at=r.convert(lt.type),ft=w(lt.internalFormat,_t,at,lt.normalized,lt.colorSpace),Tt=n.get(S),Bt=n.get(lt);if(Bt.__renderTarget=S,!Tt.__hasExternalTextures){let rt=Math.max(1,S.width>>ct),yt=Math.max(1,S.height>>ct);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,ft,rt,yt,S.depth,0,_t,at,null):e.texImage2D(j,ct,ft,rt,yt,0,_t,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Ht(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,Bt.__webglTexture,0,Vt(S)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,Bt.__webglTexture,ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(I,S,lt){if(i.bindRenderbuffer(i.RENDERBUFFER,I),S.depthBuffer){let tt=S.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,ct=x(S.stencilBuffer,j),_t=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ht(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(S),ct,S.width,S.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(S),ct,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ct,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_t,i.RENDERBUFFER,I)}else{let tt=S.textures;for(let j=0;j<tt.length;j++){let ct=tt[j],_t=r.convert(ct.format,ct.colorSpace),at=r.convert(ct.type),ft=w(ct.internalFormat,_t,at,ct.normalized,ct.colorSpace);Ht(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt(S),ft,S.width,S.height):lt?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt(S),ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function et(I,S,lt){let tt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(S.depthTexture);j.__renderTarget=S;let ct=tt?S.depthTexture.image[0]:S.depthTexture.image;(!j.__webglTexture||ct.width!==S.width||ct.height!==S.height)&&(ct.width=S.width,ct.height=S.height,S.depthTexture.needsUpdate=!0),tt?st(S.depthTexture,0):$(S.depthTexture,0);let _t=j.__webglTexture,at=Vt(S),ft=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+lt:i.TEXTURE_2D,Tt=S.depthTexture.format===us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===as)Ht(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ft,_t,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ft,_t,0);else if(S.depthTexture.format===us)Ht(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,ft,_t,0,at):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,ft,_t,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function mt(I){let S=n.get(I),lt=I.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==I.depthTexture){let tt=I.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),tt){let j=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),S.__depthDisposeCallback=j}S.__boundDepthTexture=tt}if(I.depthTexture&&!S.__autoAllocateDepthBuffer)if(lt)for(let tt=0;tt<6;tt++)et(S.__webglFramebuffer[tt],I,tt);else I.texture.mipmaps.length>0?et(S.__webglFramebuffer[0],I,0):et(S.__webglFramebuffer,I,0);else if(lt){S.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[tt]),S.__webglDepthbuffer[tt]===void 0)S.__webglDepthbuffer[tt]=i.createRenderbuffer(),it(S.__webglDepthbuffer[tt],I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),it(S.__webglDepthbuffer,I,!1);else{let j=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Et(I,S,lt){let tt=n.get(I);S!==void 0&&nt(tt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),lt!==void 0&&mt(I)}function dt(I){let S=I.texture,lt=n.get(I),tt=n.get(S);I.addEventListener("dispose",k),Z(I);let j=I.textures,ct=I.isWebGLCubeRenderTarget===!0,_t=j.length>1;if(_t||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=S.version,o.memory.textures++),ct){lt.__webglFramebuffer=[];for(let at=0;at<6;at++)if(S.mipmaps.length>0){lt.__webglFramebuffer[at]=[];for(let ft=0;ft<S.mipmaps.length;ft++)lt.__webglFramebuffer[at][ft]=i.createFramebuffer()}else lt.__webglFramebuffer[at]=i.createFramebuffer()}else{if(S.mipmaps.length>0){lt.__webglFramebuffer=[];for(let at=0;at<S.mipmaps.length;at++)lt.__webglFramebuffer[at]=i.createFramebuffer()}else lt.__webglFramebuffer=i.createFramebuffer();if(_t)for(let at=0,ft=j.length;at<ft;at++){let Tt=n.get(j[at]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Ht(I)===!1){lt.__webglMultisampledFramebuffer=i.createFramebuffer(),lt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,lt.__webglMultisampledFramebuffer);for(let at=0;at<j.length;at++){let ft=j[at];lt.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,lt.__webglColorRenderbuffer[at]);let Tt=r.convert(ft.format,ft.colorSpace),Bt=r.convert(ft.type),rt=w(ft.internalFormat,Tt,Bt,ft.normalized,ft.colorSpace,I.isXRRenderTarget===!0),yt=Vt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,rt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,lt.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(lt.__webglDepthRenderbuffer=i.createRenderbuffer(),it(lt.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ct){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,S);for(let at=0;at<6;at++)if(S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)nt(lt.__webglFramebuffer[at][ft],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,ft);else nt(lt.__webglFramebuffer[at],I,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);A(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(_t){for(let at=0,ft=j.length;at<ft;at++){let Tt=j[at],Bt=n.get(Tt),rt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(rt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Bt.__webglTexture),Mt(rt,Tt),nt(lt.__webglFramebuffer,I,Tt,i.COLOR_ATTACHMENT0+at,rt,0),A(Tt)&&v(rt)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(at=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,tt.__webglTexture),Mt(at,S),S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)nt(lt.__webglFramebuffer[ft],I,S,i.COLOR_ATTACHMENT0,at,ft);else nt(lt.__webglFramebuffer,I,S,i.COLOR_ATTACHMENT0,at,0);A(S)?v(at):S.mipmaps.length>0&&i.texParameteri(at,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&mt(I)}function K(I){let S=I.textures;for(let lt=0,tt=S.length;lt<tt;lt++){let j=S[lt];if(A(j)&&j.mipmapsAutoUpdate===!0){let ct=T(I),_t=n.get(j).__webglTexture;e.bindTexture(ct,_t),v(ct),e.unbindTexture()}}}let Yt=[];function kt(I){if(I.samples>0){if(Ht(I)===!1){let S=I.textures,lt=I.width,tt=I.height,j=i.COLOR_BUFFER_BIT,ct=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=n.get(I),at=S.length>1;if(at)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Tt]);let Bt=n.get(S[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Bt,0)}i.blitFramebuffer(0,0,lt,tt,0,0,lt,tt,j,i.NEAREST),a===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+Tt),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Yt.push(ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,_t.__webglColorRenderbuffer[Tt]);let Bt=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,_t.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Bt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&a){let S=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Vt(I){return Math.min(s.maxSamples,I.samples)}function Ht(I){let S=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Zt(I){let S=o.render.frame;h.get(I)!==S&&(h.set(I,S),I.update())}function Kt(I,S){let lt=I.colorSpace,tt=I.format,j=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||lt!==ra&&lt!==Is&&(Xe.getTransfer(lt)===en?(tt!==Zi||j!==xi)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Te("WebGLTextures: Unsupported texture color space:",lt)),S}function se(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=Y,this.resetTextureUnits=B,this.getTextureUnits=q,this.setTextureUnits=F,this.setTexture2D=$,this.setTexture2DArray=V,this.setTexture3D=J,this.setTextureCube=st,this.rebindTextures=Et,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=kt,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Ht,this.dispose=C}function O2(i,t){function e(n,s=Is){let r,o=Xe.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===of)return i.BYTE;if(n===af)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===$i)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===uf)return i.RGB;if(n===Zi)return i.RGBA;if(n===as)return i.DEPTH_COMPONENT;if(n===us)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===Qs)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Oa||n===Fa||n===Ba||n===za)if(o===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===ka||n===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$c)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kc||n===Jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===th)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ih)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ch)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uh||n===fh||n===dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uh)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ph||n===mh||n===Ha||n===gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var F2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,B2=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:F2,fragmentShader:B2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,p=null,d=null,_=typeof XRWebGLBinding<"u",m=new Nf,g={},y=e.getContextAttributes(),A=null,v=null,T=[],w=[],x=new Nt,M=null,Z=null,b=new ti;b.viewport=new Ke;let P=new ti;P.viewport=new Ke;let k=[b,P],N=new Ac,U=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let $=T[z];return $===void 0&&($=new uo,T[z]=$),$.getTargetRaySpace()},this.getControllerGrip=function(z){let $=T[z];return $===void 0&&($=new uo,T[z]=$),$.getGripSpace()},this.getHand=function(z){let $=T[z];return $===void 0&&($=new uo,T[z]=$),$.getHandSpace()};function R(z){let $=w.indexOf(z.inputSource);if($===-1)return;let V=T[$];V!==void 0&&(V.update(z.inputSource,z.frame,c||o),V.dispatchEvent({type:z.type,data:z.inputSource}))}function L(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",D);for(let z=0;z<T.length;z++){let $=w[z];$!==null&&(w[z]=null,T[z].disconnect($))}U=null,C=null,m.reset();for(let z in g)delete g[z];if(t.setRenderTarget(A),p=null,f=null,u=null,s=null,v=null,Y.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),Z!==null){let z=Z.camera;z.fov=Z.fov,z.zoom=Z.zoom,z.updateProjectionMatrix(),Z=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){r=z,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){l=z,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(z){if(s=z,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",L),s.addEventListener("inputsourceschange",D),y.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let V=null,J=null,st=null;y.depth&&(st=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,V=y.stencil?us:as,J=y.stencil?Er:Yi);let ut={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ei(f.textureWidth,f.textureHeight,{format:Zi,type:xi,depthTexture:new Ts(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let V={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,V),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ei(p.framebufferWidth,p.framebufferHeight,{format:Zi,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Y.setContext(s),Y.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(z){for(let $=0;$<z.removed.length;$++){let V=z.removed[$],J=w.indexOf(V);J>=0&&(w[J]=null,T[J].disconnect(V))}for(let $=0;$<z.added.length;$++){let V=z.added[$],J=w.indexOf(V);if(J===-1){for(let ut=0;ut<T.length;ut++)if(ut>=w.length){w.push(V),J=ut;break}else if(w[ut]===null){w[ut]=V,J=ut;break}if(J===-1)break}let st=T[J];st&&st.connect(V)}}function E(z,$){$===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices($.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(s===null)return;let $=z.near,V=z.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(V=m.depthFar)),N.near=P.near=b.near=$,N.far=P.far=b.far=V,(U!==N.near||C!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,C=N.far),N.layers.mask=z.layers.mask|6,b.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;let J=z.parent,st=N.cameras;E(N,J);for(let ut=0;ut<st.length;ut++)E(st[ut],J);N.projectionMatrix.copy(b.projectionMatrix),N.projectionMatrixInverse.copy(b.projectionMatrixInverse),Z===null&&z.isPerspectiveCamera&&(Z={camera:z,fov:z.fov,zoom:z.zoom}),B(z,N,J)};function B(z,$,V){V===null?z.matrix.copy($.matrixWorld):(z.matrix.copy(V.matrixWorld),z.matrix.invert(),z.matrix.multiply($.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy($.projectionMatrix),z.projectionMatrixInverse.copy($.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=lo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(z){a=z,f!==null&&(f.fixedFoveation=z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(z){return g[z]};let q=null;function F(z,$){if(h=$.getViewerPose(c||o),d=$,h!==null){let V=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let J=!1;V.length!==N.cameras.length&&(N.cameras.length=0,J=!0);for(let pt=0;pt<V.length;pt++){let Mt=V[pt],ht=null;if(p!==null)ht=p.getViewport(Mt);else{let G=u.getViewSubImage(f,Mt);ht=G.viewport,pt===0&&(t.setRenderTargetTextures(v,G.colorTexture,G.depthStencilTexture),t.setRenderTarget(v))}let W=k[pt];W===void 0&&(W=new ti,W.layers.enable(pt),W.viewport=new Ke,k[pt]=W),W.matrix.fromArray(Mt.transform.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale),W.projectionMatrix.fromArray(Mt.projectionMatrix),W.projectionMatrixInverse.copy(W.projectionMatrix).invert(),W.viewport.set(ht.x,ht.y,ht.width,ht.height),pt===0&&(N.matrix.copy(W.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),J===!0&&N.cameras.push(W)}let st=s.enabledFeatures;if(st&&st.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let pt=u.getDepthInformation(V[0]);pt&&pt.isValid&&pt.texture&&m.init(pt,s.renderState)}if(st&&st.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let pt=0;pt<V.length;pt++){let Mt=V[pt].camera;if(Mt){let ht=g[Mt];ht||(ht=new pa,g[Mt]=ht);let W=u.getCameraImage(Mt);ht.sourceTexture=W}}}}for(let V=0;V<T.length;V++){let J=w[V],st=T[V];J!==null&&st!==void 0&&st.update(J,$,c||o)}q&&q(z,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),d=null}let Y=new cm;Y.setAnimationLoop(F),this.setAnimationLoop=function(z){q=z},this.dispose=function(){}}},z2=new Oe,ym=new Ne;ym.set(-1,0,0,0,1,0,0,0,1);function k2(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,bf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,y,A,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,y,A):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let y=t.get(g),A=y.envMap,v=y.envMapRotation;A&&(m.envMap.value=A,m.envMapRotation.value.setFromMatrix4(z2.makeRotationFromEuler(v)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(ym),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,y,A){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*y,m.scale.value=A*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,y){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){let y=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function H2(i,t,e,n){let s={},r={};function o(y,A){let v=A.program;n.uniformBlockBinding(y,v,s[y.id])}function l(y,A){let v=s[y.id];v===void 0&&(d(y),v=a(y),s[y.id]=v,y.addEventListener("dispose",m));let T=A.program;n.updateUBOMapping(y,T);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function a(y){let A=i.createBuffer(),v=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,v,T),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(y){let A=s[y.id],v=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let w=0,x=v.length;w<x;w++){let M=v[w];if(Array.isArray(M))for(let Z=0,b=M.length;Z<b;Z++)h(M[Z],w,Z,T);else h(M,w,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,A,v,T){if(f(y,A,v,T)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let M=0;for(let Z=0;Z<x.length;Z++){let b=x[Z],P=_(b,!0);u(b,y.__data,M),M+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,A,v){typeof y=="number"||typeof y=="boolean"?A[v]=y:y.isMatrix3?(A[v]=y.elements[0],A[v+1]=y.elements[1],A[v+2]=y.elements[2],A[v+3]=0,A[v+4]=y.elements[3],A[v+5]=y.elements[4],A[v+6]=y.elements[5],A[v+7]=0,A[v+8]=y.elements[6],A[v+9]=y.elements[7],A[v+10]=y.elements[8],A[v+11]=0):ArrayBuffer.isView(y)?A.set(y.subarray(0,A.length-v),v):y.toArray(A,v)}function f(y,A,v,T){let w=y.value,x=A+"_"+v;if(Array.isArray(w)){T[x]===void 0&&(T[x]=[]);let M=T[x],Z=!1;for(let b=0;b<w.length;b++)p(w[b],M,b)===!0&&(Z=!0);return Z}return p(w,T,x)}function p(y,A,v){if(A[v]===void 0)return typeof y=="number"||typeof y=="boolean"?A[v]=y:ArrayBuffer.isView(y)?A[v]=y.slice():A[v]=y.clone(),!0;{let T=A[v];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return A[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function d(y){let A=y.uniforms,v=0,T=16;for(let x=0,M=A.length;x<M;x++){let Z=Array.isArray(A[x])?A[x]:[A[x]];for(let b=0,P=Z.length;b<P;b++){let k=Z[b],N=Array.isArray(k.value)?k.value:[k.value],U=Array.isArray(A[x])||Array.isArray(k.value),C=v;for(let L=0,D=N.length;L<D;L++){let E=N[L],B=_(E,U),q=v%T,F=q%B.boundary,Y=q+F;v+=F,Y!==0&&T-Y<B.storage&&(v+=T-Y),L===0&&(C=v),v+=B.storage}let R=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new R((v-C)/Float32Array.BYTES_PER_ELEMENT),k.__offset=C}}let w=v%T;return w>0&&(v+=T-w),y.__size=v,y.__cache={},this}function _(y,A){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",y),A===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(y){let A=y.target;A.removeEventListener("dispose",m),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function g(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:g}}var G2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fs=null;function V2(){return fs===null&&(fs=new ci(G2,16,16,Qs,$i),fs.name="DFG_LUT",fs.minFilter=bn,fs.magFilter=bn,fs.wrapS=ss,fs.wrapT=ss,fs.generateMipmaps=!1,fs.needsUpdate=!0),fs}var wh=class{constructor(t={}){let{canvas:e=Cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=xi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let _=p,m=new Set([kc,zc,Bc]),g=new Set([xi,Yi,Ao,Er,Uc,Oc]),y=new Uint32Array(4),A=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,w=null,x=[],M=[],Z=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,P=!1,k=null,N=null,U=null,C=null;this._outputColorSpace=fe;let R=0,L=0,D=null,E=-1,B=null,q=new Ke,F=new Ke,Y=null,z=new oe(0),$=0,V=e.width,J=e.height,st=1,ut=null,gt=null,pt=new Ke(0,0,V,J),Mt=new Ke(0,0,V,J),ht=!1,W=new Vs,G=new oc,O=!1,H=!1,nt=new Oe,it=new ot,et=new Ke,mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Et=!1;function dt(){return D===null?st:1}let K=n;function Yt(X,St){return e.getContext(X,St)}let kt,Vt,Ht,Zt,Kt,se,I,S,lt,tt,j,ct,_t,at,ft,Tt,Bt,rt,yt,vt,Ft,Ut,Jt;try{let X={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Dt,!1),e.addEventListener("webglcontextcreationerror",Wt,!1),K===null){let St="webgl2";if(K=Yt(St,X),K===null)throw Yt(St)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch(X){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),Te("WebGLRenderer: "+X.message),X}function te(){kt=new tv(K),kt.init(),Ft=new O2(K,kt),Vt=new Vy(K,kt,t,Ft),Ht=new N2(K,kt),Vt.reversedDepthBuffer&&f&&Ht.buffers.depth.setReversed(!0),N=K.createFramebuffer(),U=K.createFramebuffer(),C=K.createFramebuffer(),Zt=new iv(K),Kt=new v2,se=new U2(K,kt,Ht,Kt,Vt,Ft,Zt),I=new Qy(b),S=new n1(K),Ut=new Hy(K,S),lt=new ev(K,S,Zt,Ut),tt=new rv(K,lt,S,Ut,Zt),rt=new sv(K,Vt,se),ft=new Wy(Kt),j=new y2(b,I,kt,Vt,Ut,ft),ct=new k2(b,Kt),_t=new M2,at=new R2(kt),Bt=new ky(b,I,Ht,tt,d,a),Tt=new D2(b,tt,Vt),Jt=new H2(K,Zt,Vt,Ht),yt=new Gy(K,kt,Zt),vt=new nv(K,kt,Zt),Zt.programs=j.programs,b.capabilities=Vt,b.extensions=kt,b.properties=Kt,b.renderLists=_t,b.shadowMap=Tt,b.state=Ht,b.info=Zt}_!==xi&&(Z=new av(_,e.width,e.height,l,s,r));let Ot=new Uf(b,K);this.xr=Ot,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let X=kt.get("WEBGL_lose_context");X&&X.loseContext()},this.forceContextRestore=function(){let X=kt.get("WEBGL_lose_context");X&&X.restoreContext()},this.getPixelRatio=function(){return st},this.setPixelRatio=function(X){X===void 0||X===st||(st=X,this.setSize(V,J,!1))},this.getSize=function(X){return X.set(V,J)},this.setSize=function(X,St,Gt=!0){if(Ot.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}V=X,J=St,e.width=Math.floor(X*st),e.height=Math.floor(St*st),Gt===!0&&(e.style.width=X+"px",e.style.height=St+"px"),Z!==null&&Z.setSize(e.width,e.height),this.setViewport(0,0,X,St)},this.getDrawingBufferSize=function(X){return X.set(V*st,J*st).floor()},this.setDrawingBufferSize=function(X,St,Gt){V=X,J=St,st=Gt,e.width=Math.floor(X*Gt),e.height=Math.floor(St*Gt),Z!==null&&Z.setSize(e.width,e.height),this.setViewport(0,0,X,St)},this.setEffects=function(X){if(_===xi){Te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(X){for(let St=0;St<X.length;St++)if(X[St].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Z.setEffects(X||[])},this.getCurrentViewport=function(X){return X.copy(q)},this.getViewport=function(X){return X.copy(pt)},this.setViewport=function(X,St,Gt,It){X.isVector4?pt.set(X.x,X.y,X.z,X.w):pt.set(X,St,Gt,It),Ht.viewport(q.copy(pt).multiplyScalar(dt()).round())},this.getScissor=function(X){return X.copy(Mt)},this.setScissor=function(X,St,Gt,It){X.isVector4?Mt.set(X.x,X.y,X.z,X.w):Mt.set(X,St,Gt,It),Ht.scissor(F.copy(Mt).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(X){Ht.setScissorTest(ht=X)},this.setOpaqueSort=function(X){ut=X},this.setTransparentSort=function(X){gt=X},this.getClearColor=function(X){return X.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor(...arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha(...arguments)},this.clear=function(X=!0,St=!0,Gt=!0){let It=0;if(X){let Lt=!1;if(D!==null){let ie=D.texture.format;Lt=m.has(ie)}if(Lt){let ie=D.texture.type,pe=g.has(ie),ne=Bt.getClearColor(),re=Bt.getClearAlpha(),ye=ne.r,Re=ne.g,He=ne.b;pe?(y[0]=ye,y[1]=Re,y[2]=He,y[3]=re,K.clearBufferuiv(K.COLOR,0,y)):(A[0]=ye,A[1]=Re,A[2]=He,A[3]=re,K.clearBufferiv(K.COLOR,0,A))}else It|=K.COLOR_BUFFER_BIT}St&&(It|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Gt&&(It|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),It!==0&&K.clear(It)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(X){X.setRenderer(this),k=X},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Dt,!1),e.removeEventListener("webglcontextcreationerror",Wt,!1),Z!==null&&Z.dispose(),Bt.dispose(),_t.dispose(),at.dispose(),se.dispose(),Kt.dispose(),I.dispose(),tt.dispose(),lt.dispose(),Ut.dispose(),Jt.dispose(),j.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",oi),Ot.removeEventListener("sessionend",Fo),es.stop()};function Pt(X){X.preventDefault(),aa("WebGLRenderer: Context Lost."),P=!0}function Dt(){aa("WebGLRenderer: Context Restored."),P=!1;let X=Zt.autoReset,St=Tt.enabled,Gt=Tt.autoUpdate,It=Tt.needsUpdate,Lt=Tt.type;te(),Zt.autoReset=X,Tt.enabled=St,Tt.autoUpdate=Gt,Tt.needsUpdate=It,Tt.type=Lt}function Wt(X){Te("WebGLRenderer: A WebGL context could not be created. Reason: ",X.statusMessage)}function $t(X){let St=X.target;St.removeEventListener("dispose",$t),de(St)}function de(X){Qt(X),Kt.remove(X)}function Qt(X){let St=Kt.get(X).programs;St!==void 0&&(St.forEach(function(Gt){j.releaseProgram(Gt)}),(X.isShaderMaterial||X.isNodeMaterial)&&j.releaseShaderCache(X))}this.renderBufferDirect=function(X,St,Gt,It,Lt,ie){St===null&&(St=mt);let pe=Lt.isMesh&&Lt.matrixWorld.determinantAffine()<0,ne=eu(X,St,Gt,It,Lt);Ht.setMaterial(It,pe);let re=Gt.index,ye=1;if(It.wireframe===!0){if(re=lt.getWireframeAttribute(Gt),re===void 0)return;ye=2}let Re=Gt.drawRange,He=Gt.attributes.position,ge=Re.start*ye,ze=(Re.start+Re.count)*ye;ie!==null&&(ge=Math.max(ge,ie.start*ye),ze=Math.min(ze,(ie.start+ie.count)*ye)),re!==null?(ge=Math.max(ge,0),ze=Math.min(ze,re.count)):He!=null&&(ge=Math.max(ge,0),ze=Math.min(ze,He.count));let hn=ze-ge;if(hn<0||hn===1/0)return;Ut.setup(Lt,It,ne,Gt,re);let sn,rn=yt;if(re!==null&&(sn=S.get(re),rn=vt,rn.setIndex(sn)),Lt.isMesh)It.wireframe===!0?(Ht.setLineWidth(It.wireframeLinewidth*dt()),rn.setMode(K.LINES)):rn.setMode(K.TRIANGLES);else if(Lt.isLine){let Hn=It.linewidth;Hn===void 0&&(Hn=1),Ht.setLineWidth(Hn*dt()),Lt.isLineSegments?rn.setMode(K.LINES):Lt.isLineLoop?rn.setMode(K.LINE_LOOP):rn.setMode(K.LINE_STRIP)}else Lt.isPoints?rn.setMode(K.POINTS):Lt.isSprite&&rn.setMode(K.TRIANGLES);if(Lt.isBatchedMesh)if(kt.get("WEBGL_multi_draw"))rn.renderMultiDraw(Lt._multiDrawStarts,Lt._multiDrawCounts,Lt._multiDrawCount);else{let Hn=Lt._multiDrawStarts,xe=Lt._multiDrawCounts,Wn=Lt._multiDrawCount,qe=re?S.get(re).bytesPerElement:1,_s=Kt.get(It).currentProgram.getUniforms();for(let wn=0;wn<Wn;wn++)_s.setValue(K,"_gl_DrawID",wn),rn.render(Hn[wn]/qe,xe[wn])}else if(Lt.isInstancedMesh)rn.renderInstances(ge,hn,Lt.count);else if(Gt.isInstancedBufferGeometry){let Hn=Gt._maxInstanceCount!==void 0?Gt._maxInstanceCount:1/0,xe=Math.min(Gt.instanceCount,Hn);rn.renderInstances(ge,hn,xe)}else rn.render(ge,hn)};function Qe(X,St,Gt,It){k!==null&&X.isNodeMaterial&&k.setObject(It,X),O===!0&&ft.setState(X,Gt,!1),X.transparent===!0&&X.side===we&&X.forceSinglePass===!1?(X.side=Yn,X.needsUpdate=!0,Fs(X,St,It),X.side=Ks,X.needsUpdate=!0,Fs(X,St,It),X.side=we):Fs(X,St,It)}this.compile=function(X,St,Gt=null){Gt===null&&(Gt=X),k!==null&&k.renderStart(X,St,Gt),w=at.get(Gt),w.init(St),M.push(w),Gt.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(St.layers)&&(w.pushLight(Lt),Lt.castShadow&&w.pushShadow(Lt))}),X!==Gt&&X.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(St.layers)&&(w.pushLight(Lt),Lt.castShadow&&w.pushShadow(Lt))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),H=this.localClippingEnabled,O=ft.init(this.clippingPlanes,H),O===!0&&ft.setGlobalState(this.clippingPlanes,St),k!==null&&Tt.render(w.state.shadowsArray,Gt,St);let It=new Set;return X.traverse(function(Lt){if(!(Lt.isMesh||Lt.isPoints||Lt.isLine||Lt.isSprite))return;let ie=Lt.material;if(ie)if(Array.isArray(ie))for(let pe=0;pe<ie.length;pe++){let ne=ie[pe];Qe(ne,Gt,St,Lt),It.add(ne)}else Qe(ie,Gt,St,Lt),It.add(ie)}),w=M.pop(),k!==null&&k.renderEnd(),It},this.compileAsync=function(X,St,Gt=null){let It=this.compile(X,St,Gt);return new Promise(Lt=>{function ie(){if(It.forEach(function(pe){let re=Kt.get(pe).currentProgram;(re===void 0||re.isReady())&&It.delete(pe)}),It.size===0){Lt(X);return}setTimeout(ie,10)}kt.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let _n=null;function Pi(X){_n&&_n(X)}function oi(){es.stop()}function Fo(){es.start()}let es=new cm;es.setAnimationLoop(Pi),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(X){_n=X,Ot.setAnimationLoop(X),X===null?es.stop():es.start()},Ot.addEventListener("sessionstart",oi),Ot.addEventListener("sessionend",Fo),this.render=function(X,St){if(St!==void 0&&St.isCamera!==!0){Te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(X,St);let Gt=Ot.enabled===!0&&Ot.isPresenting===!0,It=Z!==null&&(D===null||Gt)&&Z.begin(b,D);if(X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),St.parent===null&&St.matrixWorldAutoUpdate===!0&&St.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Z===null||Z.isCompositing()===!1)&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(St),St=Ot.getCamera()),X.isScene===!0&&X.onBeforeRender(b,X,St,D),w=at.get(X,M.length),w.init(St),w.state.textureUnits=se.getTextureUnits(),M.push(w),nt.multiplyMatrices(St.projectionMatrix,St.matrixWorldInverse),St.isArrayCamera?G.setFromArrayCamera(St):W.setFromProjectionMatrix(nt,Di,St.reversedDepth),H=this.localClippingEnabled,O=ft.init(this.clippingPlanes,H),T=_t.get(X,x.length),T.init(),x.push(T),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let pe=b.xr.getDepthSensingMesh();pe!==null&&Lr(pe,St,-1/0,b.sortObjects)}Lr(X,St,0,b.sortObjects),T.finish(),k!==null&&k.updateLights(w.state.lightsArray),b.sortObjects===!0&&T.sort(ut,gt),Et=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,Et&&Bt.addToRenderList(T,X),this.info.autoReset===!0&&this.info.reset(),O===!0&&ft.beginShadows();let Lt=w.state.shadowsArray;if(Tt.render(Lt,X,St),O===!0&&ft.endShadows(),(It&&Z.hasRenderPass())===!1){let pe=T.opaque,ne=T.transmissive;if(w.setupLights(),St.isArrayCamera){let re=St.cameras;if(ne.length>0)for(let ye=0,Re=re.length;ye<Re;ye++){let He=re[ye];hr(pe,ne,X,He)}Et&&Bt.render(X);for(let ye=0,Re=re.length;ye<Re;ye++){let He=re[ye];Bo(T,X,He,He.viewport)}}else ne.length>0&&hr(pe,ne,X,St),Et&&Bt.render(X),Bo(T,X,St)}D!==null&&L===0&&(se.updateMultisampleRenderTarget(D),se.updateRenderTargetMipmap(D)),It&&Z.end(b),X.isScene===!0&&X.onAfterRender(b,X,St),Ut.resetDefaultState(),E=-1,B=null,M.pop(),M.length>0?(w=M[M.length-1],se.setTextureUnits(w.state.textureUnits),O===!0&&ft.setGlobalState(b.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,k!==null&&k.renderEnd()};function Lr(X,St,Gt,It){if(X.visible===!1)return;if(X.layers.test(St.layers)){if(X.isGroup)Gt=X.renderOrder;else if(X.isLOD)X.autoUpdate===!0&&X.update(St);else if(X.isLight)w.pushLight(X),X.castShadow&&w.pushShadow(X);else if(X.isSprite){let pe=St.isArrayCamera?G:W;if(!X.frustumCulled||X.intersectsFrustum(pe)){It&&et.setFromMatrixPosition(X.matrixWorld).applyMatrix4(nt);let ne=tt.update(X),re=X.material;re.visible&&T.push(X,ne,re,Gt,et.z,null,St)}}else if(X.isMesh||X.isLine||X.isPoints){let pe=St.isArrayCamera?G:W;if(!X.frustumCulled||X.intersectsFrustum(pe)){let ne=tt.update(X),re=X.material;if(It&&(X.boundingSphere!==void 0?(X.boundingSphere===null&&X.computeBoundingSphere(),et.copy(X.boundingSphere.center)):(ne.boundingSphere===null&&ne.computeBoundingSphere(),et.copy(ne.boundingSphere.center)),et.applyMatrix4(X.matrixWorld).applyMatrix4(nt)),Array.isArray(re)){let ye=ne.groups;for(let Re=0,He=ye.length;Re<He;Re++){let ge=ye[Re],ze=re[ge.materialIndex];ze&&ze.visible&&T.push(X,ne,ze,Gt,et.z,ge,St)}}else re.visible&&T.push(X,ne,re,Gt,et.z,null,St)}}}let ie=X.children;for(let pe=0,ne=ie.length;pe<ne;pe++)Lr(ie[pe],St,Gt,It)}function Bo(X,St,Gt,It){let{opaque:Lt,transmissive:ie,transparent:pe}=X;w.setupLightsView(Gt),O===!0&&ft.setGlobalState(b.clippingPlanes,Gt),It&&Ht.viewport(q.copy(It)),Lt.length>0&&Os(Lt,St,Gt),ie.length>0&&Os(ie,St,Gt),pe.length>0&&Os(pe,St,Gt),Ht.buffers.depth.setTest(!0),Ht.buffers.depth.setMask(!0),Ht.buffers.color.setMask(!0),Ht.setPolygonOffset(!1)}function hr(X,St,Gt,It){if((Gt.isScene===!0?Gt.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[It.id]===void 0){let ge=kt.has("EXT_color_buffer_half_float")||kt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[It.id]=new Ei(1,1,{generateMipmaps:!0,type:ge?$i:xi,minFilter:wr,samples:Math.max(4,Vt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let ie=w.state.transmissionRenderTarget[It.id],pe=It.viewport||q;ie.setSize(pe.z*b.transmissionResolutionScale,pe.w*b.transmissionResolutionScale);let ne=b.getRenderTarget(),re=b.getActiveCubeFace(),ye=b.getActiveMipmapLevel();b.setRenderTarget(ie),b.getClearColor(z),$=b.getClearAlpha(),$<1&&b.setClearColor(16777215,.5),b.clear(),Et&&Bt.render(Gt);let Re=b.toneMapping;b.toneMapping=hs;let He=It.viewport;if(It.viewport!==void 0&&(It.viewport=void 0),w.setupLightsView(It),O===!0&&ft.setGlobalState(b.clippingPlanes,It),Os(X,Gt,It),se.updateMultisampleRenderTarget(ie),se.updateRenderTargetMipmap(ie),kt.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let ze=0,hn=St.length;ze<hn;ze++){let sn=St[ze],{object:rn,geometry:Hn,material:xe,group:Wn}=sn;if(xe.side===we&&rn.layers.test(It.layers)){let qe=xe.side;xe.side=Yn,xe.needsUpdate=!0,nl(rn,Gt,It,Hn,xe,Wn),xe.side=qe,xe.needsUpdate=!0,ge=!0}}ge===!0&&(se.updateMultisampleRenderTarget(ie),se.updateRenderTargetMipmap(ie))}b.setRenderTarget(ne,re,ye),b.setClearColor(z,$),He!==void 0&&(It.viewport=He),b.toneMapping=Re}function Os(X,St,Gt){let It=St.isScene===!0?St.overrideMaterial:null;for(let Lt=0,ie=X.length;Lt<ie;Lt++){let pe=X[Lt],{object:ne,geometry:re,group:ye}=pe,Re=pe.material;Re.allowOverride===!0&&It!==null&&(Re=It),ne.layers.test(Gt.layers)&&nl(ne,St,Gt,re,Re,ye)}}function nl(X,St,Gt,It,Lt,ie){k!==null&&Lt.isNodeMaterial&&k.setObject(X,Lt),X.onBeforeRender(b,St,Gt,It,Lt,ie),X.modelViewMatrix.multiplyMatrices(Gt.matrixWorldInverse,X.matrixWorld),X.normalMatrix.getNormalMatrix(X.modelViewMatrix),Lt.onBeforeRender(b,St,Gt,It,X,ie),Lt.transparent===!0&&Lt.side===we&&Lt.forceSinglePass===!1?(Lt.side=Yn,Lt.needsUpdate=!0,b.renderBufferDirect(Gt,St,It,Lt,X,ie),Lt.side=Ks,Lt.needsUpdate=!0,b.renderBufferDirect(Gt,St,It,Lt,X,ie),Lt.side=we):b.renderBufferDirect(Gt,St,It,Lt,X,ie),X.onAfterRender(b,St,Gt,It,Lt,ie)}function zo(X){let St=0;for(let Gt of X)Gt.texture!==null&&St++;return St}function Fs(X,St,Gt){St.isScene!==!0&&(St=mt);let It=Kt.get(X),Lt=w.state.lights,ie=w.state.shadowsArray,pe=Lt.state.version,ne=j.getParameters(X,Lt.state,ie,St,Gt,w.state.lightProbeGridArray),re=j.getProgramCacheKey(ne),ye=It.programs;It.environment=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?St.environment:null,It.fog=St.fog;let Re=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap;It.envMap=I.get(X.envMap||It.environment,Re),It.envMapRotation=It.environment!==null&&X.envMap===null?St.environmentRotation:X.envMapRotation,ye===void 0&&(X.addEventListener("dispose",$t),ye=new Map,It.programs=ye,It.programVariants=new Map);let He=ye.get(re);if(He!==void 0){if(It.currentProgram===He&&It.lightsStateVersion===pe)return Dr(X,ne),He}else ne.uniforms=j.getUniforms(X),k!==null&&X.isNodeMaterial&&k.build(X,Gt,ne),X.onBeforeCompile(ne,b),He=j.acquireProgram(ne,re),ye.set(re,He),It.uniforms=ne.uniforms;let ge=It.uniforms;return(!X.isShaderMaterial&&!X.isRawShaderMaterial||X.clipping===!0)&&(ge.clippingPlanes=ft.uniform),Dr(X,ne),It.needsLights=nu(X),It.lightsStateVersion=pe,It.needsLights&&(ge.ambientLightColor.value=Lt.state.ambient,ge.sunLights.value=Lt.state.sun,ge.sunLightShadows.value=Lt.state.sunShadow,ge.directionalLights.value=Lt.state.directional,ge.directionalLightShadows.value=Lt.state.directionalShadow,ge.spotLights.value=Lt.state.spot,ge.spotLightShadows.value=Lt.state.spotShadow,ge.rectAreaLights.value=Lt.state.rectArea,ge.ltc_1.value=Lt.state.rectAreaLTC1,ge.ltc_2.value=Lt.state.rectAreaLTC2,ge.pointLights.value=Lt.state.point,ge.pointLightShadows.value=Lt.state.pointShadow,ge.hemisphereLights.value=Lt.state.hemi,ge.sunShadowMatrix.value=Lt.state.sunShadowMatrix,ge.sunShadowCascade.value=Lt.state.sunShadowCascade,ge.directionalShadowMatrix.value=Lt.state.directionalShadowMatrix,ge.spotLightMatrix.value=Lt.state.spotLightMatrix,ge.spotLightMap.value=Lt.state.spotLightMap,ge.pointShadowMatrix.value=Lt.state.pointShadowMatrix),It.numLightProbeGrids=zo(w.state.lightProbeGridArray),It.currentProgram=He,It.uniformsList=null,He}function il(X,St,Gt,It,Lt){let ie=Kt.get(X),pe=ie.currentProgram.id+","+It+","+Lt,ne=ie.programVariants.get(pe);return ne===void 0?(ne=Fs(X,St,Gt),ie.programVariants.set(pe,ne)):(ie.currentProgram=ne,ie.uniformsList=null,ie.outputColorSpace=It,ie.toneMapping=Lt),ne}function sl(X){if(X.uniformsList===null){let St=X.currentProgram.getUniforms();X.uniformsList=Ro.seqWithValue(St.seq,X.uniforms)}return X.uniformsList}function Dr(X,St){let Gt=Kt.get(X);Gt.outputColorSpace=St.outputColorSpace,Gt.batching=St.batching,Gt.batchingColor=St.batchingColor,Gt.instancing=St.instancing,Gt.instancingColor=St.instancingColor,Gt.instancingMorph=St.instancingMorph,Gt.skinning=St.skinning,Gt.morphTargets=St.morphTargets,Gt.morphNormals=St.morphNormals,Gt.morphColors=St.morphColors,Gt.morphTargetsCount=St.morphTargetsCount,Gt.numClippingPlanes=St.numClippingPlanes,Gt.numIntersection=St.numClipIntersection,Gt.vertexAlphas=St.vertexAlphas,Gt.vertexTangents=St.vertexTangents,Gt.toneMapping=St.toneMapping}function eu(X,St,Gt,It,Lt){St.isScene!==!0&&(St=mt),se.resetTextureUnits();let ie=St.fog,pe=It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial?St.environment:null,ne=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Xe.workingColorSpace,re=It.isMeshStandardMaterial||It.isMeshLambertMaterial&&!It.envMap||It.isMeshPhongMaterial&&!It.envMap,ye=I.get(It.envMap||pe,re),Re=It.vertexColors===!0&&!!Gt.attributes.color&&Gt.attributes.color.itemSize===4,He=!!Gt.attributes.tangent&&(!!It.normalMap||It.anisotropy>0),ge=!!Gt.morphAttributes.position,ze=!!Gt.morphAttributes.normal,hn=!!Gt.morphAttributes.color,sn=hs;It.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(sn=b.toneMapping);let rn=Gt.morphAttributes.position||Gt.morphAttributes.normal||Gt.morphAttributes.color,Hn=rn!==void 0?rn.length:0,xe=Kt.get(It),Wn=w.state.lights;if(O===!0&&(H===!0||X!==B)){let Q=X===B&&It.id===E;ft.setState(It,X,Q)}let qe=!1,_s=!1;It.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Wn.state.version||Lt.isBatchedMesh&&xe.batching===!1||!Lt.isBatchedMesh&&xe.batching===!0||Lt.isBatchedMesh&&xe.batchingColor===!0&&Lt._colorsTexture===null||Lt.isBatchedMesh&&xe.batchingColor===!1&&Lt._colorsTexture!==null||Lt.isInstancedMesh&&xe.instancing===!1||!Lt.isInstancedMesh&&xe.instancing===!0||Lt.isSkinnedMesh&&xe.skinning===!1||!Lt.isSkinnedMesh&&xe.skinning===!0||Lt.isInstancedMesh&&xe.instancingColor===!0&&Lt.instanceColor===null||Lt.isInstancedMesh&&xe.instancingColor===!1&&Lt.instanceColor!==null||Lt.isInstancedMesh&&xe.instancingMorph===!0&&Lt.morphTexture===null||Lt.isInstancedMesh&&xe.instancingMorph===!1&&Lt.morphTexture!==null||xe.envMap!==ye||It.fog===!0&&xe.fog!==ie||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==ft.numPlanes||xe.numIntersection!==ft.numIntersection)||xe.vertexAlphas!==Re||xe.vertexTangents!==He||xe.morphTargets!==ge||xe.morphNormals!==ze||xe.morphColors!==hn||xe.morphTargetsCount!==Hn||xe.numLightProbeGrids!==zo(w.state.lightProbeGridArray)?qe=!0:(xe.outputColorSpace!==ne||xe.toneMapping!==sn)&&(_s=!0):(qe=!0,xe.__version=It.version);let wn=xe.currentProgram;(qe===!0||_s===!0)&&(wn=_s===!0?il(It,St,Lt,ne,sn):Fs(It,St,Lt),k&&It.isNodeMaterial&&k.onUpdateProgram(It,wn,xe));let Nr=!1,Bi=!1,Ii=!1,We=wn.getUniforms(),En=xe.uniforms;if(Ht.useProgram(wn.program)&&(Nr=!0,Bi=!0,Ii=!0),It.id!==E&&(E=It.id,Bi=!0),Nr||B!==X){Ht.buffers.depth.getReversed()&&X.reversedDepth!==!0&&(X._reversedDepth=!0,X.updateProjectionMatrix()),We.setValue(K,"projectionMatrix",X.projectionMatrix),We.setValue(K,"viewMatrix",X.matrixWorldInverse);let xt=We.map.cameraPosition;xt!==void 0&&xt.setValue(K,it.setFromMatrixPosition(X.matrixWorld)),Vt.logarithmicDepthBuffer&&We.setValue(K,"logDepthBufFC",2/(Math.log(X.far+1)/Math.LN2)),(It.isMeshPhongMaterial||It.isMeshToonMaterial||It.isMeshLambertMaterial||It.isMeshBasicMaterial||It.isMeshStandardMaterial||It.isShaderMaterial)&&We.setValue(K,"isOrthographic",X.isOrthographicCamera===!0),B!==X&&(B=X,Bi=!0,Ii=!0)}if(xe.needsLights&&(Wn.state.sunShadowMap.length>0&&We.setValue(K,"sunShadowMap",Wn.state.sunShadowMap,se),Wn.state.directionalShadowMap.length>0&&We.setValue(K,"directionalShadowMap",Wn.state.directionalShadowMap,se),Wn.state.spotShadowMap.length>0&&We.setValue(K,"spotShadowMap",Wn.state.spotShadowMap,se),Wn.state.pointShadowMap.length>0&&We.setValue(K,"pointShadowMap",Wn.state.pointShadowMap,se)),Lt.isSkinnedMesh){We.setOptional(K,Lt,"bindMatrix"),We.setOptional(K,Lt,"bindMatrixInverse");let Q=Lt.skeleton;Q&&(Q.boneTexture===null&&Q.computeBoneTexture(),We.setValue(K,"boneTexture",Q.boneTexture,se))}Lt.isBatchedMesh&&(We.setOptional(K,Lt,"batchingTexture"),We.setValue(K,"batchingTexture",Lt._matricesTexture,se),We.setOptional(K,Lt,"batchingIdTexture"),We.setValue(K,"batchingIdTexture",Lt._indirectTexture,se),We.setOptional(K,Lt,"batchingColorTexture"),Lt._colorsTexture!==null&&We.setValue(K,"batchingColorTexture",Lt._colorsTexture,se));let pi=Gt.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&rt.update(Lt,Gt,wn),(Bi||xe.receiveShadow!==Lt.receiveShadow)&&(xe.receiveShadow=Lt.receiveShadow,We.setValue(K,"receiveShadow",Lt.receiveShadow)),(It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial)&&It.envMap===null&&St.environment!==null&&(En.envMapIntensity.value=St.environmentIntensity),En.dfgLUT!==void 0&&(En.dfgLUT.value=V2()),Bi){if(We.setValue(K,"toneMappingExposure",b.toneMappingExposure),xe.needsLights&&rl(En,Ii),ie&&It.fog===!0&&ct.refreshFogUniforms(En,ie),ct.refreshMaterialUniforms(En,It,st,J,w.state.transmissionRenderTarget[X.id]),xe.needsLights&&xe.numLightProbeGrids>0){let Q=v,xt=0;for(let bt of w.state.lightProbeGridArray)bt.texture!==null&&(Q.textures[xt]=bt.texture,Q.min[xt]=bt.boundingBox.min,Q.max[xt]=bt.boundingBox.max,Q.resolution[xt]=bt.resolution,Q.intensity[xt]=bt.intensity,xt++);for(let bt in Q)Q[bt].length=xt;En.probesSH.value=Q.textures,En.probesMin.value=Q.min,En.probesMax.value=Q.max,En.probesResolution.value=Q.resolution,En.probesIntensity.value=Q.intensity}Ro.upload(K,sl(xe),En,se)}if(It.isShaderMaterial&&It.uniformsNeedUpdate===!0&&(Ro.upload(K,sl(xe),En,se),It.uniformsNeedUpdate=!1),It.isSpriteMaterial&&We.setValue(K,"center",Lt.center),We.setValue(K,"modelViewMatrix",Lt.modelViewMatrix),We.setValue(K,"normalMatrix",Lt.normalMatrix),We.setValue(K,"modelMatrix",Lt.matrixWorld),It.uniformsGroups!==void 0){let Q=It.uniformsGroups;for(let xt=0,bt=Q.length;xt<bt;xt++){let Rt=Q[xt];Jt.update(Rt,wn),Jt.bind(Rt,wn)}}return wn}function rl(X,St){X.ambientLightColor.needsUpdate=St,X.sunLights.needsUpdate=St,X.sunLightShadows.needsUpdate=St,X.directionalLights.needsUpdate=St,X.directionalLightShadows.needsUpdate=St,X.pointLights.needsUpdate=St,X.pointLightShadows.needsUpdate=St,X.spotLights.needsUpdate=St,X.spotLightShadows.needsUpdate=St,X.rectAreaLights.needsUpdate=St,X.hemisphereLights.needsUpdate=St}function nu(X){return X.isMeshLambertMaterial||X.isMeshToonMaterial||X.isMeshPhongMaterial||X.isMeshStandardMaterial||X.isShadowMaterial||X.isShaderMaterial&&X.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(X,St,Gt){let It=Kt.get(X);It.__autoAllocateDepthBuffer=X.resolveDepthBuffer===!1,It.__autoAllocateDepthBuffer===!1&&(It.__useRenderToTexture=!1),Kt.get(X.texture).__webglTexture=St,Kt.get(X.depthTexture).__webglTexture=It.__autoAllocateDepthBuffer?void 0:Gt,It.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(X,St){let Gt=Kt.get(X);Gt.__webglFramebuffer=St,Gt.__useDefaultFramebuffer=St===void 0},this.setRenderTarget=function(X,St=0,Gt=0){D=X,R=St,L=Gt;let It=null,Lt=!1,ie=!1;if(X){let ne=Kt.get(X);if(ne.__useDefaultFramebuffer!==void 0){Ht.bindFramebuffer(K.FRAMEBUFFER,ne.__webglFramebuffer),q.copy(X.viewport),F.copy(X.scissor),Y=X.scissorTest,Ht.viewport(q),Ht.scissor(F),Ht.setScissorTest(Y),E=-1;return}else if(ne.__webglFramebuffer===void 0)se.setupRenderTarget(X);else if(ne.__hasExternalTextures)se.rebindTextures(X,Kt.get(X.texture).__webglTexture,Kt.get(X.depthTexture).__webglTexture);else if(X.depthBuffer){let Re=X.depthTexture;if(ne.__boundDepthTexture!==Re){if(Re!==null&&Kt.has(Re)&&(X.width!==Re.image.width||X.height!==Re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(X)}}let re=X.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(ie=!0);let ye=Kt.get(X).__webglFramebuffer;X.isWebGLCubeRenderTarget?(Array.isArray(ye[St])?It=ye[St][Gt]:It=ye[St],Lt=!0):X.samples>0&&se.useMultisampledRTT(X)===!1?It=Kt.get(X).__webglMultisampledFramebuffer:Array.isArray(ye)?It=ye[Gt]:It=ye,q.copy(X.viewport),F.copy(X.scissor),Y=X.scissorTest}else q.copy(pt).multiplyScalar(st).round(),F.copy(Mt).multiplyScalar(st).round(),Y=ht;if(Gt!==0&&(It=N),Ht.bindFramebuffer(K.FRAMEBUFFER,It)&&Ht.drawBuffers(X,It),Ht.viewport(q),Ht.scissor(F),Ht.setScissorTest(Y),Lt){let ne=Kt.get(X.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+St,ne.__webglTexture,Gt)}else if(ie){let ne=St;for(let re=0;re<X.textures.length;re++){let ye=Kt.get(X.textures[re]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+re,ye.__webglTexture,Gt,ne)}}else if(X!==null&&Gt!==0){let ne=Kt.get(X.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ne.__webglTexture,Gt)}E=-1};function ko(X){let St=Kt.get(X);return(St.__readFormat!==X.format||St.__readType!==X.type)&&(St.__readFormat=X.format,St.__readType=X.type,St.__formatReadable=Vt.textureFormatReadable(X.format),St.__typeReadable=Vt.textureTypeReadable(X.type)),St}this.readRenderTargetPixels=function(X,St,Gt,It,Lt,ie,pe,ne=0){if(!(X&&X.isWebGLRenderTarget)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=Kt.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&pe!==void 0&&(re=re[pe]),Array.isArray(re)&&(re=re[0]),re){let ye=Ht.getBoundFramebuffer(K.READ_FRAMEBUFFER);Ht.bindFramebuffer(K.READ_FRAMEBUFFER,re);try{let Re=X.textures[ne],He=Re.format,ge=Re.type;X.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ne);let ze=ko(Re);if(ze.__formatReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}St>=0&&St<=X.width-It&&Gt>=0&&Gt<=X.height-Lt&&K.readPixels(St,Gt,It,Lt,Ft.convert(He),Ft.convert(ge),ie)}finally{Ht.bindFramebuffer(K.READ_FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(X,St,Gt,It,Lt,ie,pe,ne=0){if(!(X&&X.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=Kt.get(X).__webglFramebuffer;if(X.isWebGLCubeRenderTarget&&pe!==void 0&&(re=re[pe]),Array.isArray(re)&&(re=re[0]),re)if(St>=0&&St<=X.width-It&&Gt>=0&&Gt<=X.height-Lt){let ye=Ht.getBoundFramebuffer(K.READ_FRAMEBUFFER);Ht.bindFramebuffer(K.READ_FRAMEBUFFER,re);let Re=X.textures[ne],He=Re.format,ge=Re.type;X.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ne);let ze=ko(Re);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let hn=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,hn),K.bufferData(K.PIXEL_PACK_BUFFER,ie.byteLength,K.STREAM_READ),K.readPixels(St,Gt,It,Lt,Ft.convert(He),Ft.convert(ge),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Ht.bindFramebuffer(K.READ_FRAMEBUFFER,ye);let sn=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Ip(K,sn,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,hn),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,ie),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(hn),K.deleteSync(sn),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(X,St=null,Gt=0){let It=Math.pow(2,-Gt),Lt=Math.floor(X.image.width*It),ie=Math.floor(X.image.height*It),pe=St!==null?St.x:0,ne=St!==null?St.y:0;se.setTexture2D(X,0),Ht.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,Gt,0,0,pe,ne,Lt,ie),Ht.unbindTexture()},this.copyTextureToTexture=function(X,St,Gt=null,It=null,Lt=0,ie=0){let pe,ne,re,ye,Re,He,ge,ze,hn,sn=X.isCompressedTexture?X.mipmaps[ie]:X.image;if(Gt!==null)pe=Gt.max.x-Gt.min.x,ne=Gt.max.y-Gt.min.y,re=Gt.isBox3?Gt.max.z-Gt.min.z:1,ye=Gt.min.x,Re=Gt.min.y,He=Gt.isBox3?Gt.min.z:0;else{let We=Math.pow(2,-Lt);pe=Math.floor(X.width*We),ne=Math.floor(X.height*We),X.isDataArrayTexture?re=sn.depth:X.isData3DTexture?re=Math.floor(sn.depth*We):re=1,ye=0,Re=0,He=0}It!==null?(ge=It.x,ze=It.y,hn=It.z):(ge=0,ze=0,hn=0);let rn=Ft.convert(St.format),Hn=Ft.convert(St.type),xe;St.isData3DTexture?(se.setTexture3D(St,0),xe=K.TEXTURE_3D):St.isDataArrayTexture||St.isCompressedArrayTexture?(se.setTexture2DArray(St,0),xe=K.TEXTURE_2D_ARRAY):(se.setTexture2D(St,0),xe=K.TEXTURE_2D),Ht.activeTexture(K.TEXTURE0),Ht.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,St.flipY),Ht.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,St.premultiplyAlpha),Ht.pixelStorei(K.UNPACK_ALIGNMENT,St.unpackAlignment);let Wn=Ht.getParameter(K.UNPACK_ROW_LENGTH),qe=Ht.getParameter(K.UNPACK_IMAGE_HEIGHT),_s=Ht.getParameter(K.UNPACK_SKIP_PIXELS),wn=Ht.getParameter(K.UNPACK_SKIP_ROWS),Nr=Ht.getParameter(K.UNPACK_SKIP_IMAGES);Ht.pixelStorei(K.UNPACK_ROW_LENGTH,sn.width),Ht.pixelStorei(K.UNPACK_IMAGE_HEIGHT,sn.height),Ht.pixelStorei(K.UNPACK_SKIP_PIXELS,ye),Ht.pixelStorei(K.UNPACK_SKIP_ROWS,Re),Ht.pixelStorei(K.UNPACK_SKIP_IMAGES,He);let Bi=X.isDataArrayTexture||X.isData3DTexture,Ii=St.isDataArrayTexture||St.isData3DTexture;if(X.isDepthTexture){let We=Kt.get(X),En=Kt.get(St),pi=Kt.get(We.__renderTarget),Q=Kt.get(En.__renderTarget);Ht.bindFramebuffer(K.READ_FRAMEBUFFER,pi.__webglFramebuffer),Ht.bindFramebuffer(K.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let xt=0;xt<re;xt++)Bi&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Kt.get(X).__webglTexture,Lt,He+xt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Kt.get(St).__webglTexture,ie,hn+xt)),K.blitFramebuffer(ye,Re,ye+pe,Re+ne,ge,ze,ge+pe,ze+ne,K.DEPTH_BUFFER_BIT,K.NEAREST);Ht.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(Lt!==0||X.isRenderTargetTexture||Kt.has(X)){let We=Kt.get(X),En=Kt.get(St);Ht.bindFramebuffer(K.READ_FRAMEBUFFER,U),Ht.bindFramebuffer(K.DRAW_FRAMEBUFFER,C);for(let pi=0;pi<re;pi++)Bi?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,We.__webglTexture,Lt,He+pi):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,We.__webglTexture,Lt),Ii?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,En.__webglTexture,ie,hn+pi):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,En.__webglTexture,ie),Lt!==0?K.blitFramebuffer(ye,Re,ye+pe,Re+ne,ge,ze,ge+pe,ze+ne,K.COLOR_BUFFER_BIT,K.NEAREST):Ii?K.copyTexSubImage3D(xe,ie,ge,ze,hn+pi,ye,Re,pe,ne):K.copyTexSubImage2D(xe,ie,ge,ze,ye,Re,pe,ne);Ht.bindFramebuffer(K.READ_FRAMEBUFFER,null),Ht.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Ii?X.isDataTexture||X.isData3DTexture?K.texSubImage3D(xe,ie,ge,ze,hn,pe,ne,re,rn,Hn,sn.data):St.isCompressedArrayTexture?K.compressedTexSubImage3D(xe,ie,ge,ze,hn,sn.width,sn.height,re,rn,sn.data):K.texSubImage3D(xe,ie,ge,ze,hn,pe,ne,re,rn,Hn,sn):X.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,ie,ge,ze,pe,ne,rn,Hn,sn.data):X.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,ie,ge,ze,sn.width,sn.height,rn,sn.data):K.texSubImage2D(K.TEXTURE_2D,ie,ge,ze,pe,ne,rn,Hn,sn);Ht.pixelStorei(K.UNPACK_ROW_LENGTH,Wn),Ht.pixelStorei(K.UNPACK_IMAGE_HEIGHT,qe),Ht.pixelStorei(K.UNPACK_SKIP_PIXELS,_s),Ht.pixelStorei(K.UNPACK_SKIP_ROWS,wn),Ht.pixelStorei(K.UNPACK_SKIP_IMAGES,Nr),ie===0&&St.generateMipmaps===!0&&St.mipmapsAutoUpdate===!0&&K.generateMipmap(xe),Ht.unbindTexture()},this.initRenderTarget=function(X){Kt.get(X).__webglFramebuffer===void 0&&se.setupRenderTarget(X)},this.initTexture=function(X){X.isCubeTexture?se.setTextureCube(X,0):X.isData3DTexture?se.setTexture3D(X,0):X.isDataArrayTexture||X.isCompressedArrayTexture?se.setTexture2DArray(X,0):se.setTexture2D(X,0),Ht.unbindTexture()},this.resetState=function(){R=0,L=0,D=null,Ht.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xe._getUnpackColorSpace()}};var vm={type:"change"},Ff={type:"start"},Mm={type:"end"},Ah=new Es,bm=new Xn,W2=Math.cos(70*In.DEG2RAD),Fn=new ot,_i=2*Math.PI,Je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Of=1e-6,Rh=class extends Da{constructor(t,e=null){super(t,e),this.state=Je.NONE,this.target=new ot,this.cursor=new ot,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zs.ROTATE,MIDDLE:Zs.DOLLY,RIGHT:Zs.PAN},this.touches={ONE:js.ROTATE,TWO:js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new ot,this._lastQuaternion=new li,this._lastTargetPosition=new ot,this._quat=new li().setFromUnitVectors(t.up,new ot(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $s,this._sphericalDelta=new $s,this._scale=1,this._panOffset=new ot,this._rotateStart=new Nt,this._rotateEnd=new Nt,this._rotateDelta=new Nt,this._panStart=new Nt,this._panEnd=new Nt,this._panDelta=new Nt,this._dollyStart=new Nt,this._dollyEnd=new Nt,this._dollyDelta=new Nt,this._dollyDirection=new ot,this._mouse=new Nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=q2.bind(this),this._onPointerDown=X2.bind(this),this._onPointerUp=Y2.bind(this),this._onContextMenu=tb.bind(this),this._onMouseWheel=j2.bind(this),this._onKeyDown=K2.bind(this),this._onTouchStart=J2.bind(this),this._onTouchMove=Q2.bind(this),this._onMouseDown=$2.bind(this),this._onMouseMove=Z2.bind(this),this._interceptControlDown=eb.bind(this),this._interceptControlUp=nb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(vm),this.update(),this.state=Je.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Fn.copy(e).sub(this.target),Fn.applyQuaternion(this._quat),this._spherical.setFromVector3(Fn),this.autoRotate&&this.state===Je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_i:n>Math.PI&&(n-=_i),s<-Math.PI?s+=_i:s>Math.PI&&(s-=_i),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Fn.setFromSpherical(this._spherical),Fn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Fn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Fn.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new ot(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new ot(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=Fn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ah.origin.copy(this.object.position),Ah.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ah.direction))<W2?this.object.lookAt(this.target):(bm.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ah.intersectPlane(bm,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Of||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Of||this._lastTargetPosition.distanceToSquared(this.target)>Of?(this.dispatchEvent(vm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?_i/60*this.autoRotateSpeed*t:_i/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Fn.setFromMatrixColumn(e,0),Fn.multiplyScalar(-t),this._panOffset.add(Fn)}_panUp(t,e){this.screenSpacePanning===!0?Fn.setFromMatrixColumn(e,1):(Fn.setFromMatrixColumn(e,0),Fn.crossVectors(this.object.up,Fn)),Fn.multiplyScalar(t),this._panOffset.add(Fn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Fn.copy(s).sub(this.target);let r=Fn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_i*this._rotateDelta.x/e.clientHeight),this._rotateUp(_i*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_i*this._rotateDelta.x/e.clientHeight),this._rotateUp(_i*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function X2(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function q2(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Y2(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Mm),this.state=Je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function $2(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Je.DOLLY;break;case Zs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}break;case Zs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Ff)}function Z2(i){switch(this.state){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function j2(i){this.enabled===!1||this.enableZoom===!1||this.state!==Je.NONE||(i.preventDefault(),this.dispatchEvent(Ff),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Mm))}function K2(i){this.enabled!==!1&&this._handleKeyDown(i)}function J2(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case js.ROTATE:if(this.enableRotate===!1){this.state=Je.NONE;break}this._handleTouchStartRotate(i),this.state=Je.TOUCH_ROTATE;break;case js.PAN:if(this.enablePan===!1){this.state=Je.NONE;break}this._handleTouchStartPan(i),this.state=Je.TOUCH_PAN;break;default:this.state=Je.NONE}break;case 2:switch(this.touches.TWO){case js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Je.TOUCH_DOLLY_PAN;break;case js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Je.TOUCH_DOLLY_ROTATE;break;default:this.state=Je.NONE}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Ff)}function Q2(i){switch(this._trackPointer(i),this.state){case Je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Je.NONE}}function tb(i){this.enabled!==!1&&i.preventDefault()}function eb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function nb(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Ce={w:1316,d:944},er=-28,xn=205,Ph=260,Ih=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862]],nr=[525,579,582,609.5],Ar=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],Rr=[{id:"wejsciowe",hinge:[792.5,867],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],ir={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},Zn=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:93,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],yi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912],view:180},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],wm=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],qa={room:"wc",rect:[936.5,579.4,954.1,667],h:120},vi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},si={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Ze={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},nn={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},Bn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[32.5,461.5,122.5,551.5],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},jn={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},niche:[698.5,862,798,867],mats:{leaves:[710,584,788,626],entrance:[705.5,812,784.5,866.5]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},Ya={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},Lh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},tr=11710122,gn={walls:[{n:"s",at:579,span:[361.5,525],color:tr},{n:"s",at:579,span:[582,607.5],color:tr},{n:"s",at:609.5,span:[524.6,582.4],color:tr,wall:[1,579]},{n:"w",at:525,span:[579,609.9],color:tr,wall:[1,579]},{n:"e",at:582,span:[579,609.9],color:tr,wall:[1,579]},{n:"n",at:862,span:[361.5,607.5],color:tr,open:[452.5,542.5,210,90]},{n:"e",at:361.5,span:[579,862],color:tr},{n:"w",at:607.5,span:[579,862],color:tr,open:[767,857]}],boiler:{x:458,back:635,w:67.5,body:63.5,deep:58,doors:64.5,top:66,belly:73.8,h:171,split:82,slit:148,burner:51},flue:{y:594,z:64,to:525},tank:{x:397,y:650,r:33.5,h:110},blue:{x:380,y:598,r:16,z:[151,188]},grey:{x:584,y:636,r:18,h:52},racks:{x:[363.5,393.5],y:[[706,766],[766,826]],h:130},strips:[[205,822.5,[47,20,30,30,20]],[180,820,[47]],[184,773,[20]],[180,754,[30,47]]],fuses:{x:[408.5,437.5],z:[129,229]},soot:{x:[526.5,546.5],z:[76,106]},grille:{x:[558.5,573.5],z:[221,251]},water:{y:851,copper:61,white:53,from:513,split:446,meter:402,end:371},bins:{rect:[569,667,604,757],z:80,colors:[3116885,1722296,15779870]},lamp:{x:484.5,y:720.5,rim:201,power:1.1}},Io=13026241,cn={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:Io}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},ps={walls:[{n:"w",at:1284,span:[426.5,579],color:Io,open:[426.5,517,230]},{n:"e",at:965.5,span:[552,579],color:Io},{n:"n",at:552,span:[877,965.5],color:10003376,open:[877,903.5]}],table:{x:1196,y:471.75,l:160,w:80,h:76},chairs:[1157,1235],seat:48,plant:{x:1196,y:471.75,r:21,h:27,leaves:22,blooms:1},floorPlant:{x:1200,y:624,r:42,h:82,leaves:34,blooms:4},pendants:{step:32,z:186,power2:.62,power1:.31}},an={room:[965.5,579,1284,912],walls:[{n:"w",at:1284,span:[579,912],color:Io},{n:"e",at:965.5,span:[579,912],color:Io},{n:"n",at:912,span:[965.5,1284],color:Io,open:[1054,1194,230,93]}],depth:58,top:94.5,thick:3.8,plinth:10,drawers:[41.7,73.8],upper:{z0:151.4,z1:224,mid:189,depth:37},towerH:224,south:{filler:4,doors:[43.5,34.5,34.5,44.5,36.5]},east:{tower:[689.5,750],hob:[789,849],uppers:[750,789,849,911.5]},west:{end:689.5,split:789,sink:[974.6,795.2,1018.6,857.2],bowl:[978,798.5,1015,835.5],tap:[981.2,840.6],uppers:[689.5,737,788,849,911.5]},display:{rect:[1244,654.5,1283.5,689.3],h:224},fridge:{at:[966.5,594.8,686],h:179,d:69,split:645.3},tops:{airfryer:{x:1086,y:892,turn:180},kettle:{x:1046,y:895,turn:180},coffee:{x:1256,y:883,turn:225},thermomix:{x:996,y:891,turn:135},soda:{x:979,y:867.5,turn:90}},blind:{rod:[1023,1225],z:244,span:[1045,1204],bottom:163},stars:[[1049,196],[1072,150],[1095,199],[1118,151],[1141,201],[1164,149],[1187,197],[1210,152]].map(([i,t],e)=>[i,t,e%2===1]),pendant:{x:1124.75,y:744,z:186,a:8,h:50,power:.85},spots:{xs:[1032,1124.75,1217],y:872,power:.42}},Em=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],Dh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"],Tm=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],Sm=(([i,,t])=>(i+t)/2)(Zn.find(i=>i.id==="salon").rect),$n={x:[Sm-200,Sm+200],depth:400,top:er+14,board:14,gap:.5,thick:2.5},Bf=Array.from({length:Math.floor($n.depth/($n.board+$n.gap))},(i,t)=>{let e=-$n.gap-t*($n.board+$n.gap);return[e-$n.board,e]}),$a={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,er,2]],skirting:8},ui={over:60,soffit:Ph,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},Rn={x0:383.5,x1:932.5,y:894},Ch=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),Cr=(()=>{let i=ui.over/2,t=Ch(-i,Ce.w+i,4),e=-i,n=Ce.d+i,s=Ce.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),Am=(()=>{let t=Ce.d+15,e=Rn.y+15,n=Rn.x1-15,s=Rn.x0+15;return[...Ch(Ce.w+15,n,9).map(r=>({x:r,y:t})),...Ch(n,s,12).map(r=>({x:r,y:e})),...Ch(s,-15,9).map(r=>({x:r,y:t}))]})(),Nh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=ui.over+3,e=[[-t,-t],[Ce.w+t,-t],[Ce.w+t,Ce.d+t],[-t,Ce.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let h=0;h<c;h++)n.push({x:s+(l-s)*h/c,y:r+(a-r)*h/c,len:i[n.length%i.length]})}),n})(),ji=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],Za=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],Uh=["wc","garderoba","salon","jadalnia","kuchnia","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia","kotlownia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Pe[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Pe[n]=Pe[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Gn(i,t,e,n){let s=new Ca(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),fe),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),fe),s.intensity=l,s.shadow.needsUpdate=!0}}}function Oh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var zf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Nn(n);return s.colorSpace=fe,s.anisotropy=8,s};function Rm({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(b,P,k,N,U,C,R)=>i(new _e(b,P,k,28),N,U,C+k/2,R),c=(b,P,k,N,U,C=1,R=1,L=1)=>i(new Se(b,24,16).scale(C,R,L),P,k,N,U),h=(b,P,k,N,[U,C],R,L,D)=>{let E=[];for(let q=0;q<N;q++){let F=r()*Math.PI*2,Y=U+r()*(C-U),z=R*(.2+r()*.8),$=-Math.sin(F),V=Math.cos(F),J=st=>[b+Math.cos(F)*(1+z*st*st),P+Y*(st-.18*st*st*z/R),k+Math.sin(F)*(1+z*st*st)];for(let st=0;st<5;st++){let ut=J(st/5),gt=J((st+1)/5),pt=L*(1-st/5),Mt=L*(1-(st+1)/5),ht=[ut[0]-$*pt,ut[1],ut[2]-V*pt],W=[ut[0]+$*pt,ut[1],ut[2]+V*pt],G=[gt[0]+$*Mt,gt[1],gt[2]+V*Mt],O=[gt[0]-$*Mt,gt[1],gt[2]-V*Mt];E.push(...ht,...W,...G,...ht,...G,...O)}}let B=new Be;B.setAttribute("position",new he(E,3)),B.computeVertexNormals(),i(B,D)},u=n(5073724,{side:we}),f=n(3360570,{side:we}),[p,d,_,m]=vi.shelf.rect,[g,y,A]=vi.shelf.trays.map(b=>b+1),v=(d+m)/2;{let b=_-11;a(6,5,12,o,b,A,v),h(b,A+11,v,70,[38,72],13,.45,u);for(let[P,k,N]of[[7,-8,74],[-10,-4,70]])e([b,A+11,v],[b+P,A+N-8,v+k],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+P*1.08,A+N,v+k*1.08,1,3.6,1)}{let b=p+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),b,A,v-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,A,v-3).castShadow=!1,a(2.6,2.6,2,n(12159573),b,A+12,v-3)}t([p+5,d+3,_-5,m-3],y,y+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(p+_)/2,y+.8,v),h((p+_)/2,y+7.5,v,26,[6,10],5,.8,f);{let b=p+9,P=v-5;a(3.2,2.8,5,o,b,g,P),e([b,g+5,P],[b+1,g+13,P],.3,u);for(let[k,N,U]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+k,g+N,P+U,1,.7,1),c(.8,n(11026268),b+k,g+N+1,P+U)}{let b=_-9,P=v+3;a(3.6,3.6,.6,o,b,g,P),i(new ln(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,P),c(5,n(3422011,{roughness:1}),b,g+4.9,P,1,.9,1)}{let{rect:[b,,P,k],top:N}=vi.vanity,U=(b+P)/2+12,C=k-5,R=new le({roughness:.3,map:zf(256,256,(L,D,E)=>{L.fillStyle="#19181a",L.fillRect(0,0,D,E);for(let B=0;B<7;B++){let q=r()*D,F=r()*E;L.beginPath(),L.moveTo(q,F);for(let Y=0;Y<6;Y++)L.lineTo(q+=(r()-.3)*50,F+=(r()-.4)*50);L.strokeStyle=B%3?"#b98f45":"#d8d2c8",L.lineWidth=1.5+r()*2.5,L.stroke()}})});a(3.4,3.4,13,R,U,N,C),a(1.4,1.4,2,l,U,N+13,C),a(.5,.5,3,l,U,N+15,C),e([U,N+18,C+1],[U,N+17.6,C-4],.6,l)}let[T,w,x]=qa.rect,M=qa.h,Z=(T+x)/2;{let b=w+11;a(6.2,6.2,9,l,Z,M,b),a(6.5,6.5,2,l,Z,M+8,b);let P=M+10;t([Z-3,b-3,Z+3,b+3],P+.4,P+3.5,n(12618302,{roughness:.4})),t([Z-3.4,b-3.4,Z+3.4,b+3.4],P,P+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),Z,P+8.5,b);for(let[k,N]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([Z,P+3,b],[Z+k,P+22,b+N],.22,n(12618318))}{let b=w+26,P=42,k=20,N=x-7,U=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[P,9.5],[31,2],[31,6]],C=new Me(U.map(B=>new Nt(...B))),R=B=>B.rotateY(-Math.PI/2),L=n(12853279,{roughness:.5});i(R(new Ue(C,{depth:2,bevelEnabled:!1})),L,N,M,b),t([N-2,b+3,N,b+7],M,M+7,L),t([N-2,b+26,N,b+30],M,M+7,L);let D=new le({transparent:!0,roughness:.6,depthWrite:!1,map:zf(840,400,B=>{B.textAlign="center",B.lineJoin="round",B.strokeStyle="#c4201f",B.fillStyle="#f4efe8",B.font="italic bold 170px Georgia, serif",B.lineWidth=34,B.strokeText("Santa",330,142),B.fillText("Santa",330,142),B.font="bold 84px Arial, sans-serif",B.fillText("Stop here!",350,228)})});i(R(new ke(P,k)),D,N-2.15,M+k/2,b+P/2).castShadow=!1;let E=n(16447212,{roughness:.3});for(let[B,q]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,E,N-2.3,M+q,b+B)}{let{y:b,z:P,w:k,h:N}=vi.wallArt,U=vi.room[0]+.5,C=new le({roughness:.8,map:zf(520,560,(D,E,B)=>{D.fillStyle="#27474a",D.fillRect(0,0,E,B),D.fillStyle="#d9bd8e",D.fillRect(10,10,E-20,B-20);let q=(z,$,V,J)=>{D.fillStyle=J;for(let st of[0,Math.PI/4])D.save(),D.translate(z,$),D.rotate(st),D.fillRect(-V,-V,2*V,2*V),D.restore()},F=46;for(let z=36;z<E-20;z+=F*.96)for(let $=36;$<B-20;$+=F*.97){if(z>80&&z<E-80&&$>80&&$<B-80)continue;let V=(Math.round(z/F)+Math.round($/F))%2;q(z,$,13,V?"#1f5a60":"#8a6a45"),q(z,$,6,"#e7d1a8")}D.fillStyle="#e6cfa4",D.fillRect(74,74,E-148,B-148),D.strokeStyle="#9c7a4d",D.lineWidth=3,D.strokeRect(74,74,E-148,B-148);for(let z=130;z<B-100;z+=34)D.beginPath(),D.moveTo(78,z),D.lineTo(E-78,z),D.globalAlpha=.35,D.stroke(),D.globalAlpha=1;let Y=E/2;D.beginPath(),D.moveTo(Y-72,B-118),D.lineTo(Y-72,250),D.arc(Y,250,72,Math.PI,0),D.lineTo(Y+72,B-118),D.closePath(),D.fillStyle="#b4c1c7",D.fill(),D.lineWidth=12,D.strokeStyle="#2c2a28",D.stroke(),D.fillStyle="#6b4c2c",D.font="bold 34px Georgia, serif",D.textAlign="center",D.fillText("TUNISIA",Y,B-84)})}),R=D=>D*k/520,L=n(11571039);t([U,b-k/2,U+1.2,b+k/2],P-N/2,P+N/2,L),i(new ke(k,N).rotateY(Math.PI/2),C,U+1.3,P,b).castShadow=!1,t([U+1.2,b-R(115),U+3.4,b+R(115)],P+N/2-R(150),P+N/2-R(112),n(3116966,{roughness:.6}));for(let[D,E]of[[-1,10119740],[1,2382430]]){let B=i(new De(.4,R(250),R(72)).translate(0,0,D*R(36)),n(E),U+1.6,P-R(52),b+D*R(76));B.rotation.y=D*1.05}}}var ib=Array.from({length:13},(i,t)=>new oe().setHSL(t/12,1,.55)),sb=.62,rb=34;function Cm({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(V,J)=>{let st=t(V,J);return r.has(st)||r.set(st,st.clone()),r.get(st)},l=new ve;l.userData.tap=["surface","wc"],i.add(l);let a=(V,J,st=0,ut=0,gt=0,pt=l)=>{let Mt=new Ge(V,J);return Mt.position.set(st,ut,gt),Mt.castShadow=Mt.receiveShadow=!0,pt.add(Mt),Mt},c=([V,J,st,ut],gt,pt,Mt,ht)=>a(new De(st-V,pt-gt,ut-J),Mt,(V+st)/2,(gt+pt)/2,(J+ut)/2,ht),h=([V,J,st,ut],[gt,pt,Mt,ht],W,G,O)=>{let H=new Me([[V,-J],[st,-J],[st,-ut],[V,-ut]].map(nt=>new Nt(...nt)));return H.holes.push(new Sn([[gt,-pt],[Mt,-pt],[Mt,-ht],[gt,-ht]].map(nt=>new Nt(...nt)))),a(new Ue(H,{depth:G-W,bevelEnabled:!1}).rotateX(-Math.PI/2),O,0,W)},u=(V,J,st,ut,gt)=>{let pt=new ot(...V),Mt=new ot(...J),ht=a(new _e(st,st,pt.distanceTo(Mt),12),ut,0,0,0,gt);return ht.position.copy(pt).add(Mt).multiplyScalar(.5),ht.quaternion.setFromUnitVectors(new ot(0,1,0),Mt.sub(pt).normalize()),ht},f=o(15987180,{roughness:.25}),p=o(13225168,{roughness:.25,metalness:.35}),d=o(1776413,{roughness:.5});{let{wall:V,y:J,len:st,width:ut,top:gt}=vi.toilet,pt=[],Mt=st*.45;pt.push([0,-ut*.46]);for(let et=0;et<=24;et++){let mt=-Math.PI/2+Math.PI*et/24;pt.push([Mt+Math.cos(mt)*(st-Mt),Math.sin(mt)*ut/2])}pt.push([0,ut*.46]);let ht=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[gt-5,.97,.98]],W=pt.length,G=[],O=[];for(let[et,mt,Et]of ht)for(let[dt,K]of pt)G.push(V-dt*mt,et,J+K*Et);for(let et=0;et<ht.length-1;et++)for(let mt=0;mt<W;mt++){let Et=et*W+mt,dt=et*W+(mt+1)%W;O.push(Et,dt,Et+W,dt,dt+W,Et+W)}for(let et=1;et<W-1;et++)O.push(0,et+1,et);let H=new Be;H.setAttribute("position",new he(G,3)),H.setIndex(O),H.computeVertexNormals(),a(H,o(15987180,{roughness:.25,side:we}));let nt=(et,mt,Et)=>a(new Ue(new Me(pt.map(([dt,K])=>new Nt(V-1.5-dt*et,-(J+K*et)))),{depth:Et,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,mt);nt(.96,gt-4.4,1.2),nt(.97,gt-1.6,1.4);let it=vi.flush;c([V-1,J-it.w/2,V,J+it.w/2],it.z-it.h/2,it.z+it.h/2,p),c([V-1.5,J-it.w/2+2,V-1,J+2.6],it.z-it.h/2+2,it.z+it.h/2-2,d),c([V-1.5,J+3.2,V-1,J+it.w/2-2],it.z-it.h/2+2,it.z+it.h/2-2,d)}{let{rect:[V,J,st,ut],bottom:gt,top:pt}=vi.vanity,Mt=(V+st)/2,ht=[V+5,J+4.5,st-5,ut-10],W=o(3420984,{roughness:.3});h([V+1,J+1,st-1,ut],ht,gt,pt-4,W),h([V,J,st,ut],ht,pt-4,pt,f);let G=new De(ht[2]-ht[0],11,ht[3]-ht[1]);a(G,o(15987180,{roughness:.25,side:Yn}),(ht[0]+ht[2])/2,pt-5.6,(ht[1]+ht[3])/2).castShadow=!1,a(new _e(2.6,2.6,.8,24),p,Mt,pt-10.6,(ht[1]+ht[3])/2),c([V+1,J+.8,st-1,J+1.1],pt-16.3,pt-15.7,d),u([Mt-8,pt-19,J-1],[Mt+8,pt-19,J-1],.6,p);for(let O of[-7,7])u([Mt+O,pt-19,J-1],[Mt+O,pt-19,J+1],.4,p);a(new _e(2.2,2.4,9,20),p,Mt,pt+4.5,ut-5),u([Mt,pt+6,ut-5],[Mt,pt+5,ut-16],1.1,p),u([Mt,pt+9.5,ut-5],[Mt,pt+12,ut-11],.8,p)}{let{rect:[V,J,st,ut],h:gt,trays:pt}=vi.shelf,Mt=o(13082472,{roughness:.6}),ht=1.8;for(let W of[V,st-ht])c([W,J,W+ht,J+ht],0,gt-ht,Mt),c([W,ut-ht,W+ht,ut],0,gt-ht,Mt),c([W,J,W+ht,ut],gt-ht,gt,Mt);for(let W of pt){let G=[V+ht,J+1,st-ht,ut-1];c(G,W,W+1,d),h(G,[G[0]+1,G[1]+1,G[2]-1,G[3]-1],W+1,W+6,d)}}let _=new ve;_.userData.tap=["lamp","lustro_wc"],_.userData.wall=[1,vi.mirror.wall],i.add(_);let{x:m,z:g,r:y,hook:A,wall:v}=vi.mirror,T=y-2.6,w=T-.7,x=2.4,M=5,Z=V=>V.rotateY(Math.PI);a(new _e(y-.6,y-.6,x-.2,64).rotateX(Math.PI/2),d,m,g,v-x/2,_),a(Z(new Ti(T,96)),o(11846087,{roughness:.12}),m,g,v-x,_);let b=new Me().absarc(0,0,y,0,Math.PI*2);b.holes.push(new Sn().absarc(0,0,T,0,Math.PI*2,!0)),a(new Ue(b,{depth:M-x+.2,bevelEnabled:!1,curveSegments:64}),d,m,g,v-M,_);let P=new _e(w,T,M-x-.3,96,1,!0).rotateX(Math.PI/2);P.setAttribute("color",new he(new Float32Array(P.attributes.position.count*3).fill(1),3)),a(P,new on({vertexColors:!0,toneMapped:!1,side:we}),m,g,v-(M+x)/2+.1,_).castShadow=!1;for(let V of[-1,1])u([m,A,v-1.5],[m+V*y*.86,g+y*.5,v-1.5],.6,d,_);a(new _e(2.4,2.4,4,24).rotateX(Math.PI/2),d,m,A,v-2,_);let k=document.createElement("canvas");k.width=k.height=256;let N=k.getContext("2d"),U=new Nn(k);U.colorSpace=fe;let C=new Ge(Z(new Ti(w,96)),new on({map:U,transparent:!0,depthWrite:!1,toneMapped:!1}));C.position.set(m,g,v-x-.15),_.add(C);let R=(V,J,st=1)=>{let ut=J?[new oe().setRGB(...J.map(O=>O/255),fe)]:ib,gt=O=>{let H=O*(ut.length-1),nt=Math.min(Math.floor(H),Math.max(0,ut.length-2));return ut.length===1?ut[0]:ut[nt].clone().lerp(ut[nt+1],H-nt)},pt=P.attributes.color,Mt=P.attributes.position,ht=new oe(14276562);for(let O=0;O<pt.count;O++){let H=V?gt((Math.atan2(Mt.getY(O),Mt.getX(O))/(2*Math.PI)+1)%1):ht;pt.setXYZ(O,H.r,H.g,H.b)}if(pt.needsUpdate=!0,C.visible=V,!V)return;N.globalCompositeOperation="source-over",N.clearRect(0,0,256,256);let W=N.createConicGradient(Math.PI,128,128);for(let O=0;O<=12;O++)W.addColorStop(O/12,`#${gt(O/12).getHexString()}`);N.fillStyle=W,N.fillRect(0,0,256,256),N.globalCompositeOperation="destination-in";let G=N.createRadialGradient(128,128,0,128,128,128);G.addColorStop(0,"rgba(0,0,0,.03)"),G.addColorStop(.55,"rgba(0,0,0,.12)"),G.addColorStop(.82,"rgba(0,0,0,.42)"),G.addColorStop(1,"rgba(0,0,0,1)"),N.fillStyle=G,N.fillRect(0,0,256,256),C.material.opacity=.35+.65*st,U.needsUpdate=!0};R(!1),Rm({add:a,box:c,rod:u,mat:o});let{x:L,y:D,r:E}=vi.plafon,B=new le({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),q=a(new _e(E,E-1.5,6,48),B,L,e-4,D);q.castShadow=!1,q.userData.tap=["room","wc"];let F=a(new ln(E,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),L,e-1,D);F.castShadow=!1,F.userData.tap=["room","wc"];let Y=Gn(i,L,e-12,D),z=Oh(()=>[...r.values(),...s]);return{setLamp:R,setPlafon:(V,J,st=1)=>{Y.set(V,J,rb*(.3+.7*st)),z(V?n.eye("wc",1/sb-1):1),B.emissive.setRGB(...J.map(ut=>ut/255),fe),B.emissiveIntensity=V?.6+.6*st:0,B.opacity=V?.8:.45},refreshShadows:Y.refresh}}var ja=new ot;function Oi(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;ja.copy(t),ja[n]=0,ja.normalize();let c=.5*o/(o+l),h=1-ja.angleTo(i)/a;return Math.sign(ja[e])===1?h*c:l/(o+l)+c+c*(1-h)}var ms=class i extends De{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new ot,c=new ot,h=new ot(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,_=new ot,m=.5/o;for(let g=0,y=0;g<u.length;g+=3,y+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:_.set(1,0,0),p[y+0]=Oi(_,c,"z","y",r,n),p[y+1]=1-Oi(_,c,"y","z",r,e);break;case 1:_.set(-1,0,0),p[y+0]=1-Oi(_,c,"z","y",r,n),p[y+1]=1-Oi(_,c,"y","z",r,e);break;case 2:_.set(0,1,0),p[y+0]=1-Oi(_,c,"x","z",r,t),p[y+1]=Oi(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),p[y+0]=1-Oi(_,c,"x","z",r,t),p[y+1]=1-Oi(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),p[y+0]=1-Oi(_,c,"x","y",r,t),p[y+1]=1-Oi(_,c,"y","x",r,e);break;case 5:_.set(0,0,-1),p[y+0]=Oi(_,c,"x","y",r,t),p[y+1]=1-Oi(_,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Pm(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var Im=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var Ve=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Nn(n);return s.colorSpace=fe,s.anisotropy=8,s},ob={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},Ci=new on({colorWrite:!1,depthWrite:!1});function Vn({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(P,k)=>{let N=t(P,k);return s.has(N)||s.set(N,N.clone()),s.get(N)},l=(P,k={})=>{let N=new le({map:P,emissiveMap:P,emissive:0,roughness:.95,...k});return r.push(N),N},a=new ve;a.userData.tap=["surface",n],i.add(a);let c=(P,k,N=0,U=0,C=0,R=a)=>{let L=new Ge(P,k);return L.position.set(N,U,C),L.castShadow=L.receiveShadow=!0,R.add(L),L},h=(...P)=>{for(let k of P)k.userData.tap=["room",n],k.castShadow=!1},u=([P,k,N,U],C,R,L,D=0,E=a)=>c(D?new ms(N-P,R-C,U-k,4,D):new De(N-P,R-C,U-k),L,(P+N)/2,(C+R)/2,(k+U)/2,E),f=(P,k,N,U,C,R,L,D)=>c(new _e(P,k,N,28),U,C,R+N/2,L,D),p=(P,k,N,U,C)=>{let R=new ot(...P),L=new ot(...k),D=c(new _e(N,N,R.distanceTo(L),8),U,0,0,0,C);return D.position.copy(R).add(L).multiplyScalar(.5),D.quaternion.setFromUnitVectors(new ot(0,1,0),L.sub(R).normalize()),D},d=(P,k,N,U,C,R,L,D)=>{let E=new Se(1,40,24),B=E.attributes.position,q=Y=>Math.sign(Y)*Math.abs(Y)**.45;for(let Y=0;Y<B.count;Y++){let z=B.getX(Y),$=B.getY(Y),V=B.getZ(Y),J=Math.hypot(z,V)||1,st=Math.max(Math.abs(z),Math.abs(V))/J||1,ut=z/J*J**.6/st**.8,gt=V/J*J**.6/st**.8;B.setXYZ(Y,ut*P/2,q($)*Math.abs($)**.35*N/2,gt*k/2),E.attributes.uv.setXY(Y,ut/2+.5,gt/2+.5)}E.computeVertexNormals();let F=c(E,U,C,R,L);return F.rotation.z=D,F},_=([P,k,N,U],C,R,L,D,E,B)=>{let q=(z,$,V)=>{let J=new z,[st,ut,gt,pt]=[P+$,k+$,N-$,U-$];return J.moveTo(st+V,ut),J.lineTo(gt-V,ut),J.quadraticCurveTo(gt,ut,gt,ut+V),J.lineTo(gt,pt-V),J.quadraticCurveTo(gt,pt,gt-V,pt),J.lineTo(st+V,pt),J.quadraticCurveTo(st,pt,st,pt-V),J.lineTo(st,ut+V),J.quadraticCurveTo(st,ut,st+V,ut),J},F=(z,$,V)=>c(new Ue(z,{depth:V-$,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),B,0,V,0);F(q(Me,.4,E),C,L);let Y=q(Me,0,E);return Y.holes.push(q(Sn,D,Math.max(E-D*.4,1))),F(Y,C,R)},m=P=>{let k=o(yi.find(N=>N.id===n)?.floor==="panel"?12237498:12169896,{roughness:.7});for(let{n:N,at:U,span:[C,R],open:L,color:D,tile:E,joint:B=C,wall:q}of P){let F=E||o(D,{roughness:.95,side:we}),Y=L?.[3]||0,z=N==="n"||N==="s",$=N==="s"||N==="e"?1:-1,V=e-.2,J=[[C,0]];L&&!Y&&J.push([L[0],0],[L[0],L[2]??xn],[L[1],L[2]??xn],[L[1],0]),J.push([R,0],[R,V],[C,V]);let st=it=>it.map(et=>new Nt(...et)),ut=new Me(st(J));Y&&ut.holes.push(new Sn(st([[L[0],Y],[L[0],L[2]],[L[1],L[2]],[L[1],Y]])));let gt=new Ui(ut),{position:pt,normal:Mt,uv:ht}=gt.attributes,W=U+$*.4;for(let it=0;it<pt.count;it++){let et=pt.getX(it),mt=pt.getY(it);E&&ht.setXY(it,(et-B)/E.userData.w,mt/E.userData.h),z?(pt.setXYZ(it,et,mt,W),Mt.setXYZ(it,0,0,$)):(pt.setXYZ(it,W,mt,et),Mt.setXYZ(it,$,0,0))}(N==="n"||N==="e")&&gt.index.array.reverse();let G=q||[z?1:0,U],O=c(gt,F);O.castShadow=!1,O.userData.wall=G;let H=(it,et,mt,Et,dt,K)=>{let[Yt,kt]=[U,U+$*mt].sort((Ht,Zt)=>Ht-Zt),Vt=u(z?[it,Yt,et,kt]:[Yt,it,kt,et],Et,dt,K);Vt.castShadow=!1,Vt.userData.wall=G};if(H(C,R,2.5,e-5,e-.3,o(15855596,{roughness:.45})),E)continue;let nt=8;for(let[it,et]of L&&!Y?[[C,L[0]-nt],[L[1]+nt,R]]:[[C,R]])et>it&&H(it,et,1.4,.3,6,k)}},g=(P,k,N,U)=>c(new Ue(new Me(P.map(C=>new Nt(...C))),{depth:N-k,bevelEnabled:!1}).rotateX(Math.PI/2),U,0,N,0),y=(P,k,N,U,C,R,L,D,E=1.5)=>{let B=P==="s"||P==="e"?1:-1,q=P==="s"||P==="n",[F,Y]=[k+B*.5,k+B*2].sort((V,J)=>V-J);u(q?[N-C/2,F,N+C/2,Y]:[F,N-C/2,Y,N+C/2],U-R/2,U+R/2,L);let z=new ke(C-2*E,R-2*E).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[P]),$=k+B*2.1;c(z,D,q?N:$,U,q?$:N).castShadow=!1},A=(P,k)=>{let N=new ve;return N.userData.wall=[P,k],a.add(N),N},v=({rod:[P,k],z:N,span:[U,C],bottom:R},L,D,E,B)=>{let q=A(1,L),F=L+D*9,Y=N-9,z=(Y-R)/3;p([P,N,F],[k,N,F],1.1,B,q);for(let $ of[P,k])c(new Se(2.4,14,10),B,$,N,F,q);for(let $=0;$<9;$++){let V=U+3+(C-U-6)*$/8;u([V-2.5,F-1.3,V+2.5,F+1.3],Y-.5,N+1.3,E,0,q)}for(let $=0;$<3;$++)u([U,F-.6-$*.5,C,F+.6+$*.5],Y-($+1)*z+.4,Y-$*z,E,0,q);u([U,F-2.6,C,F+2.6],R-3,R+4,E,1.2,q)},T=(P,k,N)=>{u([P-3,N-11,P+3,N+11],k,k+7.6,o(15855596,{roughness:.45}),1);let U=Ve(128,40,()=>{});c(new ke(20,6).rotateY(Math.PI/2),new on({map:U,toneMapped:!1}),P+3.1,k+3.8,N).castShadow=!1;let C=(R,L)=>{let D=U.image.getContext("2d");D.fillStyle="#05070c",D.fillRect(0,0,128,40),D.fillStyle="#31b8ff",[...Im(R,L)].forEach((E,B)=>[...ob[E]].forEach((q,F)=>q==="1"&&D.fillRect(16+B*20+F%3*5,7+Math.floor(F/3)*5,4,4))),D.fillStyle="#ff4a3d",D.fillRect(100,34,18,3),U.needsUpdate=!0};return C(12,0),C},w=(P,k,N,U,C=29)=>{for(let R=0;R<5;R++){let L=R*1.2566+.3,D=P+Math.cos(L)*C,E=k+Math.sin(L)*C;p([P,12,k],[D,7.5,E],1.8,N),c(new Se(3,12,10),U,D,3.4,E)}f(2.4,2.4,32,N,P,10,k)},x=()=>[...s.values(),...r],M;return{track:P=>(r.push(P),P),group:a,onWall:A,isLamp:h,mat:o,textured:l,add:c,tub:_,box:u,cyl:f,rod:p,cushion:d,prism:g,picture:y,blind:v,pixelClock:T,starBase:w,paintWalls:m,materials:x,respond:(P,k,N=[])=>{M??=[...x().map(U=>[U,U.color.clone(),!0]),...N.map(U=>[U,U.color.clone(),!1])];for(let[U,C,R]of M)U.color.copy(C).multiplyScalar(P),R&&U.emissive.copy(C).multiply(k)}}}var Fi=(i,t)=>{let e=new oe(0,0,0),n=new oe;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),fe).multiplyScalar(o*t));return e};function Lm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:h,rod:u,cushion:f,paintWalls:p,pixelClock:d,materials:_}=Vn({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,y=o(15855596,{roughness:.45}),A=o(4396863,{roughness:.12,metalness:.15}),v=o(12896203,{roughness:.3,metalness:.4}),T=o(1513242,{roughness:.35}),[w,x,M,Z]=si.room;p(si.walls);{let{y:q,w:F,len:Y,head:z}=si.bed,$=q-F/2,V=q+F/2,J=M-z,st=J-Y;c([st-4,$-4,J,$],12,36,y),c([st-4,V,J,V+4],12,36,y),c([st-4,$,st,V],12,36,y),c([st+6,$+6,J-6,V-6],.3,12,T),c([st,$,J,V],20,50,o(8358540,{roughness:1}),5),c([J,$+9,M-1,V-9],12,96,A);for(let it of[$-5,V-9])c([J-1,it,M-.5,it+14],.3,98,y);let ut=(it,et,mt,Et)=>{it.fillStyle="#7d62a8";for(let dt=0;dt<6;dt++)it.save(),it.translate(et,mt),it.rotate(dt*Math.PI/3),it.beginPath(),it.ellipse(Et*.6,0,Et*.55,Et*.22,0,0,7),it.fill(),it.restore()},gt=it=>Ve(1024,640,(et,mt,Et)=>{let dt=0;for(let[K,Yt,kt]of it){et.fillStyle=Yt,et.fillRect(dt*mt,0,(K-dt)*mt+1,Et);let Vt=(K-dt)*mt;if(kt)for(let Ht=0;Ht<kt;Ht++){let Zt=dt*mt+Vt*(.15+g()*.7),Kt=Et*(Ht+.2+g()*.6)/kt;et.strokeStyle=kt>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",et.lineWidth=2,et.beginPath(),et.moveTo(Zt,Kt),et.quadraticCurveTo(Zt+(g()-.5)*90,Kt+60,dt*mt+Vt*(.2+g()*.6),Math.min(Et,Kt+130)),et.stroke(),kt>6?ut(et,Zt,Kt,20+g()*9):(et.fillStyle="#d9c9ea",et.beginPath(),et.ellipse(Zt,Kt,9,4,g()*3,0,7),et.fill())}dt=K}et.globalAlpha=.025;for(let K=0;K<40;K++)et.fillStyle=g()<.5?"#000":"#fff",et.beginPath(),et.ellipse(g()*mt,g()*Et,30+g()*130,6+g()*16,g()*3,0,7),et.fill();et.globalAlpha=1}),pt="#33285c",Mt="#a77fc0",G=l(gt([[.1,pt],[.32,Mt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,pt]])),O=J-38,H=st-3;for(let[it,et]of[[$-7,q-.5],[q+.5,V+7]]){let mt=O-H,Et=et-it,dt=new ms(mt,26,Et,6,7),K=dt.attributes.position;for(let Yt=0;Yt<K.count;Yt++){let kt=K.getX(Yt)/mt,Vt=K.getZ(Yt)/Et;dt.attributes.uv.setXY(Yt,.5-kt,.5-Vt)}a(dt,G,(H+O)/2,48,(it+et)/2)}let nt=l(Ve(128,128,it=>{it.fillStyle=Mt,it.fillRect(0,0,128,128),it.fillStyle=pt,it.fillRect(0,78,128,50)}));for(let it of[-1,1])f(46,74,16,nt,J-22,58,q+it*45,.35)}let b=(q,F,Y,z)=>{let $=o(4864562),V=o(11545186,{roughness:.7,side:we});h(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),q,F,Y).castShadow=!1;let J=[q,F+2,Y];for(let st=1;st<=7;st++){let ut=[q+Math.sin(st*.9)*3-st*.7,F+2+z*st/7,Y+Math.cos(st*1.3)*3];if(u(J,ut,.3,$),J=ut,st>2)for(let gt=0;gt<5;gt++){let pt=gt*1.257+st;a(new Se(2,10,6).scale(1,.35,.7),V,ut[0]+Math.cos(pt)*2,ut[1],ut[2]+Math.sin(pt)*2).rotation.set(.4,-pt,.3)}}};for(let[q,F]of si.stands){let{w:Y,d:z,h:$}=si.stand,V=M-1-z,J=q-Y/2,st=q+Y/2;c([V+1.6,J,M-1,st],2,$-2,y),c([V-.5,J-.5,M-1,st+.5],$-2,$,y),c([V,J+.4,V+1.6,st-.4],$/2+.3,$-2.4,A),c([V,J+.4,V+1.6,st-.4],2.4,$/2-.3,y);for(let Mt of[$*.73,$*.28])u([V-1.6,Mt,q-8],[V-1.6,Mt,q+8],.6,v);let ut=M-17,gt=q-F*3;h(5,5.5,1.5,y,ut,$,gt),h(.7,.7,7,v,ut,$+1.5,gt),h(8,5.5,13,o(15327437,{roughness:.9}),ut,$+8,gt),b(M-9,$,q+F*15,34);let pt=c([M-32,q+F*8-6,M-30.6,q+F*8+6],$,$+17,F>0?o(15129796):o(3811874));if(pt.rotation.z=-.15,F<0){let Mt=M-27,ht=q+14;h(3.6,3.6,.6,T,Mt,$,ht),a(new ln(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),Mt,$+1,ht),a(new Se(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),Mt,$+4.9,ht)}}let P;{let{y0:q,y1:F,d:Y,h:z}=si.chest,$=w+1.5,V=$+Y,J=F-q,st=J*.33;c([$,q,V-1.8,F],2,z-2,y),c([$,q-.6,V+.6,F+.6],z-2,z,y);for(let[W,G]of[[q,q+st],[F-st,F]]){c([V-1.8,W+.3,V,G-.3],2.4,z-2.4,y);let O=(W+G)/2;u([V+1.8,z-13,O-9],[V+1.8,z-13,O+9],.7,v)}let ut=(z-4.8)/4;for(let W=0;W<4;W++){c([V-1.8,q+st+.3,V,F-st-.3],2.4+W*ut+.3,2.4+(W+1)*ut-.3,A);let G=2.4+(W+.72)*ut,O=(q+F)/2;u([V+1.8,G,O-10],[V+1.8,G,O+10],.7,v)}let gt=(q+F)/2,pt=$+14,{w:Mt,h:ht}=si.tv;c([pt-2,gt-Mt/2,pt+1.6,gt+Mt/2],z+7,z+7+ht,T),c([pt+1.6,gt-Mt/2+1,pt+1.8,gt+Mt/2-1],z+8.5,z+6+ht,o(723984,{roughness:.12}));for(let W of[-1,1])u([pt,z+7,gt+W*12],[pt+15,z+.8,gt+W*30],.8,v),u([pt,z+7,gt+W*12],[pt-9,z+.8,gt+W*26],.8,v);c([V-25,gt-24,V-2,gt+24],z,z+.4,o(2828846,{roughness:1})),P=d(V-11,z+.4,gt)}{let q=Ve(256,512,(F,Y,z)=>{F.fillStyle="#6d4660",F.fillRect(0,0,Y,z);for(let $=0;$<9e3;$++)F.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][$%3],F.fillRect(g()*Y,g()*z,2,3)});c(si.rug,.4,2.2,l(q,{roughness:1}),.8)}{let{rod:[q,F],z:Y,panels:z}=si.curtains,$=r(1,x),V=x+11,J=o(15328993,{roughness:1,side:we});u([q,Y,V],[F,Y,V],1.2,v,$);for(let st of[q,F])a(new Se(2.2,16,12),v,st,Y,V,$);for(let[st,ut]of z){let gt=Math.round((ut-st)/11),pt=new ke(ut-st,Y+2,gt*10,1),Mt=pt.attributes.position;for(let ht=0;ht<Mt.count;ht++)Mt.setZ(ht,Math.sin((Mt.getX(ht)/(ut-st)+.5)*gt*Math.PI*2)*(Mt.getY(ht)>0?3.6:4.8));pt.computeVertexNormals(),a(pt,J,(st+ut)/2,(Y+4)/2+1,V,$)}}{let{x:q,z:F,w:Y,h:z}=si.picture,$=l(Ve(128,176,V=>{V.fillStyle="#e6dcd0",V.fillRect(0,0,128,176),V.fillStyle="rgba(120,80,104,.8)";for(let[J,st,ut]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])V.beginPath(),V.ellipse(J,st,ut,ut*.55,.3,0,7),V.fill()}));c([q-Y/2,Z-2,q+Y/2,Z-.5],F-z/2,F+z/2,o(11041605,{roughness:.4})),a(new ke(Y-3,z-3).rotateY(Math.PI),$,q,F,Z-2.1).castShadow=!1;for(let[V,J]of si.switches)c([V,Z-1.6,J,Z-.4],101,109,y)}let{x:k,y:N,canopy:U,pendants:C}=si.chandelier,R=new le({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),L=[a(new _e(U,U,3,48),R,k,e-3,N),a(new ln(U,.7,8,64).rotateX(Math.PI/2),o(10984075),k,e-3,N)];for(let q of L)q.castShadow=!1,q.raycast=()=>{};let D=(()=>{let q=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],F=7,Y=($,V)=>{let J=(V+$%2/2)/F*Math.PI*2;return new ot(Math.cos(J)*q[$][1],q[$][0],Math.sin(J)*q[$][1])},z=[];for(let $=0;$<q.length;$++)for(let V=0;V<F;V++)z.push([Y($,V),Y($,V+1)]),$+1<q.length&&z.push([Y($,V),Y($+1,V)],[Y($,V),Y($+1,$%2?V+1:V-1)]);return z})(),E={};for(let[q,F]of[["sypialnia_2",si.chandelier.power2],["sypialnia_1",si.chandelier.power1]]){let Y=new ve;Y.userData.tap=["lamp",q],i.add(Y);let z=new le({color:14203274,roughness:.4,emissive:0}),$=new le({color:15921128,roughness:.4,emissive:0}),V=C[q];for(let[st,ut,gt]of V){let pt=k+st,Mt=N+ut,ht=e-gt;u([pt,e-4,Mt],[pt,ht+11,Mt],.25,o(13617858),Y).castShadow=!1;let W=new ni(new _e(.38,.38,1,5),z,D.length),G=new An;D.forEach(([O,H],nt)=>{G.position.copy(O).add(H).multiplyScalar(.5),G.scale.set(1,O.distanceTo(H),1),G.quaternion.setFromUnitVectors(new ot(0,1,0),H.clone().sub(O).normalize()),G.updateMatrix(),W.setMatrixAt(nt,G.matrix)}),W.position.set(pt,ht,Mt),Y.add(W),a(new Se(12,12,8),Ci,pt,ht,Mt,Y).castShadow=!1,a(new Se(4.2,20,14),$,pt,ht,Mt,Y).castShadow=!1}let J=st=>V.reduce((ut,gt)=>ut+gt[st],0)/V.length;E[q]={bulb:Gn(i,k+J(0),e-J(2),N+J(1)),cage:z,glow:$,power:F,on:!1}}let B=Oh(()=>[..._(),s]);return{setTime:P,refreshShadows(){for(let q of Object.values(E))q.bulb.refresh()},setLamp(q,F,Y,z=1){let $=E[q];$.on=F,$.bulb.set(F,Y,$.power*(.3+.7*z)),$.glow.emissive.setRGB(...Y.map(J=>J/255),fe),$.cage.emissive.copy($.glow.emissive),$.glow.emissiveIntensity=F?1:0,$.cage.emissiveIntensity=F?.35:0;let V=Object.values(E).reduce((J,st)=>J+(st.on?st.power:0),0);B(V?n.eye("sypialnia",V*si.chandelier.adapt):1)}}}var Dm=["sypialnia_2","sypialnia_1"];function gs(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Be;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=Nm(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][f]);let d=Nm(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(d)}}}return a}function Nm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?hi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new mi(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let _=h.getComponent(f,d);l.setComponent(f+u,d,_)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var ab=new Float64Array(1),gE=new Int32Array(ab.buffer);function Um({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,cushion:d,picture:_,blind:m,starBase:g,paintWalls:y,respond:A}=Vn({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[v,T,w,x]=Ze.room,M=a(15724011,{roughness:.5}),Z=a(14924206,{roughness:.6}),b=a(1776672,{roughness:.55}),P=a(12172223,{roughness:.3,metalness:.4}),k=a(13608563,{roughness:.6});y(Ze.walls);{let[ht,W,G,O]=Ze.sofa,H=c(Ve(64,128,(et,mt,Et)=>{for(let dt=0;dt<Et;dt++){let K=Math.abs(Math.sin(dt/Et*Math.PI*4))**.6;et.fillStyle=`rgb(${34+44*K},${40+48*K},${52+54*K})`,et.fillRect(0,dt,mt,1)}et.globalAlpha=.1;for(let dt=0;dt<40;dt++)et.fillStyle=o()<.5?"#000":"#cfd6e6",et.fillRect(o()*mt,o()*Et,12,5)}),{roughness:1});H.map.wrapS=H.map.wrapT=Tn;let nt=et=>{let{position:mt,uv:Et}=et.geometry.attributes;for(let dt=0;dt<mt.count;dt++)Et.setXY(dt,mt.getZ(dt)/60,(mt.getX(dt)-mt.getY(dt))/13);return et};nt(u([ht+2,W,G,O],2,42,H,4)),nt(u([ht+2,W+5,ht+17,O-5],40,74,H,5));let it=(W+O)/2;for(let et of[-1,1])nt(d(50,82,20,H,ht+27,63,it+et*42,-1.2)),nt(h(new _r(11,52,8,20).rotateZ(Math.PI/2),H,ht+52,52,it+et*((O-W)/2-12)))}{let{rect:[ht,W,G,O],h:H}=Ze.desk;u([ht,W,G,O],H-2.5,H,b,1);for(let Vt of[ht+20,G-20])u([Vt-3.5,W+2,Vt+3.5,O-2],.4,3.5,b),u([Vt-4,W+25,Vt+4,W+33],3,H-2,b);let nt=ht+23,it=W+28,et=17,mt=[];f(et+3,et+4,1.5,M,nt,H,it),f(et,et-1,10,M,nt,H+1.5,it);for(let Vt=0;Vt<14;Vt++){let Ht=Vt/14*Math.PI*2,Zt=(Kt,se)=>new ot(Math.cos(Ht)*Kt,se,Math.sin(Ht)*Kt);mt.push(new Pn(new qn([Zt(et-1,11),Zt(et-1,28),Zt(et-1,44),Zt(et*.8,53),Zt(et*.4,58),Zt(1,60)]),14,.22,4))}for(let Vt=14;Vt<46;Vt+=4)mt.push(new ln(et-1,.18,4,32).rotateX(Math.PI/2).translate(0,Vt,0));h(gs(mt.map(Vt=>Vt.toNonIndexed())),M,nt,H,it),f(4,5,3,M,nt,H+59,it),p([nt-et+1,H+24,it],[nt+et-1,H+24,it],.7,k);let Et=G-38,dt=W+22;f(7,7.5,1.5,M,Et,H,dt),p([Et,H+1,dt],[Et,H+32,dt],1,M),u([Et-20,dt-2.5,Et+2,dt+2.5],H+31,H+33,M,.8);let K=Vt=>a(Vt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((Vt,Ht)=>u([G-25,W+4,G-4,W+32],H+Ht*9,H+Ht*9+8.4,K(Vt),1));let Yt=93,kt=T-1;u([691,kt-5,701,kt+5],Yt,Yt+14,a(16053490,{transparent:!0,opacity:.8})),h(new As(8,7,4).rotateY(Math.PI/4),M,696,Yt+17.5,kt),f(.8,.8,8,k,724,Yt,kt);for(let Vt=0;Vt<4;Vt++)u([715+Vt*2,kt-.8,733-Vt*2,kt+.8],Yt+7+Vt*6,Yt+13+Vt*6,M);u([752,kt-6,772,kt+6],Yt,Yt+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((Vt,Ht)=>u([754+Ht*4,kt-4,757+Ht*4,kt+4],Yt+1,Yt+24-Ht*2,a(Vt)))}{let{x:ht,y:W}=Ze.chair;g(ht,W,M,M),u([ht-22,W-22,ht+22,W+20],42,49,a(14258069,{roughness:.9}),3);let G=u([ht-20,W+20,ht+20,W+24],56,96,M,1.9);G.rotation.x=.12,u([ht-3,W+14,ht+3,W+24],42,60,M);for(let O of[-1,1])p([ht+O*21,45,W],[ht+O*26,64,W],1,M),u([ht+O*26-2.5,W-12,ht+O*26+2.5,W+10],64,66.5,M,1);h(new _e(14,11,34,28,1,!0),a(2237223,{side:we}),Ze.desk.rect[2]-42,17.5,Ze.desk.rect[1]+22)}let N=(ht,W,G)=>{p([ht,W,G],[ht-3,W,G],.8,Z),h(new Se(2,14,10).scale(.6,1,1),M,ht-3.4,W,G)},U=([ht,W,G,O],H)=>{u([ht-1.5,W-1,G,O+1],H-2.5,H,Z);for(let nt of[W,O-4])for(let it of[ht,G-5])u([it,nt,it+5,nt+4],.3,H-2.5,M)},C=a(9276298),R=(ht,W,G,O,H)=>{u([ht+.5,W,ht+1.5,G],O,H,C),u([ht,W+.4,ht+1.4,G-.4],O+.4,H-.4,M)};{let ht=Ze.wardrobe.rect,W=Ze.wardrobe.h,[G,O,H,nt]=ht,it=(O+nt)/2;U(ht,W),u([G+1.5,O+1,H,nt-1],9,W-2.5,M),R(G+.3,O+4,it,35,W-6),R(G+.3,it,nt-4,35,W-6),R(G+.3,O+4,nt-4,12,32),u([G,O+4,G+1.5,nt-4],32,34,Z);for(let et of[-1,1])N(G,98,it+et*6),N(G,22,it+et*26)}{let ht=Ze.chest.rect,W=Ze.chest.h,[G,O,H,nt]=ht,it=(O+nt)/2;U(ht,W),u([G+1.5,O+1,H,nt-1],9,W-2.5,M);for(let[K,Yt]of[[O+4,it],[it,nt-4]])for(let[kt,Vt]of[[31,55],[55,W-4]])R(G+.3,K,Yt,kt,Vt),N(G,(kt+Vt)/2,(K+Yt)/2);R(G+.3,O+4,nt-4,11,28),u([G,O+4,G+1.5,nt-4],28,30,Z);for(let K of[-1,1])N(G,19,it+K*28);let et=104,mt=new Me;mt.moveTo(-et/2,0),mt.lineTo(et/2,0),mt.lineTo(et/2,62),mt.bezierCurveTo(et/2-14,74,34,62,24,72),mt.bezierCurveTo(12,84,-12,84,-24,72),mt.bezierCurveTo(-34,62,-et/2+14,74,-et/2,62),h(new Ue(mt,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),M,H-3,W,it).userData.keep=!0;let Et=new Ti(1,48).scale(17,23,1).rotateY(-Math.PI/2);h(Et,a(11450818,{roughness:.08,metalness:.35}),H-5,W+40,it);let dt=[15316899,15785082,12034012,9422746,15986664,14252175];for(let K of[-1,1]){u([H-18,it+K*(et/2)-.8,H-4,it+K*(et/2)+.8],W,W+60,M);for(let Yt of[16,34,50]){h(new _e(13,13,1.4,20,1,!1,K>0?Math.PI:-Math.PI/2,Math.PI/2),M,H-5,W+Yt,it+K*(et/2-1));for(let kt=0;kt<2;kt++){let Vt=7+o()*5;f(1.5,1.6,Vt,a(dt[Math.floor(o()*6)],{roughness:.4}),H-8-kt*3,W+Yt+.7,it+K*(et/2-4-kt*3))}}}for(let[K,Yt]of[[-34,15255245],[4,2763310],[30,15044533]])u([H-28,it+K-8,H-16,it+K+8],W,W+7,a(Yt),1)}{let ht=Ze.shelf.rect,W=Ze.shelf.h,[G,O,H,nt]=ht;U(ht,W),u([H-1.5,O,H,nt],9,W-2,M);for(let et of[O,nt-1.8])u([G,et,H,et+1.8],6,W-2,M);for(let et of[30,62,84,106])u([G+1,O,H,nt],et-2,et,M);R(G+.3,O+4,nt-4,10,27);for(let et of[-1,1])N(G,18,(O+nt)/2+et*20);u([G+5,O+5,H-4,O+36],30,52,a(2068374),2),u([G+5,O+40,H-4,nt-5],30,52,a(9083445),2);for(let et=0;et<13;et++){let mt=12+o()*7;u([H-22,O+6+et*3.4,H-4,O+9+et*3.4],62,62+mt,a([6000442,13589068,4157360,15058250,14253992][et%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([et,mt,Et])=>u([H-28,O+Et,H-6,O+Et+15],et,et+12,a(mt),1.5));let it=new ve;it.position.set(G+20,W,(O+nt)/2),it.rotation.y=-.3,l.add(it),u([-1.5,-36,1.5,36],4,47,b,1,it),u([-7,-12,7,12],0,1,b,0,it),u([-1,-3,1,3],1,5,b,0,it),u([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,it)}{let{rect:[ht,W,G,O],h:H}=Ze.trolley;for(let nt of[ht,G-2])for(let it of[W,O-2])u([nt,it,nt+2,it+2],.3,H,k);for(let nt of[10,38,66]){u([ht+1,W+1,G-1,O-1],nt,nt+1.5,M);for(let it of[W+1,O-2.4])u([ht+1,it,G-1,it+1.4],nt,nt+10,M);for(let it of[ht+1,G-2.4])u([it,W+1,it+1.4,O-1],nt,nt+10,M)}u([ht+6,W+5,G-6,O-6],11.5,26,a(14197705),1),u([ht+6,W+5,G-6,O-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([nt,it,et])=>h(new Se(6,18,14),a(nt,{roughness:1}),ht+it,74,W+et))}{let ht=c(Ve(256,420,(dt,K,Yt)=>{dt.fillStyle="#a2a4a6",dt.fillRect(0,0,K,Yt);for(let kt=0;kt<700;kt++)dt.fillStyle=kt%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",dt.beginPath(),dt.ellipse(o()*K,o()*Yt,6+o()*14,3+o()*6,o()*3,0,7),dt.fill()}),{roughness:1});u(Ze.rug,.4,3,ht,1.2);let{x:W,ys:G,a:O,h:H}=Ze.tables,nt=O/2,it=c(Ve(256,256,dt=>{dt.fillStyle="#d9c3a4",dt.fillRect(0,0,256,256),dt.strokeStyle="rgba(140,110,78,.4)",dt.lineWidth=1.6;for(let K=5;K<128;K+=6)dt.beginPath(),dt.arc(128,128,K,0,7),dt.stroke()}));G.forEach((dt,K)=>{u([W-nt,dt-nt,W+nt,dt+nt],H-1.8,H,b),u([W-nt,dt-nt,W+nt,dt+nt],3,4.8,b);for(let kt of[-1,1])u([W-nt,dt+kt*(nt-.9)-.9,W+nt,dt+kt*(nt-.9)+.9],3,H,b);let Yt=K?dt+nt:dt-nt;for(let kt=0;kt<9;kt++)u([W-nt+1+kt*5,Yt-.7,W-nt+4+kt*5,Yt+.7],3.5,H-2,k);f(20,20,.7,it,W,H,dt)});let et=G[0]-2,mt=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),W,H+.7,et).castShadow=!1;for(let dt=0;dt<7;dt++){let K=dt?6:0,Yt=dt*1.047,kt=W+Math.cos(Yt)*K,Vt=et+Math.sin(Yt)*K,Ht=H+(dt?24:27);p([W,H+3,et],[kt,Ht,Vt],.3,a(5143109)),h(new vr(4,1),a(mt[dt%3],{roughness:.9,flatShading:!0}),kt,Ht,Vt)}let Et=c(Ve(64,64,dt=>{dt.fillStyle="#f0ead9",dt.fillRect(0,0,64,64);for(let K=0;K<26;K++){dt.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][K%3];let Yt=K*2.4,kt=6+K;dt.fillRect(29+Math.cos(Yt)*kt,29+Math.sin(Yt)*kt,6,6)}}));f(5.5,5.5,1.4,Et,W,H+.7,G[1])}let L={};{let ht=c(Ve(512,128,(mt,Et,dt)=>{mt.fillStyle="#efe6e6",mt.fillRect(0,0,Et,dt);for(let K=0;K<15;K++){let Yt=18+K*34,kt=26+K%3*36;if(mt.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][K%3],K%3){mt.beginPath();for(let Vt=0;Vt<10;Vt++){let Ht=Vt*Math.PI/5,Zt=Vt%2?4:9;mt.lineTo(Yt+Math.sin(Ht)*Zt,kt-Math.cos(Ht)*Zt)}mt.fill()}else mt.beginPath(),mt.moveTo(Yt,kt-12),mt.quadraticCurveTo(Yt+4,kt+2,Yt+15,kt+10),mt.lineTo(Yt-15,kt+10),mt.quadraticCurveTo(Yt-4,kt+2,Yt,kt-12),mt.fill()}}));m(Ze.blind,T,1,ht,P);let{y:W,z:G,r:O}=Ze.clock,H=a(13214285,{roughness:.3,metalness:.5}),nt=c(Ve(256,256,mt=>{for(let Et=0;Et<16;Et++)mt.fillStyle=Et%2?"#e3bcc0":"#f4efee",mt.fillRect(Et*16,0,16,256);mt.fillStyle="#a8843a",mt.font="600 26px system-ui, sans-serif",mt.textAlign="center",mt.textBaseline="middle";for(let Et=1;Et<=12;Et++)mt.fillText(Et,128+Math.sin(Et*Math.PI/6)*100,128-Math.cos(Et*Math.PI/6)*100)}));h(new Ti(O-.6,48).rotateY(Math.PI/2),nt,v+2.4,G,W).castShadow=!1,h(new _e(O,O,1.8,48).rotateZ(Math.PI/2),H,v+1.4,G,W),h(new ln(O,.9,10,56).rotateY(Math.PI/2),H,v+2.4,G,W);for(let[mt,Et]of[["h",8],["m",12.5]])L[mt]=h(new _e(.35,.35,Et,8).translate(0,Et/2,0),H,v+3,G,W);let it=Ze.poster,et=c(Ve(192,264,(mt,Et,dt)=>{mt.fillStyle="#efe3df",mt.fillRect(0,0,Et,dt),mt.fillStyle="#8d8763",mt.fillRect(16,18,Et-32,dt-36),mt.fillStyle="#241f1c";for(let K=0;K<150;K++)mt.beginPath(),mt.ellipse(22+o()*(Et-44),24+o()*(dt-48),4+o()*4,3+o()*3,o()*3,0,7),mt.fill();mt.fillStyle="#e6b6cf",mt.font="700 27px system-ui, sans-serif",mt.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((K,Yt)=>mt.fillText(K,Et/2,68+Yt*38))}));_("w",w,it.y,it.z,it.w,it.h,a(14857908,{roughness:.6}),et,2.5);for(let[mt,Et]of Ze.switches)u([mt,x-1.6,Et,x-.4],101,109,M)}let D=new ve;D.userData.tap=["lamp","panele_pn"],i.add(D);let E=new le({color:15329510,roughness:.5,emissive:0});for(let[ht,W]of Ze.tiles.cells){let{x:G,z:O,a:H}=Ze.tiles;u([G+ht*H+.15,x-2.4,G+(ht+1)*H-.15,x-.5],O+W*H+.15,O+(W+1)*H-.15,E,.4,D).castShadow=!1}u([Ze.tiles.x+1,x-2.4,Ze.tiles.x+7,x-.5],Ze.tiles.z-4,Ze.tiles.z,M);let{x:B,y:q,r:F,top:Y,bottom:z}=Ze.lamp,$=new ve,V=a(15132650,{roughness:.5,side:we,flatShading:!0}),J=a(11777209,{roughness:.5,side:we,flatShading:!0});{i.add($),$.userData.tap=["room","pokoj_pn"];let ht=14,W=4,G=(nt,it)=>{let et=(nt+it%2/2)/ht*Math.PI*2;return[Math.cos(et)*F,z+(Y-z)*it/W,Math.sin(et)*F]},O=[],H=[];for(let nt=0;nt<W;nt++)for(let it=0;it<ht;it++){let et=nt%2;O.push(...G(it,nt),...G(it+et,nt+1),...G(it+1,nt)),H.push(...G(it,nt+1),...G(it+1,nt+1),...G(it+1-et,nt))}for(let[nt,it]of[[O,V],[H,J]]){let et=new Be;et.setAttribute("position",new he(nt,3)),et.computeVertexNormals(),h(et,it,B,0,q,$)}f(4,4,7,M,B,e-7.5,q,$).castShadow=!1,p([B,Y-12,q],[B,e-5,q],.4,M,$).castShadow=!1}let st=new le({color:16052974,roughness:.4,emissive:0}),ut=z+13;h(new Se(4.5,20,14),st,B,ut,q,$).castShadow=!1;let gt={bulb:Gn(i,B,ut,q),on:!1,rgb:[255,255,255],power:0},pt={bulb:Gn(i,Ze.tiles.x+28,Ze.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},Mt=(ht,W,G,O,H,nt)=>{Object.assign(ht,{on:O,rgb:H,power:G*(.3+.7*nt)}),ht.bulb.set(O,H,ht.power),W.emissive.setRGB(...H.map(et=>et/255),fe),W.emissiveIntensity=O?.4+.6*nt:0;let it=[gt,pt].reduce((et,mt)=>et+(mt.on?mt.power:0),0);A(it?n.eye("pokoj_pn",it*Ze.lamp.adapt):1,Fi([gt,pt],.006),[s])};return{setTime(ht,W){L.m.rotation.x=-W*Math.PI/30,L.h.rotation.x=-(ht%12+W/60)*Math.PI/6},refreshShadows(){gt.bulb.refresh(),pt.bulb.refresh()},setCeiling(ht,W,G=1){Mt(gt,st,Ze.lamp.power,ht,W,G)},setTiles(ht,W,G=1){Mt(pt,E,Ze.tiles.power,ht,W,G)}}}function Om({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,prism:d,picture:_,blind:m,pixelClock:g,starBase:y,paintWalls:A,respond:v}=Vn({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[T,w,x,M]=nn.room,Z=a(15526630,{roughness:.5}),b=a(5592410,{roughness:.6}),P=a(3618362,{roughness:.6}),k=a(1579292,{roughness:.5}),N=a(11117723,{roughness:.35,metalness:.4}),U=a(13181995,{roughness:.8}),C=a(2377375,{roughness:.8});A(nn.walls);let R={},L=new ci(new Uint8Array([214,212,207,255]),1,1);L.colorSpace=fe,L.needsUpdate=!0;let D=(G,O)=>(R[G]={material:c(L,O)}).material,E=T+.8,B=E+nn.depth;for(let[G,[O,H]]of nn.shelves.entries()){let nt=nn.corner.h,it=(O+H)/2;u([E,O,E+1.5,H],2,nt-2,P);for(let mt of[O,H-1.8])u([E,mt,B-1.5,mt+1.8],.3,nt-2,b);u([E,O-.4,B+.8,H+.4],nt-2.5,nt,b);let et=[42,78,122,155];for(let mt of et)u([E,O+1,B-2,H-1],mt-2,mt,b);u([B-2,O+.4,B,H-.4],2,40,Z),u([B,it-15,B+2.4,it+15],30,36,P),et.forEach((mt,Et)=>{let dt=O+5;for(;dt<H-8;){let K=G?2+o()*2:5+o()*7,Yt=G?16+o()*8:5+o()*13;u([E+6,dt,E+(G?20:17+o()*9),dt+K],mt,mt+Yt,a((G?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),dt+=K+(G?.3:2+o()*6),G&&o()<.07*(Et+1)&&(dt+=9)}})}let q,F=(G,O,H,nt,it,et,mt)=>{let Et=(O+H)/2,dt=(it-nt)/et;for(let[K,Yt]of[[O,Et],[Et,H]])for(let kt=0;kt<et;kt++)u([K+.3,mt,Yt-.3,mt+1.8],nt+kt*dt+.35,nt+(kt+1)*dt-.35,Z,0,G)},Y=(G,O,H)=>{let nt=new ve;return nt.position.set(G,0,O),nt.rotation.y=H,l.add(nt),nt};{let{y0:G,y1:O,h:H}=nn.chest,nt=(G+O)/2,it=(O-G)/2;u([E,G,B-2,O],.3,H-2.5,P),u([E,G,B+.8,O],H-2.5,H,b);let et=Y(B-2,nt,Math.PI/2);F(et,-it,it,2,H-3,3,0);for(let dt of[-1,1])u([dt*4-3.4,1.8,dt*4+3.4,4],61,93,P,0,et);let mt=E+14,Et=nn.tv;u([mt-2,nt-Et.w/2,mt+1.6,nt+Et.w/2],H+5,H+5+Et.h,k,1),u([mt-9,nt-22,mt+11,nt+22],H,H+1.2,k),u([mt-1.5,nt-5,mt+1,nt+5],H+1,H+6,k),u([mt+1.6,nt-Et.w/2+3,mt+1.8,nt+Et.w/2-3],H+9,H+2+Et.h,a(723984,{roughness:.1})),q=g(B-9,H,nt+2)}{let{x:G,y:O,d:H,h:nt}=nn.corner,it=T+.8,et=w+.8,mt=it+H,Et=[[it,et],[G,et],[G,et+H],[mt,O],[it,O]];d(Et,.3,nt-2.5,P),d(Et.map(([Kt,se])=>[Kt+(Kt>it?.8:0),se]),nt-2.5,nt,b);let dt=mt,K=O,Yt=G,kt=et+H,Vt=Math.hypot(Yt-dt,kt-K),Ht=Y((dt+Yt)/2,(K+kt)/2,Math.atan2(K-kt,Yt-dt));F(Ht,-Vt/2+.6,Vt/2-.6,2,nt-3,5,0);for(let Kt of[-1,1])u([Kt*4-3.4,1.8,Kt*4+3.4,4],62,93,P,0,Ht);let Zt=(Kt,se,I,S,lt,tt)=>{let j=new ke(se,lt-S,24,1),ct=j.attributes.position;for(let at=0;at<ct.count;at++)ct.setZ(at,tt(ct.getX(at)+I));j.computeVertexNormals();let _t=h(j,D(Kt,{alphaTest:.5,roughness:.9}),I,(S+lt)/2,0,Ht);_t.castShadow=!1,_t.visible=!1,R[Kt].mesh=_t};Zt("szalik",26,-Vt/2+21.5,104,194,()=>2.4),Zt("koszulka",68,20,90,194,Kt=>2.6+3*Math.max(0,Math.cos((Kt-18)/30*Math.PI/2)))}{let{rect:[G,O,H,nt],h:it}=nn.desk;u([G,O,H,nt],it-2.5,it,k,1);for(let Zt of[G+14,H-14])u([Zt-3.5,O+2,Zt+3.5,nt-2],.4,3.5,k),u([Zt-4,O+22,Zt+4,O+30],3,it-2,k);let et=G+76;u([et-31,O+14,et+31,O+17],it+5,it+38,k,.8),u([et-30,O+17,et+30,O+17.3],it+6.5,it+37,a(789777,{roughness:.12})),u([et-12,O+6,et+12,O+24],it,it+1,P),u([et-2.5,O+12,et+2.5,O+15],it+1,it+12,P);let mt=a(4869460,{roughness:.4,metalness:.25}),Et=G+25,dt=O+15,K=it+2.4,Yt=(Zt,Kt=.75)=>new on({color:new oe().setHSL(Zt*.83,.9,.5).multiplyScalar(Kt)});u([Et-15,dt+1,Et+15,dt+23],it,K,k,.8),u([Et-17.7,dt,Et+17.7,dt+25.9],K,K+2.2,mt,.7);for(let Zt=0;Zt<15;Zt++){let Kt=Et-16+Zt*2.15,se=Yt(Zt/14);u([Kt,dt+6.2,Kt+2.1,dt+16.6],K+2.2,K+2.35,se).castShadow=!1;for(let I=0;I<5;I++)u([Kt+.25,dt+6.4+I*2.05,Kt+1.85,dt+8+I*2.05],K+2.35,K+2.7,k);u([Et-17+Zt*2.27,dt+25.7,Et-14.8+Zt*2.27,dt+26.2],K+.3,K+1,Yt(Zt/14,1)).castShadow=!1}u([Et-6,dt+17.8,Et+5,dt+24.4],K+2.2,K+2.35,a(3685185,{roughness:.3}));let kt=new ve;kt.position.set(Et,K+2,dt+2.4),kt.rotation.x=-.32,l.add(kt);for(let[Zt,Kt,se,I,S]of[[35.4,23,.8,0,mt],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])h(new De(Zt,Kt,se),S,0,12,I,kt);u([et-25,O+30,et+18,O+44],it,it+2.4,a(2368810),.8);for(let Zt=0;Zt<4;Zt++)for(let Kt=0;Kt<14;Kt++)u([et-24+Kt*2.95,O+31+Zt*3.1,et-21.6+Kt*2.95,O+33.5+Zt*3.1],it+2.4,it+3,P);u([H-28,O+27,H-1,O+57],it,it+.4,U,0),u([H-27.2,O+27.8,H-1.8,O+56.2],it+.1,it+.6,a(2302246,{roughness:1})),h(new Se(1,16,10).scale(3,1.8,5),P,H-14,it+1.6,O+41);let Vt=G+6,Ht=O+8;p([Vt,it,Ht],[Vt,it+52,Ht],1,k),p([Vt,it+52,Ht],[Vt+6,it+78,Ht+12],1,k),p([Vt+6,it+78,Ht+12],[Vt+20,it+74,Ht+34],1.4,k)}{let{x:G,y:O}=nn.chair,H=a(1908001,{roughness:.4});y(G,O,k,P,32),u([G-26,O-26,G+26,O+22],42,52,H,4);for(let it of[-1,1])u([G+it*31-3.5,O-14,G+it*31+3.5,O+12],64,67,k,1.2),p([G+it*26,47,O],[G+it*31,64,O],1.6,k);let nt=it=>new Me([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([et,mt])=>new Nt(et*it,42+(mt-42)*it)));for(let[it,et,mt,Et]of[[1,5,Z,1.5],[.955,8,H,0]]){let dt=h(new Ue(nt(it),{depth:et,bevelEnabled:!1}),mt,G,48,O+19+Et);dt.rotation.x=.16}}{let{xs:G,z:O,w:H,h:nt}=nn.posters;G.forEach((it,et)=>_("s",w,it,O,H,nt,Z,D(`plakat_${et+1}`,{roughness:.6}),.2));for(let[it,et]of nn.switches)u([it,w+.4,et,w+1.6],110,118,Z)}{let[G,O,H,nt]=nn.sofa,it=a(10397101,{roughness:1}),et=7;for(let[Et,dt]of[[O,O+et],[nt-et,nt]])u([G,Et,H-8,dt],1,60,it,3);u([G+5,O+et,H-4,nt-et],3,43,it,3);let mt=(nt-O-2*et)/3;for(let Et=0;Et<3;Et++)for(let[dt,K,Yt]of[[43,60,0],[59,77,3]])u([H-24+Yt,O+et+Et*mt,H-5,O+et+(Et+1)*mt],dt,K,it,4);u([H-7,O+6,H-1,nt-3],3,78,it,2),u([G+3.5,O+et+2,H-22,nt-et-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:G,z:O,w:H,h:nt}=nn.graffiti;_("w",x,G,O,H,nt,Z,D("obraz",{roughness:.35}),.2)}{let G=c(Ve(256,256,dt=>{dt.fillStyle="#1c1c1f",dt.fillRect(0,0,256,256);for(let K=0;K<3e3;K++)dt.fillStyle=K%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",dt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(nn.rug.r,nn.rug.r,2.6,G,nn.rug.x,.4,nn.rug.y);let{x:O,y:H,a:nt,h:it}=nn.table,et=nt/2,mt=1.1;u([O-et,H-et,O+et,H+et],it-2.5,it,a(2303533,{roughness:.35}));for(let dt of[-1,1]){for(let K of[-1,1])u([O+dt*(et-mt)-mt,H+K*(et-mt)-mt,O+dt*(et-mt)+mt,H+K*(et-mt)+mt],3,it-2,k);u([O-et,H+dt*(et-mt)-mt,O+et,H+dt*(et-mt)+mt],3,5,k),u([O+dt*(et-mt)-mt,H-et,O+dt*(et-mt)+mt,H+et],3,5,k)}let Et=c(Ve(512,512,dt=>{dt.clearRect(0,0,512,512),dt.lineWidth=4;for(let K=0;K<150;K++){let Yt=o()*6.283,kt=Yt+.5+o()*1.3,Vt=60+o()*185,Ht=40+o()*205;dt.strokeStyle=K%3?"#cbb8a6":"#efe8df",dt.beginPath(),dt.moveTo(256+Math.cos(Yt)*Vt,256+Math.sin(Yt)*Vt),dt.quadraticCurveTo(256+Math.cos((Yt+kt)/2)*235,256+Math.sin((Yt+kt)/2)*235,256+Math.cos(kt)*Ht,256+Math.sin(kt)*Ht),dt.stroke()}for(let K of[40,120,190,246])dt.beginPath(),dt.arc(256,256,K,0,7),dt.stroke()}),{alphaTest:.4,side:we});h(new Ti(21,48).rotateX(-Math.PI/2),Et,O,it+.5,H).castShadow=!1,h(new _e(11.5,9.5,32,28,1,!0),a(2237223,{side:we}),nn.basket.x,16.4,nn.basket.y),m(nn.blind,M,-1,a(4880299,{roughness:1}),N)}let z=new ve;z.userData.tap=["lamp","pasek_pd"],i.add(z);let $=new le({color:15132392,roughness:.6,emissive:0});{let{x:G,y:O}=nn.strip,H=e-.4,nt=h(new De(1.6,H,2.6),$,G,H/2+.2,O,z);nt.rotation.y=Math.PI/4,nt.castShadow=!1,h(new De(20,H,20),Ci,G-7,H/2+.2,O-7,z).castShadow=!1}let V=nn.lamp,J=new ve;J.userData.tap=["room","pokoj_pd"],i.add(J);let st=new le({color:16052714,roughness:.4,emissive:0});{let G=a(10719352,{roughness:.4,metalness:.35}),O=[];O.push(f(8,8,3.5,G,V.x,e-4,V.y,J),p([V.x,V.z+34,V.y],[V.x,e-3,V.y],.5,N,J)),O.push(f(7.5,9,13,G,V.x,V.z+20,V.y,J));for(let nt=0;nt<4;nt++)O.push(h(new ln(8.6,.8,8,32).rotateX(Math.PI/2),G,V.x,V.z+22+nt*3,V.y,J));let H=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(nt=>new Nt(...nt));O.push(h(new qi(new Cs(H).getPoints(36),40),new le({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:we,depthWrite:!1}),V.x,V.z,V.y,J));for(let nt=0;nt<26;nt++){let it=()=>{let Et=o()*6.283,dt=o()*2-1,K=11*Math.sqrt(1-dt*dt);return[V.x+Math.cos(Et)*K,V.z+dt*11,V.y+Math.sin(Et)*K]},et=it(),mt=it();O.push(p(et,et.map((Et,dt)=>Et+(mt[dt]-Et)*.45),.13,N,J))}O.push(h(new Se(5,20,16),st,V.x,V.z,V.y,J));for(let nt of O)nt.castShadow=!1}let ut={bulb:Gn(i,V.x,V.z,V.y),on:!1,rgb:[255,255,255],power:0},gt={bulb:Gn(i,nn.strip.x-13,e/2,nn.strip.y-13),on:!1,rgb:[255,255,255],power:0},pt=(G,O,H,nt,it,et)=>{Object.assign(G,{on:nt,rgb:it,power:H*(.3+.7*et)}),G.bulb.set(nt,it,G.power),O.emissive.setRGB(...it.map(mt=>mt/255),fe),O.emissiveIntensity=nt?.4+.6*et:0,Mt()},Mt=()=>{let G=[ut,gt].reduce((O,H)=>O+(H.on?H.power:0),0);v(G?n.eye("pokoj_pd",G*V.adapt):1,Fi([ut,gt],.004),[s])},ht=null,W=G=>{ht?.image.height!==G?.length&&(ht?.dispose(),ht=G&&new ci(new Uint8Array(G.length*4),1,G.length),ht&&(ht.colorSpace=fe,ht.magFilter=ht.minFilter=bn),!$.emissiveMap!=!ht&&($.needsUpdate=!0),$.emissiveMap=ht),$.color.set(G?2763308:15132392),G&&(G.forEach((O,H)=>ht.image.data.set([...O,255],H*4)),ht.needsUpdate=!0)};return{setTime:q,setPicture(G,O){let{material:H,mesh:nt}=R[G];H.map=H.emissiveMap=O,nt&&(nt.visible=!0)},refreshShadows(){ut.bulb.refresh(),gt.bulb.refresh()},setCeiling(G,O,H=1){pt(ut,st,V.power,G,O,H)},adapt:Mt,setStrip(G,O,H=1){W(null),pt(gt,$,nn.strip.power,G,O,H)},setLeds(G){gt.on||pt(gt,$,nn.strip.power,!0,[255,255,255],1),W(G),$.emissive.set(16777215),$.emissiveIntensity=1;let O=[0,1,2].map(nt=>G.reduce((it,et)=>it+et[nt],0)/G.length),H=Math.max(...O);gt.rgb=H?O.map(nt=>nt*255/H):[0,0,0],gt.power=nn.strip.power*Math.min(1,H/128),gt.bulb.tint(gt.rgb,gt.power),Mt()}}}function Fm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:h,box:u,cyl:f,rod:p,paintWalls:d,respond:_,isLamp:m}=Vn({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,y,A,v]=Bn.room,T=l(16118767,{roughness:.2}),w=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),M=l(13672524,{roughness:.3,metalness:.25}),Z=l(1842206,{roughness:.5}),b=l(13673062,{roughness:.6}),P=({base:F,joint:Y,vein:z,waves:$})=>{let V=a(Ve(1080,1620,(J,st,ut)=>{let gt=st/2,pt=ut/9;for(let Mt=0;Mt<2;Mt++)for(let ht=0;ht<9;ht++){let W=Mt*gt,G=ht*pt;J.save(),J.beginPath(),J.rect(W,G,gt,pt),J.clip(),J.fillStyle=F,J.fillRect(W,G,gt,pt);for(let O=0;O<10;O++){J.save(),J.translate(W+o()*gt,G+o()*pt),J.scale(gt*(.1+o()*.2),pt*(.2+o()*.4));let H=J.createRadialGradient(0,0,0,0,0,1),nt=o()<.5?"60,50,46":"255,250,244";H.addColorStop(0,`rgba(${nt},.05)`),H.addColorStop(1,`rgba(${nt},0)`),J.fillStyle=H,J.fillRect(-1,-1,2,2),J.restore()}for(let O=0;O<z.n;O++){let H=W+o()*gt,nt=G+o()*pt;J.strokeStyle=O%5?z.color:z.warm,J.lineWidth=.8+o()*1.6,J.beginPath(),J.moveTo(H,nt);for(let it=0;it<7;it++)H+=8+o()*22,nt+=o()*44-20,J.lineTo(H,nt);J.stroke()}if($)for(let O=0;O<8;O++){let H=W+o()*gt,nt=G+pt*(.3+o()*.6);J.strokeStyle="rgba(120,112,106,.2)",J.lineWidth=4,J.beginPath(),J.moveTo(H-34,nt+34),J.lineTo(H,nt),J.lineTo(H+34,nt+34),J.stroke()}J.restore()}J.fillStyle=Y;for(let Mt=0;Mt<=9;Mt++)J.fillRect(0,Mt*pt-1.5,st,3);for(let Mt=0;Mt<=2;Mt++)J.fillRect(Mt*gt-1.5,0,3,ut)}),{roughness:.35,side:we});return V.map.wrapS=V.map.wrapT=Tn,V.userData={w:180,h:270},V},k={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},N=P(k),U=P({...k,waves:!0}),C=P({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});d(Bn.walls.map(F=>({...F,tile:F.dark?C:F.n==="w"?U:N})));let R=l(9069895,{roughness:.25}),L=Bn.band;for(let{n:F,at:Y,span:[z,$],open:V}of Bn.walls)for(let[J,st]of V&&!V[3]?[[z,V[0]-6],[V[1]+6,$]]:[[z,$]]){let ut=F==="s"||F==="e"?[Y+.3,Y+.9]:[Y-.9,Y-.3];u(F==="s"||F==="n"?[J,ut[0],st,ut[1]]:[ut[0],J,ut[1],st],L,L+2,R).castShadow=!1}let D=(F,Y,z)=>{let $=u(F,Y,z,N),{position:V,uv:J,normal:st}=$.geometry.attributes;for(let ut=0;ut<V.count;ut++)J.setXY(ut,((Math.abs(st.getX(ut))>.5?V.getZ(ut):V.getX(ut))+30)/180,(Math.abs(st.getY(ut))>.5?V.getZ(ut)+14:V.getY(ut)+(z-Y)/2)/270);return $};{let{rect:[F,Y,z,$],h:V}=Bn.bath,J=[F,Y,z,$];D([F,$-3,A-.5,$-.8],.3,V-3.4),D([z,Y,A-.5,$-3],.3,V-2),h(J,6,V,17,6,9,T),f(3,3,.8,x,z-34,17,(Y+$)/2);let st=c(new _e(3.4,3.4,1,24).rotateZ(Math.PI/2),x,F+6.4,V-11,(Y+$)/2);st.castShadow=!1;let{x:ut,shower:gt,z:pt}=Bn.mixer;u([ut-14,y+3,ut+14,y+8],pt-2.5,pt+2.5,M,.8);for(let ht of[-1,1])u([ut+ht*9-3,y+.5,ut+ht*9+3,y+4],pt-3,pt+3,M);u([ut-2,y+7,ut+2,y+19],pt-4.6,pt-2.6,M),u([gt-2,y+.5,gt+2,y+5],pt+4,pt+9,M),p([gt,pt-2,y+6],[gt,pt+20,y+9],1.1,M),u([gt-3,y+7,gt+3,y+11],pt+18,pt+27,M,1);let Mt=[[gt,pt-2,y+6],[gt-3,pt-26,y+14],[gt+2,V-34,y+26],[gt+15,V-33,y+28],[ut-4,pt-28,y+13],[ut-3,pt-3,y+6]];c(new Pn(new qn(Mt.map(ht=>new ot(...ht))),48,.7,8),M)}{let{rect:[F,Y,z,$],bottom:V,top:J}=Bn.vanity,st=(Y+$)/2,ut=a(Ve(256,256,W=>{W.fillStyle="#8f8a84",W.fillRect(0,0,256,256);for(let G=0;G<400;G++)W.fillStyle=G%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",W.beginPath(),W.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),W.fill()}),{roughness:.7});u([F+2,Y,z,$],V,J-3,ut),u([F-.5,Y-.5,z,$+.5],J-3,J,ut);let gt=(V+J-3)/2;for(let[W,G]of[[V,gt-.4],[gt+.4,J-3.4]]){u([F,Y+.3,F+2,$-.3],W,G,w);let O=G-7;p([F-3,O,st-13],[F-3,O,st+13],.7,x);for(let H of[-12,12])u([F-3,st+H-1,F,st+H+1],O-.7,O+.7,x)}h([F+4,st-25,F+38,st+25],J,J+14,J+3,1.6,9,T),f(3,3,1,x,F+22,J+3,st),u([z-7,st-2.2,z-2.6,st+2.2],J,J+29,M,.4),u([z-20,st-2,z-3,st+2],J+21,J+23.4,M,.4),u([z-9,st-2,z-3,st+2],J+29.6,J+31,M,.4);let pt=$-9,Mt=z-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),Mt,J,pt),f(1.4,2.2,3,M,Mt,J+12,pt),p([Mt,J+14,pt],[Mt,J+19,pt],.6,M),p([Mt,J+19,pt],[Mt-6,J+19,pt],.6,M);let ht=Bn.mirror;u([A-3,ht.y-ht.w/2,A-.5,ht.y+ht.w/2],ht.z-ht.h/2,ht.z+ht.h/2,x),u([A-3.3,ht.y-ht.w/2+.4,A-3,ht.y+ht.w/2-.4],ht.z-ht.h/2+.4,ht.z+ht.h/2-.4,l(11977416,{roughness:.08}));for(let[W,G]of Bn.switches)u([A-1.6,W,A-.4,G],101,109,w)}{let{rect:[F,Y,z,$],h:V}=Bn.cistern,{y:J,len:st,width:ut,top:gt}=Bn.toilet;D([F,Y,z,$],.3,V);for(let O of[Y,$])u([z-.5,O-.5,z+.4,O+.5],.3,V,R);u([z-.5,Y,z+.4,$],V-.6,V+.3,R),u([z,J-12,z+1,J+12],85,101,w,.4),u([z+1,J-8,z+1.4,J+4],91,95,T),u([z+1,J+4.6,z+1.4,J+8.6],91,95,T);let pt=st*.42,Mt=O=>{let H=new Me;return H.moveTo(0,-ut*.46*O),H.lineTo(pt*O,-ut/2*O),H.absellipse(pt*O,0,(st-pt)*O,ut/2*O,-Math.PI/2,Math.PI/2),H.lineTo(0,ut*.46*O),H.closePath(),H},ht=(O,H,nt,it)=>c(new Ue(Mt(O),{depth:nt-H,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),it,z+.6,nt,J);for(let O=0;O<10;O++){let H=O/9;ht(.55+.43*Math.sin(H*Math.PI/2),9+H*27,12.2+H*27,T)}ht(1,gt-3.4,gt-1.8,w),ht(1.01,gt-1.4,gt+.6,w),f(5.5,5.5,7,l(11022922,{roughness:.3}),F+11,V+.3,J+4),f(5.8,5.8,1.2,M,F+11,V+7.3,J+4);let{x:W,y:G}=Bn.paper;p([W,1,G],[W,66,G],.5,M),c(new ln(8,.5,8,28).rotateX(Math.PI/2),M,W,1.4,G),c(new ln(6.6,.4,8,28).rotateX(Math.PI/2),M,W,32,G),f(5.4,5.4,10,w,W,2,G),c(new _e(5.4,5.4,10,28).rotateX(Math.PI/2),w,W+4,56,G)}{let{rect:[F,Y,z,$],h:V}=Bn.rack;for(let G of[F,z-2.4])for(let O of[Y,$-2.4])u([G,O,G+2.4,O+2.4],.3,V,b);for(let G of[14,46,V-2]){for(let O of[Y+.4,$-2])u([F,O,z,O+1.6],G-2.6,G,b);for(let O=0;O<6;O++)u([F+1+O*5.2,Y,F+4.4+O*5.2,$],G,G+1.4,b)}u([F+4,Y+5,z-4,$-5],15.4,34,w,1);let J=(F+z)/2,st=(Y+$)/2,ut=[];f(6.5,5,11,Z,J,V-.6,st);for(let G=0;G<70;G++){let O=o()*6.283,H=5+o()*17,nt=30+o()*26,it=(et,mt)=>new ot(Math.max(g+2-J,Math.cos(O)*H*et),mt*nt,Math.sin(O)*H*et);ut.push(new Pn(new qn([it(.12,0),it(.3,.55),it(1,1-H/90)]),6,.32,4))}c(gs(ut),l(5929541,{roughness:.9}),J,V+9,st);let[gt,pt,Mt,ht]=Bn.rug,W=l(1918807,{roughness:1});u(Bn.rug,.4,1.8,W,.5);for(let G=pt+2.6;G<ht-1;G+=4.2)u([gt+1,G-1.7,Mt-1,G+1.7],1,3,W,.95)}{let{rect:[F,Y,z,$],h:V,glass:J,column:st}=Bn.shower;h([F,Y,z,$],.3,V,2.4,4,3,T),f(5,5,.6,x,F+45,2.4,Y+45);let ut=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ht of[[z-2.4,Y+2,z-1.8,$-2],[F+2,Y+1.8,z-2,Y+2.4]])u(ht,V+1,J,ut).castShadow=!1;for(let[ht,W]of[[z-2,$-2],[F+1.4,Y+2],[z-2,Y+2]])u([ht-1.3,W-1.3,ht+1.3,W+1.3],V,J,x);let gt=(F+z)/2,pt=(Y+$)/2;u([gt-.5,Y+1.5,gt+.5,Y+2.7],V+1,J,x),u([z-2.7,pt-.5,z-1.5,pt+.5],V+1,J,x);for(let ht of[0,1])u(ht?[z-3,Y+1,z-1,$]:[F,Y+1,z-1,Y+3],V,V+1.6,x);c(new Se(1.8,16,12),x,z-.6,105,Y+14),c(new Se(1.8,16,12),x,z-14,105,Y+.4);let Mt=v-6;p([st,100,Mt],[st,212,Mt],1.1,x),u([st-14,Mt-2.2,st+14,Mt+2.2],98,102.4,x,1.6);for(let ht of[-8,8])p([st+ht,100,Mt],[st+ht,100,v-.5],1.6,x);c(new Pn(new qn([[st,211,Mt],[st,219,Mt-5],[st,220,Mt-22],[st,217,Mt-33],[st,207,Mt-36]].map(ht=>new ot(...ht))),24,1.1,10),x),f(12,12.5,1.4,x,st,205,Mt-36),p([st,190,Mt],[st,190,v-.5],1,x),p([st-2,124,Mt-3],[st+3,130,Mt-12],1.2,x),c(new _e(5,4.4,2,24).rotateX(1),x,st+3,129,Mt-14)}{let Y=g-4,z=l(5583420,{roughness:.7}),$=l(5008198,{roughness:.8});f(5.5,4.6,10,Z,Y,163,366);for(let V=0;V<6;V++){let J=V*1.05,st=7+V%3*3;c(new Se(1,14,10).scale(6.5,.7,3.6),V%2?z:$,Y+Math.cos(J)*4,177+st,366+Math.sin(J)*st).rotation.set(0,-J,.6),p([Y,172,366],[Y+Math.cos(J)*3,176+st,366+Math.sin(J)*(st-2)],.35,$)}f(5.2,5.2,11,w,Y,163,342);for(let V=0;V<9;V++)c(new vr(2.4,1),V%3?T:$,Y+Math.cos(V*2.4)*3.6,163+12.5+V%2*1.5,342+Math.sin(V*2.4)*3.6);for(let V of[323,402]){f(3.8,3.4,6,w,Y,163,V);for(let J=0;J<9;J++)p([Y,168,V],[Y+Math.cos(J*.7)*2.6,176+J%3*2,V+Math.sin(J*.7)*2.6],.5,J%3?l(9404334):$)}}let E=new le({color:16118508,roughness:.4,emissive:0});for(let[F,Y]of Bn.pendants){let z=[],$=[[4,0],[11,-17],[7.5,-25]];for(let st=0;st<12;st++){let ut=st/12*6.283,gt=([pt,Mt])=>new ot(Math.cos(ut)*pt,Mt,Math.sin(ut)*pt);for(let pt=0;pt<2;pt++)z.push(new Pn(new Rs(gt($[pt]),gt($[pt+1])),1,.35,5))}for(let[st,ut]of[$[0],$[2]])z.push(new ln(st,.45,6,32).rotateX(Math.PI/2).translate(0,ut,0));let V=216,J=[c(gs(z),M,F,V,Y),f(3,3,9,M,F,V-8,Y),p([F,V,Y],[F,e-4,Y],.5,Z),f(6,6,3,Z,F,e-4.5,Y),c(new Se(4,20,16),E,F,V-14,Y)];m(...J)}let B=Bn.lamp,q=Gn(i,B.x,B.z,B.y);return{refreshShadows:q.refresh,setCeiling(F,Y,z=1){let $=B.power*(.3+.7*z);q.set(F,Y,$),E.emissive.setRGB(...Y.map(V=>V/255),fe),E.emissiveIntensity=F?.4+.6*z:0,_(F?n.eye("lazienka",$*B.adapt):1,Fi([{on:F,rgb:Y,power:$}],.005),[s])}}}function Bm({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:h,cyl:u,rod:f,paintWalls:p,respond:d,isLamp:_}=Vn({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,y]=jn.room,A=l(3421755,{roughness:.6}),v=l(14931656,{roughness:.85}),T=l(13870438,{roughness:.6}),w=l(1710620,{roughness:.6});p(jn.walls);{let{rect:[b,P,k,N],h:U,split:C}=jn.cabinet,{y1:R,h:L,panel:D,rail:[E,B]}=jn.bench;h([b,P,k-2,N-3],.3,U-2,A);for(let F of[.3,C,U-2.2])h([b,P-.4,k+.4,N-2.4],F,F+2.2,T);h([k-2,P+.4,k,N-3],C+2.6,U-2.6,A),h([k-2,P+.4,k,N-3],2.8,C-.4,A),h([k,P+9,k+.4,N-11],16,C-19,l(11124939,{roughness:.08}));for(let[F,Y]of[[L,80],[80,114],[114,146],[146,C],[C,U]])h([b+.5,N-3.4,k-.8,N],F+.2,Y-.2,v,1.5);let q=(N+R)/2;h([b,N,k-2,R],.3,L-6,A),h([b,N,k,R+.4],L-6,L-4.4,T),h([b,N,k,R+.4],.3,1.8,T);for(let[F,Y]of[[N,q],[q,R]]){h([k-2,F+.3,k,Y-.3],2.2,L-6.4,A),h([b,F+.15,k+.4,Y-.15],L-4.4,L,v,1.6);for(let[z,$]of[[L,86],[86,124],[124,E],[B,D]])h([b,F+.15,b+4,Y-.15],z+.2,$-.2,v,1.7)}h([b,N,b+3,R],E,B,T).userData.keep=!0;for(let F=0;F<6;F++){let Y=N+9+F*(R-N-18)/5,z=b+3;h([z,Y-.8,z+.6,Y+.8],E+4,B-3,w),f([z,B-4,Y],[z+4.5,B-1,Y],.5,w),f([z,E+6,Y],[z+3.5,E+7.5,Y],.5,w),c(new Se(.9,10,8),w,z+4.5,B-1,Y)}}{let{x:b,y:P}=jn.vase,k=[],N=[14865076,12160872];c(new qi([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(C=>new Nt(...C)),8),l(15855595,{roughness:.4,flatShading:!0,side:we}),b,.3,P);let U=[[],[]];for(let C=0;C<11;C++){let R=C*2.4,L=5+C%4*2.6,D=92-C%5*7,E=new ot(Math.max(-11,Math.cos(R)*L),D,Math.sin(R)*L),B=new ot(0,28,0);k.push(new Pn(new Rs(B,E),1,.3,5));for(let q=0;q<26;q++){let F=.52+.5*q/26,Y=B.clone().lerp(E,F),z=q*2.4,$=4.6*Math.sin(Math.PI*Math.min(1,(F-.46)/.62))+.8;U[C%3?0:1].push(new Pn(new Rs(Y,Y.clone().add(new ot(Math.cos(z)*$,7,Math.sin(z)*$))),1,.55,4))}}c(gs(k),l(13085548),b,0,P),U.forEach((C,R)=>c(gs(C),l(N[R],{roughness:1}),b,0,P))}{let b=a(Ve(512,280,(R,L,D)=>{R.fillStyle="#b9a67a",R.fillRect(0,0,L,D),R.strokeStyle="#ddd2ba",R.lineCap="round";for(let E=0;E<26;E++){R.save(),R.translate(E%7*82+Math.floor(E/7)%2*40,Math.floor(E/7)*82+30),R.rotate(o()*6.283),R.lineWidth=4,R.beginPath(),R.moveTo(-46,0),R.quadraticCurveTo(0,-8,46,0),R.stroke(),R.lineWidth=6;for(let B=-4;B<5;B++)for(let q of[-1,1]){let F=26-Math.abs(B)*3.4;R.beginPath(),R.moveTo(B*10,-3),R.lineTo(B*10+12,q*F-3),R.stroke()}R.restore()}}),{roughness:1}),P=([R,L,D,E],B,q)=>{let F=c(new ke(D-R,E-L).rotateX(-Math.PI/2),q,(R+D)/2,B,(L+E)/2);F.castShadow=!1};h(jn.mats.leaves,.4,1.2,l(12166778,{roughness:1})),P(jn.mats.leaves,1.3,b);{let[R,L,D,E]=jn.niche,B=l(jn.walls[1].color,{roughness:.9});h([R,L,D,E],0,.35,l(15131615,{roughness:.4})),h([R,L,R+.4,E],0,xn,B),h([D-.4,L,D,E],0,xn,B),h([R,L,D,E],xn-.4,xn,B)}h(jn.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[k,N,U,C]=jn.mats.entrance;h([k+3,N+3,U-3,C-3],1,1.6,l(2895153,{roughness:1}))}for(let[b,[P,k]]of jn.charms.entries())f([P,k+6,y-1.4],[P,k+22,y-1.4],.3,l(b?3108755:12169892)),c(new _e(6,6,1.4,b?9:28).rotateX(Math.PI/2),b?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),P,k,y-1.4),c(new _e(3.6,3.6,.6,28).rotateX(Math.PI/2),b?l(10474214,{roughness:.3}):l(10850146),P,k,y-2.3);h([jn.switches[0],y-1.6,jn.switches[1],y-.4],101,109,w),h([675,y-1.6,683,y-.4],26,34,w);{let{y0:b,y1:P,z:k}=jn.keys;h([g-1.6,b,g-.4,P],k,k+3,w);for(let N=b+3;N<P;N+=5)f([g-1.4,k,N],[g-3.4,k-2,N],.4,w)}let x=jn.plafon,M=new le({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});_(u(x.r,x.r-2,6,M,x.x,e-7,x.y),c(new ln(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let Z=Gn(i,x.x,e-12,x.y);return{refreshShadows:Z.refresh,setCeiling(b,P,k=1){let N=x.power*(.3+.7*k);Z.set(b,P,N),M.emissive.setRGB(...P.map(U=>U/255),fe),M.emissiveIntensity=b?.5+.5*k:0,M.opacity=b?.75:.4,d(b?n.eye("wiatrolap",N*x.adapt):1,Fi([{on:b,rgb:P,power:N}],.005),[s])}}}function zm({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:h,respond:u,isLamp:f}=Vn({root:i,mat:t,wallHeight:e,room:"garderoba"}),p=r(15328993,{roughness:.85}),d=r(4396863,{roughness:.12,metalness:.15}),_=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});h(Ya.walls);{let{rect:[v,T,w,x],h:M}=Ya.facing,Z=(T+x)/2;l([v,T,w-6,x],.3,7,m),l([v,T,w-2,x],7,M,p),l([w-1.8,T+.2,w,Z-.2],7.4,M-.2,p),l([w-1.8,Z+.2,w-.4,x-.2],7.4,M-.2,_),l([w-.4,Z+.5,w,x-.5],7.8,M-.6,r(11124939,{roughness:.08})),l([w+1.6,Z-5,w+2.8,Z-3.6],78,146,_);for(let b of[82,142])c([w,b,Z-4.3],[w+2,b,Z-4.3],.5,_)}{let{rect:[v,T,w,x],h:M}=Ya.left,Z=(v+w)/2;l([v,T+6,w,x],.3,7,m),l([v,T+2,w,x],7,M,p);for(let[b,P]of[[v,v+1.8],[w-1.8,w]])l([b,T,P,T+2],7,M,p);for(let[b,P]of[[v+2,Z-.2],[Z+.2,w-2]])l([b,T+.2,P,T+2],7.4,M-.2,d)}let g=Ya.lamp,y=new le({color:16184302,roughness:.4,emissive:0,side:we});f(a(5,5,3,p,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,_),o(new qi([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(v=>new Nt(...v)),40),y,g.x,g.z,g.y));let A=Gn(i,g.x,g.z+2,g.y);return{refreshShadows:A.refresh,setCeiling(v,T,w=1){let x=g.power*(.3+.7*w);A.set(v,T,x),y.emissive.setRGB(...T.map(M=>M/255),fe),y.emissiveIntensity=v?.5+.5*w:0,u(v?s.eye("garderoba",x*g.adapt):1,Fi([{on:v,rgb:T,power:x}],.005),[n])}}}function Lo(i,[t,e,n],s=[],{fade:r=.6,base:o=.16,open:l=!1,near:a=40}={}){let c={uLampInv:{value:new Oe},uLampAt:{value:new ot(t,n,e)},uLampColor:{value:new oe(0,0,0)}},h=p=>Number(p).toFixed(2),u=s.map(([p,d,_,m,g])=>`shade *= lampGap(vLampP, vec4(${h(p)}, ${h(d)}, ${h(_)}, ${h(m)}), ${h(g)});`).join(`
`);return{patch:p=>{let d=p.onBeforeCompile,_=p.customProgramCacheKey();p.onBeforeCompile=(m,g)=>{d.call(p,m,g),i.updateWorldMatrix(!0,!1),c.uLampInv.value.copy(i.matrixWorld).invert(),Object.assign(m.uniforms,c),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uLampInv; varying vec3 vLampP;`).replace("#include <project_vertex>",`#include <project_vertex>
vLampP = (uLampInv * modelMatrix * vec4(transformed, 1.0)).xyz;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
          uniform mat4 uLampInv; uniform vec3 uLampAt, uLampColor; varying vec3 vLampP;
          float lampGap(vec3 p, vec4 r, float h) {                 // 1 = promień mija półkę, 0 = półka go zasłania
            float t = (h - p.y) / (uLampAt.y - p.y);
            if (h - p.y < 1.5 || t > 0.99) return 1.0;
            vec2 q = mix(p.xz, uLampAt.xz, t), soft = vec2(1.0 + 4.0 * t);
            vec2 a = smoothstep(r.xy - soft, r.xy + soft, q) * (1.0 - smoothstep(r.zw - soft, r.zw + soft, q));
            return 1.0 - a.x * a.y;
          }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          if (uLampColor.r + uLampColor.g + uLampColor.b > 0.0) {
            vec3 toLamp = uLampAt - vLampP; float far = length(toLamp), shade = 1.0;
            ${u}
            float fall = pow(130.0 / max(far, ${h(a)}), ${h(r)}), facing = max(dot(mat3(uLampInv) * inverseTransformDirection(normal, viewMatrix), toLamp / far), 0.0);
            totalEmissiveRadiance += diffuseColor.rgb * uLampColor * (${h(o)}${l?" * fall":""} + shade * facing * fall);
          }`)},p.customProgramCacheKey=()=>_+"|lamp"+u+r+l+a,p.needsUpdate=!0},set(p,d,_){c.uLampColor.value.setRGB(...d.map(m=>m/255),fe).multiplyScalar(p?_:0)}}}function km({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=Vn({root:i,mat:t,wallHeight:e,room:"spizarnia"}),h=s(9409947,{roughness:.45,metalness:.35}),u=s(13216636,{roughness:.9}),f=s(1908257),p=[];l(Lh.walls);for(let{rect:[A,v,T,w],h:x,shelves:M,side:Z}of Lh.racks){let k=(...N)=>{r(...N).userData.stands=Z};for(let[N,U]of[[A,1],[T,-1]])for(let[C,R]of[[v,1],[w,-1]]){let L=(V,J,st)=>J>0?[V,V+st]:[V-st,V],[D,E]=L(N,U,3.5),[B,q]=L(C,R,.35),[F,Y]=L(N,U,.35),[z,$]=L(C,R,3.5);k([D,B,E,q],1,x,h),k([F,z,Y,$],1,x,h),k([D,z,E,$],.3,1,f)}for(let N=0;N<M;N++){let U=12+(x-13.2)*N/(M-1);for(let C of[v+.4,w-1.2])k([A+.4,C,T-.4,C+.8],U-4,U,h);for(let C of[A+.4,T-1.2])k([C,v+.4,C+.8,w-.4],U-4,U,h);k([A+1.3,v+1.3,T-1.3,w-1.3],U-1,U+.2,u),p.push([A,v,T,w,U])}}let{x:d,y:_,power:m}=Lh.lamp,g=Lo(i,[d,_,e-6],p);for(let A of[...a(),n])g.patch(A);let y=new le({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,y,d,e-2,_),o(4,4,.6,y,d,e-2.5,_)),{setCeiling(A,v,T=1){g.set(A,v,m*(.3+.7*T)),y.emissive.setRGB(...v.map(w=>w/255),fe),y.emissiveIntensity=A?1:0}}}var Bh=0,lb=1,cb=new ot,Hm=new La,kf=new Xn,Gm=new ot,Fh=new Gs,zh=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new kh,this.unassigned=new kh,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new Hf(t[e]));this._compute()}return this}setFromObject(t){let e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){let s=n.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let o=0,l=r.count;o<l;o++){let a=new ot;a.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),e.push(a)}}}),this.setFromPoints(e)}containsPoint(t){let e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){let n=this.faces,s=-1/0,r=1/0;for(let o=0,l=n.length;o<l;o++){let a=n[o],c=a.distanceToPoint(t.origin),h=a.normal.dot(t.direction);if(c>0&&h>=0)return null;let u=h!==0?-c/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,cb)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}_removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}_removeAllVerticesFromFace(t){if(t.outside!==null){let e=t.outside,n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}_deleteFaceVertices(t,e){let n=this._removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{let r=s.next;e.distanceToPoint(s.point)>this.tolerance?this._addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}_resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{let n=e.next,s=this.tolerance,r=null;for(let o=0;o<t.length;o++){let l=t[o];if(l.mark===Bh){let a=l.distanceToPoint(e.point);if(a>s&&(s=a,r=l),s>1e3*this.tolerance)break}}r!==null&&this._addVertexToFace(e,r),e=n}while(e!==null)}return this}_computeExtremes(){let t=new ot,e=new ot,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){let l=this.vertices[r],a=l.point;for(let c=0;c<3;c++)a.getComponent(c)<t.getComponent(c)&&(t.setComponent(c,a.getComponent(c)),n[c]=l);for(let c=0;c<3;c++)a.getComponent(c)>e.getComponent(c)&&(e.setComponent(c,a.getComponent(c)),s[c]=l)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}_computeInitialHull(){let t=this.vertices,e=this._computeExtremes(),n=e.min,s=e.max,r=0,o=0;for(let f=0;f<3;f++){let p=s[f].point.getComponent(f)-n[f].point.getComponent(f);p>r&&(r=p,o=f)}let l=n[o],a=s[o],c,h;r=0,Hm.set(l.point,a.point);for(let f=0,p=this.vertices.length;f<p;f++){let d=t[f];if(d!==l&&d!==a){Hm.closestPointToPoint(d.point,!0,Gm);let _=Gm.distanceToSquared(d.point);_>r&&(r=_,c=d)}}r=-1,kf.setFromCoplanarPoints(l.point,a.point,c.point);for(let f=0,p=this.vertices.length;f<p;f++){let d=t[f];if(d!==l&&d!==a&&d!==c){let _=Math.abs(kf.distanceToPoint(d.point));_>r&&(r=_,h=d)}}let u=[];if(kf.distanceToPoint(h.point)<0){u.push(Ki.create(l,a,c),Ki.create(h,a,l),Ki.create(h,c,a),Ki.create(h,l,c));for(let f=0;f<3;f++){let p=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge(p)),u[f+1].getEdge(1).setTwin(u[p+1].getEdge(0))}}else{u.push(Ki.create(l,c,a),Ki.create(h,l,a),Ki.create(h,a,c),Ki.create(h,c,l));for(let f=0;f<3;f++){let p=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge((3-f)%3)),u[f+1].getEdge(0).setTwin(u[p+1].getEdge(1))}}for(let f=0;f<4;f++)this.faces.push(u[f]);for(let f=0,p=t.length;f<p;f++){let d=t[f];if(d!==l&&d!==a&&d!==c&&d!==h){r=this.tolerance;let _=null;for(let m=0;m<4;m++){let g=this.faces[m].distanceToPoint(d.point);g>r&&(r=g,_=this.faces[m])}_!==null&&this._addVertexToFace(d,_)}}return this}_reindexFaces(){let t=[];for(let e=0;e<this.faces.length;e++){let n=this.faces[e];n.mark===Bh&&t.push(n)}return this.faces=t,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0,n=this.assigned.first().face,s=n.outside;do{let r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}_computeHorizon(t,e,n,s){this._deleteFaceVertices(n),n.mark=lb;let r;e===null?r=e=n.getEdge(0):r=e.next;do{let o=r.twin,l=o.face;l.mark===Bh&&(l.distanceToPoint(t)>this.tolerance?this._computeHorizon(t,o,l,s):s.push(r)),r=r.next}while(r!==e);return this}_addAdjoiningFace(t,e){let n=Ki.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}_addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){let o=e[r],l=this._addAdjoiningFace(t,o);n===null?n=l:l.next.setTwin(s),this.newFaces.push(l.face),s=l}return n.next.setTwin(s),this}_addVertexToHull(t){let e=[];return this.unassigned.clear(),this._removeVertexFromFace(t,t.face),this._computeHorizon(t.point,null,t.face,e),this._addNewFaces(t,e),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let t;for(this._computeInitialHull();(t=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(t);return this._reindexFaces(),this._cleanup(),this}},Ki=class i{constructor(){this.normal=new ot,this.midpoint=new ot,this.area=0,this.constant=0,this.outside=null,this.mark=Bh,this.edge=null}static create(t,e,n){let s=new i,r=new Ka(t,s),o=new Ka(e,s),l=new Ka(n,s);return r.next=l.prev=o,o.next=r.prev=l,l.next=o.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){let t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return Fh.set(t.point,e.point,n.point),Fh.getNormal(this.normal),Fh.getMidpoint(this.midpoint),this.area=Fh.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}},Ka=class{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}},Hf=class{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}},kh=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}};var Hh=class extends Be{constructor(t=[]){super();let e=[],n=[],r=new zh().setFromPoints(t).faces;for(let o=0;o<r.length;o++){let l=r[o],a=l.edge;do{let c=a.head().point;e.push(c.x,c.y,c.z),n.push(l.normal.x,l.normal.y,l.normal.z),a=a.next}while(a!==l.edge)}this.setAttribute("position",new he(e,3)),this.setAttribute("normal",new he(n,3))}};function Vm({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,onWall:h,paintWalls:u,materials:f,isLamp:p}=Vn({root:i,mat:t,wallHeight:e,room:"kotlownia"}),d=s(13833490,{roughness:.4}),_=s(4146250,{roughness:.55}),m=s(1513498,{roughness:.6}),g=s(11843772,{roughness:.35,metalness:.4}),y=s(11569738,{roughness:.35,metalness:.4}),A=s(15657956,{roughness:.5}),v=(C,R,L,D,E=0)=>o(new qi(C.map(B=>new Nt(...B)),48),R,L,E,D),T=(C,R,L,D,E,B)=>{let q=L*.55,F=[];for(let Y=0;Y<=10;Y++)F.push([L*Math.sin(Y*Math.PI/20),D+q-q*Math.cos(Y*Math.PI/20)]);for(let Y=10;Y>=0;Y--)F.push([L*Math.sin(Y*Math.PI/20),E-q+q*Math.cos(Y*Math.PI/20)]);v(F,B,C,R)};u(gn.walls);{let C=h(1,nr[1]),R=e-.5;l(nr,0,R,s(gn.walls[0].color,{roughness:.95}),0,C),l(nr,R,e,s(4014924,{roughness:.9}),0,C)}{let C=h(1,nr[1]),R=nr[3]+.4,L=s(14276045,{roughness:.6});{let{x:[D,E],z:[B,q]}=gn.soot;l([D,R,E,R+.8],B,q,L,0,C),l([D+1.3,R+.8,E-1.3,R+1],B+1.3,q-1.3,s(9275778,{roughness:.8}),0,C),l([D+1.6,R+.8,E-1.6,R+1.4],B+1.6,q-1.6,L,0,C),l([E-4,R+1.4,E-2.8,R+1.8],(B+q)/2-1.5,(B+q)/2+1.5,g,0,C)}{let{x:[D,E],z:[B,q]}=gn.grille,F=17,Y=(q-B-5)/F;l([D,R,E,R+.3],B,q,s(3486511,{roughness:.9}),0,C);for(let z of[[D,D+2.5,B,q],[E-2.5,E,B,q],[D,E,B,B+2.5],[D,E,q-2.5,q]])l([z[0],R+.2,z[1],R+1.2],z[2],z[3],A,0,C);for(let z=0;z<F;z++)l([D+2.5,R+.3,E-2.5,R+.9],B+2.7+z*Y,B+2.7+z*Y+.75,A,0,C)}}{let{x:C,back:R,w:L,body:D,deep:E,doors:B,top:q,belly:F,h:Y,split:z,slit:$,burner:V}=gn.boiler,J=C+L/2,st=L/2,ut=D/2,gt=(Zt,Kt)=>o(new Hh(Zt.flatMap(([se,I,S])=>[new ot(J+se,S,R+I),new ot(J-se,S,R+I)])),Kt),pt=(Zt,Kt,se,I,S)=>l([J-Zt,R+Kt[0],J+Zt,R+Kt[1]],se,I,S);for(let Zt of[-ut+6,ut-6])for(let Kt of[7,E-7]){let se=J+Zt,I=R+Kt;a(.7,.7,5,g,se,1,I),a(1.6,2.9,1.8,m,se,.3,I)}pt(ut-2,[2,E-2],4.8,8.8,m),pt(ut,[0,E],8.8,z,d);for(let[Zt,Kt]of[[10.5,41.5],[45.5,77]]){pt(28,[E,E+.6],Zt-.7,Kt+.7,m),gt([[27,E,Zt],[27,E,Kt],[27,B-2.4,Zt],[27,B-2.4,Kt],[24.4,B,Zt+2.6],[24.4,B,Kt-2.6]],_);let se=J-23.4,I=R+B,S=(Zt+Kt)/2;l([se-.9,I,se+.9,I+2.6],S+2.5,S+4.7,m),l([se-1.1,I+1.6,se+1.1,I+3.2],S-8,S+4.7,m,.7)}gt([[st,0,$],[st,q,$],[st,0,z+.1],[ut,E,z+.1],[st,q,z+6],[26.5,F,z+7]],d),pt(st-1,[.5,q-2.5],$,$+2,m),pt(st,[0,q],$+2,Y-1.4,d),pt(st-.8,[.8,q-.8],Y-1.4,Y,_);for(let Zt of[-8,8])l([J+Zt-.7,R+32,J+Zt+.7,R+33.4],Y,Y+3.6,m);l([J-8.7,R+31.7,J+8.7,R+33.7],Y+3,Y+4.5,m,.6);{let Zt=C+L;l([Zt,R+8,Zt+.8,R+49],87,93.5,m);for(let Kt=0;Kt<5;Kt++)l([Zt+.8,R+12+Kt*7.4,Zt+1.6,R+15.5+Kt*7.4],88.8,91.6,_)}let Mt=$-z-7,ht=Zt=>R+F-(F-q)*(Zt-z-7)/Mt,W=new ve;W.position.set(J,124,ht(124)),W.rotation.x=-Math.atan2(F-q,Mt),W.userData.tap=["surface","kotlownia"],i.add(W),o(new De(21,13,1.4),m,0,0,.4,W);let G=Ve(180,100,(Zt,Kt,se)=>{Zt.fillStyle="#0d1116",Zt.fillRect(0,0,Kt,se),Zt.fillStyle="#d8dde2",Zt.fillRect(66,34,48,20),Zt.fillStyle="#e0563a",Zt.fillRect(22,28,26,34),Zt.fillStyle="#58626d";for(let I=0;I<4;I++)Zt.fillRect(20+I*38,76,26,10)});o(new ke(14.5,8.4),r(G,{roughness:.25}),1.6,0,1.2,W).castShadow=!1;let O=B+V,[H,nt,it,et,mt]=[16.5,10,10,27.5,38];gt([[H,B,it],[H,B,mt-7.5],[nt,B,mt],[H,O-4,it],[H-4,O,it],[H,O-4,et],[H-4,O,et],[H,O-13,mt-7.5],[nt,O-13,mt]],d);let Et=new Me;Et.moveTo(-6.5,0),Et.lineTo(6.5,0),Et.lineTo(6.5,8.5),Et.absarc(0,8.5,6.5,0,Math.PI),Et.lineTo(-6.5,0),o(new Ue(Et,{depth:.5,bevelEnabled:!1,curveSegments:16}),_,J,it+.8,R+O),o(new _e(2.2,2.2,.4,20).rotateX(Math.PI/2),m,J,it+9.3,R+O+.6),l([J-7.5,R+B+1,J+7.5,R+B+27],mt-.2,mt+.5,_);let dt=R+80,K=ht(z+10);l([J-5,dt-5,J+5,dt+5],mt+.5,mt+1.4,m),a(4,4,5,m,J,mt+1.4,dt),o(new _e(4.6,4.6,.5,28).rotateX(Math.PI/2),m,J,z+12.5,ht(z+12.5));let Yt=new qn([[J,z+13,K-3],[J,z+12,K+2],[J,z+7,dt-.5],[J,z-2,dt+1.5],[J,62,dt+1],[J,mt+5,dt]].map(Zt=>new ot(...Zt))),kt=new Pn(Yt,170,3.3,18),Vt=kt.attributes.position,Ht=kt.attributes.normal;for(let Zt=0;Zt<Vt.count;Zt++){let Kt=.42*Math.sin(Math.floor(Zt/19)*1.05);Vt.setXYZ(Zt,Vt.getX(Zt)+Ht.getX(Zt)*Kt,Vt.getY(Zt)+Ht.getY(Zt)*Kt,Vt.getZ(Zt)+Ht.getZ(Zt)*Kt)}kt.computeVertexNormals(),o(kt,s(13086066,{roughness:.45})),c([J,gn.flue.z,R],[J,gn.flue.z,gn.flue.y-1],7.5,_),c([J-7,gn.flue.z,gn.flue.y],[gn.flue.to,gn.flue.z,gn.flue.y],7.5,_),o(new Se(7.6,20,14),_,J,gn.flue.z,gn.flue.y)}{let{y:C,copper:R,white:L,from:D,split:E,meter:B,end:q}=gn.water,F=861.5,Y=s(9065776,{roughness:.4,metalness:.35}),z=s(15328467,{roughness:.5}),$=s(1920926,{roughness:.45}),V=s(12067612,{roughness:.5}),J=(ut,gt,pt,Mt,ht=R,W=C)=>o(new _e(gt,gt,pt,6).rotateZ(Math.PI/2),Mt,ut,ht,W),st=C-2;c([D,R,F],[D,R,C],1.9,y),o(new Se(2.3,16,12),y,D,R,C),J(D-4,2.6,4,y),c([D,R,C],[E,R,C],1.75,Y),c([D+1,L,F],[D+1,L,st],1.5,g),o(new Se(1.9,16,12),g,D+1,L,st),J(D-2,2.1,3.5,g,L,st),c([D,L,st],[E+3,L,st],1.6,z),J(E+1,2.3,4,g,L,st),J(E-3,1.9,5,g,L,st),c([E-3,L,st],[E-3,L-3,st-2.5],.5,$),l([E-6,st-4,E-1.5,st-2.4],L-3.8,L-2.8,$),c([E-5,L,st],[E-9,L,st],1.3,z),c([E-9,L,st],[E-9,R,C],1.8,y);for(let[ut,gt,pt]of[[E-1,2.7,4],[E-9,2.6,5],[E-14,2.3,4],[E-19,2.8,6],[E-24.5,2.4,4]])J(ut,gt,pt,y);c([E,R,C],[q,R,C],1.6,y);{let ut=E-4.5;a(1.7,1.7,6,g,ut,R,C),a(2.4,2.4,4,g,ut,R+5,C),a(1.9,2.1,4,s(9405028),ut,R+9,C),c([ut,R+4,C],[ut+5,R+8,C-3],.7,g);let gt=new ve;gt.position.set(ut+6,R+10,C-3.6),gt.rotation.x=.25,gt.userData.tap=["surface","kotlownia"],i.add(gt),o(new _e(3.3,3.3,2.2,28).rotateX(Math.PI/2),m,0,0,0,gt);let pt=Ve(128,128,(Mt,ht)=>{Mt.fillStyle="#f4f2ec",Mt.fillRect(0,0,ht,ht),Mt.strokeStyle="#222",Mt.lineWidth=3;for(let W=0;W<=10;W++){let G=Math.PI*(.75+.15*W),O=Math.cos(G),H=Math.sin(G);Mt.beginPath(),Mt.moveTo(64+O*42,64+H*42),Mt.lineTo(64+O*54,64+H*54),Mt.stroke()}Mt.strokeStyle="#c3281f",Mt.lineWidth=5,Mt.beginPath(),Mt.moveTo(64,64),Mt.lineTo(38,40),Mt.stroke()});o(new Ti(2.9,28).rotateY(Math.PI),r(pt,{roughness:.4}),0,0,-1.15,gt).castShadow=!1}{let ut=B+13;J(ut,2.7,6,y),a(.8,.8,3,y,ut,R+2,C),l([ut-9,C-1,ut+1,C+1],R+4.4,R+5.2,V,.35)}for(let ut of[B-9.5,B+7.5])l([ut-.3,C-2.6,ut+.3,F],R-2.6,R+2.6,$),J(ut+1.8,2.5,2.6,y);l([B-9.8,F-.5,B+7.8,F],R-2.6,R+2.6,$),a(3.6,3.2,6,y,B-1,R-3,C),a(4.1,4.1,2.2,$,B-1,R+3,C),a(3.9,3.9,1.4,m,B-1,R+5.2,C),o(new _e(3.9,3.9,.7,28),m,B-1,R+6.9,C),l([B-3.2,C-1,B+1.2,C+1],R+7.2,R+7.35,A),J(q+7,2.6,5,y),o(new Se(2,16,12),y,q,R,C),c([q,R,C],[q,.3,C],1.6,z),J(q+3,2.2,3,y)}{let{x:C,y:R,r:L,h:D}=gn.tank,E=s(7172470,{roughness:.6}),B=s(11118238,{roughness:.6});a(L-2,L-2,4,m,C,.3,R),o(new _e(L,L,D-9,64),E,C,2+(D-9)/2,R),v([[L+.6,D-8],[L+.6,D-2.5],[L-.5,D-.6],[L-3,D],[0,D]],B,C,R),v([[L-.5,D-8],[L+.6,D-8]],B,C,R)}{let{x:C,y:R,r:L,z:[D,E]}=gn.blue,B=s(2058917,{roughness:.3}),q=h(0,361.5);T(C,R,L,D,E,B),a(L+.25,L+.25,1.4,g,C,(D+E)/2-.7,R),a(1.6,2,2.4,m,C,E,R),l([361.9,R-3,C-L+.6,R+3],(D+E)/2-4,(D+E)/2+4,m,0,q),a(1.3,1.3,D-118,y,C,118,R),a(2.2,2.2,4,y,C,D-13,R),l([C+2,R-.8,C+7,R+.8],D-12,D-10.6,s(12067612)),a(1,1,118,g,C,.3,R)}{let{x:C,y:R,r:L,h:D}=gn.grey,E=s(12895944,{roughness:.35});for(let B=0;B<3;B++){let q=B*2.094+.5;l([C+Math.cos(q)*(L-4)-1.2,R+Math.sin(q)*(L-4)-1.2,C+Math.cos(q)*(L-4)+1.2,R+Math.sin(q)*(L-4)+1.2],.3,14,E)}T(C,R,L,5,D,E),a(L+.3,L+.3,1.2,E,C,5+(D-5)*.5,R),a(1.4,1.4,6,y,C,D-.5,R)}let w=[],x=s(2303015,{roughness:.65});{let{x:[C,R],y:L,h:D}=gn.racks,E=q=>(q.userData.stands=0,q),B=r(Ve(512,256,(q,F,Y)=>{q.fillStyle="#26272a",q.fillRect(0,0,F,Y),q.strokeStyle="#131416",q.lineWidth=5;let z=44,$=z*Math.sqrt(3);for(let V=-1;V<9;V++)for(let J=-1;J<5;J++){q.beginPath();for(let st=0;st<=6;st++)q.lineTo(V*z*1.5+z*Math.cos(st*Math.PI/3),(J+(V&1)/2)*$+z*Math.sin(st*Math.PI/3));q.stroke()}}),{roughness:.65});for(let[q,F]of L){for(let Y of[C+3.2,R-3.2])for(let z of[q+3.4,F-3.4])E(a(2.5,2.5,D-3,x,Y,2,z)),E(a(2.4,3.2,4.5,x,Y,.3,z));for(let Y of[10,50,90,D]){E(l([C,q+.3,R,F-.3],Y-4.5,Y,x,.8));let z=E(o(new ke(F-q-2,R-C-2).rotateX(-Math.PI/2).rotateY(Math.PI/2),B,(C+R)/2,Y+.1,(q+F)/2));z.castShadow=!1,w.push([C,q,R,F,Y])}}}{let C=h(0,361.5),R=s(1842464,{roughness:.5}),L=s(987154,{roughness:.5});for(let[D,E,B]of gn.strips){let q=E;for(let F of B){l([361.9,q-F+.2,363,q-.2],D-1.3,D+1.3,L,0,C),l([363,q-F+2.6,363.7,q-2.6],D-1.05,D+1.05,R,0,C);for(let Y of[q-1.5,q-F+1.5])o(new _e(.45,.45,.3,12).rotateZ(Math.PI/2),g,363.1,D,Y,C);q-=F}}}{let{x:[C,R],z:[L,D]}=gn.fuses,E=h(1,862);l([C,860.8,R,861.6],L,D,A,0,E),l([C+2,860.6,R-2,861],L+2,D-2,s(9275778,{roughness:.8}),0,E),l([C+2.3,860,R-2.3,861],L+2.3,D-2.3,A,0,E),l([R-5,859.7,R-3.6,860.1],(L+D)/2-2.2,(L+D)/2+2.2,s(13618114,{roughness:.5}),0,E)}{let{rect:[C,R,L,D],z:E,colors:B}=gn.bins,q=B.length,F=(D-R)/q;for(let Y of[C,L]){c([Y,E,R],[Y,E,D],1.1,g);for(let z of[R,D])c([Y,E,z],[Y===C?C-1:L,.6,z],1.1,g)}for(let Y of[R,D])c([C,E,Y],[L,E,Y],1.1,g);B.forEach((Y,z)=>{let $=R+z*F+1,V=$+F-2,J=s(Y,{roughness:.35}),st=s(new oe(Y).lerp(new oe(15263968),z===2?.55:.25).getHex(),{roughness:.3,transparent:!0,opacity:.78,side:we});l([C+1,$,L-1,V],E-1.2,E+1.6,m,.8);let ut=new _e(1,.86,E-5,40,12),gt=ut.attributes.position;for(let pt=0;pt<gt.count;pt++){let Mt=Math.atan2(gt.getZ(pt),gt.getX(pt)),ht=Math.hypot(gt.getX(pt),gt.getZ(pt)),W=H=>Math.sign(H)*Math.abs(H)**.55,G=.5-gt.getY(pt)/(E-5),O=1+.035*G*Math.sin(Mt*9+z)+.02*G*Math.sin(Mt*17);gt.setX(pt,W(Math.cos(Mt))*ht*O*(L-C-6)/2),gt.setZ(pt,W(Math.sin(Mt))*ht*O*(V-$-3)/2)}ut.computeVertexNormals(),o(ut,st,(C+L)/2,1.5+(E-5)/2,($+V)/2),l([C-1.5,$+.5,L-1.5,V-.5],E+1.6,E+5.4,J,1.8);for(let pt=0;pt<3;pt++)l([C+5,$+7+pt*5.5,L-8,$+8+pt*5.5],E+5.2,E+5.7,J,.2)})}let{x:M,y:Z,rim:b,power:P}=gn.lamp,k=Lo(i,[M,Z,b+6],w);for(let C of[...f(),n])k.patch(C);let N=new le({color:15789542,roughness:.4,emissive:0,side:we});return p(v([[13.2,0],[12.9,5],[11.8,11],[9.8,17],[7,22],[4.2,25.5],[2,27],[1.2,33]],N,M,Z,b),a(6.6,.9,9,A,M,e-9.2,Z),a(.4,.4,e-9-b-32,A,M,b+32,Z)),{setCeiling(C,R,L=1){k.set(C,R,P*(.3+.7*L)),N.emissive.setRGB(...R.map(D=>D/255),fe),N.emissiveIntensity=C?.95:0}}}function Wm(i,t,e){let n=t.length,s={uSoftInv:{value:new Oe},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new Ke(r,l,o,a))},uSoftColor:{value:t.map(()=>new ot)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uSoftInv; varying vec3 vSoftP;`).replace("#include <project_vertex>",`#include <project_vertex>
vSoftP = (uSoftInv * modelMatrix * vec4(transformed, 1.0)).xyz;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
            uniform mat4 uSoftInv; uniform bool uSoftOn; uniform vec4 uSoftAt[${n}]; uniform vec3 uSoftColor[${n}]; varying vec3 vSoftP;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            if (uSoftOn && vSoftP.x > ${e.toFixed(1)}) {
              vec3 softN = mat3(uSoftInv) * inverseTransformDirection(normal, viewMatrix), soft = vec3(0.0);
              for (int i = 0; i < ${n}; i++) {
                vec3 d = uSoftAt[i].xyz - vSoftP; float far = length(d), k = far / uSoftAt[i].w;
                soft += uSoftColor[i] * (0.3 + 0.7 * max(dot(softN, d / max(far, 1.0)), 0.0)) / (1.0 + k * k * (1.0 + k));
              }
              totalEmissiveRadiance += diffuseColor.rgb * soft;
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var hb=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Vf(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let h=0;h<i.length;h++){let u=Math.exp(-((((h+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=u*hb(i[h][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(h=>Math.min(1,h*c))})}var Gf=48;function Gh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new ci(new Uint8Array(Gf*4),1,Gf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let h=new ci(c,a,1);for(let f of[l,h])f.magFilter=f.minFilter=bn,f.needsUpdate=!0;let u=new Ge(i,new on({map:l,alphaMap:h,transparent:!0,blending:cs,depthWrite:!1,toneMapped:!1,side:we,color:new oe(r).multiplyScalar(o)}));return u.visible=!1,u.raycast=()=>{},{mesh:u,show(f){u.visible=!!f,f&&(Vf(f,Gf,e,n,s).forEach((p,d)=>l.image.data.set([...p.map(_=>_*255),255],d*4)),l.needsUpdate=!0)}}}var ub=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function fb(i){let t=String(i||"").trim(),[,e,n,s]=ub.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function Xm(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function qm(i){let{text:t,colors:e,ink:n}=fb(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}function Ym(i,t,e,[n,s]){let r=t.length,o=c=>Number(c).toFixed(2),l={uDownInv:{value:new Oe},uDownOn:{value:!1},uDownAt:{value:t.map(({at:[c,h,u]})=>new ot(c,u,h))},uDownCone:{value:t.map(({inner:c,outer:h})=>new Nt(h,c))},uDownColor:{value:t.map(()=>new ot)}},a=e.map(c=>`k *= downGap(vDownP, uDownAt[i], vec4(${c.slice(0,4).map(o)}), ${o(c[4])});`).join(`
`);return{uniforms:l,n:r,patch(c){let h=c.onBeforeCompile,u=c.customProgramCacheKey();c.onBeforeCompile=(f,p)=>{h.call(c,f,p),i.updateWorldMatrix(!0,!1),l.uDownInv.value.copy(i.matrixWorld).invert(),Object.assign(f.uniforms,l),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uDownInv; varying vec3 vDownP;`).replace("#include <project_vertex>",`#include <project_vertex>
vDownP = (uDownInv * modelMatrix * vec4(transformed, 1.0)).xyz;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
            uniform mat4 uDownInv; uniform bool uDownOn; uniform vec3 uDownAt[${r}], uDownColor[${r}]; uniform vec2 uDownCone[${r}]; varying vec3 vDownP;
            float downGap(vec3 p, vec3 l, vec4 r, float h) {        // 0 = półka między lampą a punktem
              if (h - p.y < 1.5 || h > l.y) return 1.0;
              float t = (h - p.y) / (l.y - p.y); vec2 q = mix(p.xz, l.xz, t), soft = vec2(1.0 + 5.0 * t);
              vec2 a = smoothstep(r.xy - soft, r.xy + soft, q) * (1.0 - smoothstep(r.zw - soft, r.zw + soft, q));
              return 1.0 - a.x * a.y;
            }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
            if (uDownOn) {
              vec3 downN = mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix), down = vec3(0.0);
              for (int i = 0; i < ${r}; i++) {
                vec3 d = uDownAt[i] - vDownP; float far = length(d); d /= far;
                float k = max(dot(downN, d), 0.0) * smoothstep(uDownCone[i].x, uDownCone[i].y, d.y);
                ${a}
                float open = 1.0;
                if (vDownP.x < ${o(n)}) open = 1.0 - smoothstep(${o(s-12)}, ${o(s)}, mix(uDownAt[i].z, vDownP.z, (${o(n)} - uDownAt[i].x) / (vDownP.x - uDownAt[i].x)));
                float fall = pow(150.0 / max(far, 60.0), 1.4);
                down += uDownColor[i] * open * (k * fall + 0.10 * min(fall, 1.0) * fall);
              }
              totalEmissiveRadiance += diffuseColor.rgb * down;
            }`)},c.customProgramCacheKey=()=>u+"|down"+r,c.needsUpdate=!0},set(c,h,u,f){let p=new oe().setRGB(...u.map(d=>d/255),fe).multiplyScalar(f);for(let d=c;d<c+h;d++)l.uDownColor.value[d].set(p.r,p.g,p.b);l.uDownOn.value=l.uDownColor.value.some(d=>d.lengthSq()>0)}}}function db(i,t=4,e=48){let n=[],s=[],r=([l,a,c,h])=>{for(let u=0;u<e;u++){let f=u/e*2*Math.PI,p=Math.cos(f),d=Math.sin(f),_=m=>Math.sign(m)*Math.abs(m)**(2/t);n.push(_(p)*a,l,(c+h)/2+_(d)*(h-c)/2)}};i.forEach(r);for(let l=0;l<i.length-1;l++)for(let a=0;a<e;a++){let c=l*e+a,h=l*e+(a+1)%e;s.push(c,c+e,h,h,c+e,h+e)}for(let[l,a]of[[i[0],!1],[i.at(-1),!0]]){let c=n.length/3;r(l);for(let h=1;h<e-1;h++)s.push(c,...a?[c+h+1,c+h]:[c+h,c+h+1])}let o=new Be;return o.setAttribute("position",new he(n,3)),o.setAttribute("uv",new he(new Float32Array(n.length/3*2),2)),o.setIndex(s),o.computeVertexNormals(),o}var Wf=(i,t,e,n=i/2)=>{let s=new Me,r=i/2-n,o=t/2-n;return[[r,o],[-r,o],[-r,-o],[r,-o]].forEach(([l,a],c)=>s.absarc(l,a,n,c*Math.PI/2,(c+1)*Math.PI/2)),new Ue(s,{depth:e,bevelThickness:.3,bevelSize:.3,bevelSegments:2,curveSegments:12})};function $m({kit:i,room:t,top:e,tops:n,low:s,clear:r}){let{mat:o,add:l,box:a,cyl:c,rod:h}=i,u=({x:y,y:A,turn:v})=>{let T=(x=new ve)=>({g:x,b:(M,Z,b,P,k=0)=>s(a(M,Z,b,P,k,x)),c:(M,Z,b,P,k,N,U)=>s(c(M,Z,b,P,k,N,U,x)),r:(M,Z,b,P)=>s(h(M,Z,b,P,x)),a:(M,Z,b=0,P=0,k=0)=>s(l(M,Z,b,P,k,x)),l:(M,Z,b)=>s(l(db(M,b),Z,0,0,0,x)),face:(M,Z,b,P)=>{let k=T();return k.g.position.set(M,Z,b),k.g.rotation.x=-P,x.add(k.g),k}}),w=T();return w.g.position.set(y,e,A),w.g.rotation.y=v*Math.PI/180,t.add(w.g),w},f=o(1513242,{roughness:.4}),p=o(1052690,{roughness:.16}),d=o(658189,{roughness:.08}),_=o(12172480,{roughness:.25,metalness:.45}),m=o(13948634,{roughness:.18,metalness:.5}),g=o(15526367,{roughness:.35});{let y=u(n.airfryer),A=o(4144450,{roughness:.5}),v=o(12162668,{roughness:.28,metalness:.35}),T=(w,x,M)=>[w,x,-3-M,-3+M];y.l([T(.3,20.4,13.8),T(1.2,21.4,14.8),T(3,21.8,15.4)],f,5),y.l([T(3,21.8,15.4),T(17,22.1,15.7)],A,5),y.l([T(17,22.2,15.8),T(18.4,22.2,15.8)],p,5),y.l([T(18.4,22.1,15.7),T(26.4,21.1,14.7),T(28.2,20.5,14.1),T(29,19.4,13)],A,5),y.l([T(29,19.5,13.1),T(30.8,19.5,13.1),T(31.4,18.9,12.5)],d,5),y.b([-.12,12,.12,12.75],3,17,f);for(let w of[-10.6,10.6])y.a(new _e(2.1,2.5,4.6,20).rotateX(Math.PI/2),f,w,14.2,14.6),y.a(Wf(4.4,13.6,1.1),v,w,9.6,16.8)}{let y=u(n.coffee),A=-2.6;y.b([-11.8,-21.4,11.8,5],.4,34,p,1.2),y.b([-11.8,3,11.8,14.6],18.6,34,p,1.4),y.b([-11.8,4,-10.4,13],4,19.5,p,.4),y.b([10.4,4,11.8,13],4,19.5,p,.4),y.b([-11.8,4,11.8,21.4],.4,4.6,f,1),y.b([-10.2,6,10.2,20],4.6,4.9,_);for(let v=-9;v<=9;v+=1.5)y.b([v-.35,6.4,v+.35,19.6],4.9,5.05,f);y.a(Wf(9.4,15.4,.3,2),m,A,25.8,14.4),y.a(Wf(8.2,14.2,.4,1.5),d,A,25.8,14.6),y.b([A-3.2,15,A+3.2,15.4],27.4,31.6,o(5333098,{roughness:.25}),.1);for(let v of[-2,2])for(let T=0;T<4;T++)y.b([A+v-.8,15,A+v+.8,15.42],20.6+T*1.8,21.2+T*1.8,m);y.b([A-3,9.6,A+3,14],15.4,19,p,.8);for(let v of[-1.3,1.3])y.c(.55,.55,2.4,m,A+v,13.4,12.4);y.b([-10,-5,10,12.4],34,34.3,f,.1);for(let v=-4;v<=11.6;v+=1.7)y.b([-9.4,v-.3,9.4,v+.3],34.3,34.7,_,.1);y.b([-10,-20,10,-6.4],34,34.8,f,.35),y.b([-3,-8.6,3,-7.4],34.8,35.3,p,.2)}{let y=u(n.thermomix),A=o(16053490,{roughness:.16}),v=1.5;y.l([[.4,11,-11.5,12],[1.2,13.4,-14,14.8],[3,15,-15.6,16],[6,16,-16.2,15.6],[10,16.3,-16.3,13.8],[14,16.1,-16.3,11.2],[19,15.3,-16.1,7.6],[24,14,-15.6,4.2],[28,12.6,-14.7,1.8],[30.4,11.4,-13.6,.4],[31.4,10,-12.4,-.8]],A,3),y.l([[12,6.2,v-6.2,v+6.2],[30.2,9.9,v-9.9,v+9.9],[30.8,10.2,v-10.2,v+10.2]],_,2),y.l([[30.6,10.5,v-10.5,v+10.5],[31.8,10.5,v-10.5,v+10.5],[32.8,8.6,v-8.6,v+8.6],[33,4.4,v-4.4,v+4.4]],f,2),y.c(3.5,3.8,1.8,o(14672612,{roughness:.2}),0,32.8,v),y.c(2.6,2.6,.1,_,0,34.6,v),y.l([[14.5,1.5,v+6,v+8.4],[20,1.9,v+7,v+10.4],[27,2.4,v+8.4,v+12.4],[31,2.7,v+8.6,v+13],[32,2.2,v+8.6,v+12.4]],f,3);for(let x of[-11.4,11.4])y.r([x,31,-4],[x,31,5.5],1.35,f),y.a(new Se(1.35,14,10),f,x,31,5.5);let T=y.face(-1.6,7.6,14.9,.52);T.b([-8.4,-1.4,8.4,.7],-5.3,5.3,A,.6),T.b([-7.2,.2,7.2,.9],-4.4,4.4,d,.15);let w=y.face(10.2,7.8,13.6,.52);w.a(new _e(2.3,2.5,3.2,28).rotateX(Math.PI/2),m),w.a(new _e(1.9,1.9,.3,28).rotateX(Math.PI/2),A,0,0,1.7)}{let y=u(n.soda);y.b([-6.5,-10,6.5,0],.4,42,p,2.4),y.b([-6.5,-8,6.5,9],29,43,p,2.6),y.b([-6.5,-8,6.5,9],.4,2.4,p,.8),y.c(3.8,4.2,20,r,0,2.6,3.4),y.c(1.6,3.8,5.5,r,0,22.6,3.4)}{let y=u(n.kettle);y.c(8,8.3,2.6,g,0,.2,0),y.l([[3,7.9,-7.9,7.9],[12,7.4,-7.4,7.4],[21,6.7,-6.7,6.7],[22.4,6.2,-6.2,6.2],[23,5,-5,5]],g,2),y.c(4.6,5,.5,o(14276299,{roughness:.4}),0,22.9,0),y.b([-8.2,-1.8,-5,1.8],19.6,22,g,.8),y.a(new Pn(new qn([[5.6,21],[9.4,21.4],[11.8,19.4],[12.2,12],[11.6,6.6],[9.6,5],[6.8,5.4]].map(([A,v])=>new ot(A,v,0))),32,1.15,10),g),y.b([-2.1,6,2.1,7.5],15.6,18.4,new on({color:4156415,toneMapped:!1}));for(let A of[-1.2,1.2])for(let v of[11.6,13.6])y.b([A-.6,6.4,A+.6,7.8],v,v+.6,_);y.b([-.8,7,.8,9.2],.9,2.2,f,.3)}}var Zm=["kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];function jm({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=19,f=()=>(u=u*16807%2147483647)/2147483647,p=(tt,j,ct=i)=>{let _t=new ve;return _t.userData.tap=[tt,j],ct.add(_t),_t},d=p("surface","kuchnia"),_=tt=>(tt.userData.stands=-1,tt),m=t.track(new le({color:15855854,roughness:.1})),g=t.track(new le({color:723725,roughness:.08})),y=s(11118500,{roughness:.8}),A=s(15658475,{roughness:.3}),v=s(1315862,{roughness:.95}),T=s(1513242,{roughness:.4}),w=s(12172480,{roughness:.25,metalness:.45}),x=s(2500651,{roughness:.6}),M=s(3816255,{roughness:.45}),Z=s(12618316,{roughness:.6});h(an.walls);let b=220,P=64,k=Ve(1024,300,(tt,j,ct)=>{tt.fillStyle="#c99a62",tt.fillRect(0,0,j,ct);for(let at=0;at<420;at++)tt.fillStyle=`rgba(${["150,100,52","226,184,126","178,126,70"][at%3]},${.08+f()*.16})`,tt.fillRect(f()*j-100,f()*ct,120+f()*420,1+f()*3);let _t=(at,ft,Tt,Bt,rt)=>{tt.strokeStyle=`rgba(74,44,20,${rt})`,tt.lineWidth=Bt,tt.beginPath(),tt.moveTo(at,ft),tt.bezierCurveTo(at+Tt*.3,ft+f()*8-4,at+Tt*.6,ft+f()*8-4,at+Tt,ft+f()*6-3),tt.stroke()};for(let at=0;at<46;at++)_t(f()*j,f()*ct,40+f()*160,.8+f()*1.6,.22+f()*.4);for(let at=0;at<7;at++){let ft=f()*j,Tt=20+f()*(ct-40);tt.fillStyle="rgba(88,54,26,.55)",tt.beginPath(),tt.ellipse(ft,Tt,7,4,0,0,7),tt.fill();for(let Bt of[-7,7])_t(ft-40,Tt+Bt,80,1,.3)}});k.wrapS=k.wrapT=Tn;let N=r(k,{roughness:.45}),U=(tt,j,ct=d)=>{let{position:_t,normal:at,uv:ft}=tt.attributes;for(let Tt=0;Tt<_t.count;Tt++){let Bt=[_t.getX(Tt),_t.getZ(Tt)],rt=Math.abs(j?at.getZ(Tt):at.getX(Tt))>.7;ft.setXY(Tt,(rt?_t.getY(Tt):Bt[j])/b,(Math.abs(at.getY(Tt))>.7||rt?Bt[1-j]:_t.getY(Tt))/P)}return o(tt,N,0,0,0,ct)},C=([tt,j,ct,_t],at,ft)=>new De(ct-tt,ft-at,_t-j).translate((tt+ct)/2,(at+ft)/2,(j+_t)/2),[R,,L,D]=an.room,{depth:E,top:B,thick:q,plinth:F,upper:Y}=an,z=B-q,$={e:(tt,j,ct,_t)=>[L-_t,tt,L-ct,j],w:(tt,j,ct,_t)=>[R+ct,tt,R+_t,j],s:(tt,j,ct,_t)=>[tt,D-_t,j,D-ct]},V=(tt,j,ct,_t,at,ft,Tt=m)=>l($[tt](j+.2,ct-.2,ft-1.9,ft),_t,at,Tt,.3,d),J=(tt,j,ct,_t,at)=>at.slice(1).forEach((ft,Tt)=>_(V(tt,j,ct,at[Tt]+.2,ft-(Tt<at.length-2?1.8:.4),_t))),st=(tt,j,ct,_t=z)=>{_(l($[tt](j,ct,.5,E-2),F,_t,y,0,d)),_(U(C($[tt](j,ct,.5,E-6),.4,F),tt==="s"?0:1))},ut=an.east,gt=an.west,pt=an.south,Mt=D-E;st("s",R+E-2,L-E+2),st("e",ut.tower[1],D-.5),st("w",gt.end,gt.bowl[1]-2),st("w",gt.bowl[1]-2,gt.bowl[3]+2,76),st("w",gt.bowl[3]+2,D-.5),_(l($.w(gt.bowl[1]-2,gt.bowl[3]+2,.5,3),76,z,y,0,d));let ht=[F+.3,z-2];{let tt=L-E-pt.filler;for(let j of pt.doors)_(V("s",tt-j,tt,...ht,E)),tt-=j;for(let[j,ct]of[[L-E-pt.filler,L-E],[R+E,tt]])_(V("s",j,ct,...ht,E-.6))}for(let tt of["e","w"])_(V(tt,Mt-5,Mt,...ht,E-.6));_(V("e",ut.tower[1],ut.hob[0],...ht,E)),J("e",...ut.hob,E,[F,...an.drawers,z]),_(V("w",gt.split,Mt-5,...ht,E)),J("w",gt.end,gt.split,E,[F,...an.drawers,z]),_(l($.w(gt.end-1.8,gt.end,.5,E),.4,z,A,.2,d));let W=Zn.find(tt=>tt.id==="kuchnia"),G=E+2,O=gt.bowl,H=(tt,j)=>{let ct=at=>at.map(ft=>new Nt(...ft)),_t=new Me(ct(tt));return j&&_t.holes.push(new Sn(ct(j))),new Ue(_t,{depth:q,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,B,0)},nt=([tt,j,ct,_t])=>[[tt,j],[ct,j],[ct,_t],[tt,_t]],it=D-.5;_(U(H(nt([R+.5,gt.end-1.8,R+G,it]),nt([O[0]+1,O[1]+1,O[2]-1,O[3]-1])),1)),_(U(H(nt([L-G,ut.tower[1],L-.5,it])),1)),_(U(H(nt([R+G+.1,D-G,L-G-.1,it])),0)),U(H(nt([W.rect[0]+.2,it,W.rect[2]-.2,W.rect[3]-W.depth-3.6])),0),U(C($.e(ut.tower[1],it,.5,1.6),B,Y.z0),1),U(C($.w(gt.end,it,.5,1.6),B,Y.z0),1);for(let[tt,j]of[[R+1.6,W.rect[0]],[W.rect[2],L-1.6]])U(C($.s(tt,j,.5,1.6),B,Y.z0),0);for(let[tt,j]of[["e",ut.uppers],["w",gt.uppers]]){let ct=Y.mid;l($[tt](j[0],j.at(-1),.5,Y.depth-2),Y.z0,Y.z1,A,0,d),j.slice(1).forEach((_t,at)=>{V(tt,j[at],_t,Y.z0+.1,ct-1.8,Y.depth),V(tt,j[at],_t,ct+.2,Y.z1,Y.depth)})}{let[tt,j]=ut.tower,ct=an.towerH,_t=(Ut,Jt,te,Ot=E)=>V("e",tt,j,Ut,Jt,Ot,te),at=L-E;l($.e(tt,j,.5,E-2),F,ct,A,0,d),U(C($.e(tt,j,.5,E-6),.4,F),1),_t(F+.2,36.4,m),_t(38.3,65.4,m),_t(65.4,68.2,A,E-1.5);let ft=[68.7,128.2],Tt=[129.7,169];_t(...ft,g,E+.4),_t(...Tt,g,E+.4),_t(171.9,ct,m);let Bt=new on({color:16722464,toneMapped:!1}),rt=at-.55,yt=(Ut,Jt,te,Ot,Pt,Dt=.2)=>{let Wt=l([rt-Dt,Ut,rt+.2,Jt],te,Ot,Pt,0,d);return Wt.castShadow=!1,Wt},vt=s(2500394,{roughness:.15}),Ft=s(3947841,{roughness:.4});yt(tt+9,j-9,78.5,110.5,vt),yt(tt,j,116.7,117.2,Ft),yt(tt+26,tt+34,121.5,123.5,Bt,.25),l([at-5,tt+5,at-3.4,j-5],113,114.5,T,.5,d);for(let Ut of[tt+7,j-7])l([at-3.6,Ut-1,at,Ut+1],113.2,114.3,T,0,d);yt(tt+11,j-23,139.5,154.5,vt),yt(j-14.2,j-13.8,Tt[0]+.5,Tt[1]-.5,Ft),yt(j-10,j-4.5,160.5,162.7,Bt,.25);for(let Ut=0;Ut<6;Ut++)yt(j-8.5,j-6,140.5+Ut*2.8,140.9+Ut*2.8,Ft)}let et=new le({color:9407108,transparent:!0,opacity:.22,roughness:.05,depthWrite:!1}),mt=new le({color:14674154,transparent:!0,opacity:.38,roughness:.05,depthWrite:!1});{let[tt,j,ct,_t]=an.display.rect,at=an.display.h,ft=[92,130];for(let rt of[[tt,j+2,tt+1.8,_t],[ct-1.8,j+2,ct,_t]])l(rt,F,at,A,0,d);l([tt+1.8,_t-1.5,ct-1.8,_t],F,at,Z,0,d),l([tt,j+2,ct,_t],at-1.8,at,A,0,d),U(C([tt+1,j+6,ct,_t],.4,F),0);for(let rt of[F,48,ft[0]-1.8,110,ft[1],160,190])U(C([tt+1.8,j+2.4,ct-1.8,_t-1.5],rt,rt+1.8),0);U(C([(tt+ct)/2-.9,j+2.4,(tt+ct)/2+.9,_t-1.5],ft[0],ft[1]),0);for(let[rt,yt]of[[F+.3,ft[0]-2],[ft[1]+2,at]]){let vt=(Ut,Jt,te,Ot)=>[[Ut,Jt],[te,Jt],[te,Ot],[Ut,Ot]].map(Pt=>new Nt(...Pt)),Ft=new Me(vt(tt,rt,ct,yt));Ft.holes.push(new Sn(vt(tt+7,rt+7,ct-7,yt-7))),o(new Ue(Ft,{depth:2,bevelEnabled:!1}),m,0,0,j,d),o(new ke(ct-tt-14,yt-rt-14).rotateY(Math.PI),et,(tt+ct)/2,(rt+yt)/2,j+1,d).castShadow=!1}let Tt=(rt,yt,vt,Ft,Ut)=>{a(Ft,Ft*.8,Ut,mt,rt,vt,yt,d).castShadow=!1},Bt=(tt+ct)/2;for(let rt of[131.8,161.8,191.8])for(let yt of[-9,0,9])Tt(Bt+yt,j+15,rt,3.2,11);for(let[rt,yt]of[[-9,111.8],[9,111.8]])Tt(Bt+rt,j+14,yt,4.2,14);[[3096362,1710620],[8014366,13213770],[2106410,10132898],[5909020,1710620]].forEach(([rt,yt],vt)=>{let Ft=Bt+(vt%2?7:-7),Ut=vt<2?F+1.8:49.8;a(3.6,3.6,17,s(rt,{roughness:.15}),Ft,Ut,j+15,d),a(1.3,3.4,5,s(rt,{roughness:.15}),Ft,Ut+17,j+15,d),a(1.4,1.4,5,s(yt,{roughness:.4}),Ft,Ut+22,j+15,d)})}{let[tt,j,ct]=an.fridge.at,{h:_t,d:at,split:ft}=an.fridge,Tt=tt+at,Bt=6;l([tt,j+.3,Tt-7.5,ct-.3],2,_t-1,v,.5,d),l([Tt-7,j+.5,Tt-2,ct-.5],.4,Bt,T,0,d);for(let[Ot,Pt]of[[j,ft-.3],[ft+.3,ct]])l([Tt-7,Ot,Tt,Pt],Bt,_t,g,1.6,d);for(let Ot of[ft-4,ft+4]){l([Tt+2.6,Ot-1.3,Tt+4.6,Ot+1.3],66,142,g,.8,d);for(let Pt of[69,139])l([Tt-.5,Ot-1,Tt+3,Ot+1],Pt-1.5,Pt+1.5,T,0,d)}let rt=(Ot,Pt,Dt,Wt,$t,de=.25)=>{let Qt=l([Tt-.4,Ot,Tt+de,Pt],Dt,Wt,$t,0,d);return Qt.castShadow=!1,Qt},[yt,vt]=[ft+9,ct-5];rt(yt,vt,74,124,M,.35),rt(yt+1.2,vt-1.2,75.2,109,s(328966,{roughness:.6}),.45),rt(yt+1.2,vt-1.2,75.2,77.5,M,1.6);for(let Ot of[yt+8,vt-8])rt(Ot-2.6,Ot+2.6,98,108,w,.9);let Ft=new on({color:3842303,toneMapped:!1});rt((yt+vt)/2+.4,(yt+vt)/2+1.8,115,116.4,Ft,.5);let Ut=s(3816255,{roughness:.4}),[Jt,te]=[j+3.5,ft-7.5];for(let Ot of[90,124])rt(Jt,te,Ot,Ot+.4,Ut);for(let Ot of[Jt,te])rt(Ot-.2,Ot+.2,90,124.4,Ut);rt(j+4,j+12,_t-9,_t-8,w)}_(l([L-56.8,(ut.hob[0]+ut.hob[1])/2-29.5,L-4.8,(ut.hob[0]+ut.hob[1])/2+29.5],B,B+.6,s(789518,{roughness:.35}),.2,d));{let[tt,j,ct,_t]=gt.sink,[at,ft]=gt.tap,Tt=B+.9,Bt=s(13948634,{roughness:.18,metalness:.5}),rt=s(1052947,{roughness:.6}),yt=new Me(nt(gt.sink).map($t=>new Nt(...$t)));yt.holes.push(new Sn(nt([O[0]+.6,O[1]+.6,O[2]-.6,O[3]-.6]).map($t=>new Nt(...$t)))),_(o(new Ue(yt,{depth:.9,bevelEnabled:!1}).rotateX(Math.PI/2),x,0,Tt,0,d)),_(t.tub(O,77,Tt-.1,78.6,.8,4,x));for(let $t of[11,18.4,25.7,33])_(l([tt+$t-.8,O[3]+.4,tt+$t+.8,_t-3.3],Tt-.2,Tt+.35,x,.25,d));for(let[$t,de,Qt,Qe]of[[tt+3.3,_t-3.4,ct-3.3,_t-3.1],[tt+3.2,O[3],tt+3.5,_t-3.2],[ct-3.5,O[3],ct-3.2,_t-3.2]])_(l([$t,de,Qt,Qe],Tt,Tt+.06,rt,0,d));let vt=(O[0]+O[2])/2,Ft=O[1]+26;_(a(5.7,5.7,.4,w,vt,78.6,Ft,d)),_(a(3.9,3.9,.1,rt,vt,79,Ft,d)),_(a(1.9,1.9,.5,Bt,vt,79,Ft,d)),_(a(2,2,.5,Bt,tt+37.5,Tt,ft,d));let Ut=new ve;Ut.position.set(at,Tt,ft),Ut.rotation.y=Math.atan2(ft-Ft,vt-at)+.25,d.add(Ut);let Jt=(...$t)=>_(a(...$t,Ut)),te=7.65,Ot=23.15;Jt(2.65,2.65,.9,Bt,0,0,0),Jt(2.25,2.25,8.4,x,0,.9,0),Jt(1.2,1.2,Ot-9.3,x,0,9.3,0);let Pt=170*Math.PI/180;_(o(new ln(te,1.2,12,28,Pt).rotateY(Math.PI),x,te,Ot,0,Ut));let Dt=te-Math.cos(Pt)*te,Wt=Ot+Math.sin(Pt)*te;_(c([Dt,Wt,0],[Dt+Math.sin(Math.PI-Pt)*1.8,Wt-1.8,0],1.22,Bt,Ut)),_(c([0,4.4,0],[-6.8,4.4,0],2.05,x,Ut)),_(c([-5.7,5,0],[-5.7,11.9,0],.55,x,Ut))}$m({kit:t,room:d,top:B,tops:an.tops,low:_,clear:mt});let Et=s(15722972,{roughness:1});t.blind(an.blind,D,-1,Et,s(9077624,{roughness:.5,metalness:.3}));let dt=p("lamp","gwiazdy_kuchnia",e),K=new le({color:13885168,transparent:!0,opacity:.75,roughness:.2,emissive:7317759,emissiveIntensity:0}),Yt=new le({color:11126e3,roughness:.3,emissive:3112447,emissiveIntensity:0});dt.userData.wall=[1,D];let kt=new on({map:Ve(64,64,(tt,j)=>{let ct=tt.createRadialGradient(j/2,j/2,0,j/2,j/2,j/2);ct.addColorStop(0,"rgba(214,232,255,1)"),ct.addColorStop(.22,"rgba(120,176,255,.75)"),ct.addColorStop(1,"rgba(120,176,255,0)"),tt.fillStyle=ct,tt.fillRect(0,0,j,j)}),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});{let tt=an.blind,j=D-4,ct=[],_t=yt=>(yt.castShadow=!1,dt.add(yt),yt);an.stars.forEach(([yt,vt,Ft],Ut)=>{let Jt=Ft?11:6,te=Jt*.42,Ot=(Wt,$t)=>Array.from({length:10},(de,Qt)=>{let Qe=Math.PI/2+Qt*Math.PI/5,_n=Qt%2?$t:Wt;return new Nt(Math.cos(Qe)*_n,Math.sin(Qe)*_n)}),Pt=new Me(Ot(Jt,te));Ft&&Pt.holes.push(new Sn(Ot(Jt*.72,te*.72)));let Dt=_t(new Ge(new Ue(Pt,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),K));Dt.position.set(yt,vt,j),Dt.rotation.y=[.5,-.35,.1,.3,-.6,.15,-.3,.2][Ut%8];for(let Wt=0;Wt<10;Wt++)if(Ft||Wt%2===0){let $t=Math.PI/2+Wt*Math.PI/5,de=(Wt%2?te:Jt*(Ft?.8:.6))*(Ft?.88:1),Qt=Math.cos($t)*de;ct.push([yt+Qt*Math.cos(Dt.rotation.y),vt+Math.sin($t)*de,j-Qt*Math.sin(Dt.rotation.y)])}c([yt,vt+Jt,j],[yt,tt.z-2,j],.15,Et,dt).castShadow=!1;for(let Wt=vt+Jt+8,$t=Ut;Wt<tt.z-4;Wt+=10,$t++)ct.push([yt+($t%2?1.6:-1.6),Wt,j]);_t(new Ge(new Se(Ft?11:7,8,6),Ci)).position.set(yt,vt,j)});let at=new Oe,ft=_t(new ni(new Se(.75,8,6),Yt,ct.length));ct.forEach(([yt,vt,Ft],Ut)=>ft.setMatrixAt(Ut,at.makeTranslation(yt,vt,Ft)));let Tt=D-12,Bt=ct.filter(([yt,vt])=>yt>tt.span[0]+3&&yt<tt.span[1]-3&&vt>tt.bottom&&vt<tt.z-9),rt=_t(new ni(new ke(7,7).rotateY(Math.PI),kt,Bt.length));rt.raycast=()=>{},rt.receiveShadow=!1,Bt.forEach(([yt,vt],Ft)=>rt.setMatrixAt(Ft,at.makeTranslation(yt,vt,Tt)))}let Vt=an.pendant,Ht=s(15790060,{roughness:.5}),Zt=s(12884554,{roughness:.3,metalness:.45}),Kt={},se=tt=>tt.traverse(j=>{j.isMesh&&(j.castShadow=!1)});{let tt=p("lamp","kuchnia_sufit"),j=Vt.a/2,ct=at=>[Vt.x-at,Vt.y-at,Vt.x+at,Vt.y+at],_t=Kt.kuchnia_sufit=new le({color:16052972,roughness:.4,emissive:0});l(ct(6),n-3.4,n-.4,Ht,.4,tt),l(ct(3),n-4,n-3.4,Z,0,tt),c([Vt.x,n-4,Vt.y],[Vt.x,Vt.z+Vt.h,Vt.y],.3,Ht,tt),l(ct(j),Vt.z,Vt.z+11,Ht,.2,tt),l(ct(j+.1),Vt.z+11,Vt.z+14.5,Z,0,tt),l(ct(j),Vt.z+14.5,Vt.z+Vt.h,Ht,.2,tt),o(new _e(j-.6,j-.6,.6,24),_t,Vt.x,Vt.z-.1,Vt.y,tt),o(new Se(16,10,8).scale(1,1.6,1),Ci,Vt.x,Vt.z+18,Vt.y,tt),se(tt)}{let tt=p("lamp","kuchnia_blat"),j=Kt.kuchnia_blat=new le({color:16052972,roughness:.4,emissive:0});for(let ct of an.spots.xs)a(4.8,4.8,11,Ht,ct,n-11.4,an.spots.y,tt),a(4.2,4.2,.5,Zt,ct,n-11.7,an.spots.y,tt),a(2.9,2.9,.4,j,ct,n-11.95,an.spots.y,tt),o(new Se(12,10,8),Ci,ct,n-7,an.spots.y,tt);se(tt)}let I=Ym(i,[{at:[Vt.x,Vt.y,Vt.z-.5],inner:.72,outer:.05},...an.spots.xs.map(tt=>({at:[tt,an.spots.y,n-12],inner:.93,outer:.5}))],[[R,gt.end,R+G,D,B-.5],[L-G,ut.tower[1],L,D,B-.5],[R,D-G,L,D,B-.5],[R,gt.end,R+Y.depth,D,Y.z0+.5],[L-Y.depth,ut.tower[1],L,D,Y.z0+.5]],[R,552]),S=tt=>{let j=tt.onBeforeCompile,ct=tt.customProgramCacheKey(),_t=at=>at.toFixed(2);tt.onBeforeCompile=(at,ft)=>{j.call(tt,at,ft),at.fragmentShader=at.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 eyeP = (uDownInv * vec4(cameraPosition, 1.0)).xyz, look = normalize(vDownP - eyeP), nrm = normalize(mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix)), ray = reflect(look, nrm);
          float fres = 0.06 + 0.32 * pow(1.0 - clamp(-dot(look, nrm), 0.0, 1.0), 4.0);
          vec3 around = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse + totalEmissiveRadiance) / max(diffuseColor.rgb, vec3(0.003));
          vec3 env = mix(vec3(0.42, 0.40, 0.38), vec3(0.95), smoothstep(-0.25, 0.35, ray.y));
          float t = (${_t(D)} - vDownP.z) / max(ray.z, 0.001); vec3 q = vDownP + ray * t;
          if (ray.z > 0.001) env += 1.6 * smoothstep(${_t(W.rect[0])}, ${_t(W.rect[0]+6)}, q.x) * (1.0 - smoothstep(${_t(W.rect[2]-6)}, ${_t(W.rect[2])}, q.x)) * smoothstep(${_t(B)}, ${_t(B+6)}, q.y) * (1.0 - smoothstep(${_t(an.blind.bottom-6)}, ${_t(an.blind.bottom)}, q.y));
          env *= mix(1.0, 0.35, smoothstep(0.5, 0.9, nrm.y));                 // płyta: nad nią jest ciemny spód szafek
          outgoingLight += around * env * fres * 0.8;
          if (uDownOn) for (int i = 0; i < ${I.n}; i++) {
            vec3 d = uDownAt[i] - vDownP; float along = dot(d, ray), miss = length(d - ray * along);
            if (along > 0.0) outgoingLight += uDownColor[i] * (0.9 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.10 * (1.0 - smoothstep(4.0, 26.0, miss)));
          }
        }
        #include <opaque_fragment>`)},tt.customProgramCacheKey=()=>ct+"|lakier",tt.needsUpdate=!0},lt={kuchnia_sufit:{power:Vt.power,first:0,count:1,on:!1,rgb:[255,255,255],level:0},kuchnia_blat:{power:an.spots.power,first:1,count:3,on:!1,rgb:[255,255,255],level:0}};return{patch(tt){I.patch(tt),(tt===m||tt===g)&&S(tt)},lamps:Object.values(lt),setLamp(tt,j,ct=[255,255,255],_t=1){let at=j?.3+.7*_t:0;if(tt==="gwiazdy_kuchnia"){Yt.emissiveIntensity=1.6*at,K.emissiveIntensity=.55*at,kt.opacity=.8*at;return}let ft=lt[tt];Object.assign(ft,{on:j,rgb:ct,level:ft.power*at}),I.set(ft.first,ft.count,ct,ft.level),Kt[tt].emissive.setRGB(...ct.map(Tt=>Tt/255),fe),Kt[tt].emissiveIntensity=at}}}var Km=["jadalnia_2","jadalnia_1"];function Jm({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=77,f=()=>(u=u*16807%2147483647)/2147483647,p=(W,G,O=i)=>{let H=new ve;return H.userData.tap=[W,G],O.add(H),H},d=p("surface","jadalnia"),_=s(15921389,{roughness:.22}),m=s(1776414,{roughness:.42}),g=s(723725,{roughness:.7}),y=s(12172480,{roughness:.25,metalness:.45}),A=s(15000287,{roughness:.4});h(ps.walls);let{x:v,y:T,l:w,w:x,h:M}=ps.table,Z=t.track(_.clone());Z.roughness=.08;{let W=r(Ve(64,256,(H,nt,it)=>{H.fillStyle="#b89d80",H.fillRect(0,0,nt,it);for(let et=0;et<90;et++)H.fillStyle=`rgba(${f()<.5?"120,92,66":"214,190,162"},${.1+f()*.18})`,H.fillRect(f()*nt,f()*it,1+f()*2,30+f()*120)}),{roughness:.7});l([v-w/2,T-x/2,v+w/2,T+x/2],M-4,M,Z,.4,d);let G=l([v-62,T-28,v+62,T+28],M-12,M-4,_,0,d).geometry.attributes.position;for(let H=0;H<G.count;H++)G.getY(H)<0&&G.setXYZ(H,G.getX(H)*.985,G.getY(H),G.getZ(H)*.96);l([v-55,T-27,v+55,T+27],.4,4.4,_,.3,d);let O=(H,nt,it)=>{let Et=new Me([[-nt*34-11,M-12],[-nt*34+11,M-12],[nt*34+11,4.4],[nt*34-11,4.4]].map(Yt=>new Nt(...Yt))),dt=new Ue(Et,{depth:15,bevelEnabled:!1}),K=dt.attributes.uv;for(let Yt=0;Yt<K.count;Yt++)K.setXY(Yt,K.getX(Yt)/60,K.getY(Yt)/90);o(dt,it,v,0,H,d)};O(T-16,1,W),O(T+1,-1,_)}let b=s(3107381,{roughness:.55,side:we}),P=s(4950591,{roughness:.55,side:we}),k=s(15987170,{roughness:.7,side:we}),N=(W,G,O,H,nt)=>{let it=[],et=[];for(let{a:dt,reach:K,rise:Yt,sag:kt,width:Vt,from:Ht}of W){let Zt=Math.cos(dt),Kt=Math.sin(dt),se=S=>[K*S**1.25,Yt*Math.sin(S*kt)/Math.sin(Math.min(kt,Math.PI/2))],I=it.length/3;for(let S=0;S<=9;S++){let lt=S/9,[tt,j]=se(lt),ct=(lt-Ht)/(1-Ht),_t=ct<=0?.35:Math.max(.3*(1-ct),Vt/2*Math.sin(Math.PI*Math.min(1,ct)**.75));for(let at of[-1,0,1])it.push(Zt*tt-Kt*at*_t,j+Math.abs(at)*_t*.28,Kt*tt+Zt*at*_t);if(S<9)for(let at of[0,1]){let ft=I+S*3+at;et.push(ft,ft+3,ft+1,ft+1,ft+3,ft+4)}}}let Et=new Be;return Et.setAttribute("position",new he(it,3)),Et.setIndex(et),Et.computeVertexNormals(),o(Et,G,O,H,nt,d)},U=({x:W,y:G,r:O,h:H,leaves:nt,blooms:it},et)=>{let mt=Array.from({length:nt},(Et,dt)=>{let K=(dt+.5)/nt;return{a:dt*2.4+f()*.3,reach:O*(.3+.7*K)*(.88+f()*.12),rise:H*(1-.5*K)*(.88+f()*.12),sag:1.45+K*.95,width:O*(.27+f()*.07),from:.4}});N(mt.filter((Et,dt)=>dt%3),b,W,et,G),N(mt.filter((Et,dt)=>dt%3===0),P,W,et,G),N(Array.from({length:it},(Et,dt)=>({a:.6+dt*2.3,reach:O*.5,rise:H*1.12,sag:1.5,width:O*.2,from:.8})),k,W,et,G)};{let W=ps.plant,G=s(13213770,{roughness:.25,metalness:.45});a(5.6,5,7.5,m,W.x,M,W.y,d),a(5.7,5.6,4,G,W.x,M+7.5,W.y,d),U(W,M+10);let O=ps.floorPlant;a(17,13,28,s(9277588,{roughness:.6}),O.x,.4,O.y,d),a(15.5,15.5,.6,s(3812386,{roughness:1}),O.x,28,O.y,d),U(O,27)}let C=new ve;e.add(C);let R=s(12850716,{roughness:.95}),L=new le({transparent:!0,roughness:1,map:Ve(256,256,pb)});t.track(L);let D=43,E=56,B=.13,q=Y(),F=(W,G,O)=>{let H=dt=>{let K=new ve;return K.position.set(W,0,G),K.rotation.y=O,dt.add(K),K},nt=H(d),it=(dt,K,Yt,kt,Vt=0,Ht=nt)=>o(dt,K,Yt,kt,Vt,Ht);it(q.sled,y,0,.4),it(q.legBack,A,0,0),it(q.legFront,m,0,0),it(q.seat,m,0,0);let et=new ve;et.position.set(-19,44,0),et.rotation.z=B,nt.add(et),it(q.pad,m,-2.2,0,0,et),it(q.shell,_,-4.2,0,0,et);for(let dt of[10,17,24,31,38])it(q.seam,g,1.85,dt,0,et);it(q.handle,y,-1,E-1.6,0,et);let mt=H(C),Et=new ve;Et.position.copy(et.position),Et.rotation.copy(et.rotation),mt.add(Et),it(q.cover,R,-1.2,E-21.6,0,Et),it(q.print,L,-6.35,E-23,0,Et).castShadow=!1};for(let W of ps.chairs)F(W,T-ps.seat,-Math.PI/2),F(W,T+ps.seat,Math.PI/2);function Y(){let W=Ht=>new Me(Ht.map(Zt=>new Nt(...Zt))),G=(Ht,Zt,Kt)=>new Ue(Ht,{depth:Zt-2*Kt,bevelEnabled:Kt>0,bevelThickness:Kt,bevelSize:Kt,bevelOffset:-Kt,bevelSegments:3,curveSegments:16}).translate(0,0,Kt),O=D/2,H=D/2-3,nt=W([[-H,0],[H,0],[O,E],[8.5,E]]);nt.absarc(0,E,8.5,0,Math.PI,!0),nt.lineTo(-O,E),nt.closePath();let it=(Ht,Zt=0)=>Ht.rotateY(Math.PI/2).translate(Zt,0,0),et=[17,38],mt=[-19,3],Et=Math.hypot(et[0]-mt[0],et[1]-mt[1]),dt=Math.atan2(et[0]-mt[0],et[1]-mt[1]),K=(Ht,Zt)=>it(G(W([[-10.5,0],[10.5,0],[19.5,Et],[-19.5,Et]]),Ht,0)).translate(Zt,0,0).rotateZ(-dt).translate(mt[0],mt[1],0),Yt=new Me;Yt.moveTo(-21,40),Yt.lineTo(-21,47),Yt.quadraticCurveTo(0,45,14,47),Yt.absarc(15,40,7,Math.PI/2,-Math.PI/2,!0),Yt.lineTo(13,35),Yt.absarc(14,39.5,1.5,-Math.PI/2,Math.PI/2,!1),Yt.closePath();let kt=new Me;kt.moveTo(24,-19),kt.lineTo(-8,-19),kt.absarc(-8,0,19,-Math.PI/2,Math.PI/2,!0),kt.lineTo(24,19),kt.lineTo(24,15.5),kt.lineTo(-8,15.5),kt.absarc(-8,0,15.5,Math.PI/2,-Math.PI/2,!1),kt.lineTo(24,-15.5),kt.closePath();let Vt=W([[-O+1.5,-21],[O-1.5,-21],[O+1,23],[-O-1,23]]);return{pad:it(G(nt,4,1.4)),shell:it(G(nt,2,.4)),handle:new _e(1,1,18,14).rotateX(Math.PI/2),seam:new De(.2,.7,D-5),legBack:K(1.6,-1.6),legFront:K(2.2,0),seat:G(Yt,D-2,1).translate(0,0,-(D-2)/2),sled:new Ue(kt,{depth:1.6,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2).translate(0,1.6,0),cover:it(G(Vt,9.6,2.4),-4.8),print:new ke(38,38).rotateY(-Math.PI/2)}}let z=ps.pendants,$=s(2500138,{roughness:.35,metalness:.3}),V={},J=l([v-z.step-5,T-4,v+z.step+5,T+4],n-3.5,n-.5,m,0,d);J.castShadow=!1,J.raycast=()=>{};let st=new le({color:13620180,transparent:!0,opacity:.2,roughness:.05,depthWrite:!1}),ut=(()=>{let O=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([it,et])=>new ot(it*14.5,11.5,et*14.5)),H=O.map(it=>new ot(it.x*1.08,-11.5,it.z*1.08)),nt=new ot(0,11.5-1.5,0);return O.flatMap((it,et)=>{let mt=(et+1)%4,Et=it.clone().add(O[mt]).multiplyScalar(.5).lerp(nt,.45);return[[it,H[mt]],[O[mt],H[et]],[it,Et],[Et,O[mt]]]})})();for(let[W,G,O]of[["jadalnia_2",[-z.step,z.step],z.power2],["jadalnia_1",[0],z.power1]]){let H=p("lamp",W),nt=new le({color:16052972,roughness:.4,emissive:0});for(let it of G){let et=v+it,mt=[c([et,n-3,T],[et,z.z+13,T],.35,$,H),a(1.3,1.3,4,$,et,z.z+11,T,H),a(4.8,4.8,2.4,y,et,z.z+8.6,T,H)],Et=new ni(new _e(.42,.42,1,6),$,ut.length),dt=new An;ut.forEach(([K,Yt],kt)=>{dt.position.copy(K).add(Yt).multiplyScalar(.5),dt.scale.set(1,K.distanceTo(Yt),1),dt.quaternion.setFromUnitVectors(new ot(0,1,0),Yt.clone().sub(K).normalize()),dt.updateMatrix(),Et.setMatrixAt(kt,dt.matrix)}),Et.position.set(et,z.z,T),H.add(Et),mt.push(o(new Se(10,32,22),st,et,z.z,T,H),o(new Se(3.6,20,14),nt,et,z.z+.5,T,H),o(new Se(15,12,8),Ci,et,z.z,T,H));for(let K of mt)K.castShadow=!1}V[W]={opal:nt,power:O,on:!1,rgb:[255,255,255],level:0}}let gt=Lo(i,[v,T,z.z],[[v-w/2,T-x/2,v+w/2,T+x/2,M-1]],{fade:1.25,base:.1,open:!0,near:190}),pt={value:[-z.step,0,z.step].map(W=>new Ke(v+W,z.z,T,0))},Mt={value:new oe},ht=W=>{let G=W.onBeforeCompile,O=W.customProgramCacheKey(),H=et=>et.toFixed(2),nt=Zn.find(et=>et.id==="jadalnia"),it=ps.plant;W.onBeforeCompile=(et,mt)=>{G.call(W,et,mt),Object.assign(et.uniforms,{uShine:pt,uShineTint:Mt}),et.fragmentShader=et.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uShine[3]; uniform vec3 uShineTint;`).replace("#include <opaque_fragment>",`if (vLampP.y > ${H(M-.3)}) {
            vec3 ray = normalize(vLampP - (uLampInv * vec4(cameraPosition, 1.0)).xyz); float grazing = pow(1.0 - abs(ray.y), 2.0); ray.y = abs(ray.y);
            vec3 lit = outgoingLight;
            float t = (${H(nt.rect[0])} - vLampP.x) / max(ray.x, 0.001); vec3 q = vLampP + ray * t;                         // jasne okno na wschodniej ścianie
            if (ray.x > 0.001) outgoingLight += lit * (0.1 + 0.5 * grazing) * smoothstep(${H(nt.rect[1])}, ${H(nt.rect[1]+9)}, q.z) * (1.0 - smoothstep(${H(nt.rect[3]-9)}, ${H(nt.rect[3])}, q.z)) * (1.0 - smoothstep(${H(nt.z1-9)}, ${H(nt.z1)}, q.y));
            vec3 c = vec3(${H(it.x)}, ${H(M+22)}, ${H(it.y)}) - vLampP, away = (c - ray * max(dot(c, ray), 0.0)) / vec3(17.0, 12.0, 17.0);       // liście
            outgoingLight = mix(outgoingLight, lit * vec3(0.42, 0.6, 0.42), (0.16 + 0.5 * grazing) * (1.0 - smoothstep(0.55, 1.1, length(away))));
            for (int i = 0; i < 3; i++) {                       // kule: ostry środek i miękka poświata
              vec3 d = uShine[i].xyz - vLampP; float miss = length(d - ray * dot(d, ray));
              outgoingLight += uShineTint * uShine[i].w * (0.75 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.16 * (1.0 - smoothstep(4.0, 20.0, miss)));
            }
          }
          #include <opaque_fragment>`)},W.customProgramCacheKey=()=>O+"|gloss",W.needsUpdate=!0};return{patch(W){gt.patch(W),W===Z&&ht(W)},lamps:Object.values(V),setLamp(W,G,O,H=1){let nt=V[W],it=.3+.7*H;Object.assign(nt,{on:G,rgb:O,level:nt.power*it}),nt.opal.emissive.setRGB(...O.map(dt=>dt/255),fe),nt.opal.emissiveIntensity=G?it:0;let et=Object.values(V).filter(dt=>dt.on),mt=et.reduce((dt,K)=>dt+K.level,0),Et=mt?[0,1,2].map(dt=>et.reduce((K,Yt)=>K+Yt.rgb[dt]*Yt.level,0)/mt):[0,0,0];gt.set(mt>0,Et,mt),Mt.value.setRGB(...Et.map(dt=>dt/255),fe),pt.value.forEach((dt,K)=>{let Yt=V[K===1?"jadalnia_1":"jadalnia_2"];dt.w=Yt.on?Yt.level/Yt.power:0})}}}function pb(i){let t=(n,s,r,o,l=r)=>{i.fillStyle=o,i.beginPath(),i.ellipse(n,s,r,l,0,0,7),i.fill()},e=(n,s,r)=>{for(let o=0;o<6;o++)i.save(),i.translate(n,s),i.rotate(o*Math.PI/3),t(0,-r*.62,r*.26,"#f1efec",r*.42),i.restore()};e(42,40,20),e(214,92,20),e(190,226,17),t(70,84,13,"#f1efec");for(let n=0;n<16;n++){let s=n/16*Math.PI*2;t(126+Math.cos(s)*50,158+Math.sin(s)*42,15,"#f1efec")}t(126,158,54,"#f1efec",46),t(126,144,34,"#eab99b",22),i.fillStyle="#f1efec",i.fillRect(84,112,84,14),t(98,150,7,"#e39a86"),t(154,150,7,"#e39a86"),t(113,140,4,"#1a1a1a"),t(139,140,4,"#1a1a1a"),t(106,168,24,"#fbfaf8",10),t(146,168,24,"#fbfaf8",10),t(126,155,7,"#c4161c"),t(126,180,7,"#c4161c",4)}var Qm=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function t0({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,l=Vn({root:i,mat:t,wallHeight:e,room:"salon"}),{group:a,onWall:c,mat:h,textured:u,add:f,box:p,cyl:d,rod:_,prism:m,paintWalls:g,respond:y,materials:A}=l,[v,T,w]=cn.room,x=h(15789802,{roughness:.3}),M=h(15525852,{roughness:.5}),Z=h(1381914,{roughness:.45}),b=h(12172480,{roughness:.25,metalness:.45}),P=h(4934736,{roughness:1}),k=new le({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),N=(I,S,lt=i)=>{let tt=new ve;return tt.userData.tap=[I,S],lt.add(tt),tt};g(cn.walls);let U=cn.cabinet,C=v+.8+U.d;{let I=v+.8;p([I,U.y0,C-2,U.y1],U.z0,U.h-1.8,x),p([I,U.y0,C,U.y1],U.h-1.8,U.h,x);let S=[[U.y1,U.y1],...[...U.splits].reverse(),[U.y0,U.y0]];for(let lt=0;lt<3;lt++){let[[tt,j],[ct,_t]]=[S[lt],S[lt+1]],at=.35,ft=U.z0,Tt=U.h-2.1,Bt=new Me([[-(tt-at),Tt],[-(j-at),ft],[-(_t+at),ft],[-(ct+at),Tt]].map(rt=>new Nt(...rt)));f(new Ue(Bt,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),x,C-1.9,0,0)}for(let lt of[I+4,C-6])for(let tt of[U.y0+5,(U.y0+U.y1)/2,U.y1-5])p([lt-1.2,tt-1.2,lt+1.2,tt+1.2],.3,U.z0,b);p([I+6,cn.tv.y-42,I+15,cn.tv.y+42],U.h,U.h+6,Z,1);for(let lt of cn.speakers)p(lt,.3,41,Z,.8)}let R=c(0,v);R.userData.tap=["tv","salon"];let L=cn.tv,D={y0:L.y-L.w/2,y1:L.y+L.w/2,z0:L.z-L.h/2,z1:L.z+L.h/2},E=h(658190,{roughness:.08}),B=new on({toneMapped:!1});p([v+4,L.y-45,v+8,L.y+45],D.z0+12,D.z1-12,Z,0,R),p([v+8,D.y0,v+11,D.y1],D.z0,D.z1,b,.6,R);let q=f(new ke(L.w-1.6,L.h-3).rotateY(Math.PI/2),E,v+11.15,L.z+.7,L.y,R);q.castShadow=!1;let F={margin:78,w:72,h:60},Y=L.w+2*F.margin,z=L.h+2*F.margin,$=new ci(new Uint8Array(F.w*F.h*4),F.w,F.h);$.magFilter=$.minFilter=bn,$.colorSpace=fe;let V=f(new ke(Y,z).rotateY(Math.PI/2),new on({map:$,color:11854047,transparent:!0,blending:cs,depthWrite:!1,toneMapped:!1}),v+.95,L.z,L.y,R);V.castShadow=V.receiveShadow=V.visible=!1,V.raycast=()=>{};let J=I=>{let S=$.image.data,lt=[0,0,0],tt=0;for(let j=0;j<F.h;j++)for(let ct=0;ct<F.w;ct++){let _t=(ct+.5)/F.w*Y-F.margin,at=(j+.5)/F.h*z-F.margin,ft=Math.min(L.w,Math.max(0,_t)),Tt=Math.min(L.h,Math.max(0,at)),Bt=Math.hypot(_t-ft,at-Tt)/F.margin,rt=I(ft/L.w,Tt/L.h),yt=Math.max(0,1-Bt)**1.5;if(S.set([rt[0]*yt,rt[1]*yt,rt[2]*yt,255],(j*F.w+ct)*4),!Bt){tt++;for(let vt=0;vt<3;vt++)lt[vt]+=rt[vt]}}return $.needsUpdate=!0,Qm([lt.map(j=>j/tt)])},st=N("aquarium","salon",a),ut=cn.aquarium,gt=new le({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),pt=new le({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),Mt=Gh(new ke(1,1).rotateY(Math.PI/2),I=>Math.sin(Math.PI*I)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[I,S,lt,tt]=ut.rect,j=ut.h,ct=j+ut.tank;p([I,S,lt,tt],.3,j-.4,x,0,st),p([I+.5,S+.5,lt-.5,tt-.5],j,j+5,h(1710877,{roughness:1}),0,st),p([I+.1,S+.3,I+.7,tt-.3],j,ct-.4,Z,0,st);let _t=30,at=13,ft=new ni(new Sa(1,0).scale(2.3,.5,2.3),gt,_t*at),Tt=new Oe,Bt=new li,rt=new Wi;for(let Ut=0;Ut<_t;Ut++){let Jt=I+3+o()*20,te=S+3.5+o()*(tt-S-7),Ot=17+o()*13;for(let Pt=0;Pt<at;Pt++){rt.set(o()*.8-.4,o()*6,o()*.8-.4);let Dt=.7+o()*.6;Tt.compose(new ot(Jt+o()*2,j+5+Ot*(Pt+1)/at,te+o()*2),Bt.setFromEuler(rt),new ot(Dt,Dt,Dt)),ft.setMatrixAt(Ut*at+Pt,Tt),ft.setColorAt(Ut*at+Pt,new oe().setHSL(.21+o()*.08,.6,.35+o()*.3))}}ft.castShadow=!1,ft.receiveShadow=!0,st.add(ft);let yt=p([I,S,lt,tt],j,ct,k,0,st);yt.castShadow=!1;for(let Ut of[I,lt])for(let Jt of[S,tt])p([Ut-.25,Jt-.25,Ut+.25,Jt+.25],j,ct,h(9418676,{roughness:.2}),0,st);p([I+9,S+1,I+21,tt-1],ct+4.4,ct+6.6,Z,.5,st);let vt=p([I+10,S+2,I+20,tt-2],ct+4,ct+4.4,pt,0,st);vt.castShadow=!1;for(let Ut of[S+1.5,tt-1.5])p([I+9,Ut-.4,I+21,Ut+.4],ct,ct+5,Z,0,st);let Ft=c(0,v);Mt.mesh.scale.set(1,72,100),Mt.mesh.position.set(v+.95,ct+12,(S+tt)/2),Ft.add(Mt.mesh)}{let{rod:[I,S],z:lt,panels:tt}=cn.curtains,j=c(1,T),ct=T+11;_([I,lt,ct],[S,lt,ct],1.2,b,j);for(let at of[I,S])f(new Se(2.2,16,12),b,at,lt,ct,j);let _t=u(Ve(256,1024,(at,ft,Tt)=>{at.fillStyle="#6d6762",at.fillRect(0,0,ft,Tt),at.fillStyle="#f0efed",at.fillRect(0,Tt*.26,ft,Tt*.35);for(let Bt=0;Bt<9;Bt++)for(let rt=0;rt<6;rt++){let yt=(rt+.5)*ft/6,vt=Tt*.283+Bt*Tt*.038;at.fillStyle="#4b4844",at.beginPath(),at.arc(yt,vt,15,0,7),at.fill(),at.fillStyle="rgba(0,0,0,.25)",at.beginPath(),at.arc(yt+10,vt+7,15,0,7),at.fill(),at.fillStyle="#ffffff",at.beginPath(),at.arc(yt+9,vt+4,15,0,7),at.fill()}for(let Bt of[.23,.61])at.fillStyle="#17171a",at.fillRect(0,Tt*Bt,ft,Tt*.033),at.fillStyle="#c9c9cc",at.fillRect(0,Tt*(Bt===.23?.228:.643),ft,3)}),{side:we});for(let[at,ft]of tt){let Bt=new ke(ft-at,lt+2,50,1),rt=Bt.attributes.position;for(let yt=0;yt<rt.count;yt++)rt.setZ(yt,Math.sin((rt.getX(yt)/(ft-at)+.5)*5*Math.PI*2)*3.8);Bt.computeVertexNormals(),f(Bt,_t,(at+ft)/2,(lt+4)/2+1,ct,j)}}{let{x0:I,x1:S,y0:lt,y1:tt,d:j}=cn.sofa,ct=tt-30,_t=27,at=[22,45];m([[I+2,lt+1],[S-1,lt+1],[S-1,tt-4],[S-j+4,tt-4],[S-j+4,lt+j-3],[I+2,lt+j-3]],7,26,M);for(let[Tt,Bt]of[[I+14,lt+14],[I+14,lt+j-16],[S-j+14,tt-16],[S-14,tt-16],[S-14,lt+14]])p([Tt-6,Bt-4,Tt+6,Bt+4],.3,7,b);p([I+2,lt+_t-4,S-j+1,lt+j-1],...at,P,5),p([S-j+1.5,lt+_t-4,S-_t+4,lt+j-1],...at,P,5);let ft=(lt+j+ct)/2;for(let[Tt,Bt]of[[lt+j-.5,ft-.4],[ft+.4,ct]])p([S-j+2,Tt,S-_t+4,Bt],...at,P,5);p([I+2,lt,S,lt+_t],24,67,P,6),p([S-_t,lt+4,S,ct+3],24,67,P,6),p([I+3,lt+1,I+78,lt+18],60,88,P,6);for(let[Tt,Bt]of[[ft-74,ft-.4],[ft+.4,ft+74]])p([S-18,Tt,S-1,Bt],60,88,P,6);p([S-15,lt+2,S,ft-75],56,74,P,5),p([I+79,lt+1,S-4,lt+15],56,74,P,5),p([S-j,ct,S-1,tt],7,56,M,6),p([S-j+6,ct-2,S-2,tt-1],50,64,P,5)}{let I=u(Ve(256,256,at=>{at.fillStyle="#17181c",at.fillRect(0,0,256,256);for(let ft=0;ft<3e3;ft++)at.fillStyle=ft%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",at.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(cn.rug.r,cn.rug.r,2.4,I,cn.rug.x,.4,cn.rug.y);let{x:S,y:lt,w:tt,l:j,h:ct}=cn.table;p([S-23,lt-32,S+23,lt+32],2.9,7,x),p([S-23,lt+8,S+23,lt+32],7,26,x),p([S-23,lt-32,S+23,lt+32],26,29,x);for(let at of[-1,1])d(2.2,2.2,ct-30,b,S,29,lt+at*21);let _t=p([S-tt/2,lt-j/2,S+tt/2,lt+j/2],ct-1,ct,k);_t.castShadow=!1;for(let at of[-1,1])p([S-tt/2,lt+at*j/2-.2,S+tt/2,lt+at*j/2+.2],ct-1,ct,h(8368296,{roughness:.2})),p([S+at*tt/2-.2,lt-j/2,S+at*tt/2+.2,lt+j/2],ct-1,ct,h(8368296,{roughness:.2}))}let ht={};{let{y:I,z:S,r:lt}=cn.clock,tt=c(0,w),j=lt*2+24,ct=512/j,_t=new le({transparent:!0,depthWrite:!1,roughness:.4,map:Ve(512,512,Tt=>{Tt.fillStyle="#4a4e55",Tt.textAlign="center",Tt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((Bt,rt)=>{let yt=rt*Math.PI/6,vt=Bt.length>2;Tt.save(),Tt.translate(256+Math.sin(yt)*lt*ct,256-Math.cos(yt)*lt*ct),(rt===0||rt===6)&&Tt.rotate(-Math.PI/2),Tt.font=vt?"700 34px system-ui, sans-serif":`700 ${Bt==="7"?66:52}px Georgia, serif`,Tt.fillText(Bt,0,0),Tt.restore()})})}),at=f(new ke(j,j).rotateY(-Math.PI/2),_t,w-1.2,S,I,tt);at.castShadow=!1;let ft=f(new _e(3.6,3.6,1.6,28).rotateZ(Math.PI/2),b,w-1.6,S,I,tt);ft.castShadow=!1;for(let[Tt,Bt,rt,yt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let vt=f(new De(.4,Bt+6,rt).translate(0,Bt/2-3,0),h(4014150,{roughness:.3,metalness:.3}),w-yt,S,I,tt);vt.castShadow=!1,ht[Tt]=vt}}{let{y0:I,y1:S,z0:lt,z1:tt}=cn.ac,j=c(0,w),ct=h(16053232,{roughness:.25});p([w-21,I,w-.6,S],lt+3,tt,ct,4,j),p([w-16,I+1,w-.6,S-1],lt,lt+8,ct,3,j),p([w-21.2,I+6,w-18,S-6],lt+6.5,lt+7.1,h(5593180),0,j),p([w-19,I+7,w-12,S-7],lt+1.6,lt+2.6,h(14277339),0,j)}let W={};{let I=cn.strip,S=N("lamp","pasek_salon"),lt=new le({color:15132392,roughness:.6,emissive:0}),tt=ct=>{ct.rotation.y=Math.PI/4,ct.castShadow=!1,ct.userData.keep=ct.userData.solid=!0};tt(f(new De(2,I.h,1),b,I.x-.7,I.h/2+.3,I.y+.7,S)),tt(f(new De(2.2,I.h,1.4),lt,I.x,I.h/2+.3,I.y,S)),f(new De(20,I.h,20),Ci,I.x-7,I.h/2+.3,I.y+7,S).castShadow=!1;let j=(ct,_t,at)=>{let ft=e-6,Tt=Gh(new ke(ct,ft),Bt=>.12/(.12+(Bt*ct/55)**2)*(1-Bt)**1.2,{to:ft/I.h,spread:.075,tint:_t?14210772:11065558,strength:.95});return at(Tt.mesh,ct,ft),c(_t?0:1,_t?w:T).add(Tt.mesh),Tt};W.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:I.power,tape:lt,glows:[j(68,0,(ct,_t,at)=>{ct.scale.x=-1,ct.position.set(w-_t/2,at/2,T+.95)}),j(170,1,(ct,_t,at)=>{ct.rotation.y=-Math.PI/2,ct.position.set(w-.95,at/2,T+_t/2)})]}}{let I=N("lamp","pasek_rtv"),S=new le({color:15132392,roughness:.6,emissive:0}),lt=U.y1-U.y0,tt=f(new De(1.2,lt-4,.6).rotateX(Math.PI/2),S,C-5,U.z0-.4,(U.y0+U.y1)/2,I);tt.castShadow=!1,p([C-6,U.y0,C+20,U.y1],.4,U.z0-.5,Ci,0,I).castShadow=!1;let j=U.d+95,ct=45,_t=Gh(new ke(j,lt+2*ct).rotateX(-Math.PI/2),at=>{let ft=at*j-(U.d-5);return ft<0?.55+.45*Math.exp(-((ft/16)**2)):1/(1+(ft/20)**2)*(1-ft/100)},{from:-ct/lt,to:1+ct/lt,spread:.07,tint:11775142,strength:1});_t.mesh.position.set(v+.8+j/2,.75,(U.y0+U.y1)/2),I.add(_t.mesh),W.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:cn.under.power,tape:S,glows:[_t]}}let G=cn.lamp,O=new le({color:16184302,roughness:.4,emissive:0});{let I=N("room","salon"),S=[],lt=j=>Math.sin(j*Math.PI)*9,tt=e-13;S.push(f(new _e(8,8,2.4,36),Z,G.x,e-2,G.y,I));for(let j of[-3.5,3.5]){let ct=new qn(Array.from({length:13},(_t,at)=>{let ft=at/6-1;return new ot(G.x+ft*48,tt,G.y+lt(ft)+j)}));S.push(f(new Pn(ct,40,.8,8),b,0,0,0,I),_([G.x+j,tt,G.y+j*.8],[G.x+j,e-2,G.y+j*.8],.6,b,I))}for(let j of[-.84,-.28,.28,.84]){let ct=G.x+j*48,_t=G.y+lt(j);S.push(p([ct-1.5,_t-6,ct+1.5,_t+6],tt-1,tt+1,Z,0,I),d(1.4,1.4,5,b,ct,tt-6,_t,I)),S.push(d(4.4,4.4,17,O,ct,tt-23,_t,I),d(5.6,5.6,19,k,ct,tt-24.5,_t,I))}for(let j of S)j.castShadow=!1}let H=new ve;H.visible=!1,a.add(H);let nt={};{let I=cn.tree,S=N("lamp","choinka",H),lt=h(2639930,{roughness:1,side:we,flatShading:!0});d(13,10,22,h(9182244,{roughness:.6}),I.x,.4,I.y,S),d(2.5,3,30,h(5915184),I.x,20,I.y,S);let tt=9,j=26,ct=vt=>I.r*Math.max(.05,1-((vt-j)/(I.h-j))**1.15);for(let vt=0;vt<tt;vt++){let Ft=j+(I.h-j)*vt/tt,Ut=ct(Ft),Jt=44,te=new As(Ut,30-vt*.9,Jt,1,!0),Ot=te.attributes.position;for(let Pt=0;Pt<Ot.count;Pt++)if(Ot.getY(Pt)<0){let Dt=Pt%(Jt+1)%Jt,Wt=(Dt%2?.74:1)*(.9+.1*Math.sin(Dt*2.7+vt));Ot.setXYZ(Pt,Ot.getX(Pt)*Wt,Ot.getY(Pt)+(Dt%2?4:-1.5),Ot.getZ(Pt)*Wt)}te.computeVertexNormals(),f(te,lt,I.x,Ft+12,I.y,S).rotation.y=vt*1.3}let _t=(vt,Ft,Ut=.93)=>[I.x+Math.cos(Ft)*ct(vt)*Ut,vt,I.y+Math.sin(Ft)*ct(vt)*Ut],at=[h(1911902,{roughness:.2,metalness:.3}),h(13225686,{roughness:.2,metalness:.4})];for(let vt=0;vt<34;vt++){let Ft=j+6+(I.h-j-24)*vt/34,[Ut,Jt,te]=_t(Ft,vt*2.4);f(new Se(3,14,10),at[vt%2],Ut,Jt,te,S)}for(let[vt,Ft,Ut,Jt]of[[5,0,1.7,h(11450831,{roughness:.4,metalness:.3})]]){let te=Array.from({length:90},(Ot,Pt)=>new ot(..._t(j+8+(I.h-j-20)*Pt/89,Ft+Pt/89*vt*6.283,.95)));f(new Pn(new qn(te),260,Ut,6),Jt,0,0,0,S)}let ft=130,Tt=[3101439,15266047].map(vt=>{let Ft=new ni(new Se(1.25,8,6),new on({color:vt,toneMapped:!1}),ft/2);return Ft.visible=!1,S.add(Ft),Ft}),Bt=new Oe;for(let vt=0;vt<ft;vt++)Tt[vt%2].setMatrixAt(vt>>1,Bt.makeTranslation(..._t(j+4+(I.h-j-12)*vt/ft,vt*2.39996,.99)));d(.2,1.6,12,at[1],I.x,I.h,I.y,S);let rt=Ve(32,32,vt=>{let Ft=vt.createRadialGradient(16,16,0,16,16,16);Ft.addColorStop(0,"rgba(255,255,255,.85)"),Ft.addColorStop(.3,"rgba(255,255,255,.3)"),Ft.addColorStop(1,"rgba(255,255,255,0)"),vt.fillStyle=Ft,vt.fillRect(0,0,32,32)}),yt=[4877567,13622527].map((vt,Ft)=>{let Ut=Array.from({length:ft/2},(Ot,Pt)=>Pt*2+Ft).flatMap(Ot=>_t(j+4+(I.h-j-12)*Ot/ft,Ot*2.39996,1.03)),Jt=new Be;Jt.setAttribute("position",new he(Ut,3));let te=new xr(Jt,new Ws({map:rt,color:vt,size:24,transparent:!0,depthWrite:!1,blending:cs,toneMapped:!1}));return te.visible=!1,te.raycast=()=>{},S.add(te),te});nt.choinka=vt=>{[...Tt,...yt].forEach(Ft=>{Ft.visible=vt}),kt("choinka",vt&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let I=N("lamp","domki",H),S=h(15987697,{roughness:.9}),lt=new le({color:8018490,emissive:16754240,emissiveIntensity:0}),tt=(Pt,Dt,Wt,$t,de,Qt)=>{let Qe=U.h+3;p([Pt-$t/2,Dt-Wt/2,Pt+$t/2,Dt+Wt/2],Qe,Qe+de,Qt,0,I);let _n=new Me([[-Wt/2-1,0],[Wt/2+1,0],[0,Wt*.55]].map(Pi=>new Nt(...Pi)));f(new Ue(_n,{depth:$t+2,bevelEnabled:!1}).rotateY(Math.PI/2),S,Pt-$t/2-1,Qe+de,Dt,I);for(let Pi of Wt>8?[-.25,.25]:[0]){let oi=p([Pt+$t/2,Dt+Pi*Wt-1,Pt+$t/2+.3,Dt+Pi*Wt+1],Qe+de*.3,Qe+de*.75,lt,0,I);oi.castShadow=!1}},j=v+25,ct=h(11028538),_t=h(14203274);for(let Pt of[U.y1-36,U.y0+18])p([j-10,Pt-12,j+10,Pt+12],U.h,U.h+3,S,1.2,I);tt(j-1,U.y1-36,15,11,8,ct),tt(j-4,U.y0+12,9,8,7,_t),tt(j+1,U.y0+21,8,8,6,ct),d(.3,2,12,ct,j-4,U.h+3,U.y0+20,I);for(let[Pt,Dt]of[[j+6,U.y1-27],[j-5,U.y1-46],[j+6,U.y0+9]])d(.1,2.6,9,h(3955272),Pt,U.h+3,Dt,I);nt.domki=Pt=>{lt.emissiveIntensity=Pt?1.4:0,kt("domki",Pt&&[[1,.42,.1],[1,.42,.1]])};let at=h(12098140,{roughness:.45,metalness:.35}),ft=h(15326388,{roughness:.5}),Tt=h(14605014,{roughness:1}),Bt=h(4874568,{roughness:1}),rt=new Me(Array.from({length:72},(Pt,Dt)=>{let Wt=Dt/72*Math.PI*2,$t=Dt%6===0&&Math.abs(Math.cos(Wt))<.9?.6:1;return new Nt(Math.cos(Wt)*19*$t,Math.sin(Wt)*10.5*$t)}));f(new Ue(rt,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),at,j+5,U.h+.1,187,H);for(let[Pt,Dt]of[[210,1],[163,-1]]){f(new Se(1,20,16).scale(4.6,5.6,5),Tt,j,U.h+5.4,Pt,H),f(new Se(1.1,12,10),h(14855574),j+4.6,U.h+8.4,Pt,H);for(let de of[-3,3])f(new Se(1.9,14,12),S,j+6,U.h+1.9,Pt+de,H);let Wt=new As(4.9,20,20,8,!0),$t=Wt.attributes.position;for(let de=0;de<$t.count;de++){let Qt=($t.getY(de)+10)/20;$t.setZ(de,$t.getZ(de)+Dt*Qt*Qt*1.6)}Wt.computeVertexNormals(),f(Wt,S,j,U.h+18.5,Pt,H)}for(let[Pt,Dt,Wt]of[[195.5,9,9.5],[177,8.5,9]]){let $t=j+4,de=U.h+.4;p([$t-Dt/2,Pt-Dt/2,$t+Dt/2,Pt+Dt/2],de,de+Wt,at,.4,H),p([$t-Dt/2-.15,Pt-.8,$t+Dt/2+.15,Pt+.8],de,de+Wt+.15,ft,0,H),p([$t-.8,Pt-Dt/2-.15,$t+.8,Pt+Dt/2+.15],de,de+Wt+.15,ft,0,H);for(let Qt of[-1,1])f(new ln(1.5,.4,8,18).rotateX(Qt*.7),ft,$t,de+Wt+1.4,Pt+Qt*1.4,H).rotation.y=Math.PI/2;for(let Qt=0;Qt<9;Qt++)f(new As(.9,8,6).translate(0,4,0),Bt,$t-3,de+Wt-.5,Pt,H).rotation.set((Qt-4)*.36,0,.25+Qt%3*.2)}for(let[Pt,Dt,Wt,$t]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let de=h(Wt,{roughness:1});for(let Qt of[-4,4])d(1.6,1.8,44,h($t),Pt+Qt,.4,Dt,H);f(new Se(1,18,14).scale(9,13,8),h(6974064),Pt,54,Dt,H),f(new Se(6.5,16,12),S,Pt,66,Dt+3,H),d(.6,7.5,46,de,Pt,70,Dt,H)}let yt=h(11102015,{roughness:1}),vt=h(14997702,{roughness:1}),Ft=h(10194822,{roughness:1}),Ut=h(6175270,{roughness:1}),Jt=h(1513242,{roughness:.4}),te=(Pt,Dt,Wt,$t,de,[Qt,Qe,_n]=[1,1,1])=>f(new Se(Pt,20,14).scale(Qt,Qe,_n),Dt,Wt,$t,de,H);cn.moose.forEach(([Pt,Dt],Wt)=>{let $t=62-Wt*5,de=Wt?1:-1;for(let Qt of[-3.4,3.4])_([Pt+Qt,2,Dt],[Pt+Qt,$t,Dt],1.3,yt,H),te(2.6,Jt,Pt+Qt,2.2,Dt+1.4,[1,.8,1.5]);te(8,Wt?vt:yt,Pt,$t+3,Dt,[1,.7,.85]);for(let Qt=0;Qt<4;Qt++)te(8.6-Qt*.7,vt,Pt,$t+7+Qt*4.6,Dt,[1,.42,.85]);for(let Qt of[-1,1])_([Pt+Qt*7,$t+20,Dt],[Pt+Qt*11.5,$t+8,Dt+3],2.4,vt,H),te(2.4,yt,Pt+Qt*11.8,$t+6.4,Dt+3.2);for(let Qt of[0,1,2])te(.8,Jt,Pt,$t+8.4+Qt*4.6,Dt+7.2-Qt*.5);te(6,yt,Pt,$t+28,Dt+1,[.95,1.1,.95]),te(5.4,yt,Pt,$t+25,Dt+6,[1.15,.8,1]);for(let Qt of[-1,1])te(1.4,S,Pt+Qt*2.3,$t+31,Dt+5.8),te(.7,Jt,Pt+Qt*2.3,$t+31,Dt+7),_([Pt+Qt*5,$t+31,Dt],[Pt+Qt*11,$t+35,Dt],1,Ut,H),_([Pt+Qt*8.5,$t+33.4,Dt],[Pt+Qt*9.4,$t+39,Dt],.9,Ut,H);for(let Qt=0;Qt<7;Qt++)d(5.2-Qt*.68,5.6-Qt*.68,3.4,Qt%2?Ft:vt,Pt+de*Qt*Qt*.16,$t+32.5+Qt*3.2,Dt,H);te(2.7,vt,Pt+de*7.5,$t+56,Dt)});{let{x:Pt,y:Dt,w:Wt,h:$t}=cn.gift,de=h(11866655,{roughness:.45}),Qt=Wt/2;p([Pt-Qt,Dt-Qt,Pt+Qt,Dt+Qt],.4,$t,S,.3,H),p([Pt-1.4,Dt-Qt-.2,Pt+1.4,Dt+Qt+.2],.5,$t+.25,de,0,H),p([Pt-Qt-.2,Dt-1.4,Pt+Qt+.2,Dt+1.4],.5,$t+.25,de,0,H);for(let Qe of[-1,1])f(new ln(3,1,8,20).scale(1.3,.8,1.4),de,Pt+Qe*4,$t+2.4,Dt,H).rotation.z=Qe*.35}{let{x:Pt,y:Dt,r:Wt}=cn.bauble,$t=h(12753466,{roughness:.3,metalness:.5}),de=h(12728870,{roughness:.8}),Qt=h(10246708,{roughness:.8}),Qe=h(15124900,{roughness:.8}),_n=te(Wt,new le({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),Pt,Wt+.6,Dt);_n.castShadow=!1;let Pi=f(new Se(Wt,40,28),new gi({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),Pt,Wt+.6,Dt,H);Pi.castShadow=!1,d(5.4,5.8,7,$t,Pt,Wt*2-.6,Dt,H),f(new ln(2.4,.5,8,20),$t,Pt,Wt*2+8,Dt,H),d(12,13,1.6,S,Pt,2.6,Dt,H),te(8.6,de,Pt,14,Dt,[1,1.25,.9]),te(7.2,Qt,Pt,29,Dt,[1,1.2,.95]),te(4.6,Qe,Pt,26.4,Dt+4.4,[1.1,.9,.8]),te(2,de,Pt,28.6,Dt+8),te(2.6,Qe,Pt,33.6,Dt+5,[.8,1.5,.7]);for(let oi of[-1,1])te(.9,Jt,Pt+oi*2.8,31.6,Dt+6.1),te(2.4,Qt,Pt+oi*7.4,34.5,Dt,[1.3,.7,.5]),_([Pt+oi*3,36,Dt],[Pt+oi*6,43,Dt],.8,Ut,H),_([Pt+oi*4.6,39.6,Dt],[Pt+oi*8,41,Dt],.7,Ut,H);te(3,h(5012026,{roughness:.9}),Pt,13,Dt+7,[1.3,.6,.5])}let Ot=c(1,T);H.add(Ot);for(let[Pt,Dt,Wt]of[[1022,178,15921646],[1150,182,11739180]]){let $t=new Me(Array.from({length:14},(de,Qt)=>{let Qe=Qt*Math.PI/7,_n=Qt%2?9:27;return new Nt(Math.sin(Qe)*_n,Math.cos(Qe)*_n)}));f(new Ue($t,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),h(Wt,{roughness:.9,flatShading:!0}),Pt,Dt,T+20,Ot),_([Pt,Dt+24,T+20.5],[Pt,228,T+20.5],.2,S,Ot)}}let it=Jm({root:i,kit:l,season:H,wallHeight:e}),et=jm({root:i,kit:l,season:H,wallHeight:e}),mt=cn.tree,Et=cn.strip,dt=I=>(I+.5)/4,K={pasek_salon:[0,1,2,3].map(I=>({at:[Et.x-14,Et.y+14,Et.h*dt(I)],reach:60})),pasek_rtv:[0,1,2,3].map(I=>({at:[C+4,U.y1-(U.y1-U.y0)*dt(I),7],reach:45})),choinka:[45,90,135].map(I=>({at:[mt.x,mt.y,I],reach:75})),domki:[U.y1-36,U.y0+18].map(I=>({at:[v+38,I,U.h+9],reach:22}))},Yt=Wm(i,Object.values(K).flat(),v-1);for(let I of new Set([...A(),...s]))Yt.patch(I),it.patch(I),et.patch(I);function kt(I,S){let lt=Object.keys(K),tt=lt.slice(0,lt.indexOf(I)).reduce((j,ct)=>j+K[ct].length,0);Yt.set(tt,K[I].map((j,ct)=>S?S[ct]:[0,0,0]))}let Vt={bulb:Gn(i,G.x,G.z,G.y),on:!1,rgb:[255,255,255],power:0},Ht={on:!1,rgb:[255,255,255],power:0},Zt=()=>{let I=[Vt,...Object.values(W),Ht,...[...it.lamps,...et.lamps].map(S=>({...S,power:S.level*8}))];y(Vt.on?n.eye("salon",Vt.power*G.adapt):1,Fi(I,.004),s)},Kt=(I,S)=>{let lt=W[I];lt.on=!!S,kt(I,S&&Vf(S,4,0,1,.14).map(tt=>tt.map(j=>j*.9)));for(let tt of lt.glows)tt.show(S);if(S){let{rgb:tt,level:j}=Qm(S);Object.assign(lt,{rgb:tt,power:lt.full*j}),lt.tape.emissive.setRGB(...tt.map(ct=>ct/255),fe),lt.tape.emissiveIntensity=j}else lt.tape.emissiveIntensity=0;Zt()},se;return{refreshShadows:Vt.bulb.refresh,adapt:Zt,setCeiling(I,S,lt=1){Object.assign(Vt,{on:I,rgb:S,power:G.power*(.3+.7*lt)}),Vt.bulb.set(I,S,Vt.power),O.emissive.setRGB(...S.map(tt=>tt/255),fe),O.emissiveIntensity=I?.4+.6*lt:0,Zt()},setLamp(I,S,lt,tt=1){Km.includes(I)?(it.setLamp(I,S,lt,tt),Zt()):Zm.includes(I)?(et.setLamp(I,S,lt,tt),Zt()):nt[I]?nt[I](S):Kt(I,S?Array(24).fill((lt??[255,255,255]).map(j=>j*(.35+.65*tt))):null)},setLeds(I,S){Kt(I,S)},setTv(I,S){let lt=JSON.stringify([I,S]);if(lt===se)return;se=lt,B.map?.dispose();let tt=I===null?null:qm(I);if(tt){let j=new Nn(tt);j.colorSpace=fe,j.anisotropy=8,B.map||(B.needsUpdate=!0),B.map=j}if(q.material=tt?B:E,Ht.on=V.visible=!!(tt&&S),Ht.on){let j=document.createElement("canvas");j.width=16,j.height=9,j.getContext("2d").drawImage(tt,0,0,16,9);let ct=document.createElement("canvas");ct.width=96,ct.height=54;let _t=ct.getContext("2d");_t.drawImage(j,0,0,96,54);let at=_t.getImageData(0,0,96,54).data,ft=Array.isArray(S)&&S,{rgb:Tt,level:Bt}=J((rt,yt)=>{if(ft)return ft;let vt=(Math.min(53,Math.floor((1-yt)*54))*96+Math.min(95,Math.floor(rt*96)))*4,Ft=[at[vt],at[vt+1],at[vt+2]];return Ft.map(Ut=>Ut*Math.min(2.2,200/Math.max(80,...Ft)))});Object.assign(Ht,{rgb:Tt,power:5*Bt})}Zt()},setAquarium(I,S=1){let lt=I?.35+.65*S:0;pt.emissiveIntensity=lt,gt.emissiveIntensity=.7*lt,Mt.show(I?Array(8).fill([190,235,240].map(tt=>tt*lt)):null)},setSeason(I){return H.visible===I?!1:(H.visible=I,Vt.bulb.refresh(),!0)},setTime(I,S){let lt=I%12+S/60;ht.m.rotation.x=S*Math.PI/30,ht.h.rotation.x=lt*Math.PI/6}}}var e0=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),n0=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),Ja=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null},i0=(i=400,t=40)=>{let e=null;return(n,s,r)=>{let o=!!e&&n!==void 0&&r-e[2]<=i&&Math.hypot(n-e[0],s-e[1])<=t;return e=o||n===void 0?null:[n,s,r],o}};var s0=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],mb=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],gb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],Xf={w:8,d:21.8,h:22.1};function r0(i,t){let e=new le({color:3554624,roughness:.55}),n=a=>new Cs(a.map(c=>new Nt(...c))).getPoints(28),s=(a,c)=>new Ue(new Me([...a,...c]),{depth:Xf.w,bevelEnabled:!1}).translate(0,0,-Xf.w/2),r=s([new Nt(0,0),...n(s0)],n(gb)),o=s(n(s0),n(mb).reverse()),l={};for(let{id:a,x:c,y:h,dir:u,top:f}of ji){l[a]??=new le({color:15330542,roughness:.35,emissive:0});let p=new ve;p.position.set(c,f-Xf.h,h),p.rotation.y=-u*Math.PI/2,p.userData.tap=["outdoor",a];for(let[d,_]of[[r,e],[o,l[a]]]){let m=new Ge(d,_);m.castShadow=m.receiveShadow=!0,p.add(m)}i.add(p)}return{set(a,c,h=[255,226,186],u=1){let f=l[a];if(!f)return;let p=new oe().setRGB(...h.map(_=>_/255),fe),d=c?.4+.6*u:0;f.emissive.copy(p),f.emissiveIntensity=d,ji.forEach((_,m)=>{_.id===a&&t.uniforms.uSconceCol.value[m].copy(p).multiplyScalar(d*70)})}}}var sr=i=>i*Math.PI/180,Vh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function a0(i,t,e=0){let n=sr(i-e),s=sr(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var xb={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},_b=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function l0(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:xb[i.state]??1,wet:_b.includes(i.state)}}function c0(i,{clouds:t=0,wet:e=!1}={}){let n=Vh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Vh(-.6,7,i)*(1-Vh(.3,.95,t)),warm:1-Vh(1,22,i),clouds:t}}var ri=8,rr=16,Ln=Math.ceil((Ce.w+2*rr)/ri),Ji=Math.ceil((Ce.d+2*rr)/ri),yb=380,qf=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,vb=Ar.map(i=>Rr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??ir.id),bb=0,h0=1,Wh=2,u0=3,f0=4,Mb=(()=>{let i=new Uint8Array(Ln*Ji),t=new Uint8Array(Ln*Ji),e=new Uint8Array(Ln*Ji);for(let n=0;n<Ji;n++)for(let s=0;s<Ln;s++){let r=(s+.5)*ri-rr,o=(n+.5)*ri-rr,l=s+Ln*n,a=(u,f)=>u<0||f<0||u>Ce.w||f>Ce.d||u>Rn.x0&&u<Rn.x1&&f>Rn.y;if(a(r,o)){i[l]=Wh;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([u,f])=>a(r+u,o+f))?1:0;let c=Ar.findIndex(u=>qf(u,r,o)),h=Zn.findIndex(u=>qf(u.rect,r,o));c>=0?(i[l]=f0,t[l]=c):h>=0?(i[l]=u0,t[l]=h):i[l]=[...Ih,nr].some(u=>qf(u,r,o))?bb:h0}return{kind:i,ref:t,skin:e}})(),o0=null;function d0(i={},t={}){let{kind:e,ref:n,skin:s}=Mb,r=Ln*Ji,o=o0??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=(ri/yb)**2;for(let d=0;d<r;d++)if(e[d]===h0)l[d]=1;else if(e[d]===u0){let _=Zn[n[d]];l[d]=1,a[d]=.5*(1-(i[_.id]??0))*(_.z1-_.z0)/230}else if(e[d]===f0){let _=vb[n[d]],m=t[_]??0;l[d]=m,_==="wejsciowe"&&(a[d]=.5*m)}let h=[];for(let d=0;d<r;d++)l[d]>0&&h.push(d);for(let d=0;d<500;d++){let _=0;for(let m of h){let g=l[m],y=Math.min(g,l[m-1]),A=Math.min(g,l[m+1]),v=Math.min(g,l[m-Ln]),T=Math.min(g,l[m+Ln]),w=a[m]+y*o[m-1]+A*o[m+1]+v*o[m-Ln]+T*o[m+Ln],x=a[m]+c+y+A+v+T,M=1.965*(w/x-o[m]);o[m]+=M,M>_?_=M:-M>_&&(_=-M)}if(_<2e-5)break}for(let d=0;d<r;d++)l[d]||(o[d]=0);o0=o;let u=new Float32Array(r),f=new Float32Array(r),p=new Uint8Array(r);for(let d=0;d<r;d++)(e[d]===Wh||s[d])&&(f[d]=1),l[d]>0&&(u[d]=Math.min(1,Math.max(0,o[d])**.75*1.12),p[d]=1),e[d]===Wh&&(u[d]=1);for(let d=0;d<4;d++){let _=[];for(let m=1;m<Ji-1;m++)for(let g=1;g<Ln-1;g++){let y=g+Ln*m;if(p[y]||e[y]===Wh)continue;let A=[y-1,y+1,y-Ln,y+Ln].filter(v=>p[v]);A.length&&_.push([y,A.reduce((v,T)=>v+u[T],0)/A.length])}for(let[m,g]of _)u[m]=g,p[m]=1}return{level:u,open:f}}function p0({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+ri;l<s-ri;l+=ri)for(let a=t+ri;a<n-ri;a+=ri)r+=i[Math.floor((a+rr)/ri)+Ln*Math.floor((l+rr)/ri)],o++;return r/o}function m0(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=sr(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=sr(r+l-.00569),c=sr(23.439291-.0130042*s),h=Math.asin(Math.sin(c)*Math.sin(a)),u=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=sr((280.46061837+360.98564736629*n+e)%360)-u,p=sr(t),d=Math.asin(Math.sin(p)*Math.sin(h)+Math.cos(p)*Math.cos(h)*Math.cos(f))/Math.PI*180,_=Math.atan2(-Math.sin(f)*Math.cos(h),Math.sin(h)*Math.cos(p)-Math.cos(h)*Math.cos(f)*Math.sin(p))/Math.PI*180,m=d>-1?1.02/Math.tan(sr(d+10.3/(d+5.11)))/60:0;return{azimuth:(_+360)%360,elevation:d+m}}function g0(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Ln*Ji*4),n=new ci(e,Ln,Ji);n.magFilter=n.minFilter=bn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new oe},uDark:{value:new oe},uDayOut:{value:new oe}},r=f=>f.toFixed(1),o=new WeakSet,l=Pe.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let h=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(rr)}) / vec2(${r(Ln*ri)}, ${r(Ji*ri)})).rg;
    if (vDay.y > ${r(t-.6)}) dayAt = vec2(1.0);
    vec3 dayLevel = mix(uDark + uDayIn * dayAt.r, uDayOut, dayAt.g);
    `+l.replace(a,a.replace(");",") * dayLevel;")).replace(c,`${c}
      #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
        directLight.color *= dayLevel;
      #endif`),u=f=>{if(!f.isMeshStandardMaterial||o.has(f))return;o.add(f);let p=f.onBeforeCompile,d=f.customProgramCacheKey();f.onBeforeCompile=(_,m)=>{p.call(f,_,m),Object.assign(_.uniforms,s),_.vertexShader=_.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; varying vec3 vDay;`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 dayP = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            dayP = instanceMatrix * dayP;
          #endif
          vDay = (uDayInv * modelMatrix * dayP).xyz;`),_.fragmentShader=_.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",h)},f.customProgramCacheKey=()=>d+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(p=>{for(let d of[p.material].flat())d&&u(d)})},fill({level:f,open:p}){for(let d=0;d<Ln*Ji;d++)e[d*4]=f[d]*255,e[d*4+1]=p[d]*255,e[d*4+3]=255;n.needsUpdate=!0}}}function x0(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Ve(2048,s*96,(p,d,_)=>{let m=_/s;for(let g=0;g<s;g++){p.save(),p.beginPath(),p.rect(0,g*m,d,m),p.clip(),p.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],p.fillRect(0,g*m,d,m);for(let y=0;y<90;y++){let A=n()*d,v=(g+n())*m,T=d*(.08+n()*.3),w=n()*10-5;p.globalAlpha=.12+n()*.3,p.strokeStyle=n()<.62?"#4d3427":"#b18c70",p.lineWidth=.8+n()*(y%9?1.6:5),p.beginPath(),p.moveTo(A,v),p.bezierCurveTo(A+T*.3,v+w,A+T*.7,v-w,A+T,v),p.stroke()}p.restore()}});r.wrapS=Tn;let o=t.apply(new le({map:r,roughness:.75})),[l,a]=$a.x,c=(p,d,_,m,g,y,A=.4)=>{let v=m-p,T=g-d,w=y-_,x=new ms(v,w,T,3,A),{position:M,uv:Z}=x.attributes,b=Math.floor(n()*s),P=n(),k=v>T,N=Math.max(k?T:v,w);for(let U=0;U<M.count;U++){let C=k?M.getX(U):M.getZ(U),R=(Math.max(k?T:v,w)===w?M.getY(U):k?M.getZ(U):M.getX(U))/N+.5;Z.setXY(U,C/330+P,(b+.04+R*.92)/s)}i(x,o).position.set((p+m)/2,(_+y)/2,(d+g)/2)};for(let[p,d,_,m,g]of $a.levels){let y=(d-p)/g;for(let v=0;v<g;v++){let T=v===g-1;c(l,p+v*y+.25,_-(T?3.4:2.4),a,p+(v+1)*y-.25+(T?1.2:0),_,T?1.6:.4)}c(l,d-2,m,a,d-.4,_-3);let A=Math.max(p,Ce.d);for(let v of[l-.6,a-1])c(v,A,m,v+1.6,d-.4,_-2.6)}let h=Rn.y,u=$a.levels[0][2],f=u+$a.skirting;for(let[p,d]of[[l,698],[798.5,a]])c(p,h,u,d,h+1.8,f);c(l,h+1.8,u,l+1.8,Ce.d,f),c(a-1.8,h+1.8,u,a,Ce.d,f)}function _0(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=$n.x,l=o-r,a=Ve(1024,s*256,(m,g)=>{for(let y=0;y<s;y++){let A=y*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][y],m.fillRect(0,A,g,256);for(let v=0;v<260;v++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,A+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let v=0;v<17;v++){let T=A+11+v*6.3;m.fillStyle="#4a2a21",m.fillRect(0,T,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,T+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,A,g,10),m.fillRect(0,A+118,g,12)}});a.wrapS=Tn,a.anisotropy=16;let c=t.apply(new le({map:a,roughness:.8})),h=t.apply(new le({color:1907224,roughness:1})),u=[],f=(m,g,y,A,v,T,w=.3)=>{let x=A-m,M=v-g,Z=T-y,b=new ms(x,Z,M,2,w),{position:P,normal:k,uv:N}=b.attributes,U=Math.floor(n()*s),C=n();for(let R=0;R<P.count;R++){let L=M>5&&x>5,E=(L?k.getY(R)>.9:Math.abs(k.getY(R))<.5)?.02+(L?P.getZ(R)/M+.5:P.getY(R)/Z+.5)*.46:.6+(P.getY(R)/Z+.5)*.3;N.setXY(R,(x>M?P.getX(R):P.getZ(R))/200+C,1-(U+E)/s)}u.push(b.translate((m+A)/2,(y+T)/2,(g+v)/2))};Bf.forEach(([m,g])=>f(r,m,$n.top-$n.thick,o,g,$n.top));let p=Bf.at(-1)[0],d=$n.gap,_=$n.thick;f(r-d-_,p-d-_,er,o+d+_,p-d,$n.top);for(let m of[r-d-_,o+d])f(m,p-d,er,m+_,-.2,$n.top);i(gs(u),c),i(new De(l+2*d,1,d-p),h).position.set((r+o)/2,$n.top-_-3,(p-d)/2)}function y0(i,t){let e=[...i,...t],n=(d,_)=>[...new Set(e.flatMap(m=>[m[d],m[_]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,h=new Array(l*a*c).fill(null),u=(d,_,m)=>d<0||_<0||m<0||d>=l||_>=a||m>=c?null:h[d+l*(_+a*m)],f=(d,_)=>{let m=s.indexOf(d.x0),g=s.indexOf(d.x1),y=r.indexOf(d.y0),A=r.indexOf(d.y1),v=o.indexOf(d.z0),T=o.indexOf(d.z1);for(let w=v;w<T;w++)for(let x=y;x<A;x++)for(let M=m;M<g;M++)h[M+l*(x+a*w)]=_};i.forEach(d=>f(d,d.tag)),t.forEach(d=>f(d,null));let p=[];for(let d=0;d<c;d++)for(let _=0;_<a;_++)for(let m=0;m<l;m++){let g=u(m,_,d);if(g===null)continue;let[y,A,v,T,w,x]=[s[m],s[m+1],r[_],r[_+1],o[d],o[d+1]],M=(Z,b)=>{u(m+Z[0],_+Z[1],d+Z[2])===null&&p.push({tag:g,dir:Z,pts:b})};M([1,0,0],[[A,v,w],[A,T,w],[A,T,x],[A,v,x]]),M([-1,0,0],[[y,T,w],[y,v,w],[y,v,x],[y,T,x]]),M([0,1,0],[[A,T,w],[y,T,w],[y,T,x],[A,T,x]]),M([0,-1,0],[[y,v,w],[A,v,w],[A,v,x],[y,v,x]]),M([0,0,1],[[y,v,x],[A,v,x],[A,T,x],[y,T,x]]),M([0,0,-1],[[y,T,w],[A,T,w],[A,v,w],[y,v,w]])}return p}var Qa=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function Yf(i){let t=[[0,0,1316,862],[0,862,383.5,Ce.d],[383.5,862,932.5,894],[932.5,862,1316,Ce.d]],e=[...Tm.map(([s,r,o,l,a])=>Qa([s,r,o,l],er,a,"deck")),...t.map(s=>Qa(s,er,0,"wall")),...Ih.map(s=>Qa(s,0,i,"wall"))],n=[...Ar.map(s=>Qa(s,0,xn,null)),...Zn.map(s=>Qa(s.rect,s.z0,s.z1,null))];return y0(e,n)}var{over:zn,soffit:fi}=ui,Kn=Ce.w,kn=Ce.d,Do=[...Cr,...Am],Xh=Do.length,v0=([i,t,e])=>new oe().setRGB(i/255,t/255,e/255,fe);function b0(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:Do.map(n=>new ot(n.x,fi,n.y))},uLampCol:{value:Do.map(()=>new oe(0,0,0))},uIcicles:{value:0},uSconcePos:{value:ji.map(n=>new ot(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:ji.map(()=>new oe(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Xh}]; uniform vec3 uLampCol[${Xh}];
          uniform vec3 uSconcePos[${ji.length}]; uniform vec3 uSconceCol[${ji.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(Rn.x0-1).toFixed(1)} && vPlan.x < ${(Rn.x1+1).toFixed(1)} && vPlan.z > ${(Rn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(Kn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(kn-20).toFixed(1)} || inRecess;
          if (uOutside > 0.5 && outer && vPlan.y < ${fi.toFixed(1)}) {
            vec3 n = normalize(vPlanN), sum = vec3(0.0);
            for (int i = 0; i < ${Xh}; i++) {
              vec3 l = uLampPos[i] - vPlan; float d = length(l) + 0.001; l /= d;
              sum += uLampCol[i] * smoothstep(0.70, 0.97, l.y) * max(dot(n, l), 0.0) / (d + 25.0);
            }
            sum *= n.y > 0.5 ? 0.4 : 1.0;          // posadzka tarasu i ganku
            sum += vec3(0.62, 0.8, 1.0) * uIcicles * smoothstep(${(fi-173).toFixed(1)}, ${(fi-8).toFixed(1)}, vPlan.y) * (1.0 - abs(n.y));
            totalEmissiveRadiance += diffuseColor.rgb * sum;
          }
          // kinkiety: miękka plama na ścianie i na deskach przed nią, widoczna też w widoku wnętrza
          if (outer && vPlan.y < ${fi.toFixed(1)}) {
            vec3 n = normalize(vPlanN);
            for (int i = 0; i < ${ji.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function M0({wash:i,oak:t,wallHeight:e}){let n=new ve,s=(D,E,B=!0)=>{let q=new Ge(D,E);return q.castShadow=q.receiveShadow=B,n.add(q),q},r=(D,E,B)=>{let q=document.createElement("canvas");q.width=D,q.height=E,B(q.getContext("2d"));let F=new Nn(q);return F.colorSpace=fe,F.wrapS=F.wrapT=Tn,F.anisotropy=16,F},o=new le({color:3488320,roughness:.6}),l=Math.max(ui.fascia,e-25),a=Math.tan(In.degToRad(ui.pitch)),c=zn+6,h=kn/2+c,u=l-6*a+1,f=u+h*a,p=[-c,u,-c],d=[Kn+c,u,-c],_=[Kn+c,u,kn+c],m=[-c,u,kn+c],g=[-c+h,f,kn/2],y=[Kn+c-h,f,kn/2];{let D=r(512,512,gt=>{let pt=11,Mt=()=>(pt=pt*16807%2147483647)/2147483647;for(let ht=0;ht<4;ht++)for(let W=0;W<4;W++){let G=W*128,O=ht*128,H=(Mt()-.5)*7,nt=gt.createLinearGradient(G,0,G+128,0);for(let[et,mt]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])nt.addColorStop(et,`rgb(${mt+H},${mt+4+H},${mt+10+H})`);gt.fillStyle=nt,gt.fillRect(G,O,128,128);let it=gt.createLinearGradient(0,O,0,O+128);it.addColorStop(0,"rgba(0,0,0,.55)"),it.addColorStop(.16,"rgba(0,0,0,.08)"),it.addColorStop(.85,"rgba(255,255,255,.03)"),it.addColorStop(1,"rgba(255,255,255,.14)"),gt.fillStyle=it,gt.fillRect(G,O,128,128)}}),E=[],B=[],q=Math.cos(In.degToRad(ui.pitch)),F=(gt,pt,Mt)=>{for(let ht=1;ht<gt.length-1;ht++)for(let W of[gt[0],gt[ht],gt[ht+1]])E.push(...W),B.push(pt(W)/120,Mt(W)/q/140)};F([m,_,y,g],gt=>gt[0],gt=>kn+c-gt[2]),F([d,p,g,y],gt=>gt[0],gt=>gt[2]+c),F([p,m,g],gt=>gt[2],gt=>gt[0]+c),F([_,d,y],gt=>gt[2],gt=>Kn+c-gt[0]);let Y=new Be;Y.setAttribute("position",new he(E,3)),Y.setAttribute("uv",new he(B,2)),Y.computeVertexNormals(),s(Y,new le({map:D,roughness:.6,side:we,shadowSide:we}));for(let[gt,pt]of[[g,y],[p,g],[m,g],[d,y],[_,y]]){let Mt=new ot(...gt),ht=new ot(...pt),W=Mt.distanceTo(ht),G=s(new _r(8,W,4,12),o);G.position.copy(Mt).add(ht).multiplyScalar(.5),G.quaternion.setFromUnitVectors(new ot(0,1,0),ht.sub(Mt).normalize())}let[z,$,V,J]=ui.chimney,st=Math.max(ui.chimneyTop,f+15),ut=(gt,pt,Mt,ht)=>s(new De(V-z+gt,pt,J-$+gt),ht).position.set((z+V)/2,Mt,($+J)/2);ut(0,200,st-106,o),ut(8,6,st-3,o)}let A=(D,E)=>{let B=new D;return B.moveTo(-E,-E),B.lineTo(Kn+E,-E),B.lineTo(Kn+E,kn+E),B.lineTo(-E,kn+E),B.closePath(),B};{let D=A(Me,zn+2);D.holes.push(A(Sn,zn-.5)),s(new Ue(D,{depth:l-fi+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let D=r(500,512,F=>{for(let Y=0;Y<5;Y++)F.drawImage(t,Y*37,0,100,256,Y*100,0,100,512),F.fillStyle="rgba(60,32,8,.75)",F.fillRect(Y*100,0,5,512),F.fillStyle="rgba(255,225,170,.25)",F.fillRect(Y*100+5,0,3,512)}),E=new le({map:D,roughness:.6}),B=(F,Y)=>{let z=new Ui(new Me(F.map(J=>new Nt(...J)))).rotateX(Math.PI/2),$=z.attributes.position,V=z.attributes.uv;for(let J=0;J<$.count;J++){let st=$.getX(J),ut=$.getZ(J);V.setXY(J,(Y?ut:st)/50,(Y?st:ut)/200)}s(z,E).position.y=fi};B([[-zn,-zn],[Kn+zn,-zn],[Kn,0],[0,0]],!0),B([[0,kn],[Rn.x0,kn],[Rn.x0,Rn.y],[Rn.x1,Rn.y],[Rn.x1,kn],[Kn,kn],[Kn+zn,kn+zn],[-zn,kn+zn]],!0),B([[-zn,-zn],[0,0],[0,kn],[-zn,kn+zn]],!1),B([[Kn,0],[Kn+zn,-zn],[Kn+zn,kn+zn],[Kn,kn]],!1),s(new ke(Kn-8,Rn.y-8).rotateX(Math.PI/2),new le({color:16052974,roughness:1}),!1).position.set(Kn/2,e-1.5,Rn.y/2)}let v=new oe(10131600),T=new ni(new _e(1,1,1,20),new on,Xh),w=new ni(new _e(6,6,1,24),o,Cr.length),x=new Oe;Do.forEach((D,E)=>{let B=E<Cr.length?4.4:2.4;T.setMatrixAt(E,x.makeScale(B,1.6,B).setPosition(D.x,fi-.6,D.y)),T.setColorAt(E,v),E<Cr.length&&w.setMatrixAt(E,x.makeTranslation(D.x,fi-.4,D.y))}),T.frustumCulled=w.frustumCulled=!1,n.add(T,w);let M=r(64,64,D=>{let E=D.createRadialGradient(32,32,0,32,32,32);E.addColorStop(0,"rgba(255,255,255,1)"),E.addColorStop(.18,"rgba(255,255,255,.75)"),E.addColorStop(.45,"rgba(255,255,255,.16)"),E.addColorStop(1,"rgba(255,255,255,0)"),D.fillStyle=E,D.fillRect(0,0,64,64)}),Z=1/Math.tan(In.degToRad(12)),b=(D,E,B)=>{let q=new Be().setAttribute("position",new he(D.flat(),3));B&&q.setAttribute("color",new he(new Float32Array(D.length*3),3));let F=new xr(q,new Ws({map:M,size:E*Z,vertexColors:!!B,color:B?16777215:14281215,transparent:!0,depthWrite:!1,blending:cs}));return F.renderOrder=5,F},P=b(Do.map(D=>[D.x,fi-3,D.y]),26,!0);n.add(P);let k=new ve,N=new ve;{let D=5,E=()=>(D=D*16807%2147483647)/2147483647,B=[],q=[],F=[];Nh.forEach((Y,z)=>{let $=Nh[(z+1)%Nh.length];B.push(Y.x,fi,Y.y,$.x,fi,$.y,Y.x,fi,Y.y,Y.x,fi-Y.len,Y.y);for(let V=5;V<=Y.len;V+=5.5)(E()<.1?F:q).push([Y.x+E()*2-1,fi-V,Y.y+E()*2-1])}),k.add(new ua(new Be().setAttribute("position",new he(B,3)),new _o({color:12897492,transparent:!0,opacity:.55}))),N.add(b(q,7),b(F,17)),k.add(N),n.add(k)}let U=(D,E,B,q)=>{T.setColorAt(D,E?B.clone().lerp(new oe(1,1,1),.55):v),i.uniforms.uLampCol.value[D].copy(B).multiplyScalar(E?q:0);let F=E?B:new oe(0,0,0);P.geometry.attributes.color.setXYZ(D,F.r,F.g,F.b)},C=()=>{T.instanceColor.needsUpdate=!0,P.geometry.attributes.color.needsUpdate=!0},R={season:!1,sople:!1},L=()=>{k.visible=R.season,N.visible=R.sople,i.uniforms.uIcicles.value=R.season&&R.sople?.18:0};return L(),{group:n,set(D,E,B=[255,214,165],q=1){if(D==="sople"){R.sople=E,L();return}Do.forEach((F,Y)=>{let z=Y<Cr.length;(z?F.group!==D:D!=="led_front")||U(Y,E,v0(B),(z?190:260)*(.25+.75*q))}),C()},setLeds(D){D.forEach((E,B)=>U(Cr.length+B,Math.max(...E)>6,v0(E),260)),C()},setSeason(D){R.season=D,L()}}}function $f(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of yi){let h=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));h<s&&(s=h,n=r)}return n}var S0=["salon","jadalnia","kuchnia","przedpokoj"];function qh(i){let{rect:t}=yi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=yi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Ce.d:Ce.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}function w0(i,t,e,n,s){let r=0,o=1/0,l=null;for(let[a,c,h,u,f]of[[0,e[0],e[2],0,2],[1,e[1],e[3],1,3],[2,0,s,null,null]]){if(Math.abs(t[a])<1e-9){if(i[a]<c||i[a]>h)return!1;continue}let p=t[a]>0,d=((p?c:h)-i[a])/t[a],_=((p?h:c)-i[a])/t[a];r=Math.max(r,d),_<o&&(o=_,l=p?f:u)}return r<o&&(l===null||!n[l])}var or=ot,E0=["pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Pe[i]=Pe[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function T0(i){let t=await new Ea().loadAsync(i);return t.colorSpace=fe,t.anisotropy=16,t}function A0(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:h,orientation:u}=t,f=new wh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=br,i.appendChild(f.domElement),f.domElement.style.display="block";let p=new gr,d=new ve;d.position.set(-Ce.w/2,0,-Ce.d/2);let _=new ve;_.add(d),l&&(_.scale.x=-1),p.add(_);let m=b0(d),g={},y={eye:(Q,xt)=>Math.min(1,1/((g[Q]??1)+xt))},A=new Map,v=(Q,xt={})=>{let bt=Q+JSON.stringify(xt);return A.has(bt)||A.set(bt,new le({color:Q,roughness:.8,...xt})),A.get(bt)},T=(Q,xt,bt=!0)=>{let Rt=new Ge(Q,xt);return Rt.castShadow=Rt.receiveShadow=bt,d.add(Rt),Rt};{let Q=[],xt=[],bt=[],Rt=new oe;for(let{tag:wt,dir:Xt,pts:Ct}of Yf(e)){let qt=Math.max(...Ct.map(jt=>jt[2]));wt==="deck"?Rt.set(Xt[2]>0?11117723:9209727):Xt[2]>0&&qt===e?Rt.set(4014924):qt===0&&Xt[2]>0?Rt.set(9402979):qt<=0?Rt.set(10130570):Rt.set(15855336);let zt=[Ct[0],Ct[3],Ct[2],Ct[1]];for(let jt of[0,1,2,0,2,3])Q.push(zt[jt][0],zt[jt][2],zt[jt][1]),xt.push(Xt[0],Xt[2],Xt[1]),bt.push(Rt.r,Rt.g,Rt.b)}let At=new Be;At.setAttribute("position",new he(Q,3)),At.setAttribute("normal",new he(xt,3)),At.setAttribute("color",new he(bt,3)),T(At,m.apply(new le({vertexColors:!0,roughness:.9})))}let w=Q=>{let At=document.createElement("canvas");At.width=2*525,At.height=1750;let wt=At.getContext("2d"),Xt=31,Ct=()=>(Xt=Xt*16807%2147483647)/2147483647;for(let zt=0;zt<10;zt++)for(let jt=0;jt<2;jt++){let ee=jt*525,ae=(9-zt)*175;wt.save(),wt.beginPath(),wt.rect(ee,ae,525,175),wt.clip(),wt.fillStyle=Q.base,wt.fillRect(ee,ae,525,175);for(let ue=0;ue<16;ue++){wt.save(),wt.translate(ee+Ct()*525,ae+Ct()*175),wt.scale(525*(.08+Ct()*.2),175*(.15+Ct()*.35));let me=wt.createRadialGradient(0,0,0,0,0,1),be=Ct()<.5?"120,114,108":"230,227,222";me.addColorStop(0,`rgba(${be},.16)`),me.addColorStop(1,`rgba(${be},0)`),wt.fillStyle=me,wt.fillRect(-1,-1,2,2),wt.restore()}if(Q.waves==="all"||zt>=4&&zt<7)for(let ue=0;ue<9;ue++){let me=ae+(ue+.5)*175/9,be=3+Ct()*4,Ye=Ct()*6;for(let[Fe,dn]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){wt.beginPath();for(let Le=0;Le<=525;Le+=15)wt.lineTo(ee+Le,me+Fe+Math.sin(Le/60+Ye)*be+Math.sin(Le/23+Ye*2)*1.5);wt.strokeStyle=dn,wt.lineWidth=3,wt.stroke()}}wt.restore()}wt.fillStyle=Q.joint;for(let zt=0;zt<=10;zt++)wt.fillRect(0,zt*175-2,2*525,4);for(let zt=0;zt<=2;zt++)wt.fillRect(zt*525-2,0,4,1750);let qt=new Nn(At);return qt.colorSpace=fe,qt.wrapS=qt.wrapT=Tn,qt.anisotropy=8,qt},x=Q=>new le({map:w(Q),roughness:.45,side:we}),M=x({base:"#dedbd6",joint:"#6f6962"}),Z=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:Q,n:xt,at:bt,span:[Rt,At],joint:wt,door:Xt,z:[Ct,qt]=[0,e-.2],zJoint:zt=0},jt)=>{let ee=xt==="n"||xt==="s",ae=xt==="s"||xt==="e"?1:-1,ue=Xt?[[Xt[1],Ct],[At,Ct],[At,qt],[Rt,qt],[Rt,xn],[Xt[1],xn]]:[[Rt,Ct],[At,Ct],[At,qt],[Rt,qt]],me=new Ui(new Me(ue.map(([Ee,tn])=>new Nt(Ee,tn)))),{position:be,uv:Ye,normal:Fe}=me.attributes,dn=bt+ae*.4;for(let Ee=0;Ee<be.count;Ee++){let tn=be.getX(Ee),$e=be.getY(Ee);Ye.setXY(Ee,(tn-wt)/150,($e-zt)/250),ee?(be.setXYZ(Ee,tn,$e,dn),Fe.setXYZ(Ee,0,0,ae)):(be.setXYZ(Ee,dn,$e,tn),Fe.setXYZ(Ee,ae,0,0))}let Le=T(me,jt,!1);return Le.receiveShadow=!0,Le.userData.tap=["surface",Q],{m:Le,wall:[ee?1:0,bt]}};for(let Q of wm){let{m:xt,wall:bt}=b(Q,M);xt.userData.wall=bt}let P=[M,Z];{let{room:Q,rect:[xt,bt,Rt,At],h:wt}=qa,Xt=T(new De(Rt-xt,wt,At-bt),v(10131089));Xt.position.set((xt+Rt)/2,wt/2,(bt+At)/2),Xt.userData.tap=["surface",Q],b({room:Q,n:"w",at:xt,span:[bt,At],joint:At-75,z:[0,wt],zJoint:wt},Z),b({room:Q,n:"s",at:At,span:[xt,Rt],joint:xt,z:[0,wt],zJoint:wt},Z);let Ct=Z.clone();Ct.color.setScalar(.8);let qt=new ke(Rt-xt,At-bt).rotateX(-Math.PI/2).translate((xt+Rt)/2,wt+.1,(bt+At)/2);for(let ee=0,ae=qt.attributes.position;ee<ae.count;ee++)qt.attributes.uv.setXY(ee,(ae.getZ(ee)-(At-75))/150,(ae.getX(ee)-xt+3)/250);P.push(Ct);let zt=T(qt,Ct,!1);zt.receiveShadow=!0,zt.userData.tap=["surface",Q],T(new De(1.2,1.2,At-bt),new le({color:14210252,roughness:.35,metalness:.3})).position.set(xt,wt,(bt+At)/2)}let k=Cm({root:d,mat:v,wallHeight:e,ambient:y,surfaces:P}),N={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c1bfbb","#bab8b5","#c8c6c2","#b5b3b0","#bebcb8"],dark:"112,111,111",light:"224,224,222",grain:["#86837f","#e5e3df"],fine:380,knots:.55,joint:"#3b3a3b",jointPx:4}},U=240,C=Q=>{let bt=2048/U,Rt=document.createElement("canvas");Rt.width=Rt.height=2048;let At=Rt.getContext("2d"),wt=Q.seed,Xt=()=>(wt=wt*16807%2147483647)/2147483647,Ct=20*bt,qt=120*bt,zt=Q.tones,jt=document.createElement("canvas");jt.width=Math.ceil(Ct),jt.height=Math.ceil(qt);let ee=jt.getContext("2d");for(let ae=0;ae<12;ae++)for(let ue=0;ue<2;ue++){ee.globalAlpha=1,ee.fillStyle=zt[Math.floor(Xt()*zt.length)],ee.fillRect(0,0,Ct,qt);for(let be=0;be<9;be++){let Ye=Xt()*Ct,Fe=Xt()*qt,dn=Ct*(.08+Xt()*.2),Le=qt*(.12+Xt()*.3);ee.save(),ee.translate(Ye,Fe),ee.scale(dn,Le);let Ee=ee.createRadialGradient(0,0,0,0,0,1),tn=Xt()<.62;Ee.addColorStop(0,`rgba(${tn?Q.dark:Q.light},.22)`),Ee.addColorStop(1,`rgba(${tn?Q.dark:Q.light},0)`),ee.fillStyle=Ee,ee.fillRect(-1,-1,2,2),ee.restore()}for(let be=0;be<(Q.fine||170);be++){let Ye=Xt()*Ct,Fe=Xt()*qt,dn=qt*(.05+Xt()*.3),Le=Xt()*6-3;ee.globalAlpha=.08+Xt()*.18,ee.strokeStyle=Q.grain[Xt()<.7?0:1],ee.lineWidth=.6+Xt()*1.1,ee.beginPath(),ee.moveTo(Ye,Fe),ee.quadraticCurveTo(Ye+Le,Fe+dn/2,Ye,Fe+dn),ee.stroke()}if(Xt()<Q.knots){let be=Ct*(.25+Xt()*.5),Ye=qt*(.1+Xt()*.8);for(let Fe=4;Fe>0;Fe--)ee.globalAlpha=.08,ee.fillStyle="#5d524b",ee.beginPath(),ee.ellipse(be,Ye,Fe*2.2,Fe*5,0,0,7),ee.fill()}let me=(ae%2*40+ue*120)*bt;for(let be of[me,me-2048])At.drawImage(jt,ae*Ct,be),At.fillStyle=Q.joint,At.fillRect(ae*Ct,be-Q.jointPx/2,Ct,Q.jointPx)}At.fillStyle=Q.joint;for(let ae=0;ae<=12;ae++)At.fillRect(ae*Ct-Q.jointPx/2,0,Q.jointPx,2048);return Rt},R={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},L=(Q,xt)=>{let At=document.createElement("canvas");At.width=At.height=2048;let wt=At.getContext("2d"),Xt=xt.seed,Ct=()=>(Xt=Xt*16807%2147483647)/2147483647,qt=(jt,ee,ae,ue,me,be)=>{wt.save(),wt.translate(jt,ee),wt.scale(ae,ue);let Ye=wt.createRadialGradient(0,0,0,0,0,1);Ye.addColorStop(0,`rgba(${me},${be})`),Ye.addColorStop(1,`rgba(${me},0)`),wt.fillStyle=Ye,wt.fillRect(-1,-1,2,2),wt.restore()},zt=(jt,ee,ae,ue,me)=>{let be=ae,Ye=[],Fe=[],dn=Math.ceil(ue/9);for(let Le=0;Le<=dn;Le++){let Ee=Math.sin(Math.PI*Le/dn),tn=me*Ee*(.35+Ct()*.65)+.6;ae+=(Ct()-.5)*.7+(be-ae)*.25,jt+=Math.cos(ae)*9,ee+=Math.sin(ae)*9;let $e=-Math.sin(ae),pn=Math.cos(ae);Ye.push([jt+$e*tn,ee+pn*tn]),Fe.unshift([jt-$e*tn*.6,ee-pn*tn*.6])}wt.beginPath(),[...Ye,...Fe].forEach(([Le,Ee],tn)=>tn?wt.lineTo(Le,Ee):wt.moveTo(Le,Ee)),wt.closePath(),wt.fillStyle="rgba(168,154,142,.55)",wt.fill(),wt.beginPath(),Ye.forEach(([Le,Ee],tn)=>tn?wt.lineTo(Le,Ee):wt.moveTo(Le,Ee)),wt.strokeStyle="rgba(128,108,94,.6)",wt.lineWidth=1.8,wt.stroke()};for(let jt=0;jt<4;jt++)for(let ee=0;ee<4;ee++){let ae=jt*512,ue=ee*512;if(wt.save(),wt.beginPath(),wt.rect(ae,ue,512,512),wt.clip(),wt.fillStyle=xt.base[Math.floor(Ct()*xt.base.length)],wt.fillRect(ae,ue,512,512),Q==="marmur"){let me=(Ct()<.7?.95:2.2)+(Ct()-.5)*.4;zt(ae+Ct()*512*.45,ue-10,me,512*(.8+Ct()*.6),13),Ct()<.75&&zt(ae+Ct()*512,ue+Ct()*512*.4,me+.3,512*(.4+Ct()*.5),7);for(let be=0;be<2;be++)zt(ae+Ct()*512,ue+Ct()*512,me-.8+Ct(),512*(.2+Ct()*.4),1.5)}else if(Q==="beton"){for(let me=0;me<26;me++)qt(ae+Ct()*512,ue+Ct()*512,512*(.08+Ct()*.25),512*(.06+Ct()*.18),Ct()<.5?"128,119,110":"214,208,199",.09);wt.fillStyle="rgba(96,88,80,.22)";for(let me=0;me<160;me++)wt.fillRect(ae+Ct()*512,ue+Ct()*512,1.5,1.5)}wt.restore()}wt.fillStyle=xt.joint;for(let jt=0;jt<=4;jt++)wt.fillRect(jt*512-xt.jointPx/2,0,xt.jointPx,2048),wt.fillRect(0,jt*512-xt.jointPx/2,2048,xt.jointPx);return At},D=Q=>{let xt=new Nn(N[Q]?C(N[Q]):L(Q,R[Q]));return xt.colorSpace=fe,xt.wrapS=xt.wrapT=Tn,xt.anisotropy=8,xt},E=Object.fromEntries([...Object.keys(N),...Object.keys(R)].map(Q=>[Q,D(Q)])),B=new Map;for(let Q of yi){let[xt,bt,Rt,At]=Q.rect,Xt=[Q.poly||[[xt,bt],[Rt,bt],[Rt,At],[xt,At]],...(Q.progi||[]).map(([be,Ye,Fe,dn])=>[[be,Ye],[Fe,Ye],[Fe,dn],[be,dn]])],Ct=new Ui(Xt.map(be=>new Me(be.map(([Ye,Fe])=>new Nt(Ye,-Fe))))).rotateX(-Math.PI/2),qt=Ct.attributes.uv,zt=Ct.attributes.position,jt=U,[ee,ae]=R[Q.floor]?.origin||[0,0];for(let be=0;be<qt.count;be++)qt.setXY(be,(zt.getX(be)-ee)/jt,(zt.getZ(be)-ae)/jt);let ue=new le({map:E[Q.floor],roughness:.85}),me=T(Ct,ue,!1);me.receiveShadow=!0,me.position.y=.3,me.userData.tap=["surface",Q.id],B.set(Q.id,me),Q.id==="wc"&&P.push(me.material),r&&d.add(Mt(o[Q.id]||Q.name,...Q.label||[(xt+Rt)/2,(bt+At)/2]))}let q=Lm({root:d,mat:v,wallHeight:e,ambient:y,floor:B.get("sypialnia").material}),F=Um({root:d,mat:v,wallHeight:e,ambient:y,floor:B.get("pokoj_pn").material}),Y=Om({root:d,mat:v,wallHeight:e,ambient:y,floor:B.get("pokoj_pd").material}),z=Fm({root:d,mat:v,wallHeight:e,ambient:y,floor:B.get("lazienka").material}),$=Bm({root:d,mat:v,wallHeight:e,ambient:y,floor:B.get("wiatrolap").material}),V=zm({root:d,mat:v,wallHeight:e,ambient:y,floor:B.get("garderoba").material}),J=km({root:d,mat:v,wallHeight:e,floor:B.get("spizarnia").material}),st=Vm({root:d,mat:v,wallHeight:e,floor:B.get("kotlownia").material}),ut=t0({root:d,mat:v,wallHeight:e,ambient:y,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(Q=>B.get(Q).material)});x0(T,m),_0(T,m);let gt=r0(d,m),pt=()=>{k.refreshShadows(),q.refreshShadows(),F.refreshShadows(),Y.refreshShadows(),z.refreshShadows(),$.refreshShadows(),V.refreshShadows(),ut.refreshShadows()};function Mt(Q,xt,bt){let Rt=document.createElement("canvas"),At=Rt.getContext("2d"),wt="600 40px system-ui, sans-serif";At.font=wt,Rt.width=Math.ceil(At.measureText(Q).width)+36,Rt.height=60,At.font=wt,At.fillStyle="rgba(25,30,38,.72)",At.beginPath(),At.roundRect(0,0,Rt.width,60,30),At.fill(),At.fillStyle="#fff",At.textAlign="center",At.textBaseline="middle",At.fillText(Q,Rt.width/2,32);let Xt=new Nn(Rt);Xt.colorSpace=fe;let Ct=new ha(new go({map:Xt,depthTest:!1}));return Ct.position.set(xt,e,bt),Ct.scale.set(Rt.width*.42,Rt.height*.42,1),Ct.renderOrder=10,Ct}let ht=(Q,xt)=>{let bt=document.createElement("canvas");bt.width=bt.height=256;let Rt=bt.getContext("2d");Rt.fillStyle=Q,Rt.fillRect(0,0,256,256);let At=7,wt=()=>(At=At*16807%2147483647)/2147483647;for(let Xt=0;Xt<90;Xt++){let Ct=wt()*256,qt=.6+wt()*2.2,zt=wt()*6-3;Rt.strokeStyle=xt[Xt%xt.length],Rt.lineWidth=qt,Rt.globalAlpha=.25+wt()*.5,Rt.beginPath(),Rt.moveTo(Ct,0),Rt.bezierCurveTo(Ct+zt,80,Ct-zt,170,Ct,256),Rt.stroke()}return bt},W=(Q,xt)=>{let bt=new Nn(Q);return bt.colorSpace=fe,bt.wrapS=bt.wrapT=Tn,bt.repeat.set(...xt),new le({map:bt,roughness:.6})},G=ht("#b57d35",["#8a5418","#d29c4e","#70420f"]),O=(()=>{let xt=document.createElement("canvas");xt.width=xt.height=1024;let bt=xt.getContext("2d");bt.fillStyle="#d8d8d6",bt.fillRect(0,0,1024,1024);let Rt=11,At=()=>(Rt=Rt*16807%2147483647)/2147483647,wt=Xt=>{for(let Ct of[-1024,0,1024])bt.save(),bt.translate(Ct,0),Xt(),bt.restore()};for(let Xt=0;Xt<46;Xt++){let Ct=At()*1024,qt=14+At()*60,zt=At()<.5,jt=.12+At()*.2;wt(()=>{let ee=bt.createLinearGradient(Ct-qt,0,Ct+qt,0),ae=zt?"188,188,186":"236,236,234";ee.addColorStop(0,`rgba(${ae},0)`),ee.addColorStop(.5,`rgba(${ae},${jt*2})`),ee.addColorStop(1,`rgba(${ae},0)`),bt.fillStyle=ee,bt.fillRect(Ct-qt,0,2*qt,1024)})}for(let Xt=0;Xt<2600;Xt++){let Ct=At()*1024,qt=At()*1024,zt=60+At()*260,jt=(At()-.35)*zt*.09,ee=(At()-.5)*7,ae=At();bt.strokeStyle=ae<.55?"rgb(182,182,180)":ae<.6?"rgb(150,150,149)":"rgb(238,238,236)",bt.globalAlpha=.1+At()*.22,bt.lineWidth=.8+At()*1.4;for(let ue of[0,-1024])wt(()=>{bt.beginPath(),bt.moveTo(Ct,qt+ue),bt.quadraticCurveTo(Ct+jt/2+ee,qt+ue+zt/2,Ct+jt,qt+ue+zt),bt.stroke()})}bt.strokeStyle="rgb(160,160,161)",bt.lineWidth=1;for(let Xt=0;Xt<70;Xt++){let Ct=At()*1024,qt=At()*1024,zt=8+At()*22;for(let jt=0;jt<zt;jt++){let ee=Ct+(At()-.5)*20,ae=(qt+jt*14+At()*10)%1024;bt.globalAlpha=.12+At()*.2,bt.beginPath(),bt.moveTo(ee,ae),bt.lineTo(ee,ae+4+At()*9),bt.stroke()}}return xt})(),H=m.apply(W(G,[1/90,1/90])),nt=m.apply(W(G,[1,1])),it=W(O,[1/100,1/100]),et=v(11842480,{metalness:.15,roughness:.4}),mt=(Q,xt,bt,Rt,At,wt,Xt,Ct)=>{let qt=new Me;qt.moveTo(xt,0),qt.lineTo(xt,xn),qt.lineTo(bt,xn),qt.lineTo(bt,0),qt.lineTo(At,0),qt.lineTo(At,xn-5),qt.lineTo(Rt,xn-5),qt.lineTo(Rt,0),qt.closePath();let zt=new Ue(qt,{depth:Xt-wt,bevelEnabled:!1}),jt=T(zt,Ct);Q?jt.position.z=wt:(jt.rotation.y=-Math.PI/2,jt.position.x=Xt)},Et=(Q,xt,bt,Rt,At,wt,Xt)=>{let Ct=new Me,qt=5,zt=xn+qt;Ct.moveTo(xt-qt,0),Ct.lineTo(xt-qt,zt),Ct.lineTo(bt+qt,zt),Ct.lineTo(bt+qt,0),Ct.lineTo(At,0),Ct.lineTo(At,xn-5),Ct.lineTo(Rt,xn-5),Ct.lineTo(Rt,0),Ct.closePath();let jt=T(new Ue(Ct,{depth:1.2,bevelEnabled:!1}),it),ee=Xt>0?wt:wt-1.2;jt.userData.wall=[Q?1:0,wt],Q?jt.position.z=ee:(jt.rotation.y=-Math.PI/2,jt.position.x=ee+1.2)},dt=xn-6,K=.161,Yt=[.068,.911],kt=[[.183,.21],[.331,.357],[.477,.502],[.624,.652],[.769,.797]],Vt=new le({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Ht=Q=>{let Rt=document.createElement("canvas");Rt.width=768,Rt.height=1920;let At=Rt.getContext("2d"),wt=K*768,Xt=O.width,Ct=[0,Yt[0],...kt.map(([zt,jt])=>(zt+jt)/2),Yt[1],1].map(zt=>zt*1920);for(let zt=0;zt+1<Ct.length;zt++){let jt=Ct[zt+1]-Ct[zt];At.save(),At.translate(0,Ct[zt+1]),At.rotate(-Math.PI/2),At.drawImage(O,zt*311%(Xt-jt),0,jt,Xt,0,0,jt,768*1.3),At.restore()}[0,768-wt].forEach((zt,jt)=>{for(let ee=0;ee<1920;ee+=Xt)At.drawImage(O,90+jt*480,0,wt,Xt,zt,ee,wt,Xt)});let qt=(zt,jt=.6,ee=3)=>{At.fillStyle=`rgba(112,112,114,${jt})`,At.fillRect(wt,zt,768-2*wt,ee)};for(let zt of Yt)qt(zt*1920);return At.fillStyle="rgba(112,112,114,.75)",At.fillRect(wt-1,0,3,1920),At.fillRect(768-wt-2,0,3,1920),kt.slice(Q).forEach(([zt,jt])=>{At.fillStyle="rgba(96,96,98,.08)",At.fillRect(wt,zt*1920,768-2*wt,(jt-zt)*1920),qt(zt*1920,.65,3),qt(jt*1920,.65,3)}),Rt},Zt=new Map,Kt=(Q,xt)=>{let bt=new ve,Rt=new Me,At=K*Q;Rt.moveTo(0,0),Rt.lineTo(Q,0),Rt.lineTo(Q,dt),Rt.lineTo(0,dt),Rt.closePath();for(let[Xt,Ct]of kt.slice(0,xt)){let qt=dt*(1-Xt),zt=dt*(1-Ct),jt=new Sn;jt.moveTo(At,zt),jt.lineTo(At,qt),jt.lineTo(Q-At,qt),jt.lineTo(Q-At,zt),jt.closePath(),Rt.holes.push(jt);let ee=new Ge(new De(Q-2*At,qt-zt,1.2),Vt);ee.position.set(Q/2,(zt+qt)/2,0),bt.add(ee)}Zt.has(xt)||Zt.set(xt,Ht(xt));let wt=new Ge(new Ue(Rt,{depth:4,bevelEnabled:!1}).translate(0,0,-2),W(Zt.get(xt),[1/Q,1/dt]));return wt.material.map.anisotropy=8,wt.castShadow=wt.receiveShadow=!0,bt.add(wt),bt},se=(Q,xt,bt)=>(Q.userData.tap=[xt,bt],Q),I=new Map;for(let Q of Rr){let xt=Q.closed[0]!==0,[bt,Rt]=Q.hinge,At=Ar.find(([Le,Ee,tn,$e])=>bt>=Le&&bt<=tn&&Rt>=Ee&&Rt<=$e),wt=xt?bt:Rt,Xt=wt+(xt?Q.closed[0]:Q.closed[1])*Q.w,Ct=xt?Rt:bt,qt=-(xt?Q.swing[1]:Q.swing[0]),zt=xt?At[3]-At[1]:At[2]-At[0],jt=Q.exterior?12:zt,[ee,ae]=[Ct,Ct+qt*jt].sort((Le,Ee)=>Le-Ee),[ue,me]=xt?[At[0],At[2]]:[At[1],At[3]];if(mt(xt,ue,me,Math.min(wt,Xt),Math.max(wt,Xt),ee,ae,Q.exterior?v(3093559):it),!Q.exterior)for(let[Le,Ee]of[[ee,-1],[ae,1]])Et(xt,ue,me,Math.min(wt,Xt),Math.max(wt,Xt),Le,Ee);let be=se(new ve,"door",Q.id);be.position.set(bt,0,Rt),be.userData.wall=[xt?1:0,Ct],d.add(be);let Ye=Math.atan2(-Q.closed[1],Q.closed[0]),Fe=-Math.sign(Math.sin(Ye)*Q.swing[0]+Math.cos(Ye)*Q.swing[1]),dn=(Le,Ee,tn,$e,pn)=>{let Mn=new Ge(Le,Ee);Mn.position.set(tn,$e,pn),Mn.castShadow=Mn.receiveShadow=!0,be.add(Mn)};if(Q.exterior){dn(new De(Q.w,dt,4),v(3685954),Q.w/2,dt/2+.8,Fe*2);let Le=($e,pn,Mn)=>dn(new Ue(new Me($e.map(Ur=>new Nt(...Ur))),{depth:pn,bevelEnabled:!1}).translate(0,0,-pn/2),Mn,0,0,Fe*2),Ee=$e=>30+22*(($e-98)/68)**2,tn=18;for(let[$e,pn]of[[30,58],[63,93],[99,129],[136,166]])for(let[Mn,Ur,Ho]of[[0,4.8,v(12894909,{roughness:.4})],[3.2,5.2,v(11123910,{roughness:.12})]])Le([[Ee($e)+Mn,$e+Mn],[Ee($e)+tn-Mn,$e+Mn],[Ee(pn)+tn-Mn,pn-Mn],[Ee(pn)+Mn,pn-Mn]],Ur,Ho)}else{let Le=Kt(Q.w,Q.glass);Le.position.set(0,.8,Fe*2),be.add(Le)}for(let Le of[-1,1]){let Ee=Fe*2+Le*2.4;dn(new De(5,5,.8),et,Q.w-6,105,Ee),dn(new De(5,5,.8),et,Q.w-6,98,Ee),dn(new De(1.6,1.6,4),et,Q.w-6,105,Ee+Le*2),dn(new De(13,1.6,1.4),et,Q.w-11.7,105,Ee+Le*4)}I.set(Q.id,Le=>{let Ee=In.degToRad(Le),tn=Q.closed[0]*Math.cos(Ee)+Q.swing[0]*Math.sin(Ee),$e=Q.closed[1]*Math.cos(Ee)+Q.swing[1]*Math.sin(Ee);be.rotation.y=Math.atan2(-$e,tn)})}{let Q=ir,xt=Kt(Q.y1-Q.y0,Q.glass),bt=(Q.y1-Q.y0)/2;xt.rotation.y=-Math.PI/2,d.add(xt);let Rt=new ve;d.add(Rt);let At=(zt,jt,ee)=>{let ae=new Ge(new _e(zt,zt,jt,28).rotateZ(Math.PI/2),ee);return Rt.add(ae),ae};At(2.9,4.5,et),At(2.2,4.7,v(3816253,{roughness:.5}));for(let zt of[-1,1])At(2.2,.2,et).position.set(zt*2.36,0,0),Rt.children.at(-1).scale.z=.35;let wt=Q.y1-Q.y0+Q.travel+6,Xt=W(O,[.13,wt/100]);Xt.map.center.set(.5,.5),Xt.map.rotation=Math.PI/2;let Ct=T(new De(7.5,13,wt),Xt);Ct.position.set(Q.x+.2,xn+1,(Q.y0+Q.y1-Q.travel)/2),se(xt,"door",Q.id),xt.userData.wall=Rt.userData.wall=Ct.userData.wall=[0,Q.x];let qt=[-1,1].map(zt=>[zt,T(new De(1.5,16,4),et)]);for(let[,zt]of qt)zt.userData.wall=[0,Q.x];I.set(Q.id,zt=>{let jt=(Q.y0+Q.y1)/2-zt*Q.travel;xt.position.set(Q.x+1.8,4,jt-bt);for(let[ee,ae]of qt)ae.position.set(Q.x-.7,xn-1,jt+ee*28);Rt.position.set(Q.x+1.8,103,jt+bt-6)})}let S=new le({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),lt=v(15921388,{roughness:.4}),tt=(Q,xt,bt,Rt,At=[[bt,Q-bt]])=>{let wt=new Me;wt.moveTo(0,0),wt.lineTo(Q,0),wt.lineTo(Q,xt),wt.lineTo(0,xt),wt.closePath();for(let[Ct,qt]of At){let zt=new Sn;zt.moveTo(Ct,bt),zt.lineTo(Ct,xt-bt),zt.lineTo(qt,xt-bt),zt.lineTo(qt,bt),zt.closePath(),wt.holes.push(zt)}let Xt=new Ge(new Ue(wt,{depth:Rt,bevelEnabled:!1}).translate(0,0,-Rt/2),H);return Xt.castShadow=Xt.receiveShadow=!0,Xt},j=(Q,xt)=>{let bt=new Ge(new ke(Q,xt),S);return bt.position.set(Q/2,xt/2,0),bt},ct=(Q,xt,bt,Rt,At,wt,Xt,Ct)=>{let qt=new Ge(new De(xt,bt,Rt),Ct);return qt.position.set(At,wt,Xt),qt.castShadow=qt.receiveShadow=!0,Q.add(qt),qt},_t=(()=>{let Q=document.createElement("canvas");Q.width=256,Q.height=32;let xt=Q.getContext("2d");return xt.drawImage(G,0,0,256,256,0,0,256,32),xt.fillStyle="rgba(255,230,180,.35)",xt.fillRect(0,2,256,5),xt.fillStyle="rgba(50,25,0,.55)",xt.fillRect(0,26,256,6),Q})();for(let Q of Zn){let[xt,bt,Rt,At]=Q.rect,wt=Q.outer==="n"||Q.outer==="s",Xt=wt?Rt-xt:At-bt,Ct=Q.z1-Q.z0,qt=se(new ve,"shutter",Q.id),[zt,jt,ee]={n:[xt,bt,0],s:[Rt,At,Math.PI],e:[Rt,bt,-Math.PI/2],w:[xt,At,Math.PI/2]}[Q.outer];qt.position.set(zt,Q.z0,jt),qt.rotation.y=ee,qt.userData.wall=wt?[1,bt]:[0,xt],d.add(qt);let ae=Q.outer==="s"||Q.outer==="w",ue=Q.sashes.length,me=Xt/ue,be=Q.sashes.map(($e,pn)=>[pn*me,(pn+1)*me]),Ye=tt(Xt,Ct,6,7,be.map(([$e,pn],Mn)=>[$e+(Mn?3:6),pn-(Mn<ue-1?3:6)]));Ye.position.z=Q.depth,qt.add(Ye),Q.sashes.forEach(($e,pn)=>{let[Mn,Ur]=be[ae?ue-1-pn:pn],Ho=Mn+(Mn===0?4:1),ad=Ur-(Ur===Xt?4:1),ol=ad-Ho,al=Ct-8;if(!$e){let ll=j(ol,al);ll.position.set((Ho+ad)/2,Ct/2,Q.depth),qt.add(ll);return}let Go=se(new ve,"window",$e);Go.position.set(Ho,4,Q.depth+(Q.psk?7.5:4.5));let Sg=tt(ol,al,Q.psk?8:7,5);Go.add(Sg,j(ol,al));let wg=Mn===0&&ue>1?ol-3.5:3.5;ct(Go,2,12,2.5,wg,Math.min(al*.45,100),4,et),qt.add(Go),I.set(`okno:${$e}`,ll=>{Go.rotation.x=In.degToRad(ll)})});let Fe=Math.min(17,Ct*.22),dn=Q.depth-4.5,Le=se(new ve,"shutter",Q.id);ct(Le,Xt,Fe,dn,Xt/2,Ct-Fe/2,dn/2,nt);for(let $e of[2,Xt-2])ct(Le,4,Ct-Fe,5,$e,(Ct-Fe)/2,6,nt);let Ee=new Nn(_t);Ee.colorSpace=fe,Ee.wrapS=Ee.wrapT=Tn;let tn=ct(Le,Xt-6,1,2,Xt/2,0,6,m.apply(new le({map:Ee,roughness:.6})));if(qt.add(Le),I.set(`roleta:${Q.id}`,$e=>{let pn=Math.max(0,Math.min(1,$e))*(Ct-Fe);tn.visible=pn>.5,tn.scale.y=Math.max(pn,.5),tn.position.y=Ct-Fe-pn/2,Ee.repeat.set(1,pn/5.5)}),Q.z0>0&&Q.id!=="kuchnia"){let $e=wt?At-bt:Rt-xt;ct(qt,Xt+8,3,14,Xt/2,1.5,$e+2,Q.id.startsWith("pokoj_")||Q.id==="kotlownia"?nt:lt)}}let at=new Ta(16777215,10131087,1.9);p.add(at);let ft=new So(16774374,1.15);ft.position.set(-600,1400,700),ft.castShadow=!0,ft.shadow.mapSize.set(2048,2048),Object.assign(ft.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),ft.shadow.bias=-4e-4,ft.shadow.normalBias=1.2,p.add(ft);let Tt=new So(16777215,.75);Tt.position.set(-350,1400,500),p.add(Tt);{let xt=[[2,2],[Ce.w-2,2],[Ce.w-2,Ce.d-2],[932.5,Ce.d-2],[932.5,892],[383.5,892],[383.5,Ce.d-2],[2,Ce.d-2]],bt=new Ge(new Ui(new Me(xt.map(([Rt,At])=>new Nt(Rt,-At)))).rotateX(-Math.PI/2),new on({colorWrite:!1,depthWrite:!1,side:we}));if(bt.position.set(-Ce.w/2,e-.8,-Ce.d/2),l&&(bt.scale.x=-1,bt.position.x*=-1),bt.castShadow=!0,p.add(bt),u!==void 0){let Rt=ui.over,At=new Me([[-Rt,-Rt],[Ce.w+Rt,-Rt],[Ce.w+Rt,Ce.d+Rt],[-Rt,Ce.d+Rt]].map(([qt,zt])=>new Nt(qt,-zt)));At.holes.push(new Sn(xt.map(([qt,zt])=>new Nt(qt,-zt))));let wt=new Ge(new Ui(At).rotateX(-Math.PI/2),bt.material);wt.position.copy(bt.position).setY(ui.soffit),wt.scale.copy(bt.scale),wt.castShadow=!0;let Xt=[];for(let{dir:qt,pts:zt}of Yf(e)){let[jt,ee]=[0,1].map(me=>(zt[0][me]+zt[2][me])/2),ae=[jt+qt[0]*5,ee+qt[1]*5];if(!qt[2]&&zt.some(me=>me[2]>0)&&(ae[0]<0||ae[1]<0||ae[0]>Ce.w||ae[1]>Ce.d||ae[0]>383.5&&ae[0]<932.5&&ae[1]>894))for(let me of[0,1,2,0,2,3])Xt.push(zt[me][0]-qt[0]*4,zt[me][2],zt[me][1]-qt[1]*4)}let Ct=new Ge(new Be().setAttribute("position",new he(Xt,3)),bt.material);Ct.position.copy(bt.position).setY(0),Ct.scale.copy(bt.scale),Ct.castShadow=!0,p.add(wt,Ct)}}let Bt=new ti(24,1,100,2e4),rt=[];for(let Q of[-Ce.w/2,Ce.w/2])for(let xt of[-Ce.d/2-260,Ce.d/2+120])for(let bt of[-47,e])rt.push(new or(Q,bt,xt));let yt=[];{let Q=Ce.w/2+ui.over+5,xt=Ce.d/2+ui.over+5;for(let bt of[-Q,Q])for(let Rt of[-xt,xt])for(let At of[-47,ui.fascia])yt.push(new or(bt,At,Rt));for(let bt of[-190,190])yt.push(new or(bt,627,0))}let vt=!1,Ft=!1,Ut=new or(0,0,-50),Jt=3e3,te=(Q,xt)=>{let bt=In.degToRad(Q),Rt=In.degToRad(xt);Bt.position.set(Math.sin(Rt)*Math.cos(bt),Math.sin(bt),Math.cos(Rt)*Math.cos(bt)).multiplyScalar(Jt).add(Ut),Bt.lookAt(Ut),Bt.updateMatrixWorld()},Ot=50,Pt=Q=>{let[xt,bt,Rt,At]=Qt.rect,wt=[];for(let Xt of[xt,Rt])for(let Ct of[bt,At])for(let qt of[0,e])wt.push(d.localToWorld(new or(Xt,qt,Ct)));d.localToWorld(Ut.set((xt+Rt)/2,e*.36,(bt+At)/2)),Jt=1500;for(let Xt=0;Xt<6;Xt++){let Ct=0;for(let qt=0;qt<360;qt+=30){te(Ot,qt);for(let zt of wt){let jt=zt.clone().project(Bt);Ct=Math.max(Ct,Math.abs(jt.x),Math.abs(jt.y))}}Jt*=Ct/.9}te(Ot,Q)},Dt=()=>{if(Qt)return Pt(X.getAzimuthalAngle()*In.RAD2DEG);let Q=vt?9:n,xt=vt?24:s,bt=vt?yt:rt;Ut.set(0,0,-50);for(let Rt=0;Rt<8;Rt++){te(Q,xt);let At=bt.map(jt=>jt.clone().project(Bt)),wt=At.map(jt=>jt.x),Xt=At.map(jt=>jt.y),Ct=(Math.max(...wt)+Math.min(...wt))/2,qt=(Math.max(...Xt)+Math.min(...Xt))/2,zt=Math.tan(In.degToRad(Bt.fov/2))*Jt;Ut.addScaledVector(new or().setFromMatrixColumn(Bt.matrixWorld,0),Ct*zt*Bt.aspect),Ut.addScaledVector(new or().setFromMatrixColumn(Bt.matrixWorld,1),qt*zt),Jt*=Math.max((Math.max(...wt)-Math.min(...wt))/2,(Math.max(...Xt)-Math.min(...Xt))/2)/.96}te(Q,xt)},Wt=0,$t=()=>{Wt||(Wt=requestAnimationFrame(()=>{Wt=0,ko()}))},de=d.children.filter(Q=>Q.isSprite),Qt=null,Qe=0,_n=0;p.traverse(Q=>{Q.isLight&&Q.layers.enable(1)});let Pi=[[1,0],[0,1],[-1,0],[0,-1]].map(([Q,xt])=>new Xn(new or(Q,0,xt),0)),oi=new Ge(new ke(2,2),new gi({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));oi.frustumCulled=!1;let Fo=new gr;Fo.add(oi);let es=[],Lr=[];d.updateWorldMatrix(!0,!0);{let Q=d.matrixWorld.clone().invert(),xt=new Ni;d.traverse(Rt=>{Rt.isMesh&&!Rt.userData.solid&&(xt.setFromObject(Rt).applyMatrix4(Q),Lr.push({o:Rt,a:[xt.min.x,xt.min.z],z:[xt.min.y,xt.max.y],b:[xt.max.x,xt.max.z]}))});let bt=Rt=>{if(Rt.isMesh&&!Rt.userData.wall&&!Rt.userData.keep){let{min:At,max:wt}=xt.setFromObject(Rt).applyMatrix4(Q),Xt=At.y>20&&$f((At.x+wt.x)/2,(At.z+wt.z)/2,20),Ct=Xt&&qh(Xt).rect;Ct&&[[wt.x-Ct[0],At.x-Ct[0]],[wt.z-Ct[1],At.z-Ct[1]],[Ct[2]-At.x,Ct[2]-wt.x],[Ct[3]-At.z,Ct[3]-wt.z]].forEach(([qt,zt],jt)=>{qt>0&&(qt<3.95||qt<12&&qt+zt<1)&&(Rt.userData.wall=[jt%2,Ct[jt]])})}Rt.userData.wall?es.push(Rt):Rt.children.forEach(bt)};bt(d)}let Bo=new gr,hr=Bo.add(new ve).children[0];hr.matrixAutoUpdate=!1,hr.matrix.copy(d.matrixWorld);let Os=[0,1,2,3].map(()=>{let Q=new Ge(new ke(1,e),new on({color:4146509,side:we}));return Q.visible=!1,hr.add(Q),Q}),nl=[[903.5,965.5,0,e],[877,903.5,xn,e]].map(([Q,xt,bt,Rt])=>{let At=new Ge(new ke(xt-Q,Rt-bt),Os[0].material);return At.position.set((Q+xt)/2,(bt+Rt)/2,578.85),At.visible=!1,hr.add(At),At}),zo=Q=>{let xt=Q.userData.wall;return xt&&[xt[0],xt[0]+2].some(bt=>Qt.near[bt]&&Math.abs(xt[1]-Qt.rect[bt])<40)},Fs=()=>{let Q=d.worldToLocal(Bt.position.clone()),{rect:xt,walls:bt}=Qt;Qt.near=[],Qt.at=[],Pi.forEach((Rt,At)=>{let wt=At<2?-1:1,Xt=wt*((At%2?Q.z:Q.x)-xt[At])>0,Ct=xt[At]+wt*(Xt?-.2:bt[At]&&bt[At]-.3);Qt.near[At]=Xt,Qt.at[At]=Ct,Rt.normal.set(At%2?0:-wt,0,At%2?-wt:0),Rt.constant=wt*Ct,Rt.applyMatrix4(d.matrixWorld)})},il=66,sl=96,Dr=new Map,eu=(Q,xt)=>{let bt=Q+xt,{rect:Rt,walls:At}=qh(Q),wt=xt%2;if(Dr.has(bt))return Dr.get(bt);let Xt=ue=>xt<2?ue.b[wt]-Rt[xt]:Rt[xt]-ue.a[wt],Ct=ue=>xt<2?ue.a[wt]-Rt[xt]:Rt[xt]-ue.b[wt],qt=(ue,me)=>(ue.a[me]+ue.b[me])/2,zt=(ue,me,be)=>Math.min(ue.b[be],me.b[be])-Math.max(ue.a[be],me.a[be]),jt=At[xt]?Lr.filter(ue=>(ue.o.userData.stands??xt)===xt&&ue.z[1]>4&&ue.z[0]<215&&Xt(ue)>0&&Xt(ue)<=sl&&[0,1].every(me=>qt(ue,me)>Rt[me]&&qt(ue,me)<Rt[me+2])):[],ee=new Set(jt.filter(ue=>ue.z[1]>90&&ue.z[0]<150&&(Xt(ue)<=il||Ct(ue)<8)));for(let ue=!0;ue;){ue=!1;for(let me of jt){if(ee.has(me))continue;let be=Ye=>[0,1].every(Fe=>qt(me,Fe)>Ye.a[Fe]-3&&qt(me,Fe)<Ye.b[Fe]+3)||Xt(me)<=il&&[0,1].every(Fe=>zt(me,Ye,Fe)>Math.min(1,(me.b[Fe]-me.a[Fe])/2));[...ee].some(be)&&(ee.add(me),ue=!0)}}let ae=[...ee].map(ue=>ue.o);return Dr.set(bt,ae),ae},rl=()=>new Set(Qt.near.flatMap((Q,xt)=>Q?eu(Qt.id,xt):[])),nu=Q=>{let xt=[...new Set([...Q].flatMap(bt=>bt.material))].map(bt=>[bt,{blending:bt.blending,blendSrc:bt.blendSrc,blendDst:bt.blendDst,blendSrcAlpha:bt.blendSrcAlpha,blendDstAlpha:bt.blendDstAlpha,blendAlpha:bt.blendAlpha,colorWrite:bt.colorWrite,depthWrite:bt.depthWrite}]);Bt.layers.set(1);for(let[bt]of xt)Object.assign(bt,{colorWrite:!1,depthWrite:!0});f.render(p,Bt);for(let[bt,Rt]of xt)Object.assign(bt,{colorWrite:Rt.colorWrite,depthWrite:!1,blending:Rc,blendSrc:Ic,blendDst:Lc,blendSrcAlpha:Cc,blendDstAlpha:Pc,blendAlpha:.3});f.render(p,Bt);for(let[bt,Rt]of xt)Object.assign(bt,Rt);Bt.layers.set(0)},ko=()=>{if(f.render(p,Bt),!Qt||!Qe)return;Fs();let Q=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,oi.material.uniforms.a.value=.74*Qe,f.render(Fo,Bt),f.clearDepth(),f.clippingPlanes=Pi;let xt=es.filter(wt=>wt.visible&&zo(wt));xt.forEach(wt=>{wt.visible=!1});let bt=0;for(let wt=0;wt<4;wt++)for(let Xt of[(wt+1)%4,(wt+3)%4]){if(Qt.near[wt]||!Qt.walls[wt]||!Qt.near[Xt]||!Qt.walls[Xt])continue;let Ct=Os[bt++],qt=wt<2?-1:1,zt=Qt.rect[wt]+qt*(Qt.walls[wt]-.8)/2,jt=Qt.at[Xt]+(Xt<2?-.05:.05);Ct.scale.x=Qt.walls[wt]+.8,Ct.rotation.y=wt%2?Math.PI/2:0,Ct.position.set(wt%2?jt:zt,e/2,wt%2?zt:jt),Ct.visible=!0}let Rt=Qt.id==="jadalnia"&&Qt.near[3];for(let wt of nl)wt.visible=Rt;let At=rl();At.forEach(wt=>wt.layers.set(1)),f.render(p,Bt),At.size&&nu(At),At.forEach(wt=>wt.layers.set(0));for(let wt of xt)wt.visible=!0;f.clippingPlanes=[],f.render(Bo,Bt);for(let wt of Os)wt.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=Q},X=new Rh(Bt,f.domElement);X.enabled=a,X.enablePan=!1,X.minPolarAngle=.02,X.maxPolarAngle=Math.PI/2.6,X.addEventListener("change",$t);let St=()=>{X.maxPolarAngle=vt?In.degToRad(99):Qt?In.degToRad(84):Math.PI/2.6,X.minDistance=Qt?Jt*.35:0,X.maxDistance=Qt?Jt*1.4:1/0},Gt=()=>{let Q=new $s().setFromVector3(Bt.position.clone().sub(X.target));return{t:X.target.clone(),r:Q.radius,el:90-Q.phi*In.RAD2DEG,az:Q.theta*In.RAD2DEG}},It=(Q,xt=!0)=>{cancelAnimationFrame(_n),_n=0;let bt=Gt(),Rt=Qe,At=Q?1:0,wt=Qt;Qt=Q?{id:Q,...qh(Q)}:null,ie=!1,Dt();let Xt={t:Ut.clone(),r:Jt,el:Q?Ot:n,az:Q?yi.find(jt=>jt.id===Q).view??bt.az:s};Xt.az=bt.az+((Xt.az-bt.az+540)%360+360)%360-180,Qt??=wt,de.forEach(jt=>{jt.visible=!Q&&!vt});let Ct=performance.now(),qt=In.lerp,zt=jt=>{let ee=xt?Math.min(1,Math.max(0,jt-Ct)/650):1,ae=ee*ee*(3-2*ee);if(Ut.lerpVectors(bt.t,Xt.t,ae),Jt=qt(bt.r,Xt.r,ae),Qe=qt(Rt,At,ae),te(qt(bt.el,Xt.el,ae),qt(bt.az,Xt.az,ae)),ee<1){X.enabled=!1,_n=requestAnimationFrame(zt),ko();return}_n=0,Q||(Qt=null),X.target.copy(Ut),St(),X.enabled=a,X.update(),$t()};zt(Ct)},Lt=0,ie=!1;X.addEventListener("start",()=>{ie=!0});let pe=()=>{let Q=i.clientWidth,xt=i.clientHeight;!Q||!xt||(f.setSize(Q,xt),Bt.aspect=Q/xt,Bt.updateProjectionMatrix(),!ie&&!_n&&(Dt(),X.target.copy(Ut),St(),X.update()),$t())},ne=M0({wash:m,oak:G,wallHeight:e}),re=u===void 0?null:g0(d,e),ye={},Re={},He=new Map,ge=null,ze=null,hn=!0;re&&(re.cover(d),re.cover(ne.group),Object.assign(ft.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let sn=new oe(10335452),rn=new oe(16777215),Hn=new oe(14673646),xe=new oe(15791615),Wn=()=>{let{azimuth:Q,elevation:xt,weather:bt}=ge,Rt=c0(xt,bt),At=re.uniforms;hn&&(ze=d0(ye,Re),re.fill(ze),hn=!1);let wt=xe.clone().lerp(Hn,bt.clouds);if(At.uDark.value.copy(sn).lerp(rn,Rt.dusk*.6).multiplyScalar(.33),At.uDayIn.value.copy(wt).multiplyScalar(Rt.day*.78),At.uDayOut.value.copy(sn).multiplyScalar(.263*(1-Rt.dusk)).add(wt.multiplyScalar(Rt.day)),at.intensity=1.9,at.color.set(16777215),Tt.intensity=.75,Vt.emissiveIntensity=.32*(.35+.65*Rt.day),xt>-.6){let[Xt,Ct,qt]=a0(Q,Math.max(xt,.5),u);ft.position.set(l?-Xt:Xt,Ct,qt).multiplyScalar(1700),ft.color.set(16774114).lerp(new oe(16751698),Rt.warm**2),ft.intensity=2.3*Rt.direct}else ft.position.set(-600,1400,700),ft.color.set(11453678),ft.intensity=.22*(1-Rt.dusk);for(let[Xt,Ct]of He){let qt=yi.find(jt=>jt.id===Xt),zt=.33+.78*Rt.day*p0(ze,qt.rect);if(Math.abs((g[Xt]??1)-zt)>.02){g[Xt]=zt;for(let jt of Ct.values())jt()}}},qe=(Q,xt,bt)=>{re&&(He.has(Q)||He.set(Q,new Map),He.get(Q).set(xt,bt)),bt()},_s={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},wn=()=>{if(ge)return Wn();let Q=vt&&Ft;at.intensity=Q?.5:1.9,at.color.set(Q?10335452:16777215),ft.intensity=Q?.22:1.15,ft.color.set(Q?11453678:16774374),Tt.intensity=Q?.1:.75},Nr=Q=>{Q!==vt&&(Qt&&It(null,!1),vt=Q,Q?d.add(ne.group):d.remove(ne.group),de.forEach(xt=>{xt.visible=!Q}),m.uniforms.uOutside.value=Q?1:0,pt(),wn(),ie=!1,pe())},Bi=new ResizeObserver(pe);Bi.observe(i);let Ii=new Ia,We=null,En=0,pi=i0();return f.domElement.addEventListener("pointerdown",Q=>{We=[Q.clientX,Q.clientY],En=Q.timeStamp}),f.domElement.addEventListener("pointerup",Q=>{if(!We||Math.hypot(Q.clientX-We[0],Q.clientY-We[1])>6||_n)return;let xt=f.domElement.getBoundingClientRect(),bt=([zt,jt])=>Ii.setFromCamera(new Nt((Q.clientX+zt-xt.left)/xt.width*2-1,1-(Q.clientY+jt-xt.top)/xt.height*2),Bt);Qt&&Fs();let Rt=Qt?rl():null,At=zt=>{if(Rt.has(zt))return!0;for(;zt;zt=zt.parent)if(zo(zt))return!0;return!1},wt=zt=>{for(;zt;zt=zt.parent)if(!zt.visible)return!1;return!0},Xt=zt=>Ii.intersectObjects(zt,!0).find(jt=>!jt.object.isSprite&&wt(jt.object)&&(!Qt||Pi.every(ee=>ee.distanceToPoint(jt.point)>=0)&&!At(jt.object)));bt([0,0]);let Ct=Xt(d.children);if(Ct&&h&&!vt&&!Qt&&Q.timeStamp-En<500){let zt=Ct.point.clone();Ct.face&&zt.addScaledVector(Ct.face.normal.clone().transformDirection(Ct.object.matrixWorld),20),d.worldToLocal(zt);let jt=$f(zt.x,zt.z);jt&&h(jt);return}let qt=Ja(Ct?.object);if(!qt||qt[0]==="surface"){let zt=[];d.traverse(jt=>{n0(jt.userData.tap)&&zt.push(jt)});for(let jt of e0){bt(jt);let ee=Xt(zt);if(ee&&Ja(Xt(d.children)?.object)===Ja(ee.object)){qt=Ja(ee.object);break}}}if(Qt&&Q.isPrimary&&!Ct&&!qt){bt([0,0]);let zt=d.worldToLocal(Ii.ray.origin.clone()),jt=d.worldToLocal(Ii.ray.at(1,new ot)).sub(zt);if(!w0([zt.x,zt.z,zt.y],[jt.x,jt.z,jt.y],Qt.at,Qt.walls.map(ee=>!ee&&S0.includes(Qt.id)),e)){pi(Q.clientX,Q.clientY,Q.timeStamp)&&h?.(null);return}}pi(),qt&&c?.(...qt)}),f.domElement.addEventListener("dblclick",()=>{ie=!1,pe()}),{set(Q,xt){if(I.get(Q)?.(xt),pt(),re&&!Q.startsWith("okno:")){let bt=Q.startsWith("roleta:"),Rt=Rr.find(At=>At.id===Q);bt?ye[Q.slice(7)]=xt:Re[Q]=Math.min(1,.015*((Rt??ir).glass??0)+(Rt?xt/60:xt)),hn=!0,ge&&!Lt&&(Lt=requestAnimationFrame(()=>{Lt=0,wn(),$t()}))}$t()},setNature(Q){re&&(ge=Q,wn(),$t())},setRoomLight(Q,xt,bt=[255,253,250],Rt=1){let At=B.get(Q)?.material;if(!At)return;At.emissive.setRGB(bt[0]/255,bt[1]/255,bt[2]/255,fe),At.emissiveMap=At.map;let wt=xt?.25+.55*Rt:0;At.emissiveIntensity=wt*(Uh.includes(Q)?.08:1);let Xt={wc:k.setPlafon,spizarnia:J.setCeiling,kotlownia:st.setCeiling,lazienka:z.setCeiling,wiatrolap:$.setCeiling,garderoba:V.setCeiling,salon:ut.setCeiling,pokoj_pd:Y.setCeiling,pokoj_pn:F.setCeiling}[Q];Xt&&qe(Q,"sufit",()=>Xt(xt,bt,Rt)),$t()},setLamp(Q,xt,bt,Rt){let At={lustro_wc:k.setLamp,panele_pn:F.setTiles,pasek_pd:Y.setStrip}[Q]??(Dm.includes(Q)&&((...wt)=>q.setLamp(Q,...wt)));E0.includes(Q)?ut.setLamp(Q,xt,bt,Rt):Q==="pasek_pd"?(At(xt,bt,Rt),qe("pokoj_pd",Q,Y.adapt)):At&&qe(_s[Q],Q,()=>At(xt,bt,Rt)),$t()},setPicture(Q,xt){Y.setPicture(Q,xt),$t()},setOutside:Nr,zoomTo(Q){vt||It(Q)},setNight(Q){Q!==Ft&&(Ft=Q,wn(),$t())},setOutdoor(Q,xt,bt,Rt){(ji.some(At=>At.id===Q)?gt:ne).set(Q,xt,bt,Rt),$t()},setLeds(Q,xt){E0.includes(Q)?ut.setLeds(Q,xt):(Q==="pasek_pd"?Y:ne).setLeds(xt),$t()},setTv(Q,xt){ut.setTv(Q,xt),$t()},setAquarium(Q,xt){ut.setAquarium(Q,xt),$t()},setTime(Q,xt){for(let bt of[ut,F,Y,q])bt.setTime(Q,xt);$t()},setSeason(Q){ne.setSeason(Q),ut.setSeason(Q),$t()},dispose(){Bi.disconnect(),cancelAnimationFrame(Wt),cancelAnimationFrame(Lt),cancelAnimationFrame(_n),X.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var Sb=i=>Math.round(Math.asin(9/i)*1800/Math.PI)/10,Yh=[...Rr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:ir.id,key:ir.id,kind:"door",open:.25,idle:.25},...Zn.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:Sb(i.z1-i.z0),idle:0})))],$h=Zn.map(i=>i.id);function R0(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function C0(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function P0(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function I0(i,t){return t[i?.season]?.state==="on"}function Ds(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function L0(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function Zh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var jh=i=>i?`"${i}" `:"";function D0(i,t=""){if(typeof i!="boolean")throw new TypeError(jh(t)+"expected boolean, got type="+typeof i);return i}function Zf(i,t=""){if(typeof i!="number")throw new TypeError(jh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(jh(t)+"expected integer >= 0, got "+i);return i}function bi(i,t,e=""){if(Zh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&Zf(t,"length");let n=Zh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=jh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Kh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var ar=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function wb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Eb(i){for(let t=0;t<i.length;t++)i[t]=wb(i[t]);return i}var Jh=ar?i=>i:Eb;function Pr(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function N0(i,t){if(i=bi(i),t=bi(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function jf(i,t,e=0){for(let n=e;n<i.length;n++)if(Zh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function Tb(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var U0=(i,t)=>{function e(n,...s){if(bi(n,void 0,"key"),i.nonceLength!==void 0){let u=s[0];bi(u,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=B0(u)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||jf(s,!1,o),i.withAAD&&s[o]!==void 0&&bi(s[o],void 0,"AAD");let l=t(n,...s),a=(u,f)=>{if(f!==void 0){if(u!==2)throw new TypeError("cipher output not supported");bi(f,void 0,"output")}},c=!1;return{encrypt(u,f){return c=Tb(c),bi(u,void 0,"data"),a(l.encrypt.length,f),l.encrypt(u,f)},decrypt(u,f){if(bi(u,void 0,"data"),r&&u.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(u,f)}}}return Object.assign(e,i),e};function O0(i,t,e=!0){if(Zf(i,"expectedLength"),D0(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(bi(t,i,"output"),e&&!F0(t))throw new Error("invalid output, must be aligned");return t}function F0(i){return i.byteOffset%4===0}function B0(i){bi(i);let t=new Uint8Array(i.length);return t.set(i),t}function je(i,t){return i<<t|i>>>32-t}function Kf(i,t,e,n,s){let r=O0(i,t,!1);if(t&&(Pr(r,e)||Pr(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Pr(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var z0=4194304,Mi=1/4194304,Rb=1/4294967296;function k0(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*Mi),i[t+r]=o-e*z0}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*Mi),i[t]=s-e*z0;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function Cb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,h=20*r,u=20*o;i[12]=t*t+e*u+n*h+s*c+r*a+o*l,i[13]=t*e+e*t+n*u+s*h+r*c+o*a,i[14]=t*n+e*e+n*t+s*u+r*h+o*c,i[15]=t*s+e*n+n*e+s*t+r*u+o*h,i[16]=t*r+e*s+n*n+s*e+r*t+o*u,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,k0(i,12)}function Jf(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],h=i[7],u=i[8],f=i[9],p=i[10],d=i[11],_=i[12],m=i[13],g=i[14],y=i[15],A=i[16],v=i[17],T=20*h,w=20*u,x=20*f,M=20*p,Z=20*d,b=20*m,P=20*g,k=20*y,N=20*A,U=20*v;for(let C=0;C<e;C+=8){let R=t[C],L=t[C+1],D=t[C+2],E=t[C+3],B=t[C+4],q=t[C+5],F=t[C+6],Y=t[C+7];n+=R&4194303,s+=(R>>>22|L<<10)&4194303,r+=(L>>>12|D<<20)&4194303,o+=D>>>2&4194303,l+=(D>>>24|E<<8)&4194303,a+=E>>>14|262144;let z=B&4194303,$=(B>>>22|q<<10)&4194303,V=(q>>>12|F<<20)&4194303,J=F>>>2&4194303,st=(F>>>24|Y<<8)&4194303,ut=Y>>>14|262144,gt=n*_+s*U+r*N+o*k+l*P+a*b+z*c+$*Z+V*M+J*x+st*w+ut*T,pt=n*m+s*_+r*U+o*N+l*k+a*P+z*h+$*c+V*Z+J*M+st*x+ut*w,Mt=n*g+s*m+r*_+o*U+l*N+a*k+z*u+$*h+V*c+J*Z+st*M+ut*x,ht=n*y+s*g+r*m+o*_+l*U+a*N+z*f+$*u+V*h+J*c+st*Z+ut*M,W=n*A+s*y+r*g+o*m+l*_+a*U+z*p+$*f+V*u+J*h+st*c+ut*Z,G=n*v+s*A+r*y+o*g+l*m+a*_+z*d+$*p+V*f+J*u+st*h+ut*c,O=gt*Mi|0,H=pt*Mi|0,nt=Mt*Mi|0,it=ht*Mi|0,et=W*Mi|0,mt=G*Mi|0,Et=(gt&4194303)+mt*20,dt=(pt&4194303)+O,K=(Mt&4194303)+H,Yt=(ht&4194303)+nt,kt=(W&4194303)+it,Vt=(G&4194303)+et;n=(Et&4194303)+(Vt>>>22)*20,s=(dt&4194303)+(Et>>>22),r=(K&4194303)+(dt>>>22),o=(Yt&4194303)+(K>>>22),l=(kt&4194303)+(Yt>>>22),a=(Vt&4194303)+(kt>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function Qh(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],h=i[10],u=i[11],f=20*l,p=20*a,d=20*c,_=20*h,m=20*u,g=i[0]+(t&4194303),y=i[1]+((t>>>22|e<<10)&4194303),A=i[2]+((e>>>12|n<<20)&4194303),v=i[3]+(n>>>2&4194303),T=i[4]+((n>>>24|s<<8)&4194303),w=i[5]+(s>>>14|r),x=g*o+y*m+A*_+v*d+T*p+w*f,M=g*l+y*o+A*m+v*_+T*d+w*p,Z=g*a+y*l+A*o+v*m+T*_+w*d,b=g*c+y*a+A*l+v*o+T*m+w*_,P=g*h+y*c+A*a+v*l+T*o+w*m,k=g*u+y*h+A*c+v*a+T*l+w*o,N=x*Mi|0,U=M*Mi|0,C=Z*Mi|0,R=b*Mi|0,L=P*Mi|0,D=k*Mi|0,E=(x&4194303)+D*20,B=(M&4194303)+N,q=(Z&4194303)+U,F=(b&4194303)+C,Y=(P&4194303)+R,z=(k&4194303)+L;i[0]=(E&4194303)+(z>>>22)*20,i[1]=(B&4194303)+(E>>>22),i[2]=(q&4194303)+(B>>>22),i[3]=(F&4194303)+(q>>>22),i[4]=(Y&4194303)+(F>>>22),i[5]=(z&4194303)+(Y>>>22)}function Qf(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&Cb(i)}function H0(i,t,e,n){k0(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],h=s+5,u=h>>>22;h&=4194303;let f=r+u;u=f>>>22,f&=4194303;let p=o+u;u=p>>>22,p&=4194303;let d=l+u;u=d>>>22,d&=4194303;let _=a+u;u=_>>>22,_&=4194303;let m=c+u;u=m>>>20,m&=1048575;let g=-u,y=~g;s=s&y|h&g,r=r&y|f&g,o=o&y|p&g,l=l&y|d&g,a=a&y|_&g,c=c&y|m&g;let A=0;for(let v=0;v<4;v++){A=(v===0?(s|r<<22)>>>0:v===1?(r>>>10|o<<12)>>>0:v===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[v]+Math.floor(A*Rb);let w=A|0;e[n+v*4]=w,e[n+v*4+1]=w>>>8,e[n+v*4+2]=w>>>16,e[n+v*4+3]=w>>>24}}function tl(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],h=t[0],u=t[1],f=t[2],p=t[3],d=t[4],_=t[5],m=t[6],g=t[7],y=s,A=e[0],v=e[1],T=e[2],w=o,x=l,M=a,Z=c,b=h,P=u,k=f,N=p,U=d,C=_,R=m,L=g,D=y,E=A,B=v,q=T;for(let Y=0;Y<r;Y+=2)w=w+b|0,D=je(D^w,16),U=U+D|0,b=je(b^U,12),w=w+b|0,D=je(D^w,8),U=U+D|0,b=je(b^U,7),x=x+P|0,E=je(E^x,16),C=C+E|0,P=je(P^C,12),x=x+P|0,E=je(E^x,8),C=C+E|0,P=je(P^C,7),M=M+k|0,B=je(B^M,16),R=R+B|0,k=je(k^R,12),M=M+k|0,B=je(B^M,8),R=R+B|0,k=je(k^R,7),Z=Z+N|0,q=je(q^Z,16),L=L+q|0,N=je(N^L,12),Z=Z+N|0,q=je(q^Z,8),L=L+q|0,N=je(N^L,7),w=w+P|0,q=je(q^w,16),R=R+q|0,P=je(P^R,12),w=w+P|0,q=je(q^w,8),R=R+q|0,P=je(P^R,7),x=x+k|0,D=je(D^x,16),L=L+D|0,k=je(k^L,12),x=x+k|0,D=je(D^x,8),L=L+D|0,k=je(k^L,7),M=M+N|0,E=je(E^M,16),U=U+E|0,N=je(N^U,12),M=M+N|0,E=je(E^M,8),U=U+E|0,N=je(N^U,7),Z=Z+b|0,B=je(B^Z,16),C=C+B|0,b=je(b^C,12),Z=Z+b|0,B=je(B^Z,8),C=C+B|0,b=je(b^C,7);let F=0;n[F++]=o+w|0,n[F++]=l+x|0,n[F++]=a+M|0,n[F++]=c+Z|0,n[F++]=h+b|0,n[F++]=u+P|0,n[F++]=f+k|0,n[F++]=p+N|0,n[F++]=d+U|0,n[F++]=_+C|0,n[F++]=m+R|0,n[F++]=g+L|0,n[F++]=y+D|0,n[F++]=A+E|0,n[F++]=v+B|0,n[F++]=T+q|0}var Ns=Uint32Array.of(1634760805,857760878,2036477234,1797285236),di=new Uint32Array(8),Qi=new Uint32Array(3),lr=new Uint32Array(4),Pb=lr.subarray(1),cr=new Uint8Array(64),fn=new Uint32Array(cr.buffer),j0=new Uint8Array(4096),G0=new Int32Array(j0.buffer),Us=new Float64Array(18),Ir=new Uint32Array(4),td=new Uint8Array(16);function Dn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var Ib=4294967294*64;function V0(i){if(i>Ib)throw new Error("arx: counter overflow")}function W0(i,t,e){i.length!==32&&bi(i,32,"arx key");for(let n=0;n<8;n++)di[n]=Dn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)lr[n]=Dn(t,n*4);tl(Ns,di,Pb,fn,lr[0]),di[0]=fn[0]-Ns[0]|0,di[1]=fn[1]-Ns[1]|0,di[2]=fn[2]-Ns[2]|0,di[3]=fn[3]-Ns[3]|0,di[4]=fn[12]-lr[0]|0,di[5]=fn[13]-lr[1]|0,di[6]=fn[14]-lr[2]|0,di[7]=fn[15]-lr[3]|0,Qi[0]=0,Qi[1]=Dn(t,16),Qi[2]=Dn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");Qi[0]=Dn(t,0),Qi[1]=Dn(t,4),Qi[2]=Dn(t,8)}}function X0(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(ar&&((i.byteOffset|t.byteOffset)&3)===0){let o=Kh(i),l=Kh(t),a=n/4;for(let c=0;c<a;c+=16,s++){tl(Ns,di,Qi,fn,s);for(let h=0;h<16;h++)l[c+h]=o[c+h]^fn[h]}}else for(let o=0;o<n;o+=64,s++){tl(Ns,di,Qi,fn,s),ar||Jh(fn);for(let l=0;l<64;l++)t[o+l]=i[o+l]^cr[l]}let r=e-n;if(r>0){tl(Ns,di,Qi,fn,s),ar||Jh(fn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^cr[o]}}function q0(i){let t=i.length,e=0;if(t>=128&&ar){let r=t-t%32;if((i.byteOffset&3)===0)Jf(Us,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);j0.set(i.subarray(e,e+o)),Jf(Us,G0,o>>>2),e+=o}G0.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Qh(Us,Dn(i,e),Dn(i,e+4),Dn(i,e+8),Dn(i,e+12));let s=t-n;if(s>0){fn.fill(0,0,4);for(let r=0;r<s;r++)cr[r]=i[n+r];Qh(Us,Dn(cr,0),Dn(cr,4),Dn(cr,8),Dn(cr,12))}}function Y0(i,t,e,n,s){let r=t?t.length:0,o=ar&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)Ir[l]=Dn(s,16+l*4)>>>0;Qf(Us,Dn(s,0),Dn(s,4),Dn(s,8),Dn(s,12),o)}else tl(Ns,di,Qi,fn,0),Ir[0]=fn[4],Ir[1]=fn[5],Ir[2]=fn[6],Ir[3]=fn[7],Qf(Us,fn[0]|0,fn[1]|0,fn[2]|0,fn[3]|0,o);r>0&&q0(t),i.length>0&&q0(i),Qh(Us,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),H0(Us,Ir,e,n)}function $0(i){di.fill(0),Qi.fill(0),lr.fill(0),fn.fill(0),Us.fill(0),Ir.fill(0),i&&td.fill(0)}function Z0(i){return i===void 0?void 0:bi(i,void 0,"AAD").subarray(0,i.length)}function Lb(i){return(t,e,n,...s)=>(jf(s,!0),{encrypt(r,o){let l=Z0(n),a=r.length;V0(a);let c=Kf(a+16,o,t,e,l),h=c.subarray(0,a);try{W0(t,e,i);let u=r;return o&&Pr(r,h)&&r.byteOffset<h.byteOffset&&(h.set(r),u=h),X0(u,h),Y0(h,l,c,a),c}finally{$0(!1)}},decrypt(r,o){let l=Z0(n),a=r.length-16;V0(a);let c=Kf(a,o,t,e),h=r.subarray(0,a),u=r.subarray(a);try{if(W0(t,e,i),Y0(h,l,td,0),!N0(u,td))throw new Error("invalid tag");let f=h;return o&&Pr(h,c)&&h.byteOffset<c.byteOffset&&(c.set(h),f=c),X0(f,c),c}finally{$0(!0)}}})}var K0=U0({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},Lb(!0));var J0=24,Db=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function Q0(i,t){let e=new Uint8Array(i),n=t?K0(Db(t),e.subarray(0,J0)).decrypt(e.subarray(J0)):e;return JSON.parse(new TextDecoder().decode(n))}function tg(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var Nb=100,Ub=6e3;function eg(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let u=e=new WebSocket(h);u.onmessage=f=>{o||u!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},Nb)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<Ub||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var Ob={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},Fb=500,Bb=700,zb=5*6e4,ig=1e3,kb={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},Hb={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},Gb={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},No=i=>typeof i=="string"?{entity:i}:i,Vb=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},ng=i=>String(i??"–").replace(".",","),xs=i=>!i||i.state==="unavailable"||i.state==="unknown",tu=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function el(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},Fb))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function ts({entity:i,icon:t},e){let[n,s]=Ob[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var Wb=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,Xb=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),qb=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function Yb(i,t,e,n=96){let s=i.map(p=>[(p.lu??p.lc)*1e3,parseFloat(p.s)]).filter(p=>Number.isFinite(p[1])&&Number.isFinite(p[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let p=0;p<n;p++){let d=t+(e-t)*(p+1)/n,_=0,m=0;for(;o<s.length&&s[o][0]<=d;)l=s[o++][1],_+=l,m++;r.push(m?_/m:l)}let a=Math.min(...r),c=Math.max(...r),h=Math.max(.1,(c-a)*.1),u=a-h,f=c+h;return{low:a,high:c,points:r.map((p,d)=>[d/(n-1),(p-u)/(f-u)])}}function ed(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(b,P,k,N={})=>k.appendChild(Object.assign(document.createElement(b),{className:P},N)),c=a("div","sheet",l),h=a("header","",c),u=a("b","",h),f=a("button","close",h,{type:"button",textContent:"✕"}),p=a("div","list",c);f.setAttribute("aria-label","Zamknij");let d=null,_=null,m=[],g=null,y=0,A=()=>{l.hidden=!0,clearInterval(g),m.forEach(b=>b.stop?.())};f.onclick=()=>{A(),r?.()},l.onclick=b=>{b.target===l&&A()};for(let b of["pointerdown","pointermove","keydown"])l.addEventListener(b,()=>{y=Date.now()});let v=({entity:b,name:P})=>P||_?.states[b]?.attributes?.friendly_name||b,T=xs,w=(b,P,k)=>el(b,k,()=>e(P)),x=(b,P)=>{let k=a("div",`choice wide ${b}`,p),N=P&&a("small","",k,{textContent:P}),U=a("div","row",k),C=null,R=0,L,D=[];return{set(E,B,q,F=!1){k.hidden=!E?.length,N&&(N.hidden=k.hidden);let Y=JSON.stringify(E);Y!==L&&(L=Y,U.replaceChildren(),D=(E||[]).map($=>{let V=a("button","option",U,{type:"button"});return $.icon&&ts({icon:$.icon},V),a("span","",V,{textContent:$.name}),V.onclick=()=>{C=$.value,R=Date.now()+4e3,z(),V.send($.value)},V}));let z=()=>D.forEach(($,V)=>{let J=E[V].value===(C??B);$.classList.toggle("on",J),$.setAttribute("aria-pressed",J)});(C===B||Date.now()>R)&&(C=null),D.forEach($=>{$.disabled=F,$.send=q}),z()}}},M={chip(b){let P=a("button","chip",p,{type:"button"});ts(b,P);let k=a("span","",P);w(P,b.entity,()=>e(b.entity));let N=()=>{let U=_?.states[b.entity];k.textContent=T(U)?`${v(b)}: niedostępne`:`${U.state} ${U.attributes?.unit_of_measurement??""}`.trim(),P.title=v(b)};return b.graph?[{draw:N},M.graph(b)]:{draw:N}},graph(b){let P=a("button","tile wide graph",p,{type:"button"}),k=a("div","top",P),N=a("span","name",k),U=a("span","value",k),C=P.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));C.setAttribute("viewBox","0 0 300 70"),C.setAttribute("preserveAspectRatio","none");let[R,L]=["fill","line"].map(q=>{let F=document.createElementNS("http://www.w3.org/2000/svg","path");return F.setAttribute("class",q),C.appendChild(F),F});w(P,b.entity,()=>e(b.entity));let D=!0,E=async()=>{let q=Date.now(),F=q-24*36e5;try{let Y=(await s(b.entity,new Date(F),new Date(q)))?.[b.entity]||[],z=Yb(Y,F,q);if(!D)return;if(!z){U.textContent="brak danych";return}let $=z.points.map(([V,J],st)=>`${st?"L":"M"}${(V*300).toFixed(1)} ${(68-J*64).toFixed(1)}`).join("");L.setAttribute("d",$),R.setAttribute("d",$+"L300 70L0 70Z"),U.textContent=`${z.low.toFixed(1)}–${z.high.toFixed(1)} ${_?.states[b.entity]?.attributes?.unit_of_measurement??""}`}catch{D&&(U.textContent="brak historii")}};E();let B=setInterval(E,zb);return{draw(){N.textContent=`${v(b)}, 24 h`},stop(){D=!1,clearInterval(B)}}},info(b){let P=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});ts(b,P);let k=a("span","name",P),N=a("span","value",P);return w(P,b.entity,()=>e(b.entity)),{draw(){let U=_?.states[b.entity];k.textContent=v(b),P.classList.toggle("on",U?.state==="on"),N.textContent=T(U)?"niedostępne":U.state==="on"?"wł.":U.state==="off"?"wył.":U.state}}},switch(b){let P=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});ts(b,P);let k=a("span","name",P),N=a("span","value",P);w(P,b.entity,()=>{T(_?.states[b.entity])||t(b.entity)});let U=b.timer&&a("div","timer wide",p),C=U&&a("i","",U),R=U&&a("span","",U),L=()=>{if(!U)return;let D=_?.states[b.timer],E=Wb(D,Date.now()),B=qb(D?.attributes?.duration);U.hidden=_?.states[b.entity]?.state!=="on"||!E,R.textContent=`${v(b)}: zostało ${Xb(E)}`,C.style.width=`${B?Math.min(100,E/B*100):0}%`};return{tick:L,draw(){let D=_?.states[b.entity],E=D?.state==="on",B=D?.attributes?.brightness;k.textContent=v(b),P.classList.toggle("on",E),P.disabled=T(D),N.textContent=T(D)?"niedostępne":E?B?`${Math.round(B/2.55)}%`:"wł.":"wył.",L()}}},slider(b){let P=a("div",`tile slider${b.wide?" wide":""}`,p),k=a("i","",P),N=a("span","name",P),U=a("span","value",P),C=a("input","",P,{type:"range",min:0,max:100,step:1}),R=a("button","power",P,{type:"button"});ts(b,R),C.setAttribute("aria-label",v(b)),R.setAttribute("aria-label",`${v(b)}: włącz lub wyłącz`);let L=0,D=B=>{k.style.width=`${B}%`,U.textContent=B?`${B}%`:"wył.",P.classList.toggle("on",B>0)};C.oninput=()=>{L=Date.now()+6e4,D(+C.value)},C.onchange=()=>{L=Date.now()+1500;let B=+C.value;n("light",B?"turn_on":"turn_off",{entity_id:b.entity,...B&&{brightness_pct:B}})},w(R,b.entity,()=>{L=0,t(b.entity)});let E=()=>{let B=_?.states[b.entity];if(N.textContent=v(b),C.disabled=R.disabled=T(B),T(B)){k.style.width=0,U.textContent="niedostępne";return}if(Date.now()<L)return;let q=B.state==="on"?Math.max(1,Math.round((B.attributes?.brightness??255)/2.55)):0;C.value=q,D(q)};return{draw:E,tick:E}},thermostat(b){let P=a("div","tile wide thermostat",p);ts(b,P);let k=a("button","name",P,{type:"button"}),N=a("span","",k),U=a("small","",k),[C,R,L]=[a("button","step",P,{type:"button",textContent:"−"}),a("span","target",P),a("button","step",P,{type:"button",textContent:"+"})];C.setAttribute("aria-label","Zmniejsz temperaturę"),L.setAttribute("aria-label","Zwiększ temperaturę"),w(k,b.entity,()=>e(b.entity));let D=null,E=null,B=0,q=Y=>{let z=_?.states[b.entity]?.attributes||{},$=z.target_temp_step||.5,V=D??z.temperature;V!=null&&(D=+Math.min(z.max_temp??99,Math.max(z.min_temp??0,V+Y*$)).toFixed(2),B=1/0,F(),clearTimeout(E),E=setTimeout(()=>{E=null,B=Date.now()+3e3,n("climate","set_temperature",{entity_id:b.entity,temperature:D})},Bb))};C.onclick=()=>q(-1),L.onclick=()=>q(1);let F=()=>{let Y=_?.states[b.entity],z=Y?.attributes||{};D!==null&&(Date.now()>B||B!==1/0&&z.temperature===D)&&(D=null),N.textContent=b.modes?"Temperatura":v(b),C.disabled=L.disabled=T(Y)||(z.temperature??null)===null,U.textContent=T(Y)?"niedostępne":`teraz ${ng(z.current_temperature)} °C, ${Y.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[z.hvac_action]||(Y.state==="heat"?"nie grzeje":"czeka")}`,R.textContent=`${ng(D??z.temperature)} °C`};return{draw:F,tick:F}},modes(b){let P=M.thermostat(b),k=[["hvac_modes","",kb,"set_hvac_mode","hvac_mode"],["preset_modes","Program",Hb,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",Gb,"set_fan_mode","fan_mode"]].map(([U,C,R,L,D])=>({row:x(U,C),key:U,names:R,service:L,field:D})),N=()=>{P.draw();let U=_?.states[b.entity],C=U?.attributes||{};for(let{row:R,key:L,names:D,service:E,field:B}of k)R.set((C[L]||[]).map(q=>({value:q,name:D[q]||q})),B==="hvac_mode"?U?.state:C[B],q=>n("climate",E,{entity_id:b.entity,[B]:q}),T(U))};return{draw:N,tick:N}},cover(b){let P=a("div","tile slider wide cover",p),k=a("i","",P),N=a("span","name",P,{textContent:"Otwarcie"}),U=a("span","value",P),C=a("input","",P,{type:"range",min:0,max:100,step:5});C.setAttribute("aria-label",`${v(b)}: otwarcie`);let R=a("div","row wide",p),L=0,D=(F,Y)=>n("cover",F,{entity_id:b.entity,...Y}),E=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([F,Y])=>a("button","option",R,{type:"button",textContent:F,onclick:()=>{L=0,D(Y)}})),B=F=>{k.style.width=`${F}%`,U.textContent=F?`${F}%`:"zamknięta"};C.oninput=()=>{L=Date.now()+6e4,B(+C.value)},C.onchange=()=>{L=Date.now()+2e3,D("set_cover_position",{position:+C.value})};let q=()=>{let F=_?.states[b.entity];if(C.disabled=T(F),E.forEach(z=>{z.disabled=T(F)}),N.textContent=tu(F)||"Otwarcie",T(F)){k.style.width=0,U.textContent="niedostępna";return}if(Date.now()<L)return;let Y=F.attributes?.current_position??(F.state==="closed"?0:100);C.value=Y,B(Y)};return{draw:q,tick:q}},gate(b){let P=a("button","confirm wide",p,{type:"button"}),k=a("i","",P),N=a("span","",P),U=a("button","option wide",p,{type:"button",textContent:"Stop"}),C=!b.entity.startsWith("cover."),R=null,L=0,D=()=>{let F=_?.states[b.entity];R=null,P.classList.remove("go"),!T(F)&&(C?n("homeassistant","turn_on",{entity_id:b.entity}):n("cover",F.state==="closed"?"open_cover":"close_cover",{entity_id:b.entity}),L=Date.now()+2500,q())},E=()=>{clearTimeout(R),R=null,P.classList.remove("go")},B=()=>{P.disabled||R||(P.classList.add("go"),R=setTimeout(D,ig))};P.addEventListener("pointerdown",B),P.addEventListener("contextmenu",F=>F.preventDefault()),P.addEventListener("keydown",F=>{(F.key===" "||F.key==="Enter")&&(F.preventDefault(),F.repeat||B())});for(let F of["pointerup","pointerleave","pointercancel","keyup","blur"])P.addEventListener(F,E);U.onclick=()=>n("cover","stop_cover",{entity_id:b.entity});let q=()=>{let F=_?.states[b.entity],Y=tu(F);U.hidden=C||!Y,P.disabled=T(F)||!!Y||Date.now()<L,N.textContent=T(F)?"Niedostępna":Y?Y[0].toUpperCase()+Y.slice(1):Date.now()<L?"Wysłano":`Przytrzymaj, aby ${C||F.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:q,tick:q,stop:E}},ventilation(b){let P=E=>_?.states[E],k=E=>P(E)?.state==="on",N=(E,B=1)=>{let q=P(E);return T(q)?"–":`${Number.isFinite(+q.state)?(+q.state).toFixed(B).replace(".",","):q.state} ${q.attributes?.unit_of_measurement??""}`.trim()},U=a("div","row wide vent",p),C=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([E])=>b[E]).map(([E,B,q])=>{let F=a("button","option",U,{type:"button"}),Y=a("span","mark",F),z=a("span","",F),$;return w(F,b[E],()=>t(b[E])),()=>{let V=k(b[E]),J=E==="winter";F.disabled=T(P(b[E])),F.classList.toggle("on",V||J),F.classList.toggle("off",E==="power"&&!V);let st=J&&!V?"mdi:weather-sunny":q;st!==$&&($=st,Y.replaceChildren(),ts({icon:st},Y)),z.textContent=J&&!V?"Lato":B}}),R=a("div","flow wide",p);R.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let L=(E,B)=>{R.querySelector(`[data-k=${E}]`).textContent=B},D=x("vent","");return{draw(){C.forEach(E=>E());for(let E of["outdoor","extract","supply","exhaust"])L(E,N(b[E]));for(let E of["supply","extract"])L(`${E}_flow`,`${N(b[`${E}_flow`],0)}${b[`${E}_speed`]?` · ${N(b[`${E}_speed`],0)}`:""}`);L("consumption",T(P(b.consumption))?"":`pobiera ${N(b.consumption,0)}`),L("recovered",`odzysk ${N(b.recovered,0)}`),L("efficiency",`sprawność ${N(b.efficiency)}`);for(let E of["bypass_open","frost"]){let B=P(b[E])?.state;R.querySelector(`[data-f=${E}]`).classList.toggle("lit",B==="on"||B==="1")}R.classList.toggle("run",b.running?k(b.running):k(b.power)),D.set((b.modes||[]).map(E=>typeof E=="string"?{value:E,name:E}:{value:E.option,name:E.name||E.option,icon:E.icon}),P(b.mode)?.state,E=>n("select","select_option",{entity_id:b.mode,option:E}),T(P(b.mode)))}}}},Z=()=>{l.hidden||m.forEach(b=>b.draw())};return{open(b){A(),d=b,p.replaceChildren(),u.textContent=b.title||"Akwarium",m=(b.entities||[]).map(No).flatMap(P=>M[Vb(P)](P)),l.hidden=!1,c.scrollTop=0,y=Date.now(),Z(),g=setInterval(()=>{m.forEach(P=>P.tick?.()),d.auto_close&&Date.now()-y>d.auto_close*1e3&&A()},1e3)},update(b){_=b,Z()},hide:A,height:()=>l.hidden?0:c.offsetHeight+14}}var sg=`
  .popup{--a:var(--dom-accent-rgb,138,180,248);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(5,5,6,.6);padding:14px;box-sizing:border-box;z-index:2}
  .popup [hidden],.popup[hidden]{display:none}
  .popup .sheet{width:min(460px,100%);max-height:100%;overflow:auto;box-sizing:border-box;background:var(--dom-bg,#0c111b);border:1px solid rgba(var(--a),.25);border-radius:16px;padding:14px;color:var(--dom-text,#f4f7ff);font:500 15px Manrope,system-ui,sans-serif}
  .popup header{display:flex;align-items:center;justify-content:space-between;padding:0 0 10px 4px;font-size:21px}
  .popup button{font:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
  .popup button:disabled{opacity:.45;cursor:default}
  .popup .close{width:44px;height:44px;color:rgb(var(--a));background:none;border:1px solid rgba(var(--a),.45);border-radius:12px}
  .popup .list{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:dense;gap:8px}
  .popup .wide,.popup .chip{grid-column:1/-1}
  .popup .chip{justify-self:start;display:flex;align-items:center;gap:7px;min-height:36px;padding:5px 14px;background:none;border:1px solid rgba(var(--a),.25);border-radius:18px}
  .popup .tile{position:relative;overflow:hidden;display:flex;align-items:center;gap:9px;min-width:0;min-height:56px;padding:8px 12px;box-sizing:border-box;text-align:left;background:linear-gradient(180deg,#161c28,#0f1420);border:1px solid rgba(var(--a),.16);border-radius:12px}
  .popup .tile.on{border-color:rgba(var(--a),.6)}.popup .tile.on:not(.slider){background:rgba(var(--a),.16)}
  .popup .icon{flex:none;color:rgba(var(--a),.6);--mdc-icon-size:22px}.popup .on .icon,.popup .chip .icon{color:rgb(var(--a))}
  .popup .name{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis}.popup .value{opacity:.75;font-size:14px;white-space:nowrap}
  .popup .graph{display:block}.popup .top{display:flex;gap:10px}.popup svg{display:block;width:100%;height:70px;margin-top:6px}
  .popup .line{fill:none;stroke:#e2e5ec;stroke-width:2;vector-effect:non-scaling-stroke}.popup .fill{fill:rgba(var(--a),.16)}
  .popup .timer{position:relative;overflow:hidden;padding:9px 12px;font-size:14px;border:1px solid rgba(var(--a),.3);border-radius:12px}.popup .timer span{position:relative}
  .popup .timer i,.popup .slider i{position:absolute;left:0;top:0;bottom:0;background:rgba(var(--a),.3)}
  .popup .slider{padding-right:56px}.popup .slider .name,.popup .slider .value{position:relative;pointer-events:none}
  .popup .slider input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;cursor:pointer;touch-action:pan-y}.popup .slider input:focus-visible+.power{outline:2px solid rgb(var(--a))}
  .popup .power{position:absolute;right:0;top:0;bottom:0;width:48px;padding:0;background:rgba(12,17,27,.55);border:0;border-left:1px solid rgba(var(--a),.16)}
  .popup .thermostat .name{padding:0;background:none;border:0;text-align:left}.popup small{display:block;opacity:.65;font-size:13px}
  .popup .step{flex:none;width:44px;height:44px;font-size:22px;line-height:1;background:rgba(var(--a),.12);border:1px solid rgba(var(--a),.3);border-radius:12px}.popup .target{min-width:66px;text-align:center;font-size:17px}
  .popup.dock{align-items:flex-end;background:none;pointer-events:none;padding:0 10px 10px}.popup.dock .sheet{pointer-events:auto;width:min(430px,100%);max-height:62%;box-shadow:0 6px 24px rgba(0,0,0,.5)}
  @container (min-width:700px){.popup.dock{padding-right:290px}.popup.dock .sheet{max-height:100%}}
  .popup .row{display:flex;flex-wrap:wrap;gap:8px}.popup .choice>small{margin:2px 4px 6px}
  .popup .option{flex:1 1 68px;min-height:46px;padding:4px 6px;font-size:14px;line-height:1.15;background:#161f2f;border:1px solid rgba(var(--a),.2);border-radius:12px}.popup .option.wide{width:100%}
  .popup .option.on{background:rgba(var(--a),.24);border-color:rgb(var(--a));font-weight:650}.popup .option:active{background:#29405f}
  .popup .vent .option{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:66px;flex-basis:64px;font-size:13px}.popup .vent .row{flex-wrap:nowrap}.popup .vent{gap:6px}
  .popup .vent .on{background:rgba(255,165,60,.15);border-color:rgba(255,165,60,.75)}.popup .vent .on .icon{color:#ffa53c}.popup .vent .off .icon{color:#ff5a4d}
  .popup .hvac_modes .on{background:rgba(255,173,92,.2);border-color:#ffad5c}
  .popup .cover.slider{padding-right:12px}
  .popup .confirm{position:relative;overflow:hidden;min-height:60px;font-weight:650;background:#2a2114;border:1px solid #ffad5c;border-radius:14px;touch-action:none}.popup .confirm span{position:relative}
  .popup .confirm i{position:absolute;inset:0;background:#a8641b;transform:scaleX(0);transform-origin:left}.popup .confirm.go i{transform:scaleX(1);transition:transform ${ig}ms linear}
  .popup .flow svg{height:auto;margin:4px 0}.popup .flow .unit{fill:#1a2436;stroke:rgba(var(--a),.35)}.popup .flow .core{fill:#0f1623;stroke:rgba(var(--a),.35)}
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var Uo=86,Oo=99,rg=Oo*.75,$b=56,og=4,ag="43,2 84,26 84,73 43,97 2,73 2,26",Zb={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},id=i=>i.entity?.split(".")[0],nd=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function jb(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var lg=(i,t)=>[...i.slice(0,og),t,...i.slice(og)],sd=(i,t)=>i.master?Ds(i,t):t[i.entity]?.state==="on",rd=i=>!xs(i)&&i.state!=="closed",Kb=i=>i?.attributes?.current_position??(rd(i)?100:0);function cg(i,t){let e=t[i.entity],n=e?.attributes||{},s=id(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||Zb[s],tone:""};if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(xs(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=rd(e),a=tu(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=Kb(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:nd(n.current_temperature),sub:l?"wył.":`cel ${nd(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":sd(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var Jb=(i,t)=>(i||[]).map(No).filter(e=>{let n=t[e.entity];return!xs(n)&&!["off","closed"].includes(n.state)});function Qb(i,t){let e=Jb(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=cg({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function tM(i,t){let e=(i.items||[]).map(No),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:xs(a)?"":a.state}}let s=a=>e.filter(c=>id(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>rd(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:nd(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=[...l,...s("switch")].filter(c=>sd(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function hg(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onOpen:a}){let c=(C,R,L)=>L.appendChild(Object.assign(document.createElement(C),{className:R})),h=c("div","hive-dim",i),u=c("nav","hive",i);u.setAttribute("aria-label","Sterowanie domem");let f={},p=null,d=null,_=null,m=[],g=null,y=0,A=t.groups||[],v=()=>(t.rooms?.[p]||[]).map(No),T=C=>({view:()=>cg(C,f),item:C,hold:()=>s(C.entity),tap:()=>{let R=id(C);["cover","climate"].includes(R)||C.hold?(_=C,r(C),Z()):["light","switch","input_boolean","script"].includes(R)?xs(f[C.entity])||e(C):s(C.entity)}}),w=C=>()=>{d=C,M(),k(!0)},x=()=>{if(!d)return[{nav:!0,view:()=>Qb(t.alerts,f),tap:w("home")}];if(d==="home"){let L=p?v():[],D=L.length?L.map(T):A.map(E=>({view:()=>tM(E,f),tap:E.popup?()=>{N(),l(E.popup)}:w(E)}));return lg(D,{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:w(null)})}let C=d.items.map(No).map(L=>({...d.hold&&{hold:!0},...L})),R=[];return d.all&&R.push(T({entity:d.all,name:"Wszystkie",all:!0})),d.off&&R.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let L=C.filter(D=>sd(D,f));L.length&&n(L)}}),lg([...R,...C.map(T)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:w("home")})},M=()=>{_&&(_=null,o())},Z=()=>m.forEach(C=>C.node.classList.toggle("sel",!!_&&C.item?.entity===_.entity)),b=()=>{let C=i.getBoundingClientRect(),R=C.width<700,L=jb(m.length),E=(L.at(-1)?.[1]??0)*rg+Oo,B=(a(!!d)||2)+16,q=C.height-12-(R?y||(d?$b:0):0),F=Math.max(.6,Math.min(1,(q-B)/E));h.hidden=!d||!R,u.style.transform=`scale(${F})`,u.style.height=`${E}px`,u.style.top=`${q-E*F}px`,m.forEach((Y,z)=>{let[$,V]=d?L[z]:[2,0];Y.node.style.left=`${$*Uo}px`,Y.node.style.top=`${V*rg}px`})},P=()=>{for(let C of m)C.draw()},k=C=>{u.replaceChildren(),m=x().map((R,L)=>{let D=c("button",`cell${R.nav?" nav":""}`,u);D.type="button",C?D.style.animationDelay=`${L*20}ms`:D.style.animation="none",D.innerHTML=`<svg viewBox="0 0 ${Uo} ${Oo}" aria-hidden="true"><polygon class="face" points="${ag}"/><g class="slats"></g><polygon class="edge" points="${ag}"/></svg><span class="in"></span>`;let E=D.querySelector(".in"),B=D.querySelector(".slats"),q;return el(D,R.tap,R.hold),{...R,node:D,draw(){let F=R.view(),Y=JSON.stringify(F);if(Y===q)return;q=Y;for(let $ of["on","heat","bad","dead"])D.classList.toggle($,F.tone===$);E.replaceChildren();let z=c("span","top",E);E.classList.toggle("short",!F.sub),F.big?c("b","",z).textContent=F.big:ts({entity:R.item?.entity,icon:F.icon},z),c("span","label",E).textContent=F.label,F.sub&&(c("small","sub",E).textContent=F.sub),B.innerHTML=F.fill>0?`<rect width="${Uo}" height="${Oo*F.fill}"/>`+Array.from({length:9},($,V)=>V*11+8).filter($=>$<Oo*F.fill).map($=>`<path d="M0 ${$}H${Uo}"/>`).join(""):""}}}),P(),Z(),b()},N=()=>{d=null,M(),k(!1)};h.onclick=N;let U=new ResizeObserver(b);return U.observe(i),k(!1),{update(C){C?.states!==g&&(g=C?.states,f=g||{},P())},show(C){C!==p&&(p=C,M(),d&&(d="home"),k(!!d))},open(C){let R=A.find(L=>L.name===C);R&&(M(),d=R,k(!0))},dock(C){y=C,C||(_=null),Z(),b()},close:N,dispose:()=>U.disconnect()}}var ug=`
  .hive{--a:var(--dom-accent-rgb,138,180,248);position:absolute;right:10px;width:${Uo*3}px;transform-origin:100% 0;pointer-events:none;z-index:1;color:#eaf0f8;font:500 12px Manrope,system-ui,sans-serif}
  .hive-dim{position:absolute;inset:0;background:rgba(5,5,6,.45);z-index:1}.hive-dim[hidden]{display:none}
  .hive .cell{position:absolute;width:${Uo}px;height:${Oo}px;padding:0;border:0;background:none;font:inherit;color:inherit;cursor:pointer;pointer-events:auto;clip-path:polygon(50% 0,100% 25%,100% 75%,50% 100%,0 75%,0 25%);animation:hive-in .24s both cubic-bezier(.2,.9,.3,1.2);-webkit-tap-highlight-color:transparent;touch-action:manipulation;user-select:none;-webkit-user-select:none}
  @keyframes hive-in{from{opacity:0;transform:scale(.4)}}@media(prefers-reduced-motion:reduce){.hive .cell{animation:none!important}}
  .hive svg{position:absolute;inset:0;width:100%;height:100%}.hive .face{fill:#131c2c;fill-opacity:.95}.hive .nav .face{fill:#1f2e48}.hive .nav.bad .face{fill:#4a1d20}
  .hive .edge{fill:none;stroke:#41597d;stroke-width:1.6}.hive .slats rect{fill:#8a5a24;opacity:.55}.hive .slats path{stroke:#3a2710;stroke-width:1.4}
  .hive .on .edge{stroke:rgb(var(--a));stroke-width:2.4}.hive .heat .edge{stroke:#ffad5c;stroke-width:2.4}.hive .bad .edge{stroke:#ff8b80;stroke-width:3}.hive .sel .edge{stroke:#fff;stroke-width:3.4}
  .hive .dead .in{opacity:.5}.hive .cell:active .face{fill:#29405f}.hive .cell:focus-visible .edge{stroke:#fff;stroke-width:3}
  /* nazwa zawsze w połowie sześciokąta, ikona lub wartość nad nią, stan pod nią; bez stanu środkuje się całość */
  .hive .in{position:absolute;left:0;top:0;width:100%;height:100%;margin:0;box-sizing:border-box;display:grid;grid-template-rows:minmax(0,1fr) auto minmax(0,1fr);justify-items:center;row-gap:3px;text-align:center;letter-spacing:0;white-space:normal}
  .hive .top{align-self:end;display:flex;line-height:1}.hive .sub{align-self:start}
  .hive .in.short{grid-template-rows:auto auto;align-content:center}
  .hive .icon{display:flex;--mdc-icon-size:23px;font-size:20px;line-height:1.2}.hive .on .icon{color:rgb(var(--a))}.hive .heat .icon{color:#ffad5c}.hive .bad .icon{color:#ff8b80}
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var eM=(i,t)=>i.normal===void 0||!xs(t[i.entity])&&t[i.entity].state!==String(i.normal),nM=(i,t)=>new RegExp("^"+t.replaceAll(".","\\.").replaceAll("*",".*")+"$").test(i),fg=(i,t,e=[])=>Object.keys(t).filter(n=>n.startsWith(i+".")&&!xs(t[n])&&!["off","closed"].includes(t[n].state)&&!e.some(s=>nM(n,s))).sort();function dg(i,t,{onOpen:e,onMore:n,onToggle:s}){let r=i.appendChild(Object.assign(document.createElement("div"),{className:"badges",hidden:!0})),o=null,l=t.map(a=>{let c=r.appendChild(Object.assign(document.createElement("button"),{type:"button",className:a.normal===void 0?"":"alert",title:a.name||""}));c.setAttribute("aria-label",a.name||a.entity),ts(a,c);let h=0,u=a.double?()=>{h?(clearTimeout(h),h=0,s(a.double)):h=setTimeout(()=>{h=0,e(a)},280)}:()=>e(a);return el(c,u,a.entity&&(()=>n(a.entity))),c.hidden=a.normal!==void 0,()=>{c.hidden=!eM(a,o)}});return{update(a){a?.states!==o&&(o=a?.states||{},l.forEach(c=>c()))},show(a){r.hidden=!a},height:()=>r.hidden?0:r.offsetHeight}}var pg=`
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;var mg=i=>Yh.filter(t=>t.kind===i).map(t=>t.id),iM={rooms:["Pomieszczenie",yi.map(i=>i.id)],doors:["Drzwi",mg("door")],windows:["Okno",mg("window")],shutters:["Roleta",$h],lamps:["Lampa",Dh],outdoor:["Światło zewnętrzne",Za]},sM=/^[a-z_]+\.[a-z0-9_]+$/,rM=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text","exclude"];function gg(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(iM))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function xg(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")sM.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))rM.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var _g=(i,t)=>i.filter(({entity:e})=>!t[e]);function yg(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(h,u,f,p="")=>f.appendChild(Object.assign(document.createElement(h),{className:u,textContent:p})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=h=>{h.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(h,u){let f=JSON.stringify([h,u]),p=h.length+u.length;if(f===c)return;c=f,t.hidden=!p,t.textContent=`⚠ Nieznane: ${p}`,p||a();let d=(_,m,g)=>{if(g.length){n("h4","",o,_),n("small","",o,m);for(let[y,A]of g){let v=n("div","problem",o);n("b","",v,y),n("small","",v,A)}}};o.replaceChildren(),d("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",u.map(_=>[_.entity,_.where])),d("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",h.map(_=>[`${_.kind}: ${_.id}`,_.entity||"bez encji"]))}}}var vg=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var bg=[255,253,250],Mg=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),oM={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},aM=["pasek_pd","pasek_salon","pasek_rtv"],od=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=gg(t);this._config=e.config,this._unknown=e.unknown,this._used=xg(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._hive?.dispose(),this._hive=this._dock=this._badges=null,this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${sg}${vg}${ug}${pg}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,h)=>this._hass?.callService(a,c,h),onHistory:(a,c,h)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:h.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=hg(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onOpen:a=>(this._badges?.show(a),this._badges?.height()||0)}),t.menu.badges?.length&&(this._badges=dg(s,t.menu.badges,{onOpen:a=>this._openBadge(a),onMore:a=>this._moreInfo(a),onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a})})),this._dock=ed(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=ed(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Za.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(oM[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=yg(e.querySelector("ha-card"),l);try{this._scene=A0(e.querySelector(".view"),{wallHeight:Math.max(Ph,t.wall_height??Ph),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let h=this._config;if(a==="surface"){if(Uh.includes(c))return;a="room"}if(a==="aquarium"&&h.aquarium){this._popup.open(h.aquarium);return}if(a==="lamp"&&h.lamps?.[c]?.master){this._toggle(h.lamps[c]);return}let u={room:h.rooms?.[c]?.light,door:h.doors?.[c]?.entity,window:h.windows?.[c]?.entity??h.shutters?.[Zn.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:h.shutters?.[c]?.entity,lamp:Mg(h,c),outdoor:h.outdoor?.[c]?.entity,tv:h.tv?.entity}[a];u&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:u}):this._moreInfo(u))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?Q0(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(Em.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await T0(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=Pm(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_openBadge(t){t.open?this._openPopup(t.open):t.group?this._hive.open(t.group):t.list?this._popup.open({title:t.name,entities:fg(t.list,this._hass?.states||{},t.exclude)}):t.navigate?this._navigate(t.navigate):this._moreInfo(t.entity)}_toggle(t){this._hass?.callService("homeassistant",Ds(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||yi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&Ds(n,e)?s(n):void 0,30);for(let r of aM)this._watch(r,!this._outside&&Ds(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=eg(e,o=>{r.leds=o&&tg(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",Ds(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[Mg(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?P0(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??bg;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?m0(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:l0(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._badges,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?_g(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(h=>[h.entity,h.master,h.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,h)=>c===this._last[h]))return;this._last=s;for(let[c,{light:h,color:u}]of Object.entries(t.rooms||{})){let f=e[h];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??u??bg,(f?.attributes?.brightness??255)/255)}for(let c of Dh)(!this._live[c]?.leds||!Ds(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(Xm(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=Za.map(c=>{let h=e[t.outdoor?.[c]?.entity],u=Ds(t.outdoor?.[c],e);return c==="led_front"?(!u||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,u,h?.attributes?.rgb_color??void 0,(h?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",u),u});this._season=I0(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(L0(t.night,e,a.some(Boolean))),this._showView();for(let c of Yh){let h=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,R0(c,h,e[h?.entity]))}for(let c of $h)this._scene.set(`roleta:${c}`,C0(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",od),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

@noble/ciphers/utils.js:
  (*! noble-ciphers - MIT License (c) 2023 Paul Miller (paulmillr.com) *)
*/
