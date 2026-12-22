(()=>{var Zs={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},np=0,Wu=1,ip=2;var br=1,sp=2,Eo=3,Ks=0,Yn=1,we=2,Mr=0,To=1,hs=2,Xu=3,qu=4,Rc=5;var Sr=100,rp=101,op=102,ap=103,lp=104,Cc=200,Pc=201,cp=202,hp=203,Yu=204,$u=205,up=206,fp=207,dp=208,pp=209,mp=210,gp=211,xp=212,Ic=213,Lc=214,$l=0,Zl=1,jl=2,so=3,Kl=4,Jl=5,Ql=6,tc=7,Zu=0,_p=1,yp=2,us=0,ju=1,Ku=2,Ju=3,Qu=4,tf=5,ef=6,nf=7;var sf=300,Ps=301,Js=302,Na=303,Ua=304,An=1e3,rs=1001,ec=1002,bn=1003,Dc=1004;var rf=1005;var Mn=1006,vp=1007;var wr=1008;var xi=1009,of=1010,af=1011,Ao=1012,Nc=1013,$i=1014,hi=1015,Zi=1016,Uc=1017,Oc=1018,Er=1020,lf=35902,cf=35899,hf=1021,uf=1022,ji=1023,ls=1026,fs=1027,Fc=1028,Bc=1029,Qs=1030,zc=1031;var kc=1033,Oa=33776,Fa=33777,Ba=33778,za=33779,Hc=35840,Gc=35841,Vc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,$c=37488,Zc=37489,ka=37490,jc=37491,Kc=37808,Jc=37809,Qc=37810,th=37811,eh=37812,nh=37813,ih=37814,sh=37815,rh=37816,oh=37817,ah=37818,lh=37819,ch=37820,hh=37821,uh=36492,fh=36494,dh=36495,ph=36283,mh=36284,Ha=36285,gh=36286;var sa=2300,nc=2301,Xl=2302,Iu=2303,Lu=2400,Du=2401,Nu=2402;var bp=3200;var xh=0,Mp=1,Is="",fe="srgb",ra="srgb-linear",oa="linear",en="srgb";var ql=7680;var Sp=519,wp=512,Ep=513,Tp=514,ff=515,Ap=516,Rp=517,df=518,pf=519,mf=35044;var gf="300 es",Ni=2e3,ro=2001;function Tg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ag={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ag.Float16Array=Float16Array);function Rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function oo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cp(){let i=oo("canvas");return i.style.display="block",i}var ld={},ao=null;function aa(...i){let t="THREE."+i.shift();ao?ao("log",t,...i):console.log(t,...i)}function Pp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ae(...i){i=Pp(i);let t="THREE."+i.shift();if(ao)ao("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Te(...i){i=Pp(i);let t="THREE."+i.shift();if(ao)ao("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function os(...i){let t=i.join(" ");t in ld||(ld[t]=!0,Ae(...i))}function Ip(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Lp={[$l]:$l,[jl]:Ql,[Kl]:Kl,[so]:Jl,[Zl]:Zl,[Ql]:jl,[tc]:tc,[Jl]:so},Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],cd=1234567,ta=Math.PI/180,lo=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Jn[i&255]+Jn[i>>8&255]+Jn[i>>16&255]+Jn[i>>24&255]+"-"+Jn[t&255]+Jn[t>>8&255]+"-"+Jn[t>>16&15|64]+Jn[t>>24&255]+"-"+Jn[e&63|128]+Jn[e>>8&255]+"-"+Jn[e>>16&255]+Jn[e>>24&255]+Jn[n&255]+Jn[n>>8&255]+Jn[n>>16&255]+Jn[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function xf(i,t){return(i%t+t)%t}function Cg(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function Pg(i,t,e){return i!==t?(e-i)/(t-i):0}function ea(i,t,e){return(1-e)*i+e*t}function Ig(i,t,e,n){return ea(i,t,1-Math.exp(-e*n))}function Lg(i,t=1){return t-Math.abs(xf(i,t*2)-t)}function Dg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Ng(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Ug(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Og(i,t){return i+Math.random()*(t-i)}function Fg(i){return i*(.5-Math.random())}function Bg(i){i!==void 0&&(cd=i);let t=cd+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function zg(i){return i*ta}function kg(i){return i*lo}function Hg(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Gg(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ga(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vg(i,t,e,n,s){let r=Math.cos,o=Math.sin,l=r(e/2),a=o(e/2),c=r((t+n)/2),h=o((t+n)/2),u=r((t-n)/2),f=o((t-n)/2),p=r((n-t)/2),d=o((n-t)/2);switch(s){case"XYX":i.set(l*h,a*u,a*f,l*c);break;case"YZY":i.set(a*f,l*h,a*u,l*c);break;case"ZXZ":i.set(a*u,a*f,l*h,l*c);break;case"XZX":i.set(l*h,a*d,a*p,l*c);break;case"YXY":i.set(a*p,l*h,a*d,l*c);break;case"ZYZ":i.set(a*d,a*p,l*h,l*c);break;default:Ae("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _f(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function yf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ln={DEG2RAD:ta,RAD2DEG:lo,generateUUID:Ls,clamp:Le,euclideanModulo:xf,mapLinear:Cg,inverseLerp:Pg,lerp:ea,damp:Ig,pingpong:Lg,smoothstep:Dg,smootherstep:Ng,randInt:Ug,randFloat:Og,randFloatSpread:Fg,seededRandom:Bg,degToRad:zg,radToDeg:kg,isPowerOfTwo:Hg,ceilPowerOfTwo:Gg,floorPowerOfTwo:Ga,setQuaternionFromProperEuler:Vg,normalize:yf,denormalize:_f},Dt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},li=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],y=r[o+3];if(u!==y||a!==f||c!==p||h!==d){let m=a*f+c*p+h*d+u*y;m<0&&(f=-f,p=-p,d=-d,y=-y,m=-m);let g=1-l;if(m<.9995){let _=Math.acos(m),R=Math.sin(_);g=Math.sin(g*_)/R,l=Math.sin(l*_)/R,a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+y*l}else{a=a*g+f*l,c=c*g+p*l,h=h*g+d*l,u=u*g+y*l;let _=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=_,c*=_,h*=_,u*=_}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return t[e]=l*d+h*u+a*p-c*f,t[e+1]=a*d+h*f+c*u-l*p,t[e+2]=c*d+h*p+l*f-a*u,t[e+3]=h*d-l*u-a*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),f=a(n/2),p=a(s/2),d=a(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Ae("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],f=n+l+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let a=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);a=Math.sin(a*c)/h,e=Math.sin(e*c)/h,this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this._onChangeCallback()}else this._x=this._x*a+n*e,this._y=this._y*a+s*e,this._z=this._z*a+r*e,this._w=this._w*a+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ot=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return iu.copy(this).projectOnVector(t),this.sub(iu)}reflect(t){return this.sub(iu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},iu=new ot,hd=new li,Ue=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,l,a,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],y=s[0],m=s[3],g=s[6],_=s[1],R=s[4],v=s[7],A=s[2],E=s[5],x=s[8];return r[0]=o*y+l*_+a*A,r[3]=o*m+l*R+a*E,r[6]=o*g+l*v+a*x,r[1]=c*y+h*_+u*A,r[4]=c*m+h*R+u*E,r[7]=c*g+h*v+u*x,r[2]=f*y+p*_+d*A,r[5]=f*m+p*R+d*E,r[8]=f*g+p*v+d*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,f=l*a-h*r,p=c*r-o*a,d=e*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/d;return t[0]=u*y,t[1]=(s*c-h*n)*y,t[2]=(l*n-s*o)*y,t[3]=f*y,t[4]=(h*e-s*a)*y,t[5]=(s*r-l*e)*y,t[6]=p*y,t[7]=(n*a-c*e)*y,t[8]=(o*e-n*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return os("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(su.makeScale(t,e)),this}rotate(t){return os("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(su.makeRotation(-t)),this}translate(t,e){return os("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(su.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},su=new Ue,ud=new Ue().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fd=new Ue().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Wg(){let i={enabled:!0,workingColorSpace:ra,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===en&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(s.r=io(s.r),s.g=io(s.g),s.b=io(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Is?oa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ra]:{primaries:t,whitePoint:n,transfer:oa,toXYZ:ud,fromXYZ:fd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:fe},outputColorSpaceConfig:{drawingBufferColorSpace:fe}},[fe]:{primaries:t,whitePoint:n,transfer:en,toXYZ:ud,fromXYZ:fd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:fe}}}),i}var Xe=Wg();function ws(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function io(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,ic=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=oo("canvas")),Or.width=t.width,Or.height=t.height;let s=Or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=oo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ws(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ws(e[n]/255)*255):e[n]=ws(e[n]);return{data:e,width:t.width,height:t.height}}else return Ae("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Xg=0,co=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Ls(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(ru(s[o].image)):r.push(ru(s[o]))}else r=ru(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ru(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ae("Texture: Unable to serialize Texture."),{})}var qg=0,ou=new ot,ei=class i extends Xi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=rs,s=rs,r=Mn,o=wr,l=ji,a=xi,c=i.DEFAULT_ANISOTROPY,h=Is){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Ls(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Dt(0,0),this.repeat=new Dt(1,1),this.center=new Dt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ue,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ou).x}get height(){return this.source.getSize(ou).y}get depth(){return this.source.getSize(ou).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ae(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case An:t.x=t.x-Math.floor(t.x);break;case rs:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case An:t.y=t.y-Math.floor(t.y);break;case rs:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ei.DEFAULT_IMAGE=null;ei.DEFAULT_MAPPING=sf;ei.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],f=a[1],p=a[5],d=a[9],y=a[2],m=a[6],g=a[10];if(Math.abs(h-f)<.01&&Math.abs(u-y)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+y)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let R=(c+1)/2,v=(p+1)/2,A=(g+1)/2,E=(h+f)/4,x=(u+y)/4,M=(d+m)/4;return R>v&&R>A?R<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(R),s=E/n,r=x/n):v>A?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=M/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=x/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-d)*(m-d)+(u-y)*(u-y)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(u-y)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this.w=Le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this.w=Le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},sc=class extends Xi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ei({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],a=l.images?l.images[0]:l.image;a.width=t,a.height=e,a.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=a.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new co(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ei=class extends sc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},la=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var rc=class extends ei{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=bn,this.minFilter=bn,this.wrapR=rs,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Oe=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,l,a,c,h,u,f,p,d,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,y,m)}set(t,e,n,s,r,o,l,a,c,h,u,f,p,d,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=l,g[13]=a,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Fr.setFromMatrixColumn(t,0).length(),r=1/Fr.setFromMatrixColumn(t,1).length(),o=1/Fr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=o*h,p=o*u,d=l*h,y=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=p+d*c,e[5]=f-y*c,e[9]=-l*a,e[2]=y-f*c,e[6]=d+p*c,e[10]=o*a}else if(t.order==="YXZ"){let f=a*h,p=a*u,d=c*h,y=c*u;e[0]=f+y*l,e[4]=d*l-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=p*l-d,e[6]=y+f*l,e[10]=o*a}else if(t.order==="ZXY"){let f=a*h,p=a*u,d=c*h,y=c*u;e[0]=f-y*l,e[4]=-o*u,e[8]=d+p*l,e[1]=p+d*l,e[5]=o*h,e[9]=y-f*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let f=o*h,p=o*u,d=l*h,y=l*u;e[0]=a*h,e[4]=d*c-p,e[8]=f*c+y,e[1]=a*u,e[5]=y*c+f,e[9]=p*c-d,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let f=o*a,p=o*c,d=l*a,y=l*c;e[0]=a*h,e[4]=y-f*u,e[8]=d*u+p,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+d,e[10]=f-y*u}else if(t.order==="XZY"){let f=o*a,p=o*c,d=l*a,y=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=f*u+y,e[5]=o*h,e[9]=p*u-d,e[2]=d*u-p,e[6]=l*h,e[10]=y*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yg,t,$g)}lookAt(t,e,n){let s=this.elements;return Si.subVectors(t,e),Si.lengthSq()===0&&(Si.z=1),Si.normalize(),Bs.crossVectors(n,Si),Bs.lengthSq()===0&&(Math.abs(n.z)===1?Si.x+=1e-4:Si.z+=1e-4,Si.normalize(),Bs.crossVectors(n,Si)),Bs.normalize(),cl.crossVectors(Si,Bs),s[0]=Bs.x,s[4]=cl.x,s[8]=Si.x,s[1]=Bs.y,s[5]=cl.y,s[9]=Si.y,s[2]=Bs.z,s[6]=cl.z,s[10]=Si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],y=n[6],m=n[10],g=n[14],_=n[3],R=n[7],v=n[11],A=n[15],E=s[0],x=s[4],M=s[8],Q=s[12],b=s[1],L=s[5],G=s[9],F=s[13],z=s[2],C=s[6],P=s[10],N=s[14],O=s[3],T=s[7],k=s[11],Z=s[15];return r[0]=o*E+l*b+a*z+c*O,r[4]=o*x+l*L+a*C+c*T,r[8]=o*M+l*G+a*P+c*k,r[12]=o*Q+l*F+a*N+c*Z,r[1]=h*E+u*b+f*z+p*O,r[5]=h*x+u*L+f*C+p*T,r[9]=h*M+u*G+f*P+p*k,r[13]=h*Q+u*F+f*N+p*Z,r[2]=d*E+y*b+m*z+g*O,r[6]=d*x+y*L+m*C+g*T,r[10]=d*M+y*G+m*P+g*k,r[14]=d*Q+y*F+m*N+g*Z,r[3]=_*E+R*b+v*z+A*O,r[7]=_*x+R*L+v*C+A*T,r[11]=_*M+R*G+v*P+A*k,r[15]=_*Q+R*F+v*N+A*Z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],d=t[3],y=t[7],m=t[11],g=t[15],_=a*p-c*f,R=l*p-c*u,v=l*f-a*u,A=o*p-c*h,E=o*f-a*h,x=o*u-l*h;return e*(y*_-m*R+g*v)-n*(d*_-m*A+g*E)+s*(d*R-y*A+g*x)-r*(d*v-y*E+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],a=t[2],c=t[6],h=t[10];return e*(o*h-l*c)-n*(r*h-l*a)+s*(r*c-o*a)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],d=t[12],y=t[13],m=t[14],g=t[15],_=e*l-n*o,R=e*a-s*o,v=e*c-r*o,A=n*a-s*l,E=n*c-r*l,x=s*c-r*a,M=h*y-u*d,Q=h*m-f*d,b=h*g-p*d,L=u*m-f*y,G=u*g-p*y,F=f*g-p*m,z=_*F-R*G+v*L+A*b-E*Q+x*M;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/z;return t[0]=(l*F-a*G+c*L)*C,t[1]=(s*G-n*F-r*L)*C,t[2]=(y*x-m*E+g*A)*C,t[3]=(f*E-u*x-p*A)*C,t[4]=(a*b-o*F-c*Q)*C,t[5]=(e*F-s*b+r*Q)*C,t[6]=(m*v-d*x-g*R)*C,t[7]=(h*x-f*v+p*R)*C,t[8]=(o*G-l*b+c*M)*C,t[9]=(n*b-e*G-r*M)*C,t[10]=(d*E-y*v+g*_)*C,t[11]=(u*v-h*E-p*_)*C,t[12]=(l*Q-o*L-a*M)*C,t[13]=(e*L-n*Q+s*M)*C,t[14]=(y*R-d*A-m*_)*C,t[15]=(h*A-u*R+f*_)*C,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,f=r*c,p=r*h,d=r*u,y=o*h,m=o*u,g=l*u,_=a*c,R=a*h,v=a*u,A=n.x,E=n.y,x=n.z;return s[0]=(1-(y+g))*A,s[1]=(p+v)*A,s[2]=(d-R)*A,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+g))*E,s[6]=(m+_)*E,s[7]=0,s[8]=(d+R)*x,s[9]=(m-_)*x,s[10]=(1-(f+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Fr.set(s[0],s[1],s[2]).length(),l=Fr.set(s[4],s[5],s[6]).length(),a=Fr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hi.copy(this);let c=1/o,h=1/l,u=1/a;return Hi.elements[0]*=c,Hi.elements[1]*=c,Hi.elements[2]*=c,Hi.elements[4]*=h,Hi.elements[5]*=h,Hi.elements[6]*=h,Hi.elements[8]*=u,Hi.elements[9]*=u,Hi.elements[10]*=u,e.setFromRotationMatrix(Hi),n.x=o,n.y=l,n.z=a,this}makePerspective(t,e,n,s,r,o,l=Ni,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),p=(n+s)/(n-s),d,y;if(a)d=r/(o-r),y=o*r/(o-r);else if(l===Ni)d=-(o+r)/(o-r),y=-2*o*r/(o-r);else if(l===ro)d=-o/(o-r),y=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Ni,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),p=-(n+s)/(n-s),d,y;if(a)d=1/(o-r),y=o/(o-r);else if(l===Ni)d=-2/(o-r),y=-(o+r)/(o-r);else if(l===ro)d=-1/(o-r),y=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fr=new ot,Hi=new Oe,Yg=new ot(0,0,0),$g=new ot(1,1,1),Bs=new ot,cl=new ot,Si=new ot,dd=new Oe,pd=new li,qi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-Le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Ae("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return dd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pd.setFromEuler(this),this.setFromQuaternion(pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qi.DEFAULT_ORDER="XYZ";var ho=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Zg=0,md=new ot,Br=new li,ys=new Oe,hl=new ot,Vo=new ot,jg=new ot,Kg=new li,gd=new ot(1,0,0),xd=new ot(0,1,0),_d=new ot(0,0,1),yd={type:"added"},Jg={type:"removed"},zr={type:"childadded",child:null},au={type:"childremoved",child:null},lu=!0,cu=!0,Rn=class i extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zg++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new ot,e=new qi,n=new li,s=new ot(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new Ue}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=lu,this.matrixWorldAutoUpdate=cu,this.matrixWorldNeedsUpdate=!1,this.layers=new ho,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.multiply(Br),this}rotateOnWorldAxis(t,e){return Br.setFromAxisAngle(t,e),this.quaternion.premultiply(Br),this}rotateX(t){return this.rotateOnAxis(gd,t)}rotateY(t){return this.rotateOnAxis(xd,t)}rotateZ(t){return this.rotateOnAxis(_d,t)}translateOnAxis(t,e){return md.copy(t).applyQuaternion(this.quaternion),this.position.add(md.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(gd,t)}translateY(t){return this.translateOnAxis(xd,t)}translateZ(t){return this.translateOnAxis(_d,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ys.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hl.copy(t):hl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ys.lookAt(Vo,hl,this.up):ys.lookAt(hl,Vo,this.up),this.quaternion.setFromRotationMatrix(ys),s&&(ys.extractRotation(s.matrixWorld),Br.setFromRotationMatrix(ys),this.quaternion.premultiply(Br.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yd),zr.child=t,this.dispatchEvent(zr),zr.child=null):Te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Jg),au.child=t,this.dispatchEvent(au),au.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ys.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ys.multiply(t.parent.matrixWorld)),t.applyMatrix4(ys),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yd),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,t,jg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,Kg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),f=o(t.skeletons),p=o(t.animations),d=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return os('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){os('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),lu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return os('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){os('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),cu=t}};Rn.DEFAULT_UP=new ot(0,1,0);var Me=class extends Rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qg={type:"move"},uo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ot,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ot),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ot,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ot,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,n),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,a.eventsEnabled&&a.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Qg)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Dp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},ur={h:0,s:0,l:0};function hu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xe.workingColorSpace){if(t=xf(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=hu(o,r,t+1/3),this.g=hu(o,r,t),this.b=hu(o,r,t-1/3)}return Xe.colorSpaceToWorking(this,s),this}setStyle(t,e=fe){function n(r){r!==void 0&&parseFloat(r)<1&&Ae("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ae("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Ae("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=fe){let n=Dp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ae("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}copyLinearToSRGB(t){return this.r=io(t.r),this.g=io(t.g),this.b=io(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=fe){return Xe.workingToColorSpace(Qn.copy(this),t),Math.round(Le(Qn.r*255,0,255))*65536+Math.round(Le(Qn.g*255,0,255))*256+Math.round(Le(Qn.b*255,0,255))}getHexString(t=fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xe.workingColorSpace){Xe.workingToColorSpace(Qn.copy(this),e);let n=Qn.r,s=Qn.g,r=Qn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Xe.workingColorSpace){return Xe.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=fe){Xe.workingToColorSpace(Qn.copy(this),t);let e=Qn.r,n=Qn.g,s=Qn.b;return t!==fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(ur),Gi.s===0&&(Gi.h=ur.h),ur.s===0&&(ur.h=Gi.h);let n=ea(Gi.h,ur.h,e),s=ea(Gi.s,ur.s,e),r=ea(Gi.l,ur.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new oe;oe.NAMES=Dp;var gr=class extends Rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qi,this.environmentIntensity=1,this.environmentRotation=new qi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Vi=new ot,vs=new ot,uu=new ot,bs=new ot,kr=new ot,Hr=new ot,vd=new ot,fu=new ot,du=new ot,pu=new ot,mu=new Ke,gu=new Ke,xu=new Ke,Gs=class i{constructor(t=new ot,e=new ot,n=new ot){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Vi.subVectors(t,e),s.cross(Vi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Vi.subVectors(s,e),vs.subVectors(n,e),uu.subVectors(t,e);let o=Vi.dot(Vi),l=Vi.dot(vs),a=Vi.dot(uu),c=vs.dot(vs),h=vs.dot(uu),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*a-l*h)*f,d=(o*h-l*a)*f;return r.set(1-p-d,d,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,bs)===null?!1:bs.x>=0&&bs.y>=0&&bs.x+bs.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,bs)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,bs.x),a.addScaledVector(o,bs.y),a.addScaledVector(l,bs.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return mu.setScalar(0),gu.setScalar(0),xu.setScalar(0),mu.fromBufferAttribute(t,e),gu.fromBufferAttribute(t,n),xu.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(mu,r.x),o.addScaledVector(gu,r.y),o.addScaledVector(xu,r.z),o}static isFrontFacing(t,e,n,s){return Vi.subVectors(n,e),vs.subVectors(t,e),Vi.cross(vs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Vi.subVectors(this.c,this.b),vs.subVectors(this.a,this.b),Vi.cross(vs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;kr.subVectors(s,n),Hr.subVectors(r,n),fu.subVectors(t,n);let a=kr.dot(fu),c=Hr.dot(fu);if(a<=0&&c<=0)return e.copy(n);du.subVectors(t,s);let h=kr.dot(du),u=Hr.dot(du);if(h>=0&&u<=h)return e.copy(s);let f=a*u-h*c;if(f<=0&&a>=0&&h<=0&&a-h>0)return o=a/(a-h),e.copy(n).addScaledVector(kr,o);pu.subVectors(t,r);let p=kr.dot(pu),d=Hr.dot(pu);if(d>=0&&p<=d)return e.copy(r);let y=p*c-a*d;if(y<=0&&c>=0&&d<=0)return l=c/(c-d),e.copy(n).addScaledVector(Hr,l);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return vd.subVectors(r,s),l=(u-h)/(u-h+(p-d)),e.copy(s).addScaledVector(vd,l);let g=1/(m+y+f);return o=y*g,l=f*g,e.copy(n).addScaledVector(kr,o).addScaledVector(Hr,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ui=class{constructor(t=new ot(1/0,1/0,1/0),e=new ot(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Wi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Wi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Wi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,Wi):Wi.fromBufferAttribute(r,o),Wi.applyMatrix4(t.matrixWorld),this.expandByPoint(Wi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ul.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ul.copy(n.boundingBox)),ul.applyMatrix4(t.matrixWorld),this.union(ul)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Wi),Wi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Wo),fl.subVectors(this.max,Wo),Gr.subVectors(t.a,Wo),Vr.subVectors(t.b,Wo),Wr.subVectors(t.c,Wo),!_u(t1,Gr,Vr,Wr,fl)))return!1;zs.subVectors(Vr,Gr),ks.subVectors(Wr,Vr),fr.subVectors(Gr,Wr);let e=[0,-zs.z,zs.y,0,-ks.z,ks.y,0,-fr.z,fr.y,zs.z,0,-zs.x,ks.z,0,-ks.x,fr.z,0,-fr.x,-zs.y,zs.x,0,-ks.y,ks.x,0,-fr.y,fr.x,0];return _u(e,Gr,Vr,Wr,fl)?(dl.crossVectors(zs,ks),e=[dl.x,dl.y,dl.z],_u(e,Gr,Vr,Wr,fl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Wi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Wi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ms=[new ot,new ot,new ot,new ot,new ot,new ot,new ot,new ot],Wi=new ot,ul=new Ui,Gr=new ot,Vr=new ot,Wr=new ot,zs=new ot,ks=new ot,fr=new ot,Wo=new ot,fl=new ot,dl=new ot,dr=new ot,t1=[1,0,0,0,1,0,0,0,1];function _u(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){dr.fromArray(i,r);let l=s.x*Math.abs(dr.x)+s.y*Math.abs(dr.y)+s.z*Math.abs(dr.z),a=t.dot(dr),c=e.dot(dr),h=n.dot(dr);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Pn=new ot,pl=new Dt,e1=0,mi=class extends Xi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:e1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=mf,this.updateRanges=[],this.gpuType=hi,this.version=0,this._normalizationScale=t!==void 0?_h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)pl.fromBufferAttribute(this,e),pl.applyMatrix3(t),this.setXY(e,pl.x,pl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix3(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.array)}};var fo=class extends mi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var po=class extends mi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends mi{constructor(t,e,n){super(new Float32Array(t),e,n)}},n1=new Ui,Xo=new ot,yu=new ot,cs=class{constructor(t=new ot,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):n1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Xo.subVectors(t,this.center);let e=Xo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Xo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Xo.copy(t.center).add(yu)),this.expandByPoint(Xo.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},i1=0,Di=new Oe,vu=new Rn,Xr=new ot,wi=new Ui,qo=new Ui,is=new ot,ml=new ot,gl=new ot,Be=class i extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tg(t)?po:fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ue().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,n){return Di.makeTranslation(t,e,n),this.applyMatrix4(Di),this}scale(t,e,n){return Di.makeScale(t,e,n),this.applyMatrix4(Di),this}lookAt(t){return vu.lookAt(t),vu.updateMatrix(),this.applyMatrix4(vu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xr).negate(),this.translate(Xr.x,Xr.y,Xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new he(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ae("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ot(-1/0,-1/0,-1/0),new ot(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];wi.setFromBufferAttribute(r),this.morphTargetsRelative?(ml.addVectors(this.boundingBox.min,wi.min),gl.addVectors(this.boundingBox.max,wi.max),this.boundingBox.expandByPoint(ml),this.boundingBox.expandByPoint(gl)):(this.boundingBox.expandByPoint(wi.min),this.boundingBox.expandByPoint(wi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ot,1/0);return}if(t){let n=this.boundingSphere.center;if(wi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];qo.setFromBufferAttribute(l),this.morphTargetsRelative?(ml.addVectors(wi.min,qo.min),gl.addVectors(wi.max,qo.max),wi.expandByPoint(ml),wi.expandByPoint(gl)):(wi.expandByPoint(qo.min),wi.expandByPoint(qo.max))}wi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)is.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(is));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)is.fromBufferAttribute(l,c),a&&(Xr.fromBufferAttribute(t,c),is.add(Xr)),s=Math.max(s,n.distanceToSquared(is))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new mi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],a=[],c=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)l[Q]=new ot,a[Q]=new ot;let h=new ot,u=new ot,f=new ot,p=new Dt,d=new Dt,y=new Dt,m=new ot,g=new ot;function _(Q,b,L){c[Q]=c[b]=c[L]=1,h.fromBufferAttribute(n,Q),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,L),p.fromBufferAttribute(r,Q),d.fromBufferAttribute(r,b),y.fromBufferAttribute(r,L),u.sub(h),f.sub(h),d.sub(p),y.sub(p);let G=1/(d.x*y.y-y.x*d.y);isFinite(G)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(f,-d.y).multiplyScalar(G),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-y.x).multiplyScalar(G),l[Q].add(m),l[b].add(m),l[L].add(m),a[Q].add(g),a[b].add(g),a[L].add(g))}let R=this.groups;R.length===0&&(R=[{start:0,count:t.count}]);for(let Q=0,b=R.length;Q<b;++Q){let L=R[Q],G=L.start,F=L.count;for(let z=G,C=Math.min(t.count,G+F);z<C;z+=3)_(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let v=new ot,A=new ot,E=new ot,x=new ot;function M(Q){E.fromBufferAttribute(s,Q),x.copy(E);let b=l[Q];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),A.crossVectors(x,b);let G=A.dot(a[Q])<0?-1:1;o.setXYZW(Q,v.x,v.y,v.z,G)}for(let Q=0,b=n.count;Q<b;++Q)c[Q]&&M(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new mi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new ot,r=new ot,o=new ot,l=new ot,a=new ot,c=new ot,h=new ot,u=new ot;if(t)for(let f=0,p=t.count;f<p;f+=3){let d=t.getX(f+0),y=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,d),r.fromBufferAttribute(e,y),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,d),a.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(d,l.x,l.y,l.z),n.setXYZ(y,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)is.fromBufferAttribute(t,e),is.normalize(),t.setXYZ(e,is.x,is.y,is.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,f=new c.constructor(a.length*h),p=0,d=0;for(let y=0,m=a.length;y<m;y++){l.isInterleavedBufferAttribute?p=a[y]*l.data.stride+l.offset:p=a[y]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new mi(f,h,u)}if(this.index===null)return Ae("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ca=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=mf,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=bd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function bd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ai=new ot,mo=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?_h(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyMatrix4(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.applyNormalMatrix(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ai.fromBufferAttribute(this,e),ai.transformDirection(t),this.setXYZ(e,ai.x,ai.y,ai.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){aa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new mi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){aa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):_f(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):yf(t,this.data.array)}},bu=new ot,s1=new ot,r1=new Ue,qn=class{constructor(t=new ot(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bu.subVectors(n,e).cross(s1.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||r1.getNormalMatrix(t),s=this.coplanarPoint(bu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},o1=0,Yi=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=To,this.side=Ks,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=$u,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new oe(0,0,0),this.blendAlpha=0,this.depthFunc=so,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Sp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ql,this.stencilZFail=ql,this.stencilZPass=ql,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ae(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ae(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new qn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Dt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Dt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},go=class extends Yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qr,Yo=new ot,Yr=new ot,$r=new ot,Zr=new Dt,$o=new Dt,Np=new Oe,xl=new ot,Zo=new ot,_l=new ot,Md=new Dt,Mu=new Dt,Sd=new Dt,ha=class extends Rn{constructor(t=new go){if(super(),this.isSprite=!0,this.type="Sprite",qr===void 0){qr=new Be;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ca(e,5);qr.setIndex([0,1,2,0,2,3]),qr.setAttribute("position",new mo(n,3,0,!1)),qr.setAttribute("uv",new mo(n,2,3,!1))}this.geometry=qr,this.material=t,this.center=new Dt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Te('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yr.setFromMatrixScale(this.matrixWorld),Np.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$r.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yr.multiplyScalar(-$r.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;yl(xl.set(-.5,-.5,0),$r,o,Yr,s,r),yl(Zo.set(.5,-.5,0),$r,o,Yr,s,r),yl(_l.set(.5,.5,0),$r,o,Yr,s,r),Md.set(0,0),Mu.set(1,0),Sd.set(1,1);let l=t.ray.intersectTriangle(xl,Zo,_l,!1,Yo);if(l===null&&(yl(Zo.set(-.5,.5,0),$r,o,Yr,s,r),Mu.set(0,1),l=t.ray.intersectTriangle(xl,_l,Zo,!1,Yo),l===null))return;let a=t.ray.origin.distanceTo(Yo);a<t.near||a>t.far||e.push({distance:a,point:Yo.clone(),uv:Gs.getInterpolation(Yo,xl,Zo,_l,Md,Mu,Sd,new Dt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function yl(i,t,e,n,s,r){Zr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?($o.x=r*Zr.x-s*Zr.y,$o.y=s*Zr.x+r*Zr.y):$o.copy(Zr),i.copy(t),i.x+=$o.x,i.y+=$o.y,i.applyMatrix4(Np)}var Ss=new ot,Su=new ot,vl=new ot,bl=new ot,Es=class{constructor(t=new ot,e=new ot(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ss)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ss.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ss.copy(this.origin).addScaledVector(this.direction,e),Ss.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Su.copy(t).add(e).multiplyScalar(.5),vl.copy(e).sub(t).normalize(),bl.copy(this.origin).sub(Su);let r=t.distanceTo(e)*.5,o=-this.direction.dot(vl),l=bl.dot(this.direction),a=-bl.dot(vl),c=bl.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*a-l,f=o*l-a,d=r*h,u>=0)if(f>=-d)if(f<=d){let y=1/h;u*=y,f*=y,p=u*(u+o*f+2*l)+f*(o*u+f+2*a)+c}else f=r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f=-r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;else f<=-d?(u=Math.max(0,-(-o*r+l)),f=u>0?-r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-a),r),p=f*(f+2*a)+c):(u=Math.max(0,-(o*r+l)),f=u>0?r:Math.min(Math.max(-r,-a),r),p=-u*u+f*(f+2*a)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+l)),p=-u*u+f*(f+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Su).addScaledVector(vl,f),p}intersectSphere(t,e){if(t.radius<0)return null;Ss.subVectors(t.center,this.origin);let n=Ss.dot(this.direction),s=Ss.dot(Ss)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-f.z)*u,a=(t.max.z-f.z)*u):(l=(t.max.z-f.z)*u,a=(t.min.z-f.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ss)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,a=l.x,c=l.y,h=l.z,u=t.x-o.x,f=t.y-o.y,p=t.z-o.z,d=e.x-o.x,y=e.y-o.y,m=e.z-o.z,g=n.x-o.x,_=n.y-o.y,R=n.z-o.z,v=Math.abs(a),A=Math.abs(c),E=Math.abs(h),x,M,Q,b,L,G,F,z,C,P,N,O;if(v>=A&&v>=E?(Q=a,G=u,C=d,O=g,a>=0?(x=c,M=h,b=f,L=p,F=y,z=m,P=_,N=R):(x=h,M=c,b=p,L=f,F=m,z=y,P=R,N=_)):A>=E?(Q=c,G=f,C=y,O=_,c>=0?(x=h,M=a,b=p,L=u,F=m,z=d,P=R,N=g):(x=a,M=h,b=u,L=p,F=d,z=m,P=g,N=R)):(Q=h,G=p,C=m,O=R,h>=0?(x=a,M=c,b=u,L=f,F=d,z=y,P=g,N=_):(x=c,M=a,b=f,L=u,F=y,z=d,P=_,N=g)),Q===0)return null;let T=x/Q,k=M/Q,Z=1/Q,w=b-T*G,I=L-k*G,U=F-T*C,W=z-k*C,H=P-T*O,Y=N-k*O,et=H*W-Y*U,at=w*Y-I*H,gt=U*I-W*w;if(s){if(et<0||at<0||gt<0)return null}else if((et<0||at<0||gt<0)&&(et>0||at>0||gt>0))return null;let pt=et+at+gt;if(pt===0)return null;let yt=Z*(et*G+at*C+gt*O);return(pt>0?yt<0:yt>0)?null:this.at(yt/pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.combine=Zu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},wd=new Oe,pr=new Es,Ml=new cs,Ed=new ot,Sl=new ot,wl=new ot,El=new ot,Td=new ot,Ad=new ot,Rd=new ot,Tl=new Dt,Al=new Dt,Rl=new Dt,wu=new Ke,Cl=new Ke,Cd=new ot,Pl=new ot,Ge=class extends Rn{constructor(t=new Be,e=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(o&&a){Cl.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=a[c];u!==0&&(wu.fromBufferAttribute(o[c],e),l?Cl.addScaledVector(wu,u):Cl.addScaledVector(wu.sub(n),u))}n.add(Cl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ml.copy(n.boundingSphere),Ml.applyMatrix4(r),pr.copy(t.ray).recast(t.near),!(Ml.containsPoint(pr.origin)===!1&&(pr.intersectSphere(Ml,Ed)===null||pr.origin.distanceToSquared(Ed)>(t.far-t.near)**2))&&(wd.copy(r).invert(),pr.copy(t.ray).applyMatrix4(wd),!(n.boundingBox!==null&&pr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pr)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let d=0,y=f.length;d<y;d++){let m=f[d],g=o[m.materialIndex],_=Math.max(m.start,p.start),R=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,A=R;v<A;v+=3){let E=l.getX(v),x=l.getX(v+1),M=l.getX(v+2);s=Il(this,g,t,n,c,h,u,E,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=d,g=y;m<g;m+=3){let _=l.getX(m),R=l.getX(m+1),v=l.getX(m+2);s=Il(this,o,t,n,c,h,u,_,R,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let d=0,y=f.length;d<y;d++){let m=f[d],g=o[m.materialIndex],_=Math.max(m.start,p.start),R=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=_,A=R;v<A;v+=3){let E=v,x=v+1,M=v+2;s=Il(this,g,t,n,c,h,u,E,x,M),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let d=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=d,g=y;m<g;m+=3){let _=m,R=m+1,v=m+2;s=Il(this,o,t,n,c,h,u,_,R,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function a1(i,t,e,n,s,r,o,l){let a;if(t.side===Yn?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Ks,l),a===null)return null;Pl.copy(l),Pl.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Pl);return c<e.near||c>e.far?null:{distance:c,point:Pl.clone(),object:i}}function Il(i,t,e,n,s,r,o,l,a,c){i.getVertexAttribute("position",l,Sl),i.getVertexAttribute("position",a,wl),i.getVertexAttribute("position",c,El);let h=a1(i,t,e,n,Sl,wl,El,Cd);if(h){let u=new ot;Gs.getBarycoord(Cd,Sl,wl,El,u),s&&(i.getVertexAttribute("uv",l,Tl),i.getVertexAttribute("uv",a,Al),i.getVertexAttribute("uv",c,Rl),h.uv=new Dt().addScaledVector(Tl,u.x).addScaledVector(Al,u.y).addScaledVector(Rl,u.z)),r&&(i.getVertexAttribute("uv1",l,Tl),i.getVertexAttribute("uv1",a,Al),i.getVertexAttribute("uv1",c,Rl),h.uv1=new Dt().addScaledVector(Tl,u.x).addScaledVector(Al,u.y).addScaledVector(Rl,u.z)),o&&(i.getVertexAttribute("normal",l,Td),i.getVertexAttribute("normal",a,Ad),i.getVertexAttribute("normal",c,Rd),h.normal=new ot().addScaledVector(Td,u.x).addScaledVector(Ad,u.y).addScaledVector(Rd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:l,b:a,c,normal:new ot,materialIndex:0};Gs.getNormal(Sl,wl,El,f.normal),h.face=f,h.barycoord=u}return h}var ci=class extends ei{constructor(t=null,e=1,n=1,s,r,o,l,a,c=bn,h=bn,u,f){super(null,o,l,a,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var xo=class extends mi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},jr=new Oe,Pd=new Oe,Ll=[],Id=new Ui,l1=new Oe,jo=new Ge,Ko=new cs,ni=class extends Ge{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,l1)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ui),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),Id.copy(t.boundingBox).applyMatrix4(jr),this.boundingBox.union(Id)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,jr),Ko.copy(t.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(Ko)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(jo.geometry=this.geometry,jo.material=this.material,jo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ko.copy(this.boundingSphere),Ko.applyMatrix4(n),t.ray.intersectsSphere(Ko)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),Pd.multiplyMatrices(n,jr),jo.matrixWorld=Pd,jo.raycast(t,Ll);for(let o=0,l=Ll.length;o<l;o++){let a=Ll[o];a.instanceId=r,a.object=this,e.push(a)}Ll.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new xo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(s*this.count),s,this.count,Fc,hi));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let l=this.geometry.morphTargetsRelative?1:1-o,a=s*t;return r[a]=l,r.set(n,a+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},mr=new cs,c1=new Dt(.5,.5),Dl=new ot,Vs=class{constructor(t=new qn,e=new qn,n=new qn,s=new qn,r=new qn,o=new qn){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],y=r[9],m=r[10],g=r[11],_=r[12],R=r[13],v=r[14],A=r[15];if(s[0].setComponents(c-o,p-h,g-d,A-_).normalize(),s[1].setComponents(c+o,p+h,g+d,A+_).normalize(),s[2].setComponents(c+l,p+u,g+y,A+R).normalize(),s[3].setComponents(c-l,p-u,g-y,A-R).normalize(),n)s[4].setComponents(a,f,m,v).normalize(),s[5].setComponents(c-a,p-f,g-m,A-v).normalize();else if(s[4].setComponents(c-a,p-f,g-m,A-v).normalize(),e===Ni)s[5].setComponents(c+a,p+f,g+m,A+v).normalize();else if(e===ro)s[5].setComponents(a,f,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mr)}intersectsSprite(t){mr.center.set(0,0,0);let e=c1.distanceTo(t.center);return mr.radius=.7071067811865476+e,mr.applyMatrix4(t.matrixWorld),this.intersectsSphere(mr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Dl.x=s.normal.x>0?t.max.x:t.min.x,Dl.y=s.normal.y>0?t.max.y:t.min.y,Dl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Dl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ld=new Oe,oc=class i{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ld.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Vs),n[s].setFromProjectionMatrix(Ld,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Vs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var _o=class extends Yi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},ac=new ot,lc=new ot,Dd=new Oe,Jo=new Es,Nl=new cs,Eu=new ot,Nd=new ot,cc=class extends Rn{constructor(t=new Be,e=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ac.fromBufferAttribute(e,s-1),lc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ac.distanceTo(lc);t.setAttribute("lineDistance",new he(n,1))}else Ae("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(s),Nl.radius+=r,t.ray.intersectsSphere(Nl)===!1)return;Dd.copy(s).invert(),Jo.copy(t.ray).applyMatrix4(Dd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),d=Math.min(h.count,o.start+o.count);for(let y=p,m=d-1;y<m;y+=c){let g=h.getX(y),_=h.getX(y+1),R=Ul(this,t,Jo,a,g,_,y);R&&e.push(R)}if(this.isLineLoop){let y=h.getX(d-1),m=h.getX(p),g=Ul(this,t,Jo,a,y,m,d-1);g&&e.push(g)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let y=p,m=d-1;y<m;y+=c){let g=Ul(this,t,Jo,a,y,y+1,y);g&&e.push(g)}if(this.isLineLoop){let y=Ul(this,t,Jo,a,d-1,p,d-1);y&&e.push(y)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Ul(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(ac.fromBufferAttribute(l,s),lc.fromBufferAttribute(l,r),e.distanceSqToSegment(ac,lc,Eu,Nd)>n)return;Eu.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Eu);if(!(c<t.near||c>t.far))return{distance:c,point:Nd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ud=new ot,Od=new ot,ua=class extends cc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ud.fromBufferAttribute(e,s),Od.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ud.distanceTo(Od);t.setAttribute("lineDistance",new he(n,1))}else Ae("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ws=class extends Yi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Fd=new Oe,Uu=new Es,Ol=new cs,Fl=new ot,xr=class extends Rn{constructor(t=new Be,e=new Ws){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(s),Ol.radius+=r,t.ray.intersectsSphere(Ol)===!1)return;Fd.copy(s).invert(),Uu.copy(t.ray).applyMatrix4(Fd);let l=r/s.getMaxScaleOnAxis(),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let d=f,y=p;d<y;d++){let m=c.getX(d);Fl.fromBufferAttribute(u,m),Bd(Fl,m,a,s,t,e,this)}}else{let f=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let d=f,y=p;d<y;d++)Fl.fromBufferAttribute(u,d),Bd(Fl,d,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Bd(i,t,e,n,s,r,o){let l=Uu.distanceSqToPoint(i);if(l<e){let a=new ot;Uu.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var fa=class extends ei{constructor(t=[],e=Ps,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Un=class extends ei{constructor(t,e,n,s,r,o,l,a,c){super(t,e,n,s,r,o,l,a,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ts=class extends ei{constructor(t,e,n=$i,s,r,o,l=bn,a=bn,c,h=ls,u=1){if(h!==ls&&h!==fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new co(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},da=class extends Ts{constructor(t,e=$i,n=Ps,s,r,o=bn,l=bn,a,c=ls){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,a,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},pa=class extends ei{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Re=class i extends Be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],f=0,p=0;d("z","y","x",-1,-1,n,e,t,o,r,0),d("z","y","x",1,-1,n,e,-t,o,r,1),d("x","z","y",1,1,t,n,e,s,o,2),d("x","z","y",1,-1,t,n,-e,s,o,3),d("x","y","z",1,-1,t,e,n,s,r,4),d("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2));function d(y,m,g,_,R,v,A,E,x,M,Q){let b=v/x,L=A/M,G=v/2,F=A/2,z=E/2,C=x+1,P=M+1,N=0,O=0,T=new ot;for(let k=0;k<P;k++){let Z=k*L-F;for(let w=0;w<C;w++){let I=w*b-G;T[y]=I*_,T[m]=Z*R,T[g]=z,c.push(T.x,T.y,T.z),T[y]=0,T[m]=0,T[g]=E>0?1:-1,h.push(T.x,T.y,T.z),u.push(w/x),u.push(1-k/M),N+=1}}for(let k=0;k<M;k++)for(let Z=0;Z<x;Z++){let w=f+Z+C*k,I=f+Z+C*(k+1),U=f+(Z+1)+C*(k+1),W=f+(Z+1)+C*k;a.push(w,I,W),a.push(I,U,W),O+=6}l.addGroup(p,O,Q),p+=O,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_r=class i extends Be{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],a=[],c=[],h=e/2,u=Math.PI/2*t,f=e,p=2*u+f,d=n*2+r,y=s+1,m=new ot,g=new ot;for(let _=0;_<=d;_++){let R=0,v=0,A=0,E=0;if(_<=n){let Q=_/n,b=Q*Math.PI/2;v=-h-t*Math.cos(b),A=t*Math.sin(b),E=-t*Math.cos(b),R=Q*u}else if(_<=n+r){let Q=(_-n)/r;v=-h+Q*e,A=t,E=0,R=u+Q*f}else{let Q=(_-n-r)/n,b=Q*Math.PI/2;v=h+t*Math.sin(b),A=t*Math.cos(b),E=t*Math.sin(b),R=u+f+Q*u}let x=Math.max(0,Math.min(1,R/p)),M=0;_===0?M=-.5/s:_===d&&(M=.5/s);for(let Q=0;Q<=s;Q++){let b=Q/s,L=b*Math.PI*2,G=Math.sin(L),F=Math.cos(L);g.x=-A*F,g.y=v,g.z=A*G,l.push(g.x,g.y,g.z),m.set(-A*F,E,A*G),m.normalize(),a.push(m.x,m.y,m.z),c.push(b+M,x)}if(_>0){let Q=(_-1)*y;for(let b=0;b<s;b++){let L=Q+b,G=Q+b+1,F=_*y+b,z=_*y+b+1;o.push(L,G,F),o.push(G,z,F)}}}this.setIndex(o),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(a,3)),this.setAttribute("uv",new he(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ti=class i extends Be{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],a=[],c=new ot,h=new Dt;o.push(0,0,0),l.push(0,0,1),a.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(o[f]/t+1)/2,h.y=(o[f+1]/t+1)/2,a.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(l,3)),this.setAttribute("uv",new he(a,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_e=class i extends Be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,a=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:a};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,y=[],m=n/2,g=0;_(),o===!1&&(t>0&&R(!0),e>0&&R(!1)),this.setIndex(h),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(p,2));function _(){let v=new ot,A=new ot,E=0,x=(e-t)/n;for(let M=0;M<=r;M++){let Q=[],b=M/r,L=b*(e-t)+t;for(let G=0;G<=s;G++){let F=G/s,z=F*a+l,C=Math.sin(z),P=Math.cos(z);A.x=L*C,A.y=-b*n+m,A.z=L*P,u.push(A.x,A.y,A.z),v.set(C,x,P).normalize(),f.push(v.x,v.y,v.z),p.push(F,1-b),Q.push(d++)}y.push(Q)}for(let M=0;M<s;M++)for(let Q=0;Q<r;Q++){let b=y[Q][M],L=y[Q+1][M],G=y[Q+1][M+1],F=y[Q][M+1];(t>0||Q!==0)&&(h.push(b,L,F),E+=3),(e>0||Q!==r-1)&&(h.push(L,G,F),E+=3)}c.addGroup(g,E,0),g+=E}function R(v){let A=d,E=new Dt,x=new ot,M=0,Q=v===!0?t:e,b=v===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),d++;let L=d;for(let G=0;G<=s;G++){let z=G/s*a+l,C=Math.cos(z),P=Math.sin(z);x.x=Q*P,x.y=m*b,x.z=Q*C,u.push(x.x,x.y,x.z),f.push(0,b,0),E.x=C*.5+.5,E.y=P*.5*b+.5,p.push(E.x,E.y),d++}for(let G=0;G<s;G++){let F=A+G,z=L+G;v===!0?h.push(z,z+1,F):h.push(z+1,z,F),M+=3}c.addGroup(g,M,v===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},As=class i extends _e{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,l=Math.PI*2){super(0,t,e,n,s,r,o,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ma=class i extends Be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),c(n),h(),this.setAttribute("position",new he(r,3)),this.setAttribute("normal",new he(r.slice(),3)),this.setAttribute("uv",new he(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let R=new ot,v=new ot,A=new ot;for(let E=0;E<e.length;E+=3)p(e[E+0],R),p(e[E+1],v),p(e[E+2],A),a(R,v,A,_)}function a(_,R,v,A){let E=A+1,x=[];for(let M=0;M<=E;M++){x[M]=[];let Q=_.clone().lerp(v,M/E),b=R.clone().lerp(v,M/E),L=E-M;for(let G=0;G<=L;G++)G===0&&M===E?x[M][G]=Q:x[M][G]=Q.clone().lerp(b,G/L)}for(let M=0;M<E;M++)for(let Q=0;Q<2*(E-M)-1;Q++){let b=Math.floor(Q/2);Q%2===0?(f(x[M][b+1]),f(x[M+1][b]),f(x[M][b])):(f(x[M][b+1]),f(x[M+1][b+1]),f(x[M+1][b]))}}function c(_){let R=new ot;for(let v=0;v<r.length;v+=3)R.x=r[v+0],R.y=r[v+1],R.z=r[v+2],R.normalize().multiplyScalar(_),r[v+0]=R.x,r[v+1]=R.y,r[v+2]=R.z}function h(){let _=new ot;for(let R=0;R<r.length;R+=3){_.x=r[R+0],_.y=r[R+1],_.z=r[R+2];let v=m(_)/2/Math.PI+.5,A=g(_)/Math.PI+.5;o.push(v,1-A)}d(),u()}function u(){for(let _=0;_<o.length;_+=6){let R=o[_+0],v=o[_+2],A=o[_+4],E=Math.max(R,v,A),x=Math.min(R,v,A);E>.9&&x<.1&&(R<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),A<.2&&(o[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function p(_,R){let v=_*3;R.x=t[v+0],R.y=t[v+1],R.z=t[v+2]}function d(){let _=new ot,R=new ot,v=new ot,A=new ot,E=new Dt,x=new Dt,M=new Dt;for(let Q=0,b=0;Q<r.length;Q+=9,b+=6){_.set(r[Q+0],r[Q+1],r[Q+2]),R.set(r[Q+3],r[Q+4],r[Q+5]),v.set(r[Q+6],r[Q+7],r[Q+8]),E.set(o[b+0],o[b+1]),x.set(o[b+2],o[b+3]),M.set(o[b+4],o[b+5]),A.copy(_).add(R).add(v).divideScalar(3);let L=m(A);y(E,b+0,_,L),y(x,b+2,R,L),y(M,b+4,v,L)}}function y(_,R,v,A){A<0&&_.x===1&&(o[R]=_.x-1),v.x===0&&v.z===0&&(o[R]=A/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ai=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ae("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,a=r-1,c;for(;l<=a;)if(s=Math.floor(l+(a-l)/2),c=n[s]-o,c<0)l=s+1;else if(c>0)a=s-1;else{a=s;break}if(s=a,n[s]===o)return s/(r-1);let h=n[s],f=n[s+1]-h,p=(o-h)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),a=e||(o.isVector2?new Dt:new ot);return a.copy(l).sub(o).normalize(),a}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new ot,s=[],r=[],o=[],l=new ot,a=new Oe;for(let p=0;p<=t;p++){let d=p/t;s[p]=this.getTangentAt(d,new ot)}r[0]=new ot,o[0]=new ot;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let d=Math.acos(Le(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(a.makeRotationAxis(l,d))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Le(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let d=1;d<=t;d++)r[d].applyMatrix4(a.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},yo=class extends Ai{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,a=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=a}getPoint(t,e=new Dt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,a=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=a-this.aX,p=c-this.aY;a=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(a,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},hc=class extends yo{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function vf(){let i=0,t=0,e=0,n=0;function s(r,o,l,a){i=r,t=l,e=-3*r+3*o-2*l-a,n=2*r-2*o+l+a}return{initCatmullRom:function(r,o,l,a,c){s(o,l,c*(l-r),c*(a-o))},initNonuniformCatmullRom:function(r,o,l,a,c,h,u){let f=(o-r)/c-(l-r)/(c+h)+(l-o)/h,p=(l-o)/h-(a-o)/(h+u)+(a-l)/u;f*=h,p*=h,s(o,l,f,p)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var zd=new ot,kd=new ot,Tu=new vf,Au=new vf,Ru=new vf,In=class extends Ai{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new ot){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),a=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:a===0&&l===r-1&&(l=r-2,a=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(kd.subVectors(s[0],s[1]).add(s[0]),c=kd);let u=s[l%r],f=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(zd.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=zd),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(u),p),y=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(h),p);y<1e-4&&(y=1),d<1e-4&&(d=y),m<1e-4&&(m=y),Tu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,d,y,m),Au.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,d,y,m),Ru.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,d,y,m)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Au.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Ru.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Tu.calc(a),Au.calc(a),Ru.calc(a)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new ot().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Hd(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,a=i*l;return(2*e-2*n+r+o)*a+(-3*e+3*n-2*r-o)*l+r*i+e}function h1(i,t){let e=1-i;return e*e*t}function u1(i,t){return 2*(1-i)*i*t}function f1(i,t){return i*i*t}function na(i,t,e,n){return h1(i,t)+u1(i,e)+f1(i,n)}function d1(i,t){let e=1-i;return e*e*e*t}function p1(i,t){let e=1-i;return 3*e*e*i*t}function m1(i,t){return 3*(1-i)*i*i*t}function g1(i,t){return i*i*i*t}function ia(i,t,e,n,s){return d1(i,t)+p1(i,e)+m1(i,n)+g1(i,s)}var ga=class extends Ai{constructor(t=new Dt,e=new Dt,n=new Dt,s=new Dt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ia(t,s.x,r.x,o.x,l.x),ia(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},uc=class extends Ai{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(ia(t,s.x,r.x,o.x,l.x),ia(t,s.y,r.y,o.y,l.y),ia(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},xa=class extends Ai{constructor(t=new Dt,e=new Dt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Dt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Dt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Rs=class extends Ai{constructor(t=new ot,e=new ot){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new ot){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},_a=class extends Ai{constructor(t=new Dt,e=new Dt,n=new Dt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Dt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Ai{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(na(t,s.x,r.x,o.x),na(t,s.y,r.y,o.y),na(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Cs=class extends Ai{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Dt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,a=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Hd(l,a.x,c.x,h.x,u.x),Hd(l,a.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Dt().fromArray(s))}return this}},fc=Object.freeze({__proto__:null,ArcCurve:hc,CatmullRomCurve3:In,CubicBezierCurve:ga,CubicBezierCurve3:uc,EllipseCurve:yo,LineCurve:xa,LineCurve3:Rs,QuadraticBezierCurve:_a,QuadraticBezierCurve3:ya,SplineCurve:Cs}),dc=class extends Ai{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,l=this.curves[r],a=l.getLength(),c=a===0?0:1-o/a;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],l=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,a=o.getPoints(l);for(let c=0;c<a.length;c++){let h=a[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},xn=class extends dc{constructor(t){super(),this.type="Path",this.currentPoint=new Dt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new xa(this.currentPoint.clone(),new Dt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new _a(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let l=new ga(this.currentPoint.clone(),new Dt(t,e),new Dt(n,s),new Dt(r,o));return this.curves.push(l),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Cs(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let l=this.currentPoint.x,a=this.currentPoint.y;return this.absarc(t+l,e+a,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,l,a){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,l,a),this}absellipse(t,e,n,s,r,o,l,a){let c=new yo(t,e,n,s,r,o,l,a);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ye=class extends xn{constructor(t){super(t),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new xn().fromJSON(s))}return this}};function x1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Up(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let l,a,c;if(n&&(r=M1(i,t,r,e)),i.length>80*e){l=i[0],a=i[1];let h=l,u=a;for(let f=e;f<s;f+=e){let p=i[f],d=i[f+1];p<l&&(l=p),d<a&&(a=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-l,u-a),c=c!==0?32767/c:0}return va(r,o,e,l,a,c,0),o}function Up(i,t,e,n,s){let r;if(s===D1(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Gd(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Gd(o/n|0,i[o],i[o+1],r);return r&&vo(r,r.next)&&(Ma(r),r=r.next),r}function yr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(vo(e,e.next)||vn(e.prev,e,e.next)===0)){if(Ma(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function va(i,t,e,n,s,r,o){if(!i)return;!o&&r&&A1(i,n,s,r);let l=i;for(;i.prev!==i.next;){let a=i.prev,c=i.next;if(r?y1(i,n,s,r):_1(i)){t.push(a.i,i.i,c.i),Ma(i),i=c.next,l=c.next;continue}if(i=c,i===l){o?o===1?(i=v1(yr(i),t),va(i,t,e,n,s,r,2)):o===2&&b1(i,t,e,n,s,r):va(yr(i),t,e,n,s,r,1);break}}}function _1(i){let t=i.prev,e=i,n=i.next;if(vn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,l=t.y,a=e.y,c=n.y,h=Math.min(s,r,o),u=Math.min(l,a,c),f=Math.max(s,r,o),p=Math.max(l,a,c),d=n.next;for(;d!==t;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Qo(s,l,r,a,o,c,d.x,d.y)&&vn(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function y1(i,t,e,n){let s=i.prev,r=i,o=i.next;if(vn(s,r,o)>=0)return!1;let l=s.x,a=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(l,a,c),d=Math.min(h,u,f),y=Math.max(l,a,c),m=Math.max(h,u,f),g=Ou(p,d,t,e,n),_=Ou(y,m,t,e,n),R=i.prevZ,v=i.nextZ;for(;R&&R.z>=g&&v&&v.z<=_;){if(R.x>=p&&R.x<=y&&R.y>=d&&R.y<=m&&R!==s&&R!==o&&Qo(l,h,a,u,c,f,R.x,R.y)&&vn(R.prev,R,R.next)>=0||(R=R.prevZ,v.x>=p&&v.x<=y&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&Qo(l,h,a,u,c,f,v.x,v.y)&&vn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;R&&R.z>=g;){if(R.x>=p&&R.x<=y&&R.y>=d&&R.y<=m&&R!==s&&R!==o&&Qo(l,h,a,u,c,f,R.x,R.y)&&vn(R.prev,R,R.next)>=0)return!1;R=R.prevZ}for(;v&&v.z<=_;){if(v.x>=p&&v.x<=y&&v.y>=d&&v.y<=m&&v!==s&&v!==o&&Qo(l,h,a,u,c,f,v.x,v.y)&&vn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function v1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!vo(n,s)&&Fp(n,e,e.next,s)&&ba(n,s)&&ba(s,n)&&(t.push(n.i,e.i,s.i),Ma(e),Ma(e.next),e=i=s),e=e.next}while(e!==i);return yr(e)}function b1(i,t,e,n,s,r){let o=i;do{let l=o.next.next;for(;l!==o.prev;){if(o.i!==l.i&&P1(o,l)){let a=Bp(o,l);o=yr(o,o.next),a=yr(a,a.next),va(o,t,e,n,s,r,0),va(a,t,e,n,s,r,0);return}l=l.next}o=o.next}while(o!==i)}function M1(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let l=t[r]*n,a=r<o-1?t[r+1]*n:i.length,c=Up(i,l,a,n,!1);c===c.next&&(c.steiner=!0),s.push(C1(c))}s.sort(S1);for(let r=0;r<s.length;r++)e=w1(s[r],e);return e}function S1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function w1(i,t){let e=E1(i,t);if(!e)return t;let n=Bp(e,i);return yr(n,n.next),yr(e,e.next)}function E1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(vo(i,e))return e;do{if(vo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,o=e.x<e.next.x?e:e.next,u===n))return o}e=e.next}while(e!==t);if(!o)return null;let l=o,a=o.x,c=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=a&&n!==e.x&&Op(s<c?n:r,s,a,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ba(e,i)&&(u<h||u===h&&(e.x>o.x||e.x===o.x&&T1(o,e)))&&(o=e,h=u)}e=e.next}while(e!==l);return o}function T1(i,t){return vn(i.prev,i,t.prev)<0&&vn(t.next,i,i.next)<0}function A1(i,t,e,n){let s=i;do s.z===0&&(s.z=Ou(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,R1(s)}function R1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,l=0;for(let c=0;c<e&&(l++,o=o.nextZ,!!o);c++);let a=e;for(;l>0||a>0&&o;)l!==0&&(a===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,l--):(s=o,o=o.nextZ,a--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Ou(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function C1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Op(i,t,e,n,s,r,o,l){return(s-o)*(t-l)>=(i-o)*(r-l)&&(i-o)*(n-l)>=(e-o)*(t-l)&&(e-o)*(r-l)>=(s-o)*(n-l)}function Qo(i,t,e,n,s,r,o,l){return!(i===o&&t===l)&&Op(i,t,e,n,s,r,o,l)}function P1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!I1(i,t)&&(ba(i,t)&&ba(t,i)&&L1(i,t)&&(vn(i.prev,i,t.prev)||vn(i,t.prev,t))||vo(i,t)&&vn(i.prev,i,i.next)>0&&vn(t.prev,t,t.next)>0)}function vn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function vo(i,t){return i.x===t.x&&i.y===t.y}function Fp(i,t,e,n){let s=zl(vn(i,t,e)),r=zl(vn(i,t,n)),o=zl(vn(e,n,i)),l=zl(vn(e,n,t));return!!(s!==r&&o!==l||s===0&&Bl(i,e,t)||r===0&&Bl(i,n,t)||o===0&&Bl(e,i,n)||l===0&&Bl(e,t,n))}function Bl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function zl(i){return i>0?1:i<0?-1:0}function I1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ba(i,t){return vn(i.prev,i,i.next)<0?vn(i,t,i.next)>=0&&vn(i,i.prev,t)>=0:vn(i,t,i.prev)<0||vn(i,i.next,t)<0}function L1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bp(i,t){let e=Fu(i.i,i.x,i.y),n=Fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Gd(i,t,e,n){let s=Fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ma(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function D1(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Bu=class{static triangulate(t,e,n=2){return x1(t,e,n)}},as=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Vd(t),Wd(n,t);let o=t.length;e.forEach(Vd);for(let a=0;a<e.length;a++)s.push(o),o+=e[a].length,Wd(n,e[a]);let l=Bu.triangulate(n,s);for(let a=0;a<l.length;a+=3)r.push(l.slice(a,a+3));return r}};function Vd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Wd(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var De=class i extends Be{constructor(t=new ye([new Dt(.5,.5),new Dt(-.5,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,a=t.length;l<a;l++){let c=t[l];o(c)}this.setAttribute("position",new he(s,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function o(l){let a=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,d=e.bevelSize!==void 0?e.bevelSize:p-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:N1,R,v=!1,A,E,x,M;if(g){R=g.getSpacedPoints(h),v=!0,f=!1;let X=g.isCatmullRomCurve3?g.closed:!1;A=g.computeFrenetFrames(h,X),E=new ot,x=new ot,M=new ot}f||(m=0,p=0,d=0,y=0);let Q=l.extractPoints(c),b=Q.shape,L=Q.holes;!as.isClockWise(b)&&(b=b.reverse());for(let X=0,q=L.length;X<q;X++){let B=L[X];as.isClockWise(B)&&(L[X]=B.reverse())}function F(X){let B=10000000000000001e-36,V=X[0];for(let it=1;it<=X.length;it++){let j=it%X.length,J=X[j],ct=J.x-V.x,_t=J.y-V.y,dt=ct*ct+_t*_t,K=Math.max(Math.abs(J.x),Math.abs(J.y),Math.abs(V.x),Math.abs(V.y)),Vt=B*K*K;if(dt<=Vt){X.splice(j,1),it--;continue}V=J}}F(b),L.forEach(F);let z=L.length,C=b;for(let X=0;X<z;X++){let q=L[X];b=b.concat(q)}function P(X,q,B){return q||Te("ExtrudeGeometry: vec does not exist"),X.clone().addScaledVector(q,B)}let N=b.length;function O(X,q,B){let V,it,j,J=X.x-q.x,ct=X.y-q.y,_t=B.x-X.x,dt=B.y-X.y,K=J*J+ct*ct,Vt=J*dt-ct*_t;if(Math.abs(Vt)>Number.EPSILON){let Ot=Math.sqrt(K),zt=Math.sqrt(_t*_t+dt*dt),Nt=q.x-ct/Ot,Yt=q.y+J/Ot,$t=B.x-dt/zt,ne=B.y+_t/zt,D=(($t-Nt)*dt-(ne-Yt)*_t)/(J*dt-ct*_t);V=Nt+J*D-X.x,it=Yt+ct*D-X.y;let S=V*V+it*it;if(S<=2)return new Dt(V,it);j=Math.sqrt(S/2)}else{let Ot=!1;J>Number.EPSILON?_t>Number.EPSILON&&(Ot=!0):J<-Number.EPSILON?_t<-Number.EPSILON&&(Ot=!0):Math.sign(ct)===Math.sign(dt)&&(Ot=!0),Ot?(V=-ct,it=J,j=Math.sqrt(K)):(V=J,it=ct,j=Math.sqrt(K/2))}return new Dt(V/j,it/j)}let T=[];for(let X=0,q=C.length,B=q-1,V=X+1;X<q;X++,B++,V++)B===q&&(B=0),V===q&&(V=0),T[X]=O(C[X],C[B],C[V]);let k=[],Z,w=T.concat();for(let X=0,q=z;X<q;X++){let B=L[X];Z=[];for(let V=0,it=B.length,j=it-1,J=V+1;V<it;V++,j++,J++)j===it&&(j=0),J===it&&(J=0),Z[V]=O(B[V],B[j],B[J]);k.push(Z),w=w.concat(Z)}let I;if(m===0)I=as.triangulateShape(C,L);else{let X=[],q=[];for(let B=0;B<m;B++){let V=B/m,it=p*Math.cos(V*Math.PI/2),j=d*Math.sin(V*Math.PI/2)+y;for(let J=0,ct=C.length;J<ct;J++){let _t=P(C[J],T[J],j);at(_t.x,_t.y,-it),V===0&&X.push(_t)}for(let J=0,ct=z;J<ct;J++){let _t=L[J];Z=k[J];let dt=[];for(let K=0,Vt=_t.length;K<Vt;K++){let Ot=P(_t[K],Z[K],j);at(Ot.x,Ot.y,-it),V===0&&dt.push(Ot)}V===0&&q.push(dt)}}I=as.triangulateShape(X,q)}let U=I.length,W=d+y;for(let X=0;X<N;X++){let q=f?P(b[X],w[X],W):b[X];v?(x.copy(A.normals[0]).multiplyScalar(q.x),E.copy(A.binormals[0]).multiplyScalar(q.y),M.copy(R[0]).add(x).add(E),at(M.x,M.y,M.z)):at(q.x,q.y,0)}for(let X=1;X<=h;X++)for(let q=0;q<N;q++){let B=f?P(b[q],w[q],W):b[q];v?(x.copy(A.normals[X]).multiplyScalar(B.x),E.copy(A.binormals[X]).multiplyScalar(B.y),M.copy(R[X]).add(x).add(E),at(M.x,M.y,M.z)):at(B.x,B.y,u/h*X)}for(let X=m-1;X>=0;X--){let q=X/m,B=p*Math.cos(q*Math.PI/2),V=d*Math.sin(q*Math.PI/2)+y;for(let it=0,j=C.length;it<j;it++){let J=P(C[it],T[it],V);at(J.x,J.y,u+B)}for(let it=0,j=L.length;it<j;it++){let J=L[it];Z=k[it];for(let ct=0,_t=J.length;ct<_t;ct++){let dt=P(J[ct],Z[ct],V);v?at(dt.x,dt.y+R[h-1].y,R[h-1].x+B):at(dt.x,dt.y,u+B)}}}H(),Y();function H(){let X=s.length/3;if(f){let q=0,B=N*q;for(let V=0;V<U;V++){let it=I[V];gt(it[2]+B,it[1]+B,it[0]+B)}q=h+m*2,B=N*q;for(let V=0;V<U;V++){let it=I[V];gt(it[0]+B,it[1]+B,it[2]+B)}}else{for(let q=0;q<U;q++){let B=I[q];gt(B[2],B[1],B[0])}for(let q=0;q<U;q++){let B=I[q];gt(B[0]+N*h,B[1]+N*h,B[2]+N*h)}}n.addGroup(X,s.length/3-X,0)}function Y(){let X=s.length/3,q=0;et(C,q),q+=C.length;for(let B=0,V=L.length;B<V;B++){let it=L[B];et(it,q),q+=it.length}n.addGroup(X,s.length/3-X,1)}function et(X,q){let B=X.length;for(;--B>=0;){let V=B,it=B-1;it<0&&(it=X.length-1);for(let j=0,J=h+m*2;j<J;j++){let ct=N*j,_t=N*(j+1),dt=q+V+ct,K=q+it+ct,Vt=q+it+_t,Ot=q+V+_t;pt(dt,K,Vt,Ot)}}}function at(X,q,B){a.push(X),a.push(q),a.push(B)}function gt(X,q,B){yt(X),yt(q),yt(B);let V=s.length/3,it=_.generateTopUV(n,s,V-3,V-2,V-1);ut(it[0]),ut(it[1]),ut(it[2])}function pt(X,q,B,V){yt(X),yt(q),yt(V),yt(q),yt(B),yt(V);let it=s.length/3,j=_.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);ut(j[0]),ut(j[1]),ut(j[3]),ut(j[1]),ut(j[2]),ut(j[3])}function yt(X){s.push(a[X*3+0]),s.push(a[X*3+1]),s.push(a[X*3+2])}function ut(X){r.push(X.x),r.push(X.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return U1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fc[s.type]().fromJSON(s)),new i(n,t.options)}},N1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],l=t[n*3],a=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Dt(r,o),new Dt(l,a),new Dt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],l=t[e*3+1],a=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],p=t[s*3+1],d=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(l-h)<Math.abs(o-c)?[new Dt(o,1-a),new Dt(c,1-u),new Dt(f,1-d),new Dt(y,1-g)]:[new Dt(l,1-a),new Dt(h,1-u),new Dt(p,1-d),new Dt(m,1-g)]}};function U1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var vr=class i extends ma{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ri=class i extends Be{constructor(t=[new Dt(0,-.5),new Dt(.5,0),new Dt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Le(s,0,Math.PI*2);let r=[],o=[],l=[],a=[],c=[],h=1/e,u=new ot,f=new Dt,p=new ot,d=new ot,y=new ot,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,y.copy(p),p.normalize(),a.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),a.push(y.x,y.y,y.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,p.x=g*1,p.y=-m,p.z=g*0,d.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),a.push(p.x,p.y,p.z),y.copy(d)}for(let _=0;_<=e;_++){let R=n+_*h*s,v=Math.sin(R),A=Math.cos(R);for(let E=0;E<=t.length-1;E++){u.x=t[E].x*v,u.y=t[E].y,u.z=t[E].x*A,o.push(u.x,u.y,u.z),f.x=_/e,f.y=E/(t.length-1),l.push(f.x,f.y);let x=a[3*E+0]*v,M=a[3*E+1],Q=a[3*E+0]*A;c.push(x,M,Q)}}for(let _=0;_<e;_++)for(let R=0;R<t.length-1;R++){let v=R+_*t.length,A=v,E=v+t.length,x=v+t.length+1,M=v+1;r.push(A,E,M),r.push(x,M,E)}this.setIndex(r),this.setAttribute("position",new he(o,3)),this.setAttribute("uv",new he(l,2)),this.setAttribute("normal",new he(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}},Sa=class i extends ma{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ke=class i extends Be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,f=e/a,p=[],d=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let R=0;R<c;R++){let v=R*u-r;d.push(v,-_,0),y.push(0,0,1),m.push(R/l),m.push(1-g/a)}}for(let g=0;g<a;g++)for(let _=0;_<l;_++){let R=_+c*g,v=_+c*(g+1),A=_+1+c*(g+1),E=_+1+c*g;p.push(R,v,E),p.push(v,A,E)}this.setIndex(p),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Oi=class i extends Be{constructor(t=new ye([new Dt(0,.5),new Dt(-.5,-.5),new Dt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],l=0,a=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(l,a,h),l+=a,a=0;this.setIndex(n),this.setAttribute("position",new he(s,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(o,2));function c(h){let u=s.length/3,f=h.extractPoints(e),p=f.shape,d=f.holes;as.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];as.isClockWise(_)===!0&&(d[m]=_.reverse())}let y=as.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=y.length;m<g;m++){let _=y[m],R=_[0]+u,v=_[1]+u,A=_[2]+u;n.push(R,v,A),a+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return O1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function O1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var ve=class i extends Be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new ot,f=new ot,p=[],d=[],y=[],m=[];for(let g=0;g<=n;g++){let _=[],R=g/n,v=o+R*l,A=t*Math.cos(v),E=Math.sqrt(t*t-A*A),x=0;g===0&&o===0?x=.5/e:g===n&&a===Math.PI&&(x=-.5/e);for(let M=0;M<=e;M++){let Q=M/e,b=s+Q*r;u.x=-E*Math.cos(b),u.y=A,u.z=E*Math.sin(b),d.push(u.x,u.y,u.z),f.copy(u).normalize(),y.push(f.x,f.y,f.z),m.push(Q+x,1-R),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let R=h[g][_+1],v=h[g][_],A=h[g+1][_],E=h[g+1][_+1];(g!==0||o>0)&&p.push(R,v,E),(g!==n-1||a<Math.PI)&&p.push(v,A,E)}this.setIndex(p),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(y,3)),this.setAttribute("uv",new he(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cn=class i extends Be{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let a=[],c=[],h=[],u=[],f=new ot,p=new ot,d=new ot;for(let y=0;y<=n;y++){let m=o+y/n*l;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(t+e*Math.cos(m))*Math.cos(_),p.y=(t+e*Math.cos(m))*Math.sin(_),p.z=e*Math.sin(m),c.push(p.x,p.y,p.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(y/n)}}for(let y=1;y<=n;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,R=(s+1)*(y-1)+m,v=(s+1)*y+m;a.push(g,_,v),a.push(_,R,v)}this.setIndex(a),this.setAttribute("position",new he(c,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Sn=class i extends Be{constructor(t=new ya(new ot(-1,-1,0),new ot(-1,1,0),new ot(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new ot,a=new ot,c=new Dt,h=new ot,u=[],f=[],p=[],d=[];y(),this.setIndex(d),this.setAttribute("position",new he(u,3)),this.setAttribute("normal",new he(f,3)),this.setAttribute("uv",new he(p,2));function y(){for(let R=0;R<e;R++)m(R);m(r===!1?e:0),_(),g()}function m(R){h=t.getPointAt(R/e,h);let v=o.normals[R],A=o.binormals[R];for(let E=0;E<=s;E++){let x=E/s*Math.PI*2,M=Math.sin(x),Q=-Math.cos(x);a.x=Q*v.x+M*A.x,a.y=Q*v.y+M*A.y,a.z=Q*v.z+M*A.z,a.normalize(),f.push(a.x,a.y,a.z),l.x=h.x+n*a.x,l.y=h.y+n*a.y,l.z=h.z+n*a.z,u.push(l.x,l.y,l.z)}}function g(){for(let R=1;R<=e;R++)for(let v=1;v<=s;v++){let A=(s+1)*(R-1)+(v-1),E=(s+1)*R+(v-1),x=(s+1)*R+v,M=(s+1)*(R-1)+v;d.push(A,E,M),d.push(E,x,M)}}function _(){for(let R=0;R<=e;R++)for(let v=0;v<=s;v++)c.x=R/e,c.y=v/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new fc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Xd(s))s.isRenderTargetTexture?(Ae("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Xd(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ii(i){let t={};for(let e=0;e<i.length;e++){let n=Tr(i[e]);for(let s in n)t[s]=n[s]}return t}function Xd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function F1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xe.workingColorSpace}var zp={clone:Tr,merge:ii},B1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,z1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=B1,this.fragmentShader=z1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=F1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Dt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ue().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pc=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},le=class extends Yi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xh,this.normalScale=new Dt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var mc=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Kr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function kl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lu,endingEnd:Lu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case Du:r=t,l=2*e-n;break;case Nu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case Du:o=t,a=2*n-e;break;case Nu:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-e)/(s-e),y=d*d,m=y*d,g=-f*m+2*f*y-f*d,_=(1+f)*m+(-1.5-2*f)*y+(-.5+f)*d+1,R=(-1-p)*m+(1.5+p)*y+.5*d,v=p*m-p*y;for(let A=0;A!==l;++A)r[A]=g*o[h+A]+_*o[c+A]+R*o[a+A]+v*o[u+A];return r}},_c=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==l;++f)r[f]=o[c+f]*u+o[a+f]*h;return r}},yc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vc=class extends Xs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-e)/(s-e),y=1-d;for(let m=0;m!==l;++m)r[m]=o[c+m]*y+o[a+m]*d;return r}let f=l*2,p=t-1;for(let d=0;d!==l;++d){let y=o[c+d],m=o[a+d],g=p*f+d*2,_=u[g],R=u[g+1],v=t*f+d*2,A=h[v],E=h[v+1],x=H1(n,e,_,A,s);r[d]=kp(x,y,R,E,m)}return r}};function kp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function k1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function H1(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=kp(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let a=k1(r,t,e,n,s);if(Math.abs(a)<1e-10)break;r=Math.max(0,Math.min(1,r-l/a))}return r}var Ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Kr(e,this.TimeBufferType),this.values=Kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Kr(t.times,Array),values:Kr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),kl(t.settings)&&(n.settings={inTangents:Kr(t.settings.inTangents,Array),outTangents:Kr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case sa:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case Xl:e=this.InterpolantFactoryMethodSmooth;break;case Iu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ae("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return sa;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return Xl;case this.InterpolantFactoryMethodBezier:return Iu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;kl(this.settings)&&(qd(this.settings.inTangents,t),qd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;kl(this.settings)&&(Yd(this.settings.inTangents,t),Yd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Te("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){Te("KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){Te("KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Rg(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){Te("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Xl,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,f=u-n,p=u+n;for(let d=0;d!==n;++d){let y=e[u+d];if(y!==e[f+d]||y!==e[p+d]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,f=o*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,kl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Yd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ci.prototype.ValueTypeName="";Ci.prototype.TimeBufferType=Float32Array;Ci.prototype.ValueBufferType=Float32Array;Ci.prototype.DefaultInterpolation=nc;var qs=class extends Ci{constructor(t,e,n){super(t,e,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=sa;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="color";var Mc=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="number";var Sc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)li.slerpFlat(r,0,o,c-l,o,c,a);return r}},wa=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};wa.prototype.ValueTypeName="quaternion";wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends Ci{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=sa;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends Ci{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="vector";var Yl={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&($d(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!$d(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function $d(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Ec=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Hp=new Ec,bo=class{constructor(t){this.manager=t!==void 0?t:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Jr=new WeakMap,Tc=class extends bo{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Yl.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let u=Jr.get(o);u===void 0&&(u=[],Jr.set(o,u)),u.push({onLoad:e,onError:s})}return o}let l=oo("img");function a(){h(),e&&e(this);let u=Jr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Jr.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),Yl.remove(`image:${t}`);let f=Jr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}Jr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",a,!1),l.removeEventListener("error",c,!1)}return l.addEventListener("load",a,!1),l.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),Yl.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Ea=class extends bo{constructor(t){super(t)}load(t,e,n,s){let r=new ei,o=new Tc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Mo=class extends Rn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ta=class extends Mo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cu=new Oe,Zd=new ot,jd=new ot,Aa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Dt(512,512),this.mapType=xi,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vs,this._frameExtents=new Dt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Zd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zd),jd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jd),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,a=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ro||t.reversedDepth?e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+a,0,.5*l,0,.5*l+c,0,0,.5,.5,0,0,0,1),e.multiply(Cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Hl=new ot,Gl=new li,ss=new ot,Ra=class extends Rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Hl,Gl,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,ss.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Hl,Gl,ss),ss.x===1&&ss.y===1&&ss.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Hl,Gl,ss.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Hs=new ot,Kd=new Dt,Jd=new Dt,ti=class extends Ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Hs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z),Hs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hs.x,Hs.y).multiplyScalar(-t/Hs.z)}getViewSize(t,e){return this.getViewBounds(t,Kd,Jd),e.subVectors(Jd,Kd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ta*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var zu=class extends Aa{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}},Ca=class extends Mo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new zu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Pa=class extends Ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends Aa{constructor(){super(new Pa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},So=class extends Mo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Rn.DEFAULT_UP),this.updateMatrix(),this.target=new Rn,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qr=-90,to=1,wo=class extends Rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(Qr,to,t,e);s.layers=this.layers,this.add(s);let r=new ti(Qr,to,t,e);r.layers=this.layers,this.add(r);let o=new ti(Qr,to,t,e);o.layers=this.layers,this.add(o);let l=new ti(Qr,to,t,e);l.layers=this.layers,this.add(l);let a=new ti(Qr,to,t,e);a.layers=this.layers,this.add(a);let c=new ti(Qr,to,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===ro)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=y,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Ac=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mf="\\[\\]\\.:\\/",G1=new RegExp("["+Mf+"]","g"),Sf="[^"+Mf+"]",V1="[^"+Mf.replace("\\.","")+"]",W1=/((?:WC+[\/:])*)/.source.replace("WC",Sf),X1=/(WCOD+)?/.source.replace("WCOD",V1),q1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sf),Y1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sf),$1=new RegExp("^"+W1+X1+q1+Y1+"$"),Z1=["material","materials","bones","map"],Vl=["__proto__","constructor","prototype"],Hu=class{constructor(t,e,n){let s=n||gn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},gn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(G1,"")}static parseTrackName(t){let e=$1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Z1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ae("PropertyBinding: No target node found for track: "+this.path+".");return}if(Vl.includes(n)||Vl.includes(e.objectIndex)||Vl.includes(s)||Vl.includes(r)){Te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;Te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gn.Composite=Hu;gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gn.prototype.GetterByBindingType=[gn.prototype._getValue_direct,gn.prototype._getValue_array,gn.prototype._getValue_arrayElement,gn.prototype._getValue_toArray];gn.prototype.SetterByBindingTypeAndVersioning=[[gn.prototype._setValue_direct,gn.prototype._setValue_direct_setNeedsUpdate,gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_array,gn.prototype._setValue_array_setNeedsUpdate,gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_arrayElement,gn.prototype._setValue_arrayElement_setNeedsUpdate,gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_fromArray,gn.prototype._setValue_fromArray_setNeedsUpdate,gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var cM=new Float32Array(1);var Qd=new Oe,Ia=class{constructor(t,e,n=0,s=1/0){this.ray=new Es(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new ho,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Te("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qd),this}intersectObject(t,e=!0,n=[]){return Gu(t,this,n,e),n.sort(tp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gu(t[s],this,n,e);return n.sort(tp),n}};function tp(i,t){return i.distance-t.distance}function Gu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,l=r.length;o<l;o++)Gu(r[o],t,e,!0)}}var $s=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Le(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Le(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Vu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var ep=new ot,Wl=new ot,eo=new ot,no=new ot,Pu=new ot,j1=new ot,K1=new ot,La=class{constructor(t=new ot,e=new ot){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){ep.subVectors(t,this.start),Wl.subVectors(this.end,this.start);let n=Wl.dot(Wl);if(n===0)return 0;let r=Wl.dot(ep)/n;return e&&(r=Le(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=j1,n=K1){let s=10000000000000001e-32,r,o,l=this.start,a=t.start,c=this.end,h=t.end;eo.subVectors(c,l),no.subVectors(h,a),Pu.subVectors(l,a);let u=eo.dot(eo),f=no.dot(no),p=no.dot(Pu);if(u<=s&&f<=s)return e.copy(l),n.copy(a),e.distanceToSquared(n);if(u<=s)r=0,o=p/f,o=Le(o,0,1);else{let d=eo.dot(Pu);if(f<=s)o=0,r=Le(-d/u,0,1);else{let y=eo.dot(no),m=u*f-y*y;m!==0?r=Le((y*p-d*f)/m,0,1):r=0,o=(y*r+p)/f,o<0?(o=0,r=Le(-d/u,0,1)):o>1&&(o=1,r=Le((y-d)/u,0,1))}}return e.copy(l).addScaledVector(eo,r),n.copy(a).addScaledVector(no,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Da=class extends Xi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function wf(i,t,e,n){let s=J1(n);switch(e){case hf:return i*t;case Fc:return i*t/s.components*s.byteLength;case Bc:return i*t/s.components*s.byteLength;case Qs:return i*t*2/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case uf:return i*t*3/s.components*s.byteLength;case ji:return i*t*4/s.components*s.byteLength;case kc:return i*t*4/s.components*s.byteLength;case Oa:case Fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(t,8)/4;case Hc:case Vc:return Math.max(i,8)*Math.max(t,8)/2;case Xc:case qc:case $c:case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Yc:case ka:case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case nh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ch:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case uh:case fh:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ph:case mh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ha:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function J1(i){switch(i){case xi:case of:return{byteLength:1,components:1};case Ao:case af:case Zi:return{byteLength:2,components:1};case Uc:case Oc:return{byteLength:2,components:4};case $i:case Nc:case hi:return{byteLength:4,components:1};case lf:case cf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ae("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function c0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function ix(i){let t=new WeakMap;function e(a,c){let h=a.array,u=a.usage,f=h.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,h,u),a.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,a),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let p=0;for(let d=1;d<f.length;d++){let y=f[p],m=f[d];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++p,f[p]=m)}f.length=p+1;for(let d=0,y=f.length;d<y;d++){let m=f[d];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a,c){return a.start-c.start}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function l(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:r,remove:o,update:l}}var sx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,rx=`#ifdef USE_ALPHAHASH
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
#endif`,ox=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ax=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,lx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,cx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hx=`#ifdef USE_AOMAP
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
#endif`,ux=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fx=`#ifdef USE_BATCHING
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
#endif`,dx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,px=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,mx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,gx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xx=`#ifdef USE_IRIDESCENCE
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
#endif`,_x=`#ifdef USE_BUMPMAP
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
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Sx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,wx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ax=`#define PI 3.141592653589793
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
} // validated`,Rx=`vec3 transformedNormal = objectNormal;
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
#endif`,Cx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Lx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Ox=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Fx=`#ifdef USE_ENVMAP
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
#endif`,Bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,zx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wx=`#ifdef USE_GRADIENTMAP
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
}`,Xx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$x=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zx=`#ifdef USE_ANISOTROPY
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
#endif`,jx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Jx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,t_=`PhysicalMaterial material;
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
#endif`,e_=`uniform sampler2D dfgLUT;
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
}`,n_=`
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
#endif`,i_=`#if defined( RE_IndirectDiffuse )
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
#endif`,s_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,r_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,o_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,a_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,l_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,c_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,h_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,u_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,f_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,d_=`#if defined( USE_POINTS_UV )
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
#endif`,p_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,m_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,g_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,x_=`#if defined( USE_MORPHCOLORS )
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
#endif`,__=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,y_=`#ifdef USE_MORPHTARGETS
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
#endif`,v_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,b_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,S_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,w_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,T_=`#ifdef USE_NORMALMAP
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
#endif`,A_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,R_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,C_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,P_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,L_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,D_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,N_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,U_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,O_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,F_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,B_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,z_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,k_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,H_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,G_=`float getShadowMask() {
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
}`,V_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,W_=`#ifdef USE_SKINNING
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
#endif`,X_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,q_=`#ifdef USE_SKINNING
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
#endif`,Y_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Z_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,j_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,K_=`#ifdef USE_TRANSMISSION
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
#endif`,J_=`#ifdef USE_TRANSMISSION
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
#endif`,Q_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ey=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,sy=`uniform sampler2D t2D;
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
}`,ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,oy=`uniform float backgroundBlurriness;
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
}`,ay=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cy=`#include <common>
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
}`,hy=`#if DEPTH_PACKING == 3200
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
}`,uy=`#define DISTANCE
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
}`,fy=`#define DISTANCE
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
}`,dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,py=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`uniform float scale;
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
}`,gy=`uniform vec3 diffuse;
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
}`,xy=`#include <common>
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
}`,_y=`uniform vec3 diffuse;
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
}`,yy=`#define LAMBERT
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
}`,vy=`#define LAMBERT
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
}`,by=`#define MATCAP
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
}`,My=`#define MATCAP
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
}`,Sy=`#define NORMAL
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
}`,wy=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,Ty=`#define PHONG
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
}`,Ay=`#define STANDARD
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
}`,Ry=`#define STANDARD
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
}`,Cy=`#define TOON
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
}`,Py=`#define TOON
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
}`,Iy=`uniform float size;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Ny=`uniform vec3 color;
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
}`,Uy=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:sx,alphahash_pars_fragment:rx,alphamap_fragment:ox,alphamap_pars_fragment:ax,alphatest_fragment:lx,alphatest_pars_fragment:cx,aomap_fragment:hx,aomap_pars_fragment:ux,batching_pars_vertex:fx,batching_vertex:dx,begin_vertex:px,beginnormal_vertex:mx,bsdfs:gx,iridescence_fragment:xx,bumpmap_pars_fragment:_x,clipping_planes_fragment:yx,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:bx,clipping_planes_vertex:Mx,color_fragment:Sx,color_pars_fragment:wx,color_pars_vertex:Ex,color_vertex:Tx,common:Ax,defaultnormal_vertex:Rx,displacementmap_pars_vertex:Cx,displacementmap_vertex:Px,emissivemap_fragment:Ix,emissivemap_pars_fragment:Lx,colorspace_fragment:Dx,colorspace_pars_fragment:Nx,envmap_fragment:Ux,envmap_common_pars_fragment:Ox,envmap_pars_fragment:Fx,envmap_pars_vertex:Bx,envmap_physical_pars_fragment:Zx,envmap_vertex:zx,fog_vertex:kx,fog_pars_vertex:Hx,fog_fragment:Gx,fog_pars_fragment:Vx,gradientmap_pars_fragment:Wx,lightmap_pars_fragment:Xx,lights_lambert_fragment:qx,lights_lambert_pars_fragment:Yx,lights_pars_begin:$x,lights_toon_fragment:jx,lights_toon_pars_fragment:Kx,lights_phong_fragment:Jx,lights_phong_pars_fragment:Qx,lights_physical_fragment:t_,lights_physical_pars_fragment:e_,lights_fragment_begin:n_,lights_fragment_maps:i_,lights_fragment_end:s_,lightprobes_pars_fragment:r_,logdepthbuf_fragment:o_,logdepthbuf_pars_fragment:a_,logdepthbuf_pars_vertex:l_,logdepthbuf_vertex:c_,map_fragment:h_,map_pars_fragment:u_,map_particle_fragment:f_,map_particle_pars_fragment:d_,metalnessmap_fragment:p_,metalnessmap_pars_fragment:m_,morphinstance_vertex:g_,morphcolor_vertex:x_,morphnormal_vertex:__,morphtarget_pars_vertex:y_,morphtarget_vertex:v_,normal_fragment_begin:b_,normal_fragment_maps:M_,normal_pars_fragment:S_,normal_pars_vertex:w_,normal_vertex:E_,normalmap_pars_fragment:T_,clearcoat_normal_fragment_begin:A_,clearcoat_normal_fragment_maps:R_,clearcoat_pars_fragment:C_,iridescence_pars_fragment:P_,opaque_fragment:I_,packing:L_,premultiplied_alpha_fragment:D_,project_vertex:N_,dithering_fragment:U_,dithering_pars_fragment:O_,roughnessmap_fragment:F_,roughnessmap_pars_fragment:B_,shadowmap_pars_fragment:z_,shadowmap_pars_vertex:k_,shadowmap_vertex:H_,shadowmask_pars_fragment:G_,skinbase_vertex:V_,skinning_pars_vertex:W_,skinning_vertex:X_,skinnormal_vertex:q_,specularmap_fragment:Y_,specularmap_pars_fragment:$_,tonemapping_fragment:Z_,tonemapping_pars_fragment:j_,transmission_fragment:K_,transmission_pars_fragment:J_,uv_pars_fragment:Q_,uv_pars_vertex:ty,uv_vertex:ey,worldpos_vertex:ny,background_vert:iy,background_frag:sy,backgroundCube_vert:ry,backgroundCube_frag:oy,cube_vert:ay,cube_frag:ly,depth_vert:cy,depth_frag:hy,distance_vert:uy,distance_frag:fy,equirect_vert:dy,equirect_frag:py,linedashed_vert:my,linedashed_frag:gy,meshbasic_vert:xy,meshbasic_frag:_y,meshlambert_vert:yy,meshlambert_frag:vy,meshmatcap_vert:by,meshmatcap_frag:My,meshnormal_vert:Sy,meshnormal_frag:wy,meshphong_vert:Ey,meshphong_frag:Ty,meshphysical_vert:Ay,meshphysical_frag:Ry,meshtoon_vert:Cy,meshtoon_frag:Py,points_vert:Iy,points_frag:Ly,shadow_vert:Dy,shadow_frag:Ny,sprite_vert:Uy,sprite_frag:Oy},Xa=class extends Ei{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Re(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Yn,blending:Mr});r.uniforms.tEquirect.value=e;let o=new Ge(s,r),l=e.minFilter;return e.minFilter===wr&&(e.minFilter=Mn),new wo(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},bh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new wo(1,10,null),this._boxMesh=new Ge(new Re(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Ps||t.mapping===Js?(this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gp(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Vp(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Mh(i,t,e){return new Xa(i,{minFilter:wr,generateMipmaps:t,type:Zi,colorSpace:ra,depthBuffer:e})}function Co(i,t,e){return new gi({name:i,uniforms:t,vertexShader:Ie.cube_vert,fragmentShader:e,side:Yn,blending:Mr,depthTest:!1,depthWrite:!1})}function Gp(i){return Co(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}var Fy=256,Wp=256,By=512,Af=class{constructor(t){this._cubeMapGenerator=new bh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ga(6/r),16),Fy),l=Math.min(2*o,Wp),a=2/l,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-a*a/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Mh(o,!1,!1),n.texture.minFilter=Mn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=zy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/l),f.sourceSize.value=l,f.radius.value=o>16?Math.ceil(4*h/a):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ps||t.mapping===Js?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ga(s),Wp),By);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Mh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function zy(){return Co("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var ce={common:{diffuse:{value:new oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ue}},envmap:{envMap:{value:null},envMapRotation:{value:new Ue},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ue}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ue}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ue},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ue},normalScale:{value:new Dt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ue},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ue}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ue}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ue}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new oe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0},uvTransform:{value:new Ue}},sprite:{diffuse:{value:new oe(16777215)},opacity:{value:1},center:{value:new Dt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ue},alphaMap:{value:null},alphaMapTransform:{value:new Ue},alphaTest:{value:0}}},ps={basic:{uniforms:ii([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:ii([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},envMapIntensity:{value:1}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:ii([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},specular:{value:new oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:ii([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:ii([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new oe(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:ii([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:ii([ce.points,ce.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:ii([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:ii([ce.common,ce.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:ii([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:ii([ce.sprite,ce.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ue},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ue}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distance:{uniforms:ii([ce.common,ce.displacementmap,{referencePosition:{value:new ot},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distance_vert,fragmentShader:Ie.distance_frag},shadow:{uniforms:ii([ce.lights,ce.fog,{color:{value:new oe(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};ps.physical={uniforms:ii([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ue},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ue},clearcoatNormalScale:{value:new Dt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ue},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ue},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ue},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ue},sheen:{value:0},sheenColor:{value:new oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ue},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ue},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ue},transmissionSamplerSize:{value:new Dt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ue},attenuationDistance:{value:0},attenuationColor:{value:new oe(0)},specularColor:{value:new oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ue},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ue},anisotropyVector:{value:new Dt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ue}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var yh={r:0,b:0,g:0},ky=new Oe,h0=new Ue;h0.set(-1,0,0,0,1,0,0,0,1);function Hy(i,t,e,n,s,r){let o=new oe(0),l=s===!0?0:1,a,c,h=null,u=0,f=null,p=new WeakMap,d=null;function y(A){let E=A.isScene===!0?A.background:null;if(E&&E.isTexture){let x=E.mapping;(x===Ps||x===Js||x===Na||x===Ua)&&A.backgroundBlurriness>0&&E.isPMREMTexture===!1?E=m(A):E=t.get(E)}return E}function m(A){let E=A.background,x=p.get(A);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},p.set(A,x));let M=A.backgroundBlurriness;if(x.texture!==E||x.version!==E.pmremVersion||x.blurriness!==M){let Q=E.image;if(!(Q&&(E.isCubeTexture===!0?Q.length===6&&Q.includes(void 0)===!1:Q.height>0)))return null;d===null&&(d=new Af(i)),x.renderTarget=d.fromTexture(E,M,x.renderTarget),x.texture!==E&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),E.addEventListener("dispose",x.onTextureDispose),x.texture=E),x.version=E.pmremVersion,x.blurriness=M}return x.renderTarget.texture}function g(A){let E=!1,x=y(A);x===null?R(o,l):x&&x.isColor&&(R(x,1),E=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||E)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(A,E){let x=y(E);x&&x.isCubeTexture?(c===void 0&&(c=new Ge(new Re(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Tr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:Yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,Q,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ky.makeRotationFromEuler(E.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(h0),c.material.toneMapped=Xe.getTransfer(x.colorSpace)!==en,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(a===void 0&&(a=new Ge(new ke(2,2),new gi({name:"BackgroundMaterial",uniforms:Tr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:Ks,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=x,a.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,a.material.toneMapped=Xe.getTransfer(x.colorSpace)!==en,x.matrixAutoUpdate===!0&&x.updateMatrix(),a.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(a.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),a.layers.enableAll(),A.unshift(a,a.geometry,a.material,0,0,null))}function R(A,E){A.getRGB(yh,bf(i)),e.buffers.color.setClear(yh.r,yh.g,yh.b,E,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0),p=new WeakMap,d!==null&&(d.dispose(),d=null)}return{getClearColor:function(){return o},setClearColor:function(A,E=1){o.set(A),l=E,R(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,R(o,l)},render:g,addToRenderList:_,dispose:v}}function Gy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function l(L,G,F,z,C){let P=!1,N=u(L,z,F,G);r!==N&&(r=N,c(r.object)),P=p(L,z,F,C),P&&d(L,z,F,C),C!==null&&t.update(C,i.ELEMENT_ARRAY_BUFFER),(P||o)&&(o=!1,v(L,G,F,z),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(C).buffer))}function a(){return i.createVertexArray()}function c(L){return i.bindVertexArray(L)}function h(L){return i.deleteVertexArray(L)}function u(L,G,F,z){let C=z.wireframe===!0,P=n[G.id];P===void 0&&(P={},n[G.id]=P);let N=L.isInstancedMesh===!0?L.id:0,O=P[N];O===void 0&&(O={},P[N]=O);let T=O[F.id];T===void 0&&(T={},O[F.id]=T);let k=T[C];return k===void 0&&(k=f(a()),T[C]=k),k}function f(L){let G=[],F=[],z=[];for(let C=0;C<e;C++)G[C]=0,F[C]=0,z[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:F,attributeDivisors:z,object:L,attributes:{},index:null}}function p(L,G,F,z){let C=r.attributes,P=G.attributes,N=0,O=F.getAttributes();for(let T in O)if(O[T].location>=0){let Z=C[T],w=P[T];if(w===void 0&&(T==="instanceMatrix"&&L.instanceMatrix&&(w=L.instanceMatrix),T==="instanceColor"&&L.instanceColor&&(w=L.instanceColor)),Z===void 0||Z.attribute!==w||w&&Z.data!==w.data)return!0;N++}return r.attributesNum!==N||r.index!==z}function d(L,G,F,z){let C={},P=G.attributes,N=0,O=F.getAttributes();for(let T in O)if(O[T].location>=0){let Z=P[T];Z===void 0&&(T==="instanceMatrix"&&L.instanceMatrix&&(Z=L.instanceMatrix),T==="instanceColor"&&L.instanceColor&&(Z=L.instanceColor));let w={};w.attribute=Z,Z&&Z.data&&(w.data=Z.data),C[T]=w,N++}r.attributes=C,r.attributesNum=N,r.index=z}function y(){let L=r.newAttributes;for(let G=0,F=L.length;G<F;G++)L[G]=0}function m(L){g(L,0)}function g(L,G){let F=r.newAttributes,z=r.enabledAttributes,C=r.attributeDivisors;F[L]=1,z[L]===0&&(i.enableVertexAttribArray(L),z[L]=1),C[L]!==G&&(i.vertexAttribDivisor(L,G),C[L]=G)}function _(){let L=r.newAttributes,G=r.enabledAttributes;for(let F=0,z=G.length;F<z;F++)G[F]!==L[F]&&(i.disableVertexAttribArray(F),G[F]=0)}function R(L,G,F,z,C,P,N){N===!0?i.vertexAttribIPointer(L,G,F,C,P):i.vertexAttribPointer(L,G,F,z,C,P)}function v(L,G,F,z){y();let C=z.attributes,P=F.getAttributes(),N=G.defaultAttributeValues;for(let O in P){let T=P[O];if(T.location>=0){let k=C[O];if(k===void 0&&(O==="instanceMatrix"&&L.instanceMatrix&&(k=L.instanceMatrix),O==="instanceColor"&&L.instanceColor&&(k=L.instanceColor)),k!==void 0){let Z=k.normalized,w=k.itemSize,I=t.get(k);if(I===void 0)continue;let U=I.buffer,W=I.type,H=I.bytesPerElement,Y=W===i.INT||W===i.UNSIGNED_INT||k.gpuType===Nc;if(k.isInterleavedBufferAttribute){let et=k.data,at=et.isInterleavedBuffer===!0?et.stride:et.itemSize,gt=k.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let pt=0;pt<T.locationSize;pt++)g(T.location+pt,et.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let pt=0;pt<T.locationSize;pt++)m(T.location+pt);i.bindBuffer(i.ARRAY_BUFFER,U);for(let pt=0;pt<T.locationSize;pt++)R(T.location+pt,w/T.locationSize,W,Z,at*H,(gt+w/T.locationSize*pt)*H,Y)}else{if(k.isInstancedBufferAttribute){for(let et=0;et<T.locationSize;et++)g(T.location+et,k.meshPerAttribute);L.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let et=0;et<T.locationSize;et++)m(T.location+et);i.bindBuffer(i.ARRAY_BUFFER,U);for(let et=0;et<T.locationSize;et++)R(T.location+et,w/T.locationSize,W,Z,w*H,w/T.locationSize*et*H,Y)}}else if(N!==void 0){let Z=N[O];if(Z!==void 0)switch(Z.length){case 2:i.vertexAttrib2fv(T.location,Z);break;case 3:i.vertexAttrib3fv(T.location,Z);break;case 4:i.vertexAttrib4fv(T.location,Z);break;default:i.vertexAttrib1fv(T.location,Z)}}}}_()}function A(){Q();for(let L in n){let G=n[L];for(let F in G){let z=G[F];for(let C in z){let P=z[C];for(let N in P)h(P[N].object),delete P[N];delete z[C]}}delete n[L]}}function E(L){if(n[L.id]===void 0)return;let G=n[L.id];for(let F in G){let z=G[F];for(let C in z){let P=z[C];for(let N in P)h(P[N].object),delete P[N];delete z[C]}}delete n[L.id]}function x(L){for(let G in n){let F=n[G];for(let z in F){let C=F[z];if(C[L.id]===void 0)continue;let P=C[L.id];for(let N in P)h(P[N].object),delete P[N];delete C[L.id]}}}function M(L){for(let G in n){let F=n[G],z=L.isInstancedMesh===!0?L.id:0,C=F[z];if(C!==void 0){for(let P in C){let N=C[P];for(let O in N)h(N[O].object),delete N[O];delete C[P]}delete F[z],Object.keys(F).length===0&&delete n[G]}}}function Q(){b(),o=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:Q,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:E,releaseStatesOfObject:M,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function Vy(i,t,e){let n;function s(a){n=a}function r(a,c){i.drawArrays(n,a,c),e.update(c,n,1)}function o(a,c,h){h!==0&&(i.drawArraysInstanced(n,a,c,h),e.update(c,n,h))}function l(a,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,a,0,c,0,h);let f=0;for(let p=0;p<h;p++)f+=c[p];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function Wy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==ji&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(x){let M=x===Zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==xi&&x!==hi&&!M&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function a(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(Ae("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Ae("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Ae("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:d,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:R,maxFragmentUniforms:v,maxSamples:A,samples:E}}function Xy(i){let t=this,e=null,n=0,s=!1,r=!1,o=new qn,l=new Ue,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let d=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||d===null||d.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,R=_*4,v=g.clippingState||null;a.value=v,v=h(d,f,R,p);for(let A=0;A!==R;++A)v[A]=e[A];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,d){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=a.value,d!==!0||m===null){let g=p+y*4,_=f.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let R=0,v=p;R!==y;++R,v+=4)o.copy(u[R]).applyMatrix4(_,l),o.normal.toArray(m,v),m[v+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var Xp=256,qy=3,Yy=20,u0=256,f0=16,$y=3,Zy=new ot,jy=new oe,Sh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new bh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=Zy}=r,a=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=a.autoClear,f=a.autoClearColor,p=a.autoClearDepth,d=a.autoClearStencil,y=t.background;a.autoClear=!0,a.autoClearColor=!0,a.autoClearDepth=!0,a.autoClearStencil=!0,y===null&&(t.background=a.getClearColor(jy));let m=new wo(n,s,h);return m.position.copy(l),m.update(a,t),a.autoClear=u,a.autoClearColor=f,a.autoClearDepth=p,a.autoClearStencil=d,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Xp,Ga(t))}_fromTexture(t,e){t.mapping===Ps||t.mapping===Js?this._setSize(t.image.length===0?Xp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Mh(t,!1,!1),n=Math.log2(t)-qy;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Mh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ky(),this._integrationMaterial=Jy());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/f0);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-$y)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let a=l>0?Math.log2(e)+.5*Math.log2(6/(u0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=a,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Qy());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Ky(){return Co("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${u0}u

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
	`)}function Jy(){return Co("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:f0}},`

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
	`)}function Qy(){return Co("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Yy}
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
	`)}function t2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,p=!1){return f==null?null:p?o(f):r(f)}function r(f){if(f&&f.isTexture){let p=f.mapping;if(p===Na||p===Ua)if(t.has(f)){let d=t.get(f).texture;return l(d,f.mapping)}else{let d=f.image;if(d&&d.height>0){let y=new Xa(d.height);return y.fromEquirectangularTexture(i,f),t.set(f,y),f.addEventListener("dispose",c),l(y.texture,f.mapping)}else return null}}return f}function o(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,d=p===Na||p===Ua,y=p===Ps||p===Js;if(d||y){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Sh(i)),m=d?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let _=f.image;return d&&_&&_.height>0||y&&_&&a(_)?(n===null&&(n=new Sh(i)),m=d?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function l(f,p){return p===Na?f.mapping=Ps:p===Ua&&(f.mapping=Js),f}function a(f){let p=0,d=6;for(let y=0;y<d;y++)f[y]!==void 0&&p++;return p===d}function c(f){let p=f.target;p.removeEventListener("dispose",c);let d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function h(f){let p=f.target;p.removeEventListener("dispose",h);let d=e.get(p);d!==void 0&&(e.delete(p),d.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function e2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&os("WebGLRenderer: "+n+" extension not supported."),s}}}function n2(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(d=>delete s[d]);function l(d){a(d.target)}function a(d){d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);d.removeEventListener("dispose",l),delete s[d.id],o.unregister(d);let y=r.get(d);y&&(t.remove(y),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function c(d,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),o.register(y,y.id,y),e.memory.geometries++),y}function h(d){let y=d.attributes;for(let m in y)t.update(y[m],i.ARRAY_BUFFER)}function u(d){let y=d.index,m=d.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,R=m.count>=65535?po:fo,v=new R(Math.ceil(_/3)*6,1),A=v.array;if(y!==null){let x=y.array;g=y.version;for(let M=0,Q=0;M<_;M+=3){let b=x[M+0],L=x[M+1],G=x[M+2];A[Q++]=b,A[Q++]=L,A[Q++]=L,A[Q++]=G,A[Q++]=G,A[Q++]=b}}else{g=m.version;for(let x=0,M=0;x<_;x+=3){let Q=x+0,b=x+1,L=x+2;A[M++]=Q,A[M++]=b,A[M++]=b,A[M++]=L,A[M++]=L,A[M++]=Q}}v.version=g;let E=r.get(d);E&&t.remove(E),r.set(d,v)}function f(d){let y=r.get(d);if(y){let m=d.index;m!==null&&y.version<m.version&&u(d)}else u(d);return r.get(d)}function p(){for(let d in s){let y=s[d].deref();y!==void 0&&a(y)}}return{get:c,update:h,getWireframeAttribute:f,dispose:p}}function i2(i,t,e){let n;function s(u){n=u}let r,o;function l(u){r=u.type,o=u.bytesPerElement}function a(u,f){i.drawElements(n,f,r,u*o),e.update(f,n,1)}function c(u,f,p){p!==0&&(i.drawElementsInstanced(n,f,r,u*o,p),e.update(f,n,p))}function h(u,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,p);let y=0;for(let m=0;m<p;m++)y+=f[m];e.update(y,n,1)}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h}function s2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Te("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r2(i,t,e){let n=new WeakMap,s=new Ke;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(l);if(f===void 0||f.count!==u){let Q=function(){x.dispose(),n.delete(l),l.removeEventListener("dispose",Q)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,d=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],g=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],R=0;p===!0&&(R=1),d===!0&&(R=2),y===!0&&(R=3);let v=l.attributes.position.count*R,A=1;v>t.maxTextureSize&&(A=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*A*4*u),x=new la(E,v,A,u);x.type=hi,x.needsUpdate=!0;let M=R*4;for(let b=0;b<u;b++){let L=m[b],G=g[b],F=_[b],z=v*A*4*b;for(let C=0;C<L.count;C++){let P=C*M;p===!0&&(s.fromBufferAttribute(L,C),E[z+P+0]=s.x,E[z+P+1]=s.y,E[z+P+2]=s.z,E[z+P+3]=0),d===!0&&(s.fromBufferAttribute(G,C),E[z+P+4]=s.x,E[z+P+5]=s.y,E[z+P+6]=s.z,E[z+P+7]=0),y===!0&&(s.fromBufferAttribute(F,C),E[z+P+8]=s.x,E[z+P+9]=s.y,E[z+P+10]=s.z,E[z+P+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Dt(v,A)},n.set(l,f),l.addEventListener("dispose",Q)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let d=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",d),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function o2(i,t,e,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return f}function l(){r=new WeakMap}function a(c){let h=c.target;h.removeEventListener("dispose",a),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var a2={[ju]:"LINEAR_TONE_MAPPING",[Ku]:"REINHARD_TONE_MAPPING",[Ju]:"CINEON_TONE_MAPPING",[Qu]:"ACES_FILMIC_TONE_MAPPING",[ef]:"AGX_TONE_MAPPING",[nf]:"NEUTRAL_TONE_MAPPING",[tf]:"CUSTOM_TONE_MAPPING"};function l2(i,t,e,n,s,r){let o=new Ei(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,a=null,c=null,h=new Be;h.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new he([0,2,0,0,2,0],2));let u=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ge(h,u),p=new Pa(-1,1,1,-1,0,1),d=null,y=null,m=!1,g,_=null,R=[],v=!1,A=performance.now();this.setSize=function(E,x){o.setSize(E,x),l!==null&&l.setSize(E,x),a!==null&&a.setSize(E,x);for(let M=0;M<R.length;M++){let Q=R[M];Q.setSize&&Q.setSize(E,x)}},this.setEffects=function(E){R=E,v=R.length>0&&R[0].isRenderPass===!0;let x=o.width,M=o.height;R.length>0&&l===null&&(l=new Ei(x,M,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),a=new Ei(x,M,{type:Zi,depthBuffer:!1,stencilBuffer:!1}));let Q=s===!0&&R.some(b=>b.needsDepthTexture===!0);Q!==(o.depthTexture!==null)&&(Q===!0&&c===null&&(c=new Ts(x,M),r===!0&&(c.format=fs,c.type=Er)),o.dispose(),o.depthTexture=Q?c:null,o.resolveDepthBuffer=Q,o.storeMultisampledDepthBuffer=Q);for(let b=0;b<R.length;b++){let L=R[b];L.setSize&&L.setSize(x,M),Q&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(E,x){if(m||E.toneMapping===us&&R.length===0)return!1;if(_=x,x!==null){let M=x.width,Q=x.height;(o.width!==M||o.height!==Q)&&this.setSize(M,Q)}return v===!1&&E.setRenderTarget(o),g=E.toneMapping,E.toneMapping=us,!0},this.hasRenderPass=function(){return v},this.end=function(E){E.toneMapping=g,m=!0;let x=performance.now(),M=(x-A)/1e3;A=x;let Q=o,b=l;for(let L=0;L<R.length;L++){let G=R[L];G.enabled!==!1&&(G.render(E,b,Q,M),G.needsSwap!==!1&&(Q=b,b=b===l?a:l))}if(d!==E.outputColorSpace||y!==E.toneMapping){d=E.outputColorSpace,y=E.toneMapping,u.defines={},Xe.getTransfer(d)===en&&(u.defines.SRGB_TRANSFER="");let L=a2[y];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=Q.texture,E.setRenderTarget(_),E.render(f,p),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var d0=new ei,p0=new Ts(1,1),m0=new da(1),g0=new la,x0=new rc,_0=new fa,qp=[],Yp=[],$p=new Float32Array(16),Zp=new Float32Array(9),jp=new Float32Array(4);function Po(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=qp[s];if(r===void 0&&(r=new Float32Array(s),qp[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function On(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eh(i,t){let e=Yp[t];e===void 0&&(e=new Int32Array(t),Yp[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2fv(this.addr,t),Fn(e,t)}}function u2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(On(e,t))return;i.uniform3fv(this.addr,t),Fn(e,t)}}function f2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4fv(this.addr,t),Fn(e,t)}}function d2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fn(e,t)}else{if(On(e,n))return;jp.set(n),i.uniformMatrix2fv(this.addr,!1,jp),Fn(e,n)}}function p2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fn(e,t)}else{if(On(e,n))return;Zp.set(n),i.uniformMatrix3fv(this.addr,!1,Zp),Fn(e,n)}}function m2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(On(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fn(e,t)}else{if(On(e,n))return;$p.set(n),i.uniformMatrix4fv(this.addr,!1,$p),Fn(e,n)}}function g2(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function x2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2iv(this.addr,t),Fn(e,t)}}function _2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;i.uniform3iv(this.addr,t),Fn(e,t)}}function y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4iv(this.addr,t),Fn(e,t)}}function v2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function b2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(On(e,t))return;i.uniform2uiv(this.addr,t),Fn(e,t)}}function M2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(On(e,t))return;i.uniform3uiv(this.addr,t),Fn(e,t)}}function S2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(On(e,t))return;i.uniform4uiv(this.addr,t),Fn(e,t)}}function Th(i){return i.version===0&&(i.compareFunction=pf,i.needsUpdate=!0),i}function w2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Th(p0):r=d0,e.setTexture2D(t||r,s)}function E2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||x0,s)}function T2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Th(m0):r=_0,e.setTextureCube(t||r,s)}function A2(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||g0,s)}function R2(i){switch(i){case 5126:return c2;case 35664:return h2;case 35665:return u2;case 35666:return f2;case 35674:return d2;case 35675:return p2;case 35676:return m2;case 5124:case 35670:return g2;case 35667:case 35671:return x2;case 35668:case 35672:return _2;case 35669:case 35673:return y2;case 5125:return v2;case 36294:return b2;case 36295:return M2;case 36296:return S2;case 35678:case 36198:case 36298:case 36306:case 35682:return w2;case 35679:case 36299:case 36307:return E2;case 35680:case 36300:case 36308:case 36293:return T2;case 36289:case 36303:case 36311:case 36292:return A2}}function C2(i,t){i.uniform1fv(this.addr,t)}function P2(i,t){let e=Po(t,this.size,2);i.uniform2fv(this.addr,e)}function I2(i,t){let e=Po(t,this.size,3);i.uniform3fv(this.addr,e)}function L2(i,t){let e=Po(t,this.size,4);i.uniform4fv(this.addr,e)}function D2(i,t){let e=Po(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N2(i,t){let e=Po(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U2(i,t){let e=Po(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function O2(i,t){i.uniform1iv(this.addr,t)}function F2(i,t){i.uniform2iv(this.addr,t)}function B2(i,t){i.uniform3iv(this.addr,t)}function z2(i,t){i.uniform4iv(this.addr,t)}function k2(i,t){i.uniform1uiv(this.addr,t)}function H2(i,t){i.uniform2uiv(this.addr,t)}function G2(i,t){i.uniform3uiv(this.addr,t)}function V2(i,t){i.uniform4uiv(this.addr,t)}function W2(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Th(p0):o=d0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function X2(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||x0,r[o])}function q2(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Th(m0):o=_0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function Y2(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);On(n,r)||(i.uniform1iv(this.addr,r),Fn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||g0,r[o])}function $2(i){switch(i){case 5126:return C2;case 35664:return P2;case 35665:return I2;case 35666:return L2;case 35674:return D2;case 35675:return N2;case 35676:return U2;case 5124:case 35670:return O2;case 35667:case 35671:return F2;case 35668:case 35672:return B2;case 35669:case 35673:return z2;case 5125:return k2;case 36294:return H2;case 36295:return G2;case 36296:return V2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return Y2}}var Rf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=R2(e.type)}},Cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=$2(e.type)}},Pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ef=/(\w+)(\])?(\[|\.)?/g;function Kp(i,t){i.seq.push(t),i.map[t.id]=t}function Z2(i,t,e){let n=i.name,s=n.length;for(Ef.lastIndex=0;;){let r=Ef.exec(n),o=Ef.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){Kp(e,c===void 0?new Rf(l,i,t):new Cf(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new Pf(l),Kp(e,u)),e=u}}}var Ro=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),a=t.getUniformLocation(e,l.name);Z2(l,a,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Jp(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var j2=37297,K2=0;function J2(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Qp=new Ue;function Q2(i){Xe._getMatrix(Qp,Xe.workingColorSpace,i);let t=`mat3( ${Qp.elements.map(e=>e.toFixed(4))} )`;switch(Xe.getTransfer(i)){case oa:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return Ae("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function t0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+J2(i.getShaderSource(t),l)}else return r}function tv(i,t){let e=Q2(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ev={[ju]:"Linear",[Ku]:"Reinhard",[Ju]:"Cineon",[Qu]:"ACESFilmic",[ef]:"AgX",[nf]:"Neutral",[tf]:"Custom"};function nv(i,t){let e=ev[t];return e===void 0?(Ae("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var vh=new ot;function iv(){Xe.getLuminanceCoefficients(vh);let i=vh.x.toFixed(4),t=vh.y.toFixed(4),e=vh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function rv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ov(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Wa(i){return i!==""}function e0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function n0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var av=/^[ \t]*#include +<([\w\d./]+)>/gm;function If(i){return i.replace(av,lv)}function lv(i,t){let e=Ie[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return If(e)}var cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function i0(i){return i.replace(cv,hv)}function hv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function s0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var uv={[br]:"SHADOWMAP_TYPE_PCF",[Eo]:"SHADOWMAP_TYPE_VSM"};function fv(i){return uv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dv={[Js]:"ENVMAP_MODE_REFRACTION"};function pv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mv={[Zu]:"ENVMAP_BLENDING_MULTIPLY",[_p]:"ENVMAP_BLENDING_MIX",[yp]:"ENVMAP_BLENDING_ADD"};function gv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mv[i.combine]||"ENVMAP_BLENDING_NONE"}function xv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=fv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pv(e),u=gv(e),f=sv(e),p=rv(r),d=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wa).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Wa).join(`
`),m.length>0&&(m+=`
`)):(y=[s0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),m=[s0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==us?"#define TONE_MAPPING":"",e.toneMapping!==us?Ie.tonemapping_pars_fragment:"",e.toneMapping!==us?nv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,tv("linearToOutputTexel",e.outputColorSpace),iv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),o=If(o),o=e0(o,e),o=n0(o,e),l=If(l),l=e0(l,e),l=n0(l,e),o=i0(o),l=i0(l),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===gf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===gf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+o,R=g+m+l,v=Jp(s,s.VERTEX_SHADER,_),A=Jp(s,s.FRAGMENT_SHADER,R);s.attachShader(d,v),s.attachShader(d,A),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function E(b){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(d)||"",G=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(A)||"",z=L.trim(),C=G.trim(),P=F.trim(),N=!0,O=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,v,A);else{let T=t0(s,v,"vertex"),k=t0(s,A,"fragment");Te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+z+`
`+T+`
`+k)}else z!==""?Ae("WebGLProgram: Program Info Log:",z):(C===""||P==="")&&(O=!1);O&&(b.diagnostics={runnable:N,programLog:z,vertexShader:{log:C,prefix:y},fragmentShader:{log:P,prefix:m}})}s.deleteShader(v),s.deleteShader(A),x=new Ro(s,d),M=ov(s,d)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(d,j2)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K2++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=v,this.fragmentShader=A,this}var _v=0,Lf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Df(t),e.set(t,n)),n}},Df=class{constructor(t){this.id=_v++,this.code=t,this.usedTimes=0}};function yv(i){return i===Qs||i===ka||i===Ha}function vv(i,t,e,n,s,r){let o=new ho,l=new Lf,a=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(x){return a.add(x),x===0?"uv":`uv${x}`}function d(x,M,Q,b,L,G){let F=b.fog,z=L.geometry,C=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,P=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=t.get(x.envMap||C,P),O=f[x.type],T=n.precision;x.precision!==null&&(T=n.getMaxPrecision(x.precision),T!==x.precision&&Ae("WebGLProgram.getParameters:",x.precision,"not supported, using",T,"instead."));let k=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Z=k!==void 0?k.length:0,w=0;z.morphAttributes.position!==void 0&&(w=1),z.morphAttributes.normal!==void 0&&(w=2),z.morphAttributes.color!==void 0&&(w=3);let I,U,W,H;if(O){let Xt=ps[O];I=Xt.vertexShader,U=Xt.fragmentShader}else{I=x.vertexShader,U=x.fragmentShader;let Xt=l.getVertexShaderStage(x),jt=l.getFragmentShaderStage(x);l.update(x,Xt,jt),W=Xt.id,H=jt.id}let Y=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),at=L.isInstancedMesh===!0,gt=L.isBatchedMesh===!0,pt=!!x.map,yt=!!x.matcap,ut=!!N,X=ut&&N.isPMREMTexture===!0,q=!!x.aoMap,B=!!x.lightMap,V=!!x.bumpMap&&x.wireframe===!1,it=!!x.normalMap,j=!!x.displacementMap,J=!!x.emissiveMap,ct=!!x.metalnessMap,_t=!!x.roughnessMap,dt=x.anisotropy>0,K=x.clearcoat>0,Vt=x.diffuseRoughness>0,Ot=x.dispersion>0,zt=x.retroreflectivity>0,Nt=x.iridescence>0,Yt=x.sheen>0,$t=x.transmission>0,ne=dt&&!!x.anisotropyMap,D=K&&!!x.clearcoatMap,S=K&&!!x.clearcoatNormalMap,ht=K&&!!x.clearcoatRoughnessMap,st=Vt&&!!x.diffuseRoughnessMap,tt=Nt&&!!x.iridescenceMap,ft=Nt&&!!x.iridescenceThicknessMap,vt=Yt&&!!x.sheenColorMap,lt=Yt&&!!x.sheenRoughnessMap,mt=!!x.specularMap,Tt=!!x.specularColorMap,Ht=!!x.specularIntensityMap,rt=$t&&!!x.transmissionMap,bt=$t&&!!x.thicknessMap,Mt=!!x.gradientMap,kt=!!x.alphaMap,Ft=x.alphaTest>0,Jt=!!x.alphaHash,te=!!x.extensions,Bt=us;x.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let Pt=X?N.isCompressedCubeTexture?N.image[0].mipmaps:N.mipmaps:null,Ut={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:I,fragmentShader:U,defines:x.defines,customVertexShaderID:W,customFragmentShaderID:H,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:T,batching:gt,batchingColor:gt&&L._colorsTexture!==null,instancing:at,instancingColor:at&&L.instanceColor!==null,instancingMorph:at&&L.morphTexture!==null,outputColorSpace:Y===null?i.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Xe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:pt,matcap:yt,envMap:ut,envMapMode:ut&&N.mapping,envMapPMREM:X,envMapMaxLod:X?Pt.length-1:null,envMapSize:X?Pt[0].width:null,aoMap:q,lightMap:B,bumpMap:V,normalMap:it,displacementMap:j,emissiveMap:J,normalMapObjectSpace:it&&x.normalMapType===Mp,normalMapTangentSpace:it&&x.normalMapType===xh,packedNormalMap:it&&x.normalMapType===xh&&yv(x.normalMap.format),metalnessMap:ct,roughnessMap:_t,anisotropy:dt,anisotropyMap:ne,clearcoat:K,clearcoatMap:D,clearcoatNormalMap:S,clearcoatRoughnessMap:ht,diffuseRoughness:Vt,diffuseRoughnessMap:st,dispersion:Ot,retroreflection:zt,iridescence:Nt,iridescenceMap:tt,iridescenceThicknessMap:ft,sheen:Yt,sheenColorMap:vt,sheenRoughnessMap:lt,specularMap:mt,specularColorMap:Tt,specularIntensityMap:Ht,transmission:$t,transmissionMap:rt,thicknessMap:bt,gradientMap:Mt,opaque:x.transparent===!1&&x.blending===To&&x.alphaToCoverage===!1,alphaMap:kt,alphaTest:Ft,alphaHash:Jt,combine:x.combine,mapUv:pt&&p(x.map.channel),aoMapUv:q&&p(x.aoMap.channel),lightMapUv:B&&p(x.lightMap.channel),bumpMapUv:V&&p(x.bumpMap.channel),normalMapUv:it&&p(x.normalMap.channel),displacementMapUv:j&&p(x.displacementMap.channel),emissiveMapUv:J&&p(x.emissiveMap.channel),metalnessMapUv:ct&&p(x.metalnessMap.channel),roughnessMapUv:_t&&p(x.roughnessMap.channel),anisotropyMapUv:ne&&p(x.anisotropyMap.channel),clearcoatMapUv:D&&p(x.clearcoatMap.channel),clearcoatNormalMapUv:S&&p(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&p(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:st&&p(x.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&p(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&p(x.iridescenceThicknessMap.channel),sheenColorMapUv:vt&&p(x.sheenColorMap.channel),sheenRoughnessMapUv:lt&&p(x.sheenRoughnessMap.channel),specularMapUv:mt&&p(x.specularMap.channel),specularColorMapUv:Tt&&p(x.specularColorMap.channel),specularIntensityMapUv:Ht&&p(x.specularIntensityMap.channel),transmissionMapUv:rt&&p(x.transmissionMap.channel),thicknessMapUv:bt&&p(x.thicknessMap.channel),alphaMapUv:kt&&p(x.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(it||dt),vertexNormals:!!z.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!z.attributes.uv&&(pt||kt),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||z.attributes.normal===void 0&&it===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:et,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:w,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:pt&&x.map.isVideoTexture===!0&&Xe.getTransfer(x.map.colorSpace)===en,decodeVideoTextureEmissive:J&&x.emissiveMap.isVideoTexture===!0&&Xe.getTransfer(x.emissiveMap.colorSpace)===en,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===we,flipSided:x.side===Yn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:te&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&x.extensions.multiDraw===!0||gt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ut.vertexUv1s=a.has(1),Ut.vertexUv2s=a.has(2),Ut.vertexUv3s=a.has(3),a.clear(),Ut}function y(x){let M=[];if(x.shaderID?M.push(x.shaderID):(M.push(x.customVertexShaderID),M.push(x.customFragmentShaderID)),x.defines!==void 0)for(let Q in x.defines)M.push(Q),M.push(x.defines[Q]);return x.isRawShaderMaterial===!1&&(m(M,x),g(M,x)),M.push(x.customProgramCacheKey),M.join()}function m(x,M){x.push(M.precision),x.push(M.outputColorSpace),x.push(M.envMapMode),x.push(M.envMapPMREM),x.push(M.envMapMaxLod),x.push(M.envMapSize),x.push(M.mapUv),x.push(M.alphaMapUv),x.push(M.lightMapUv),x.push(M.aoMapUv),x.push(M.bumpMapUv),x.push(M.normalMapUv),x.push(M.displacementMapUv),x.push(M.emissiveMapUv),x.push(M.metalnessMapUv),x.push(M.roughnessMapUv),x.push(M.anisotropyMapUv),x.push(M.clearcoatMapUv),x.push(M.clearcoatNormalMapUv),x.push(M.clearcoatRoughnessMapUv),x.push(M.diffuseRoughnessMapUv),x.push(M.iridescenceMapUv),x.push(M.iridescenceThicknessMapUv),x.push(M.sheenColorMapUv),x.push(M.sheenRoughnessMapUv),x.push(M.specularMapUv),x.push(M.specularColorMapUv),x.push(M.specularIntensityMapUv),x.push(M.transmissionMapUv),x.push(M.thicknessMapUv),x.push(M.combine),x.push(M.fogExp2),x.push(M.sizeAttenuation),x.push(M.morphTargetsCount),x.push(M.numSunLights),x.push(M.numDirLights),x.push(M.numPointLights),x.push(M.numSpotLights),x.push(M.numSpotLightMaps),x.push(M.numHemiLights),x.push(M.numRectAreaLights),x.push(M.numSunLightShadows),x.push(M.numDirLightShadows),x.push(M.numPointLightShadows),x.push(M.numSpotLightShadows),x.push(M.numSpotLightShadowsWithMaps),x.push(M.numLightProbeGrids),x.push(M.shadowMapType),x.push(M.toneMapping),x.push(M.numClippingPlanes),x.push(M.numClipIntersection),x.push(M.depthPacking)}function g(x,M){o.disableAll(),M.instancing&&o.enable(0),M.instancingColor&&o.enable(1),M.instancingMorph&&o.enable(2),M.matcap&&o.enable(3),M.envMap&&o.enable(4),M.normalMapObjectSpace&&o.enable(5),M.normalMapTangentSpace&&o.enable(6),M.clearcoat&&o.enable(7),M.iridescence&&o.enable(8),M.alphaTest&&o.enable(9),M.vertexColors&&o.enable(10),M.vertexAlphas&&o.enable(11),M.vertexUv1s&&o.enable(12),M.vertexUv2s&&o.enable(13),M.vertexUv3s&&o.enable(14),M.vertexTangents&&o.enable(15),M.anisotropy&&o.enable(16),M.alphaHash&&o.enable(17),M.batching&&o.enable(18),M.dispersion&&o.enable(19),M.retroreflection&&o.enable(24),M.diffuseRoughness&&o.enable(25),M.batchingColor&&o.enable(20),M.gradientMap&&o.enable(21),M.packedNormalMap&&o.enable(22),M.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),M.numLightProbeGrids>0&&o.enable(22),M.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function _(x){let M=f[x.type],Q;if(M){let b=ps[M];Q=zp.clone(b.uniforms)}else Q=x.uniforms;return Q}function R(x,M){let Q=h.get(M);return Q!==void 0?++Q.usedTimes:(Q=new xv(i,M,x,s),c.push(Q),h.set(M,Q)),Q}function v(x){if(--x.usedTimes===0){let M=c.indexOf(x);c[M]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function A(x){l.remove(x)}function E(){l.dispose()}return{getParameters:d,getProgramCacheKey:y,getUniforms:_,acquireProgram:R,releaseProgram:v,releaseShaderCache:A,programs:c,dispose:E}}function bv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function r0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function o0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,d,y,m,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:p,material:d,materialVariant:o(f),groupOrder:y,renderOrder:f.renderOrder,z:m,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=d,_.materialVariant=o(f),_.groupOrder=y,_.renderOrder=f.renderOrder,_.z=m,_.group=g),t++,_}function a(f,p,d,y,m,g,_){_.reversedDepth===!0&&(m=-m);let R=l(f,p,d,y,m,g);d.transmission>0?n.push(R):d.transparent===!0?s.push(R):e.push(R)}function c(f,p,d,y,m,g){let _=l(f,p,d,y,m,g);d.transmission>0?n.unshift(_):d.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,p){e.length>1&&e.sort(f||Mv),n.length>1&&n.sort(p||r0),s.length>1&&s.sort(p||r0)}function u(){for(let f=t,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:h}}function Sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new o0,i.set(n,[o])):s>=r.length?(o=new o0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new ot,color:new oe};break;case"SpotLight":e={position:new ot,direction:new ot,color:new oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new ot,color:new oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new ot,skyColor:new oe,groundColor:new oe};break;case"RectAreaLight":e={color:new oe,position:new ot,halfWidth:new ot,halfHeight:new ot};break}return i[t.id]=e,e}}}function Ev(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Dt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Tv=0;function Av(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Rv(i){let t=new wv,e=Ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new ot,r=new Oe,o=new Oe;function l(c){let h=0,u=0,f=0,p=0,d=0,y=0,m=0,g=0,_=0,R=0,v=0,A=0,E=0,x=0,M=0,Q=0;c.sort(Av);for(let L=0,G=c.length;L<G;L++){let F=c[L],z=F.color,C=F.intensity,P=F.distance,N=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Qs?N=F.shadow.map.texture:N=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=z.r*C,u+=z.g*C,f+=z.b*C;else if(F.isSunLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let T=F.shadow,k=e.get(F);k.shadowIntensity=T.intensity,k.shadowBias=T.bias,k.shadowNormalBias=T.normalBias,k.shadowRadius=T.radius,k.shadowMapSize.copy(T.mapSize).multiply(T.getFrameExtents()),n.sunShadow[d]=k,n.sunShadowMap[d]=N;let Z=T.getViewportCount();for(let w=0;w<Z;w++)n.sunShadowMatrix[y+w]=T.getMatrix(w),n.sunShadowCascade[y+w]=T._cascadeData[w];y+=Z,d++}n.sun[p]=O,p++}else if(F.isDirectionalLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let T=F.shadow,k=e.get(F);k.shadowIntensity=T.intensity,k.shadowBias=T.bias,k.shadowNormalBias=T.normalBias,k.shadowRadius=T.radius,k.shadowMapSize=T.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=N,n.directionalShadowMatrix[m]=F.shadow.matrix,A++}n.directional[m]=O,m++}else if(F.isSpotLight){let O=t.get(F);O.position.setFromMatrixPosition(F.matrixWorld),O.color.copy(z).multiplyScalar(C),O.distance=P,O.coneCos=Math.cos(F.angle),O.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),O.decay=F.decay,n.spot[_]=O;let T=F.shadow;if(F.map&&(n.spotLightMap[M]=F.map,M++,T.updateMatrices(F),F.castShadow&&Q++),n.spotLightMatrix[_]=T.matrix,F.castShadow){let k=e.get(F);k.shadowIntensity=T.intensity,k.shadowBias=T.bias,k.shadowNormalBias=T.normalBias,k.shadowRadius=T.radius,k.shadowMapSize=T.mapSize,n.spotShadow[_]=k,n.spotShadowMap[_]=N,x++}_++}else if(F.isRectAreaLight){let O=t.get(F);O.color.copy(z).multiplyScalar(C),O.halfWidth.set(F.width*.5,0,0),O.halfHeight.set(0,F.height*.5,0),n.rectArea[R]=O,R++}else if(F.isPointLight){let O=t.get(F);if(O.color.copy(F.color).multiplyScalar(F.intensity),O.distance=F.distance,O.decay=F.decay,F.castShadow){let T=F.shadow,k=e.get(F);k.shadowIntensity=T.intensity,k.shadowBias=T.bias,k.shadowNormalBias=T.normalBias,k.shadowRadius=T.radius,k.shadowMapSize=T.mapSize,k.shadowCameraNear=T.camera.near,k.shadowCameraFar=T.camera.far,n.pointShadow[g]=k,n.pointShadowMap[g]=N,n.pointShadowMatrix[g]=F.shadow.matrix,E++}n.point[g]=O,g++}else if(F.isHemisphereLight){let O=t.get(F);O.skyColor.copy(F.color).multiplyScalar(C),O.groundColor.copy(F.groundColor).multiplyScalar(C),n.hemi[v]=O,v++}}R>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ce.LTC_FLOAT_1,n.rectAreaLTC2=ce.LTC_FLOAT_2):(n.rectAreaLTC1=ce.LTC_HALF_1,n.rectAreaLTC2=ce.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==p||b.directionalLength!==m||b.pointLength!==g||b.spotLength!==_||b.rectAreaLength!==R||b.hemiLength!==v||b.numSunShadows!==d||b.numDirectionalShadows!==A||b.numPointShadows!==E||b.numSpotShadows!==x||b.numSpotMaps!==M)&&(n.sun.length=p,n.directional.length=m,n.spot.length=_,n.rectArea.length=R,n.point.length=g,n.hemi.length=v,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-Q,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=Q,b.sunLength=p,b.directionalLength=m,b.pointLength=g,b.spotLength=_,b.rectAreaLength=R,b.hemiLength=v,b.numSunShadows=d,b.numDirectionalShadows=A,b.numPointShadows=E,b.numSpotShadows=x,b.numSpotMaps=M,n.version=Tv++)}function a(c,h){let u=0,f=0,p=0,d=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,R=c.length;_<R;_++){let v=c[_];if(v.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let A=n.directional[f];A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),f++}else if(v.isSpotLight){let A=n.spot[d];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),A.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(g),d++}else if(v.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),A.halfWidth.set(v.width*.5,0,0),A.halfHeight.set(0,v.height*.5,0),A.halfWidth.applyMatrix4(o),A.halfHeight.applyMatrix4(o),y++}else if(v.isPointLight){let A=n.point[p];A.position.setFromMatrixPosition(v.matrixWorld),A.position.applyMatrix4(g),p++}else if(v.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(v.matrixWorld),A.direction.transformDirection(g),m++}}}return{setup:l,setupView:a,state:n}}function a0(i){let t=new Rv(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):e.push(u)}function l(u){n.push(u)}function a(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:a,setupLightsView:c,pushLight:o,pushShadow:l}}function Cv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new a0(i),t.set(s,[l])):r>=o.length?(l=new a0(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var Pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Iv=`uniform sampler2D shadow_pass;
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
}`,Lv=[new ot(1,0,0),new ot(-1,0,0),new ot(0,1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1)],Dv=[new ot(0,-1,0),new ot(0,-1,0),new ot(0,0,1),new ot(0,0,-1),new ot(0,-1,0),new ot(0,-1,0)],l0=new Oe,Va=new ot,Tf=new ot;function Nv(i,t,e){let n=new Vs,s=new Dt,r=new Dt,o=new Ke,l=new mc,a=new gc,c={},h=e.maxTextureSize,u={[Ks]:Yn,[Yn]:Ks,[we]:we},f=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Dt},radius:{value:4}},vertexShader:Pv,fragmentShader:Iv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new Be;d.setAttribute("position",new mi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Ge(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=br;let g=this.type;this.render=function(E,x,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;this.type===sp&&(Ae("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=br);let Q=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),G=i.state;G.setBlending(Mr),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let F=g!==this.type;F&&x.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(C=>C.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,C=E.length;z<C;z++){let P=E[z],N=P.shadow;if(N===void 0){Ae("WebGLShadowMap:",P,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);let O=N.getFrameExtents();s.multiply(O),r.copy(N.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/O.x),s.x=r.x*O.x,N.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/O.y),s.y=r.y*O.y,N.mapSize.y=r.y));let T=i.state.buffers.depth.getReversed();if(N.camera._reversedDepth=T,N.map===null||F===!0){if(N.map!==null&&(N.map.depthTexture!==null&&(N.map.depthTexture.dispose(),N.map.depthTexture=null),N.map.dispose()),this.type===Eo){if(P.isPointLight){Ae("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}N.map=new Ei(s.x,s.y,{format:Qs,type:Zi,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),N.map.texture.name=P.name+".shadowMap",N.map.depthTexture=new Ts(s.x,s.y,hi),N.map.depthTexture.name=P.name+".shadowMapDepth",N.map.depthTexture.format=ls,N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=bn,N.map.depthTexture.magFilter=bn}else P.isPointLight?(N.map=new Xa(s.x),N.map.depthTexture=new da(s.x,$i)):(N.map=new Ei(s.x,s.y),N.map.depthTexture=new Ts(s.x,s.y,$i)),N.map.depthTexture.name=P.name+".shadowMap",N.map.depthTexture.format=ls,this.type===br?(N.map.depthTexture.compareFunction=T?df:ff,N.map.depthTexture.minFilter=Mn,N.map.depthTexture.magFilter=Mn):(N.map.depthTexture.compareFunction=null,N.map.depthTexture.minFilter=bn,N.map.depthTexture.magFilter=bn);N.camera.updateProjectionMatrix()}N.map.isWebGLCubeRenderTarget!==!0&&(N.map.width!==s.x||N.map.height!==s.y)&&N.map.setSize(s.x,s.y);let k=N.map.isWebGLCubeRenderTarget?6:N.getViewportCount();P.isPointLight!==!0&&N.updateMatrices(P,M);let Z=(N.camera.layers.mask&4294967294)!==0?N.camera.layers:M.layers;for(let w=0;w<k;w++){let I=N.getCamera(w);if(P.isPointLight){let U=N.camera,W=N.matrix,H=P.distance||U.far;H!==U.far&&(U.far=H,U.updateProjectionMatrix()),Va.setFromMatrixPosition(P.matrixWorld),U.position.copy(Va),Tf.copy(U.position),Tf.add(Lv[w]),U.up.copy(Dv[w]),U.lookAt(Tf),U.updateMatrixWorld(),W.makeTranslation(-Va.x,-Va.y,-Va.z),l0.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),N._frustum.setFromProjectionMatrix(l0,U.coordinateSystem,U.reversedDepth)}if(N.map.isWebGLCubeRenderTarget)i.setRenderTarget(N.map,w),i.clear();else{w===0&&(i.setRenderTarget(N.map),i.clear());let U=N.getViewport(w);o.set(r.x*U.x,r.y*U.y,r.x*U.z,r.y*U.w),G.viewport(o)}n=N.getFrustum(w),v(x,M,I,P,Z,this.type)}N.isPointLightShadow!==!0&&this.type===Eo&&_(N,M),N.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(Q,b,L)};function _(E,x){let M=t.update(y);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new Ei(s.x,s.y,{format:Qs,type:Zi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),f.uniforms.shadow_pass.value=E.map.depthTexture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(x,null,M,f,y,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(x,null,M,p,y,null)}function R(E,x,M,Q){let b=null,L=M.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)b=L;else if(b=M.isPointLight===!0?a:l,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let G=b.uuid,F=x.uuid,z=c[G];z===void 0&&(z={},c[G]=z);let C=z[F];C===void 0&&(C=b.clone(),z[F]=C,x.addEventListener("dispose",A)),b=C}if(b.visible=x.visible,b.wireframe=x.wireframe,Q===Eo?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let G=i.properties.get(b);G.light=M}return b}function v(E,x,M,Q,b,L){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&L===Eo)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,E.matrixWorld);let z=t.update(E),C=E.material;if(Array.isArray(C)){let P=z.groups;for(let N=0,O=P.length;N<O;N++){let T=P[N],k=C[T.materialIndex];if(k&&k.visible){let Z=R(E,k,Q,L);E.onBeforeShadow(i,E,x,M,z,Z,T),i.renderBufferDirect(M,null,z,Z,E,T),E.onAfterShadow(i,E,x,M,z,Z,T)}}}else if(C.visible){let P=R(E,C,Q,L);E.onBeforeShadow(i,E,x,M,z,P,null),i.renderBufferDirect(M,null,z,P,E,null),E.onAfterShadow(i,E,x,M,z,P,null)}}let F=E.children;for(let z=0,C=F.length;z<C;z++)v(F[z],x,M,Q,b,L)}function A(E){E.target.removeEventListener("dispose",A);for(let M in c){let Q=c[M],b=E.target.uuid;b in Q&&(Q[b].dispose(),delete Q[b])}}}function Uv(i,t){function e(){let rt=!1,bt=new Ke,Mt=null,kt=new Ke(0,0,0,0);return{setMask:function(Ft){Mt!==Ft&&!rt&&(i.colorMask(Ft,Ft,Ft,Ft),Mt=Ft)},setLocked:function(Ft){rt=Ft},setClear:function(Ft,Jt,te,Bt,Pt){Pt===!0&&(Ft*=Bt,Jt*=Bt,te*=Bt),bt.set(Ft,Jt,te,Bt),kt.equals(bt)===!1&&(i.clearColor(Ft,Jt,te,Bt),kt.copy(bt))},reset:function(){rt=!1,Mt=null,kt.set(-1,0,0,0)}}}function n(){let rt=!1,bt=!1,Mt=null,kt=null,Ft=null;return{setReversed:function(Jt){if(bt!==Jt){let te=t.get("EXT_clip_control");Jt?te.clipControlEXT(te.LOWER_LEFT_EXT,te.ZERO_TO_ONE_EXT):te.clipControlEXT(te.LOWER_LEFT_EXT,te.NEGATIVE_ONE_TO_ONE_EXT),bt=Jt;let Bt=Ft;Ft=null,this.setClear(Bt)}},getReversed:function(){return bt},setTest:function(Jt){Jt?et(i.DEPTH_TEST):at(i.DEPTH_TEST)},setMask:function(Jt){Mt!==Jt&&!rt&&(i.depthMask(Jt),Mt=Jt)},setFunc:function(Jt){if(bt&&(Jt=Lp[Jt]),kt!==Jt){switch(Jt){case $l:i.depthFunc(i.NEVER);break;case Zl:i.depthFunc(i.ALWAYS);break;case jl:i.depthFunc(i.LESS);break;case so:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case Jl:i.depthFunc(i.GEQUAL);break;case Ql:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}kt=Jt}},setLocked:function(Jt){rt=Jt},setClear:function(Jt){Ft!==Jt&&(Ft=Jt,bt&&(Jt=1-Jt),i.clearDepth(Jt))},reset:function(){rt=!1,Mt=null,kt=null,Ft=null,bt=!1}}}function s(){let rt=!1,bt=null,Mt=null,kt=null,Ft=null,Jt=null,te=null,Bt=null,Pt=null;return{setTest:function(Ut){rt||(Ut?et(i.STENCIL_TEST):at(i.STENCIL_TEST))},setMask:function(Ut){bt!==Ut&&!rt&&(i.stencilMask(Ut),bt=Ut)},setFunc:function(Ut,Xt,jt){(Mt!==Ut||kt!==Xt||Ft!==jt)&&(i.stencilFunc(Ut,Xt,jt),Mt=Ut,kt=Xt,Ft=jt)},setOp:function(Ut,Xt,jt){(Jt!==Ut||te!==Xt||Bt!==jt)&&(i.stencilOp(Ut,Xt,jt),Jt=Ut,te=Xt,Bt=jt)},setLocked:function(Ut){rt=Ut},setClear:function(Ut){Pt!==Ut&&(i.clearStencil(Ut),Pt=Ut)},reset:function(){rt=!1,bt=null,Mt=null,kt=null,Ft=null,Jt=null,te=null,Bt=null,Pt=null}}}let r=new e,o=new n,l=new s,a={},c=new WeakMap,h={},u={},f={},p=new WeakMap,d=[],y=null,m=!1,g=null,_=null,R=null,v=null,A=null,E=null,x=null,M=new oe(0,0,0),Q=0,b=!1,L=null,G=null,F=null,z=null,C=null,P=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,O=0,T=i.getParameter(i.VERSION);T.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(T)[1]),N=O>=1):T.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),N=O>=2);let k=null,Z={},w=i.getParameter(i.SCISSOR_BOX),I=i.getParameter(i.VIEWPORT),U=new Ke().fromArray(w),W=new Ke().fromArray(I);function H(rt,bt,Mt,kt){let Ft=new Uint8Array(4),Jt=i.createTexture();i.bindTexture(rt,Jt),i.texParameteri(rt,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(rt,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let te=0;te<Mt;te++)rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,kt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(bt+te,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Jt}let Y={};Y[i.TEXTURE_2D]=H(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=H(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=H(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=H(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),et(i.DEPTH_TEST),o.setFunc(so),it(!1),j(Wu),et(i.CULL_FACE),B(Mr);function et(rt){h[rt]!==!0&&(i.enable(rt),h[rt]=!0)}function at(rt){h[rt]!==!1&&(i.disable(rt),h[rt]=!1)}function gt(rt,bt){return rt===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===bt&&f[i.READ_FRAMEBUFFER]===bt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,bt),f[i.DRAW_FRAMEBUFFER]=bt,f[i.READ_FRAMEBUFFER]=bt,!0):f[rt]===bt?!1:(i.bindFramebuffer(rt,bt),f[rt]=bt,!0)}function pt(rt){return rt===i.FRAMEBUFFER&&(rt=i.DRAW_FRAMEBUFFER),f[rt]||null}function yt(rt,bt){let Mt=d,kt=!1;if(rt){Mt=p.get(bt),Mt===void 0&&(Mt=[],p.set(bt,Mt));let Ft=rt.textures;if(Mt.length!==Ft.length||Mt[0]!==i.COLOR_ATTACHMENT0){for(let Jt=0,te=Ft.length;Jt<te;Jt++)Mt[Jt]=i.COLOR_ATTACHMENT0+Jt;Mt.length=Ft.length,kt=!0}}else Mt[0]!==i.BACK&&(Mt[0]=i.BACK,kt=!0);kt&&i.drawBuffers(Mt)}function ut(rt){return y!==rt?(i.useProgram(rt),y=rt,!0):!1}let X={[Sr]:i.FUNC_ADD,[rp]:i.FUNC_SUBTRACT,[op]:i.FUNC_REVERSE_SUBTRACT};X[ap]=i.MIN,X[lp]=i.MAX;let q={[Cc]:i.ZERO,[Pc]:i.ONE,[cp]:i.SRC_COLOR,[Yu]:i.SRC_ALPHA,[mp]:i.SRC_ALPHA_SATURATE,[dp]:i.DST_COLOR,[up]:i.DST_ALPHA,[hp]:i.ONE_MINUS_SRC_COLOR,[$u]:i.ONE_MINUS_SRC_ALPHA,[pp]:i.ONE_MINUS_DST_COLOR,[fp]:i.ONE_MINUS_DST_ALPHA,[gp]:i.CONSTANT_COLOR,[xp]:i.ONE_MINUS_CONSTANT_COLOR,[Ic]:i.CONSTANT_ALPHA,[Lc]:i.ONE_MINUS_CONSTANT_ALPHA};function B(rt,bt,Mt,kt,Ft,Jt,te,Bt,Pt,Ut){if(rt===Mr){m===!0&&(at(i.BLEND),m=!1);return}if(m===!1&&(et(i.BLEND),m=!0),rt!==Rc){if(rt!==g||Ut!==b){if((_!==Sr||A!==Sr)&&(i.blendEquation(i.FUNC_ADD),_=Sr,A=Sr),Ut)switch(rt){case To:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Te("WebGLState: Invalid blending: ",rt);break}else switch(rt){case To:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:Te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:Te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Te("WebGLState: Invalid blending: ",rt);break}R=null,v=null,E=null,x=null,M.set(0,0,0),Q=0,g=rt,b=Ut}return}Ft=Ft||bt,Jt=Jt||Mt,te=te||kt,(bt!==_||Ft!==A)&&(i.blendEquationSeparate(X[bt],X[Ft]),_=bt,A=Ft),(Mt!==R||kt!==v||Jt!==E||te!==x)&&(i.blendFuncSeparate(q[Mt],q[kt],q[Jt],q[te]),R=Mt,v=kt,E=Jt,x=te),(Bt.equals(M)===!1||Pt!==Q)&&(i.blendColor(Bt.r,Bt.g,Bt.b,Pt),M.copy(Bt),Q=Pt),g=rt,b=!1}function V(rt,bt){rt.side===we?at(i.CULL_FACE):et(i.CULL_FACE);let Mt=rt.side===Yn;bt&&(Mt=!Mt),it(Mt),rt.blending===To&&rt.transparent===!1?B(Mr):B(rt.blending,rt.blendEquation,rt.blendSrc,rt.blendDst,rt.blendEquationAlpha,rt.blendSrcAlpha,rt.blendDstAlpha,rt.blendColor,rt.blendAlpha,rt.premultipliedAlpha),o.setFunc(rt.depthFunc),o.setTest(rt.depthTest),o.setMask(rt.depthWrite),r.setMask(rt.colorWrite);let kt=rt.stencilWrite;l.setTest(kt),kt&&(l.setMask(rt.stencilWriteMask),l.setFunc(rt.stencilFunc,rt.stencilRef,rt.stencilFuncMask),l.setOp(rt.stencilFail,rt.stencilZFail,rt.stencilZPass)),ct(rt.polygonOffset,rt.polygonOffsetFactor,rt.polygonOffsetUnits),rt.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):at(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(rt){L!==rt&&(rt?i.frontFace(i.CW):i.frontFace(i.CCW),L=rt)}function j(rt){rt!==np?(et(i.CULL_FACE),rt!==G&&(rt===Wu?i.cullFace(i.BACK):rt===ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):at(i.CULL_FACE),G=rt}function J(rt){rt!==F&&(N&&i.lineWidth(rt),F=rt)}function ct(rt,bt,Mt){rt?(et(i.POLYGON_OFFSET_FILL),(z!==bt||C!==Mt)&&(z=bt,C=Mt,o.getReversed()&&(bt=-bt,Mt=-Mt),i.polygonOffset(bt,Mt))):at(i.POLYGON_OFFSET_FILL)}function _t(rt){rt?et(i.SCISSOR_TEST):at(i.SCISSOR_TEST)}function dt(rt){rt===void 0&&(rt=i.TEXTURE0+P-1),k!==rt&&(i.activeTexture(rt),k=rt)}function K(rt,bt,Mt){Mt===void 0&&(k===null?Mt=i.TEXTURE0+P-1:Mt=k);let kt=Z[Mt];kt===void 0&&(kt={type:void 0,texture:void 0},Z[Mt]=kt),(kt.type!==rt||kt.texture!==bt)&&(k!==Mt&&(i.activeTexture(Mt),k=Mt),i.bindTexture(rt,bt||Y[rt]),kt.type=rt,kt.texture=bt)}function Vt(){let rt=Z[k];rt!==void 0&&rt.type!==void 0&&(i.bindTexture(rt.type,null),rt.type=void 0,rt.texture=void 0)}function Ot(){try{i.compressedTexImage2D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function zt(){try{i.compressedTexImage3D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function Nt(){try{i.texSubImage2D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function $t(){try{i.compressedTexSubImage2D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function D(){try{i.texStorage2D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function S(){try{i.texStorage3D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function ht(){try{i.texImage2D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function st(){try{i.texImage3D(...arguments)}catch(rt){Te("WebGLState:",rt)}}function tt(rt){return u[rt]!==void 0?u[rt]:i.getParameter(rt)}function ft(rt,bt){u[rt]!==bt&&(i.pixelStorei(rt,bt),u[rt]=bt)}function vt(rt){U.equals(rt)===!1&&(i.scissor(rt.x,rt.y,rt.z,rt.w),U.copy(rt))}function lt(rt){W.equals(rt)===!1&&(i.viewport(rt.x,rt.y,rt.z,rt.w),W.copy(rt))}function mt(rt,bt){let Mt=c.get(bt);Mt===void 0&&(Mt=new WeakMap,c.set(bt,Mt));let kt=Mt.get(rt);kt===void 0&&(kt=i.getUniformBlockIndex(bt,rt.name),i.uniformBlockBinding(bt,kt,kt),Mt.set(rt,kt))}function Tt(rt,bt,Mt){let Ft=c.get(bt).get(rt);a[Ft]!==Mt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,Mt),a[Ft]=Mt)}function Ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},k=null,Z={},f={},a={},p=new WeakMap,d=[],y=null,m=!1,g=null,_=null,R=null,v=null,A=null,E=null,x=null,M=new oe(0,0,0),Q=0,b=!1,L=null,G=null,F=null,z=null,C=null,U.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:et,disable:at,bindFramebuffer:gt,getBoundFramebuffer:pt,drawBuffers:yt,useProgram:ut,setBlending:B,setMaterial:V,setFlipSided:it,setCullFace:j,setLineWidth:J,setPolygonOffset:ct,setScissorTest:_t,activeTexture:dt,bindTexture:K,unbindTexture:Vt,compressedTexImage2D:Ot,compressedTexImage3D:zt,texImage2D:ht,texImage3D:st,pixelStorei:ft,getParameter:tt,updateUBOMapping:mt,uniformBlockBinding:Tt,texStorage2D:D,texStorage3D:S,texSubImage2D:Nt,texSubImage3D:Yt,compressedTexSubImage2D:$t,compressedTexSubImage3D:ne,scissor:vt,viewport:lt,reset:Ht}}function Ov(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Dt,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,y=new FinalizationRegistry(D=>d.delete(D)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,S){return m?new OffscreenCanvas(D,S):oo("canvas")}function _(D,S,ht){let st=1,tt=ne(D);if((tt.width>ht||tt.height>ht)&&(st=ht/Math.max(tt.width,tt.height)),st<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ft=Math.floor(st*tt.width),vt=Math.floor(st*tt.height);f===void 0&&(f=g(ft,vt));let lt=S?g(ft,vt):f;return lt.width=ft,lt.height=vt,lt.getContext("2d").drawImage(D,0,0,ft,vt),Ae("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ft+"x"+vt+")."),lt}else return"data"in D&&Ae("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),D;return D}function R(D){return D.type===hi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){i.generateMipmap(D)}function A(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(D,S,ht,st,tt,ft=!1){if(D!==null){if(i[D]!==void 0)return i[D];Ae("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let vt;st&&(vt=t.get("EXT_texture_norm16"),vt||Ae("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=S;if(S===i.RED&&(ht===i.FLOAT&&(lt=i.R32F),ht===i.HALF_FLOAT&&(lt=i.R16F),ht===i.UNSIGNED_BYTE&&(lt=i.R8),ht===i.UNSIGNED_SHORT&&vt&&(lt=vt.R16_EXT),ht===i.SHORT&&vt&&(lt=vt.R16_SNORM_EXT)),S===i.RED_INTEGER&&(ht===i.UNSIGNED_BYTE&&(lt=i.R8UI),ht===i.UNSIGNED_SHORT&&(lt=i.R16UI),ht===i.UNSIGNED_INT&&(lt=i.R32UI),ht===i.BYTE&&(lt=i.R8I),ht===i.SHORT&&(lt=i.R16I),ht===i.INT&&(lt=i.R32I)),S===i.RG&&(ht===i.FLOAT&&(lt=i.RG32F),ht===i.HALF_FLOAT&&(lt=i.RG16F),ht===i.UNSIGNED_BYTE&&(lt=i.RG8),ht===i.UNSIGNED_SHORT&&vt&&(lt=vt.RG16_EXT),ht===i.SHORT&&vt&&(lt=vt.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(ht===i.UNSIGNED_BYTE&&(lt=i.RG8UI),ht===i.UNSIGNED_SHORT&&(lt=i.RG16UI),ht===i.UNSIGNED_INT&&(lt=i.RG32UI),ht===i.BYTE&&(lt=i.RG8I),ht===i.SHORT&&(lt=i.RG16I),ht===i.INT&&(lt=i.RG32I)),S===i.RGB_INTEGER&&(ht===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),ht===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),ht===i.UNSIGNED_INT&&(lt=i.RGB32UI),ht===i.BYTE&&(lt=i.RGB8I),ht===i.SHORT&&(lt=i.RGB16I),ht===i.INT&&(lt=i.RGB32I)),S===i.RGBA_INTEGER&&(ht===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),ht===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),ht===i.UNSIGNED_INT&&(lt=i.RGBA32UI),ht===i.BYTE&&(lt=i.RGBA8I),ht===i.SHORT&&(lt=i.RGBA16I),ht===i.INT&&(lt=i.RGBA32I)),S===i.RGB&&(ht===i.UNSIGNED_SHORT&&vt&&(lt=vt.RGB16_EXT),ht===i.SHORT&&vt&&(lt=vt.RGB16_SNORM_EXT),ht===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),ht===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),S===i.RGBA){let mt=ft?oa:Xe.getTransfer(tt);ht===i.FLOAT&&(lt=i.RGBA32F),ht===i.HALF_FLOAT&&(lt=i.RGBA16F),ht===i.UNSIGNED_BYTE&&(lt=mt===en?i.SRGB8_ALPHA8:i.RGBA8),ht===i.UNSIGNED_SHORT&&vt&&(lt=vt.RGBA16_EXT),ht===i.SHORT&&vt&&(lt=vt.RGBA16_SNORM_EXT),ht===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),ht===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(D,S){let ht;return D?S===null||S===$i||S===Er?ht=i.DEPTH24_STENCIL8:S===hi?ht=i.DEPTH32F_STENCIL8:S===Ao&&(ht=i.DEPTH24_STENCIL8,Ae("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===$i||S===Er?ht=i.DEPTH_COMPONENT24:S===hi?ht=i.DEPTH_COMPONENT32F:S===Ao&&(ht=i.DEPTH_COMPONENT16),ht}function M(D,S){return R(D)===!0||D.isFramebufferTexture&&D.minFilter!==bn&&D.minFilter!==Mn?Math.log2(Math.max(S.width,S.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?S.mipmaps.length:1}function Q(D){let S=new WeakRef(D);n.get(D).__ref=S,d.add(S),y.register(D,S,S)}function b(D){let S=n.get(D).__ref;S!==void 0&&(d.delete(S),y.unregister(S))}function L(D){F(D.target)}function G(D){z(D.target)}function F(D){D.removeEventListener("dispose",L),b(D),P(D),D.isVideoTexture&&h.delete(D),D.isHTMLTexture&&u.delete(D)}function z(D){D.removeEventListener("dispose",G),b(D),O(D)}function C(){for(let D of d){let S=D.deref();S!==void 0&&(S.isRenderTarget===!0?z(S):F(S))}d.clear(),u.clear()}function P(D){let S=n.get(D);if(S.__webglInit===void 0)return;let ht=D.source,st=p.get(ht);if(st){let tt=st[S.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&N(D),Object.keys(st).length===0&&p.delete(ht)}n.remove(D)}function N(D){let S=n.get(D);i.deleteTexture(S.__webglTexture);let ht=D.source,st=p.get(ht);delete st[S.__cacheKey],o.memory.textures--}function O(D){let S=n.get(D);S.__depthDisposeCallback&&S.__depthDisposeCallback();let ht=D.depthTexture;if(ht&&ht.renderTarget===D&&F(ht),D.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(S.__webglFramebuffer[tt]))for(let ft=0;ft<S.__webglFramebuffer[tt].length;ft++)i.deleteFramebuffer(S.__webglFramebuffer[tt][ft]);else i.deleteFramebuffer(S.__webglFramebuffer[tt]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[tt])}else{if(Array.isArray(S.__webglFramebuffer))for(let tt=0;tt<S.__webglFramebuffer.length;tt++)i.deleteFramebuffer(S.__webglFramebuffer[tt]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let tt=0;tt<S.__webglColorRenderbuffer.length;tt++)S.__webglColorRenderbuffer[tt]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[tt]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let st=D.textures;for(let tt=0,ft=st.length;tt<ft;tt++){let vt=n.get(st[tt]);vt.__webglTexture&&(i.deleteTexture(vt.__webglTexture),o.memory.textures--),n.remove(st[tt])}n.remove(D)}let T=0;function k(){T=0}function Z(){return T}function w(D){T=D}function I(){let D=T;return D>=s.maxTextures&&Ae("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),T+=1,D}function U(D){let S=[];return S.push(D.wrapS),S.push(D.wrapT),S.push(D.wrapR||0),S.push(D.magFilter),S.push(D.minFilter),S.push(D.anisotropy),S.push(D.internalFormat),S.push(D.format),S.push(D.type),S.push(D.generateMipmaps),S.push(D.mipmapsAutoUpdate),S.push(D.premultiplyAlpha),S.push(D.flipY),S.push(D.unpackAlignment),S.push(D.colorSpace),S.join()}function W(D,S){let ht=n.get(D);if(D.isVideoTexture&&Yt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ht.__version!==D.version){let st=D.image;if(st===null)Ae("WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)Ae("WebGLRenderer: Texture marked for update but image is incomplete");else{B(ht,D,S);return}}else D.isExternalTexture&&(ht.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture,i.TEXTURE0+S)}function H(D,S){let ht=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ht.__version!==D.version){B(ht,D,S);return}else D.isExternalTexture&&(ht.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ht.__webglTexture,i.TEXTURE0+S)}function Y(D,S){let ht=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ht.__version!==D.version){B(ht,D,S);return}e.bindTexture(i.TEXTURE_3D,ht.__webglTexture,i.TEXTURE0+S)}function et(D,S){let ht=n.get(D);if(D.version>0&&ht.__version!==D.version){V(ht,D,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture,i.TEXTURE0+S)}let at={[An]:i.REPEAT,[rs]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},gt={[bn]:i.NEAREST,[Dc]:i.NEAREST_MIPMAP_NEAREST,[rf]:i.NEAREST_MIPMAP_LINEAR,[Mn]:i.LINEAR,[vp]:i.LINEAR_MIPMAP_NEAREST,[wr]:i.LINEAR_MIPMAP_LINEAR},pt={[wp]:i.NEVER,[pf]:i.ALWAYS,[Ep]:i.LESS,[ff]:i.LEQUAL,[Tp]:i.EQUAL,[df]:i.GEQUAL,[Ap]:i.GREATER,[Rp]:i.NOTEQUAL};function yt(D,S){let ht=S.magFilter,st=S.minFilter;if(S.type===hi&&S.format!==ls&&S.format!==fs&&t.has("OES_texture_float_linear")===!1&&((ht!==bn||st!==bn&&st!==Dc)&&os("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ht=bn,st=st!==bn&&st!==Mn&&S.mipmaps.length>0?Dc:bn),i.texParameteri(D,i.TEXTURE_WRAP_S,at[S.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,at[S.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,at[S.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,gt[ht]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,gt[st]),S.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,pt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===bn||S.minFilter!==rf&&S.minFilter!==wr||S.type===hi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function ut(D,S){let ht=!1;D.__webglInit===void 0&&(D.__webglInit=!0,S.addEventListener("dispose",L),Q(S));let st=S.source,tt=p.get(st);tt===void 0&&(tt={},p.set(st,tt));let ft=U(S);if(ft!==D.__cacheKey){tt[ft]===void 0&&(tt[ft]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ht=!0),tt[ft].usedTimes++;let vt=tt[D.__cacheKey];vt!==void 0&&(tt[D.__cacheKey].usedTimes--,vt.usedTimes===0&&N(S)),D.__cacheKey=ft,D.__webglTexture=tt[ft].texture}return ht}function X(D,S,ht){return Math.floor(Math.floor(D/ht)/S)}function q(D,S,ht,st){let ft=D.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,ht,st,S.data);else{ft.sort((Ht,rt)=>Ht.start-rt.start);let vt=0;for(let Ht=1;Ht<ft.length;Ht++){let rt=ft[vt],bt=ft[Ht],Mt=rt.start+rt.count,kt=X(bt.start,S.width,4),Ft=X(rt.start,S.width,4);bt.start<=Mt+1&&kt===Ft&&X(bt.start+bt.count-1,S.width,4)===kt?rt.count=Math.max(rt.count,bt.start+bt.count-rt.start):(++vt,ft[vt]=bt)}ft.length=vt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),mt=e.getParameter(i.UNPACK_SKIP_PIXELS),Tt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let Ht=0,rt=ft.length;Ht<rt;Ht++){let bt=ft[Ht],Mt=Math.floor(bt.start/4),kt=Math.ceil(bt.count/4),Ft=Mt%S.width,Jt=Math.floor(Mt/S.width),te=kt,Bt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,Ft,Jt,te,Bt,ht,st,S.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Tt)}}function B(D,S,ht){let st=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(st=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(st=i.TEXTURE_3D);let tt=ut(D,S),ft=S.source;e.bindTexture(st,D.__webglTexture,i.TEXTURE0+ht);let vt=n.get(ft);if(ft.version!==vt.__version||tt===!0){if(e.activeTexture(i.TEXTURE0+ht),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let Bt=Xe.getPrimaries(Xe.workingColorSpace),Pt=S.colorSpace===Is?null:Xe.getPrimaries(S.colorSpace),Ut=S.colorSpace===Is||Bt===Pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ut)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let mt=_(S.image,!1,s.maxTextureSize);mt=$t(S,mt);let Tt=r.convert(S.format,S.colorSpace),Ht=r.convert(S.type),rt=E(S.internalFormat,Tt,Ht,S.normalized,S.colorSpace,S.isVideoTexture);yt(st,S);let bt,Mt=S.mipmaps,kt=S.isVideoTexture!==!0,Ft=vt.__version===void 0||tt===!0,Jt=ft.dataReady,te=M(S,mt);if(S.isDepthTexture)rt=x(S.format===fs,S.type),Ft&&(kt?e.texStorage2D(i.TEXTURE_2D,1,rt,mt.width,mt.height):e.texImage2D(i.TEXTURE_2D,0,rt,mt.width,mt.height,0,Tt,Ht,null));else if(S.isDataTexture)if(Mt.length>0){kt&&Ft&&e.texStorage2D(i.TEXTURE_2D,te,rt,Mt[0].width,Mt[0].height);for(let Bt=0,Pt=Mt.length;Bt<Pt;Bt++)bt=Mt[Bt],kt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,bt.width,bt.height,Tt,Ht,bt.data):e.texImage2D(i.TEXTURE_2D,Bt,rt,bt.width,bt.height,0,Tt,Ht,bt.data);S.generateMipmaps=!1}else kt?(Ft&&e.texStorage2D(i.TEXTURE_2D,te,rt,mt.width,mt.height),Jt&&q(S,mt,Tt,Ht)):e.texImage2D(i.TEXTURE_2D,0,rt,mt.width,mt.height,0,Tt,Ht,mt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){kt&&Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,rt,Mt[0].width,Mt[0].height,mt.depth);for(let Bt=0,Pt=Mt.length;Bt<Pt;Bt++)if(bt=Mt[Bt],S.format!==ji)if(Tt!==null)if(kt){if(Jt)if(S.layerUpdates.size>0){let Ut=wf(bt.width,bt.height,S.format,S.type);for(let Xt of S.layerUpdates){let jt=bt.data.subarray(Xt*Ut/bt.data.BYTES_PER_ELEMENT,(Xt+1)*Ut/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,Xt,bt.width,bt.height,1,Tt,jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,bt.width,bt.height,mt.depth,Tt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Bt,rt,bt.width,bt.height,mt.depth,0,bt.data,0,0);else Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Bt,0,0,0,bt.width,bt.height,mt.depth,Tt,Ht,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Bt,rt,bt.width,bt.height,mt.depth,0,Tt,Ht,bt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{kt&&Ft&&e.texStorage2D(i.TEXTURE_2D,te,rt,Mt[0].width,Mt[0].height);for(let Bt=0,Pt=Mt.length;Bt<Pt;Bt++)bt=Mt[Bt],S.format!==ji?Tt!==null?kt?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Bt,0,0,bt.width,bt.height,Tt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,Bt,rt,bt.width,bt.height,0,bt.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,bt.width,bt.height,Tt,Ht,bt.data):e.texImage2D(i.TEXTURE_2D,Bt,rt,bt.width,bt.height,0,Tt,Ht,bt.data)}else if(S.isDataArrayTexture)if(kt){if(Ft&&e.texStorage3D(i.TEXTURE_2D_ARRAY,te,rt,mt.width,mt.height,mt.depth),Jt)if(S.layerUpdates.size>0){let Bt=wf(mt.width,mt.height,S.format,S.type);for(let Pt of S.layerUpdates){let Ut=mt.data.subarray(Pt*Bt/mt.data.BYTES_PER_ELEMENT,(Pt+1)*Bt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Pt,mt.width,mt.height,1,Tt,Ht,Ut)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Ht,mt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,mt.width,mt.height,mt.depth,0,Tt,Ht,mt.data);else if(S.isData3DTexture)kt?(Ft&&e.texStorage3D(i.TEXTURE_3D,te,rt,mt.width,mt.height,mt.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Tt,Ht,mt.data)):e.texImage3D(i.TEXTURE_3D,0,rt,mt.width,mt.height,mt.depth,0,Tt,Ht,mt.data);else if(S.isFramebufferTexture){if(Ft)if(kt)e.texStorage2D(i.TEXTURE_2D,te,rt,mt.width,mt.height);else{let Bt=mt.width,Pt=mt.height;for(let Ut=0;Ut<te;Ut++)e.texImage2D(i.TEXTURE_2D,Ut,rt,Bt,Pt,0,Tt,Ht,null),Bt>>=1,Pt>>=1}}else if(S.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Bt=i.canvas;if(Bt.getAttribute("content")!=="drawable"&&Bt.setAttribute("content","drawable"),mt.hasAttribute("drawable")||mt.setAttribute("drawable",""),mt.parentNode!==Bt){Bt.appendChild(mt),u.add(S),Bt.onpaint=jt=>{let de=jt.changedElements;for(let Qt of u)de.includes(Qt.image)&&(Qt.needsUpdate=!0)},Bt.requestPaint();return}let Pt;try{Pt=Bt.getElementImageDefaultSize(mt)}catch(jt){if(jt.name!=="InvalidStateError")throw jt;Bt.requestPaint();return}let Ut=Math.ceil(Pt.width),Xt=Math.ceil(Pt.height);if(Ut===0||Xt===0)return;(Ft||D.__width!==Ut||D.__height!==Xt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ut,Xt,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=Ut,D.__height=Xt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,mt,{width:Ut,height:Xt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(kt&&Ft){let Bt=ne(Mt[0]);e.texStorage2D(i.TEXTURE_2D,te,rt,Bt.width,Bt.height)}for(let Bt=0,Pt=Mt.length;Bt<Pt;Bt++)bt=Mt[Bt],kt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Bt,0,0,Tt,Ht,bt):e.texImage2D(i.TEXTURE_2D,Bt,rt,Tt,Ht,bt);S.generateMipmaps=!1}else if(kt){if(Ft){let Bt=ne(mt);e.texStorage2D(i.TEXTURE_2D,te,rt,Bt.width,Bt.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Ht,mt)}else e.texImage2D(i.TEXTURE_2D,0,rt,Tt,Ht,mt);R(S)&&S.mipmapsAutoUpdate===!0&&v(st),vt.__version=ft.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function V(D,S,ht){if(S.image.length!==6)return;let st=ut(D,S),tt=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ht);let ft=n.get(tt);if(tt.version!==ft.__version||st===!0){e.activeTexture(i.TEXTURE0+ht);let vt=Xe.getPrimaries(Xe.workingColorSpace),lt=S.colorSpace===Is?null:Xe.getPrimaries(S.colorSpace),mt=S.colorSpace===Is||vt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Tt=S.isCompressedTexture||S.image[0].isCompressedTexture,Ht=S.image[0]&&S.image[0].isDataTexture,rt=[];for(let Xt=0;Xt<6;Xt++)!Tt&&!Ht?rt[Xt]=_(S.image[Xt],!0,s.maxCubemapSize):rt[Xt]=Ht?S.image[Xt].image:S.image[Xt],rt[Xt]=$t(S,rt[Xt]);let bt=rt[0],Mt=r.convert(S.format,S.colorSpace),kt=r.convert(S.type),Ft=E(S.internalFormat,Mt,kt,S.normalized,S.colorSpace),Jt=S.isVideoTexture!==!0,te=ft.__version===void 0||st===!0,Bt=tt.dataReady,Pt=M(S,bt);yt(i.TEXTURE_CUBE_MAP,S);let Ut;if(S.isDepthTexture){if(Ft=x(S.format===fs,S.type),te)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ft,bt.width,bt.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Ft,bt.width,bt.height,0,Mt,kt,null)}else if(Tt){Jt&&te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ft,bt.width,bt.height);for(let Xt=0;Xt<6;Xt++){Ut=rt[Xt].mipmaps;for(let jt=0;jt<Ut.length;jt++){let de=Ut[jt];S.format!==ji?Mt!==null?Jt?Bt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,jt,0,0,de.width,de.height,Mt,de.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,jt,Ft,de.width,de.height,0,de.data):Ae("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,jt,0,0,de.width,de.height,Mt,kt,de.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,jt,Ft,de.width,de.height,0,Mt,kt,de.data)}}}else{if(Ut=S.mipmaps,Jt&&te){Ut.length>0&&Pt++;let Xt=ne(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Ft,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(Ht){Jt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,rt[Xt].width,rt[Xt].height,Mt,kt,rt[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Ft,rt[Xt].width,rt[Xt].height,0,Mt,kt,rt[Xt].data);for(let jt=0;jt<Ut.length;jt++){let Qt=Ut[jt].image[Xt].image;Jt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,jt+1,0,0,Qt.width,Qt.height,Mt,kt,Qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,jt+1,Ft,Qt.width,Qt.height,0,Mt,kt,Qt.data)}}else{Jt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Mt,kt,rt[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,Ft,Mt,kt,rt[Xt]);for(let jt=0;jt<Ut.length;jt++){let de=Ut[jt];Jt?Bt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,jt+1,0,0,Mt,kt,de.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,jt+1,Ft,Mt,kt,de.image[Xt])}}}R(S)&&S.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ft.__version=tt.version,S.onUpdate&&S.onUpdate(S)}D.__version=S.version}function it(D,S,ht,st,tt,ft){let vt=r.convert(ht.format,ht.colorSpace),lt=r.convert(ht.type),mt=E(ht.internalFormat,vt,lt,ht.normalized,ht.colorSpace),Tt=n.get(S),Ht=n.get(ht);if(Ht.__renderTarget=S,!Tt.__hasExternalTextures){let rt=Math.max(1,S.width>>ft),bt=Math.max(1,S.height>>ft);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,ft,mt,rt,bt,S.depth,0,vt,lt,null):e.texImage2D(tt,ft,mt,rt,bt,0,vt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),Nt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,st,tt,Ht.__webglTexture,0,zt(S)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,st,tt,Ht.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function j(D,S,ht){if(i.bindRenderbuffer(i.RENDERBUFFER,D),S.depthBuffer){let st=S.depthTexture,tt=st&&st.isDepthTexture?st.type:null,ft=x(S.stencilBuffer,tt),vt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),ft,S.width,S.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,D)}else{let st=S.textures;for(let tt=0;tt<st.length;tt++){let ft=st[tt],vt=r.convert(ft.format,ft.colorSpace),lt=r.convert(ft.type),mt=E(ft.internalFormat,vt,lt,ft.normalized,ft.colorSpace);Nt(S)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt(S),mt,S.width,S.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt(S),mt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,mt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function J(D,S,ht){let st=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=n.get(S.depthTexture);tt.__renderTarget=S;let ft=st?S.depthTexture.image[0]:S.depthTexture.image;(!tt.__webglTexture||ft.width!==S.width||ft.height!==S.height)&&(ft.width=S.width,ft.height=S.height,S.depthTexture.needsUpdate=!0),st?et(S.depthTexture,0):W(S.depthTexture,0);let vt=tt.__webglTexture,lt=zt(S),mt=st?i.TEXTURE_CUBE_MAP_POSITIVE_X+ht:i.TEXTURE_2D,Tt=S.depthTexture.format===fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===ls)Nt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,mt,vt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,mt,vt,0);else if(S.depthTexture.format===fs)Nt(S)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Tt,mt,vt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Tt,mt,vt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function ct(D){let S=n.get(D),ht=D.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==D.depthTexture){let st=D.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),st){let tt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,st.removeEventListener("dispose",tt)};st.addEventListener("dispose",tt),S.__depthDisposeCallback=tt}S.__boundDepthTexture=st}if(D.depthTexture&&!S.__autoAllocateDepthBuffer)if(ht)for(let st=0;st<6;st++)J(S.__webglFramebuffer[st],D,st);else D.texture.mipmaps.length>0?J(S.__webglFramebuffer[0],D,0):J(S.__webglFramebuffer,D,0);else if(ht){S.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[st]),S.__webglDepthbuffer[st]===void 0)S.__webglDepthbuffer[st]=i.createRenderbuffer(),j(S.__webglDepthbuffer[st],D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer[st];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ft)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),j(S.__webglDepthbuffer,D,!1);else{let tt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function _t(D,S,ht){let st=n.get(D);S!==void 0&&it(st.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ht!==void 0&&ct(D)}function dt(D){let S=D.texture,ht=n.get(D),st=n.get(S);D.addEventListener("dispose",G),Q(D);let tt=D.textures,ft=D.isWebGLCubeRenderTarget===!0,vt=tt.length>1;if(vt||(st.__webglTexture===void 0&&(st.__webglTexture=i.createTexture()),st.__version=S.version,o.memory.textures++),ft){ht.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps.length>0){ht.__webglFramebuffer[lt]=[];for(let mt=0;mt<S.mipmaps.length;mt++)ht.__webglFramebuffer[lt][mt]=i.createFramebuffer()}else ht.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(S.mipmaps.length>0){ht.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)ht.__webglFramebuffer[lt]=i.createFramebuffer()}else ht.__webglFramebuffer=i.createFramebuffer();if(vt)for(let lt=0,mt=tt.length;lt<mt;lt++){let Tt=n.get(tt[lt]);Tt.__webglTexture===void 0&&(Tt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&Nt(D)===!1){ht.__webglMultisampledFramebuffer=i.createFramebuffer(),ht.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){let mt=tt[lt];ht.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt]);let Tt=r.convert(mt.format,mt.colorSpace),Ht=r.convert(mt.type),rt=E(mt.internalFormat,Tt,Ht,mt.normalized,mt.colorSpace,D.isXRRenderTarget===!0),bt=zt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,rt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ht.__webglDepthRenderbuffer=i.createRenderbuffer(),j(ht.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,st.__webglTexture),yt(i.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)it(ht.__webglFramebuffer[lt][mt],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt);else it(ht.__webglFramebuffer[lt],D,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);R(S)?v(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(vt){for(let lt=0,mt=tt.length;lt<mt;lt++){let Tt=tt[lt],Ht=n.get(Tt),rt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(rt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Ht.__webglTexture),yt(rt,Tt),it(ht.__webglFramebuffer,D,Tt,i.COLOR_ATTACHMENT0+lt,rt,0),R(Tt)&&v(rt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,st.__webglTexture),yt(lt,S),S.mipmaps.length>0)for(let mt=0;mt<S.mipmaps.length;mt++)it(ht.__webglFramebuffer[mt],D,S,i.COLOR_ATTACHMENT0,lt,mt);else it(ht.__webglFramebuffer,D,S,i.COLOR_ATTACHMENT0,lt,0);R(S)?v(lt):S.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&ct(D)}function K(D){let S=D.textures;for(let ht=0,st=S.length;ht<st;ht++){let tt=S[ht];if(R(tt)&&tt.mipmapsAutoUpdate===!0){let ft=A(D),vt=n.get(tt).__webglTexture;e.bindTexture(ft,vt),v(ft),e.unbindTexture()}}}let Vt=[];function Ot(D){if(D.samples>0){if(Nt(D)===!1){let S=D.textures,ht=D.width,st=D.height,tt=i.COLOR_BUFFER_BIT,ft=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=n.get(D),lt=S.length>1;if(lt)for(let Tt=0;Tt<S.length;Tt++)e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,vt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglFramebuffer);for(let Tt=0;Tt<S.length;Tt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Tt]);let Ht=n.get(S[Tt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ht,0)}i.blitFramebuffer(0,0,ht,st,0,0,ht,st,tt,i.NEAREST),a===!0&&(Vt.length=0,Vt.push(i.COLOR_ATTACHMENT0+Tt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Vt.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Tt=0;Tt<S.length;Tt++){e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.RENDERBUFFER,vt.__webglColorRenderbuffer[Tt]);let Ht=n.get(S[Tt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,vt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Tt,i.TEXTURE_2D,Ht,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,vt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&a){let S=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function zt(D){return Math.min(s.maxSamples,D.samples)}function Nt(D){let S=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Yt(D){let S=o.render.frame;h.get(D)!==S&&(h.set(D,S),D.update())}function $t(D,S){let ht=D.colorSpace,st=D.format,tt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ht!==ra&&ht!==Is&&(Xe.getTransfer(ht)===en?(st!==ji||tt!==xi)&&Ae("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Te("WebGLTextures: Unsupported texture color space:",ht)),S}function ne(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=I,this.resetTextureUnits=k,this.getTextureUnits=Z,this.setTextureUnits=w,this.setTexture2D=W,this.setTexture2DArray=H,this.setTexture3D=Y,this.setTextureCube=et,this.rebindTextures=_t,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=K,this.updateMultisampleRenderTarget=Ot,this.setupDepthRenderbuffer=ct,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Nt,this.dispose=C}function Fv(i,t){function e(n,s=Is){let r,o=Xe.getTransfer(s);if(n===xi)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Oc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===cf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===of)return i.BYTE;if(n===af)return i.SHORT;if(n===Ao)return i.UNSIGNED_SHORT;if(n===Nc)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===hi)return i.FLOAT;if(n===Zi)return i.HALF_FLOAT;if(n===hf)return i.ALPHA;if(n===uf)return i.RGB;if(n===ji)return i.RGBA;if(n===ls)return i.DEPTH_COMPONENT;if(n===fs)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===Qs)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===Oa||n===Fa||n===Ba||n===za)if(o===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Hc||n===Gc||n===Vc||n===Wc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Hc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc||n===$c||n===Zc||n===ka||n===jc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Xc||n===qc)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===$c)return r.COMPRESSED_R11_EAC;if(n===Zc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===jc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Kc||n===Jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===oh||n===ah||n===lh||n===ch||n===hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Kc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qc)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===th)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===eh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ih)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ah)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===lh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ch)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===hh)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===uh||n===fh||n===dh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===uh)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===fh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ph||n===mh||n===Ha||n===gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ph)return r.COMPRESSED_RED_RGTC1_EXT;if(n===mh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zv=`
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

}`,Nf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new pa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:Bv,fragmentShader:zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Uf=class extends Xi{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,f=null,p=null,d=null,y=typeof XRWebGLBinding<"u",m=new Nf,g={},_=e.getContextAttributes(),R=null,v=null,A=[],E=[],x=new Dt,M=null,Q=null,b=new ti;b.viewport=new Ke;let L=new ti;L.viewport=new Ke;let G=[b,L],F=new Ac,z=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let W=A[U];return W===void 0&&(W=new uo,A[U]=W),W.getTargetRaySpace()},this.getControllerGrip=function(U){let W=A[U];return W===void 0&&(W=new uo,A[U]=W),W.getGripSpace()},this.getHand=function(U){let W=A[U];return W===void 0&&(W=new uo,A[U]=W),W.getHandSpace()};function P(U){let W=E.indexOf(U.inputSource);if(W===-1)return;let H=A[W];H!==void 0&&(H.update(U.inputSource,U.frame,c||o),H.dispatchEvent({type:U.type,data:U.inputSource}))}function N(){s.removeEventListener("select",P),s.removeEventListener("selectstart",P),s.removeEventListener("selectend",P),s.removeEventListener("squeeze",P),s.removeEventListener("squeezestart",P),s.removeEventListener("squeezeend",P),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",O);for(let U=0;U<A.length;U++){let W=E[U];W!==null&&(E[U]=null,A[U].disconnect(W))}z=null,C=null,m.reset();for(let U in g)delete g[U];if(t.setRenderTarget(R),p=null,f=null,u=null,s=null,v=null,I.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(x.width,x.height,!1),Q!==null){let U=Q.camera;U.fov=Q.fov,U.zoom=Q.zoom,U.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){r=U,n.isPresenting===!0&&Ae("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){l=U,n.isPresenting===!0&&Ae("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(U){c=U},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(U){if(s=U,s!==null){if(R=t.getRenderTarget(),s.addEventListener("select",P),s.addEventListener("selectstart",P),s.addEventListener("selectend",P),s.addEventListener("squeeze",P),s.addEventListener("squeezestart",P),s.addEventListener("squeezeend",P),s.addEventListener("end",N),s.addEventListener("inputsourceschange",O),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let H=null,Y=null,et=null;_.depth&&(et=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,H=_.stencil?fs:ls,Y=_.stencil?Er:$i);let at={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(at),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Ei(f.textureWidth,f.textureHeight,{format:ji,type:xi,depthTexture:new Ts(f.textureWidth,f.textureHeight,Y,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let H={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,H),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Ei(p.framebufferWidth,p.framebufferHeight,{format:ji,type:xi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),I.setContext(s),I.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(U){for(let W=0;W<U.removed.length;W++){let H=U.removed[W],Y=E.indexOf(H);Y>=0&&(E[Y]=null,A[Y].disconnect(H))}for(let W=0;W<U.added.length;W++){let H=U.added[W],Y=E.indexOf(H);if(Y===-1){for(let at=0;at<A.length;at++)if(at>=E.length){E.push(H),Y=at;break}else if(E[at]===null){E[at]=H,Y=at;break}if(Y===-1)break}let et=A[Y];et&&et.connect(H)}}function T(U,W){W===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(W.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(s===null)return;let W=U.near,H=U.far;m.texture!==null&&(m.depthNear>0&&(W=m.depthNear),m.depthFar>0&&(H=m.depthFar)),F.near=L.near=b.near=W,F.far=L.far=b.far=H,(z!==F.near||C!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,C=F.far),F.layers.mask=U.layers.mask|6,b.layers.mask=F.layers.mask&-5,L.layers.mask=F.layers.mask&-3;let Y=U.parent,et=F.cameras;T(F,Y);for(let at=0;at<et.length;at++)T(et[at],Y);F.projectionMatrix.copy(b.projectionMatrix),F.projectionMatrixInverse.copy(b.projectionMatrixInverse),Q===null&&U.isPerspectiveCamera&&(Q={camera:U,fov:U.fov,zoom:U.zoom}),k(U,F,Y)};function k(U,W,H){H===null?U.matrix.copy(W.matrixWorld):(U.matrix.copy(H.matrixWorld),U.matrix.invert(),U.matrix.multiply(W.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(W.projectionMatrix),U.projectionMatrixInverse.copy(W.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=lo*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(f===null&&p===null))return a},this.setFoveation=function(U){a=U,f!==null&&(f.fixedFoveation=U),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=U)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(U){return g[U]};let Z=null;function w(U,W){if(h=W.getViewerPose(c||o),d=W,h!==null){let H=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let Y=!1;H.length!==F.cameras.length&&(F.cameras.length=0,Y=!0);for(let pt=0;pt<H.length;pt++){let yt=H[pt],ut=null;if(p!==null)ut=p.getViewport(yt);else{let q=u.getViewSubImage(f,yt);ut=q.viewport,pt===0&&(t.setRenderTargetTextures(v,q.colorTexture,q.depthStencilTexture),t.setRenderTarget(v))}let X=G[pt];X===void 0&&(X=new ti,X.layers.enable(pt),X.viewport=new Ke,G[pt]=X),X.matrix.fromArray(yt.transform.matrix),X.matrix.decompose(X.position,X.quaternion,X.scale),X.projectionMatrix.fromArray(yt.projectionMatrix),X.projectionMatrixInverse.copy(X.projectionMatrix).invert(),X.viewport.set(ut.x,ut.y,ut.width,ut.height),pt===0&&(F.matrix.copy(X.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Y===!0&&F.cameras.push(X)}let et=s.enabledFeatures;if(et&&et.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=n.getBinding();let pt=u.getDepthInformation(H[0]);pt&&pt.isValid&&pt.texture&&m.init(pt,s.renderState)}if(et&&et.includes("camera-access")&&y){t.state.unbindTexture(),u=n.getBinding();for(let pt=0;pt<H.length;pt++){let yt=H[pt].camera;if(yt){let ut=g[yt];ut||(ut=new pa,g[yt]=ut);let X=u.getCameraImage(yt);ut.sourceTexture=X}}}}for(let H=0;H<A.length;H++){let Y=E[H],et=A[H];Y!==null&&et!==void 0&&et.update(Y,W,c||o)}Z&&Z(U,W),W.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:W}),d=null}let I=new c0;I.setAnimationLoop(w),this.setAnimationLoop=function(U){Z=U},this.dispose=function(){}}},kv=new Oe,y0=new Ue;y0.set(-1,0,0,0,1,0,0,0,1);function Hv(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,bf(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,R,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&p(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),d(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(o(m,g),g.isLineDashedMaterial&&l(m,g)):g.isPointsMaterial?a(m,g,_,R):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Yn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Yn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),R=_.envMap,v=_.envMapRotation;R&&(m.envMap.value=R,m.envMapRotation.value.setFromMatrix4(kv.makeRotationFromEuler(v)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(y0),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function o(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function l(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function a(m,g,_,R){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=R*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Yn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function d(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gv(i,t,e,n){let s={},r={};function o(_,R){let v=R.program;n.uniformBlockBinding(_,v,s[_.id])}function l(_,R){let v=s[_.id];v===void 0&&(d(_),v=a(_),s[_.id]=v,_.addEventListener("dispose",m));let A=R.program;n.updateUBOMapping(_,A);let E=t.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function a(_){let R=i.createBuffer(),v=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,R),i.bufferData(i.UNIFORM_BUFFER,v,A),i.bindBuffer(i.UNIFORM_BUFFER,null),R}function c(_){let R=s[_.id],v=_.uniforms,A=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,R);for(let E=0,x=v.length;E<x;E++){let M=v[E];if(Array.isArray(M))for(let Q=0,b=M.length;Q<b;Q++)h(M[Q],E,Q,A);else h(M,E,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,R,v,A){if(f(_,R,v,A)===!0){let E=_.__offset,x=_.value;if(Array.isArray(x)){let M=0;for(let Q=0;Q<x.length;Q++){let b=x[Q],L=y(b,!0);u(b,_.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,_.__data)}}function u(_,R,v){typeof _=="number"||typeof _=="boolean"?R[v]=_:_.isMatrix3?(R[v]=_.elements[0],R[v+1]=_.elements[1],R[v+2]=_.elements[2],R[v+3]=0,R[v+4]=_.elements[3],R[v+5]=_.elements[4],R[v+6]=_.elements[5],R[v+7]=0,R[v+8]=_.elements[6],R[v+9]=_.elements[7],R[v+10]=_.elements[8],R[v+11]=0):ArrayBuffer.isView(_)?R.set(_.subarray(0,R.length-v),v):_.toArray(R,v)}function f(_,R,v,A){let E=_.value,x=R+"_"+v;if(Array.isArray(E)){A[x]===void 0&&(A[x]=[]);let M=A[x],Q=!1;for(let b=0;b<E.length;b++)p(E[b],M,b)===!0&&(Q=!0);return Q}return p(E,A,x)}function p(_,R,v){if(R[v]===void 0)return typeof _=="number"||typeof _=="boolean"?R[v]=_:ArrayBuffer.isView(_)?R[v]=_.slice():R[v]=_.clone(),!0;{let A=R[v];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return R[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function d(_){let R=_.uniforms,v=0,A=16;for(let x=0,M=R.length;x<M;x++){let Q=Array.isArray(R[x])?R[x]:[R[x]];for(let b=0,L=Q.length;b<L;b++){let G=Q[b],F=Array.isArray(G.value)?G.value:[G.value],z=Array.isArray(R[x])||Array.isArray(G.value),C=v;for(let N=0,O=F.length;N<O;N++){let T=F[N],k=y(T,z),Z=v%A,w=Z%k.boundary,I=Z+w;v+=w,I!==0&&A-I<k.storage&&(v+=A-I),N===0&&(C=v),v+=k.storage}let P=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new P((v-C)/Float32Array.BYTES_PER_ELEMENT),G.__offset=C}}let E=v%A;return E>0&&(v+=A-E),_.__size=v,_.__cache={},this}function y(_,R){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Ae("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Ae("WebGLRenderer: Unsupported uniform value type.",_),R===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let R=_.target;R.removeEventListener("dispose",m),i.deleteBuffer(s[R.id]),delete s[R.id],delete r[R.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:o,update:l,dispose:g}}var Vv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;function Wv(){return ds===null&&(ds=new ci(Vv,16,16,Qs,Zi),ds.name="DFG_LUT",ds.minFilter=Mn,ds.magFilter=Mn,ds.wrapS=rs,ds.wrapT=rs,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}var wh=class{constructor(t={}){let{canvas:e=Cp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=xi}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let y=p,m=new Set([kc,zc,Bc]),g=new Set([xi,$i,Ao,Er,Uc,Oc]),_=new Uint32Array(4),R=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,E=null,x=[],M=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=us,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,L=!1,G=null,F=null,z=null,C=null;this._outputColorSpace=fe;let P=0,N=0,O=null,T=-1,k=null,Z=new Ke,w=new Ke,I=null,U=new oe(0),W=0,H=e.width,Y=e.height,et=1,at=null,gt=null,pt=new Ke(0,0,H,Y),yt=new Ke(0,0,H,Y),ut=!1,X=new Vs,q=new oc,B=!1,V=!1,it=new Oe,j=new ot,J=new Ke,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},_t=!1;function dt(){return O===null?et:1}let K=n;function Vt($,wt){return e.getContext($,wt)}let Ot,zt,Nt,Yt,$t,ne,D,S,ht,st,tt,ft,vt,lt,mt,Tt,Ht,rt,bt,Mt,kt,Ft,Jt;try{let $={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Pt,!1),e.addEventListener("webglcontextrestored",Ut,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),K===null){let wt="webgl2";if(K=Vt(wt,$),K===null)throw Vt(wt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}te()}catch($){throw e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),Te("WebGLRenderer: "+$.message),$}function te(){Ot=new e2(K),Ot.init(),kt=new Fv(K,Ot),zt=new Wy(K,Ot,t,kt),Nt=new Uv(K,Ot),zt.reversedDepthBuffer&&f&&Nt.buffers.depth.setReversed(!0),F=K.createFramebuffer(),z=K.createFramebuffer(),C=K.createFramebuffer(),Yt=new s2(K),$t=new bv,ne=new Ov(K,Ot,Nt,$t,zt,kt,Yt),D=new t2(b),S=new ix(K),Ft=new Gy(K,S),ht=new n2(K,S,Yt,Ft),st=new o2(K,ht,S,Ft,Yt),rt=new r2(K,zt,ne),mt=new Xy($t),tt=new vv(b,D,Ot,zt,Ft,mt),ft=new Hv(b,$t),vt=new Sv,lt=new Cv(Ot),Ht=new Hy(b,D,Nt,st,d,a),Tt=new Nv(b,st,zt),Jt=new Gv(K,Yt,zt,Nt),bt=new Vy(K,Ot,Yt),Mt=new i2(K,Ot,Yt),Yt.programs=tt.programs,b.capabilities=zt,b.extensions=Ot,b.properties=$t,b.renderLists=vt,b.shadowMap=Tt,b.state=Nt,b.info=Yt}y!==xi&&(Q=new l2(y,e.width,e.height,l,s,r));let Bt=new Uf(b,K);this.xr=Bt,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){let $=Ot.get("WEBGL_lose_context");$&&$.loseContext()},this.forceContextRestore=function(){let $=Ot.get("WEBGL_lose_context");$&&$.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function($){$===void 0||$===et||(et=$,this.setSize(H,Y,!1))},this.getSize=function($){return $.set(H,Y)},this.setSize=function($,wt,Wt=!0){if(Bt.isPresenting){Ae("WebGLRenderer: Can't change size while VR device is presenting.");return}H=$,Y=wt,e.width=Math.floor($*et),e.height=Math.floor(wt*et),Wt===!0&&(e.style.width=$+"px",e.style.height=wt+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,$,wt)},this.getDrawingBufferSize=function($){return $.set(H*et,Y*et).floor()},this.setDrawingBufferSize=function($,wt,Wt){H=$,Y=wt,et=Wt,e.width=Math.floor($*Wt),e.height=Math.floor(wt*Wt),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,$,wt)},this.setEffects=function($){if(y===xi){Te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if($){for(let wt=0;wt<$.length;wt++)if($[wt].isOutputPass===!0){Ae("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects($||[])},this.getCurrentViewport=function($){return $.copy(Z)},this.getViewport=function($){return $.copy(pt)},this.setViewport=function($,wt,Wt,It){$.isVector4?pt.set($.x,$.y,$.z,$.w):pt.set($,wt,Wt,It),Nt.viewport(Z.copy(pt).multiplyScalar(dt()).round())},this.getScissor=function($){return $.copy(yt)},this.setScissor=function($,wt,Wt,It){$.isVector4?yt.set($.x,$.y,$.z,$.w):yt.set($,wt,Wt,It),Nt.scissor(w.copy(yt).multiplyScalar(dt()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function($){Nt.setScissorTest(ut=$)},this.setOpaqueSort=function($){at=$},this.setTransparentSort=function($){gt=$},this.getClearColor=function($){return $.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor(...arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha(...arguments)},this.clear=function($=!0,wt=!0,Wt=!0){let It=0;if($){let Lt=!1;if(O!==null){let se=O.texture.format;Lt=m.has(se)}if(Lt){let se=O.texture.type,pe=g.has(se),ie=Ht.getClearColor(),re=Ht.getClearAlpha(),be=ie.r,Ce=ie.g,He=ie.b;pe?(_[0]=be,_[1]=Ce,_[2]=He,_[3]=re,K.clearBufferuiv(K.COLOR,0,_)):(R[0]=be,R[1]=Ce,R[2]=He,R[3]=re,K.clearBufferiv(K.COLOR,0,R))}else It|=K.COLOR_BUFFER_BIT}wt&&(It|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Wt&&(It|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),It!==0&&K.clear(It)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function($){$.setRenderer(this),G=$},this.dispose=function(){e.removeEventListener("webglcontextlost",Pt,!1),e.removeEventListener("webglcontextrestored",Ut,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),Q!==null&&Q.dispose(),Ht.dispose(),vt.dispose(),lt.dispose(),ne.dispose(),$t.dispose(),D.dispose(),st.dispose(),ht.dispose(),Ft.dispose(),Jt.dispose(),tt.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",oi),Bt.removeEventListener("sessionend",Fo),ns.stop()};function Pt($){$.preventDefault(),aa("WebGLRenderer: Context Lost."),L=!0}function Ut(){aa("WebGLRenderer: Context Restored."),L=!1;let $=Yt.autoReset,wt=Tt.enabled,Wt=Tt.autoUpdate,It=Tt.needsUpdate,Lt=Tt.type;te(),Yt.autoReset=$,Tt.enabled=wt,Tt.autoUpdate=Wt,Tt.needsUpdate=It,Tt.type=Lt}function Xt($){Te("WebGLRenderer: A WebGL context could not be created. Reason: ",$.statusMessage)}function jt($){let wt=$.target;wt.removeEventListener("dispose",jt),de(wt)}function de($){Qt($),$t.remove($)}function Qt($){let wt=$t.get($).programs;wt!==void 0&&(wt.forEach(function(Wt){tt.releaseProgram(Wt)}),($.isShaderMaterial||$.isNodeMaterial)&&tt.releaseShaderCache($))}this.renderBufferDirect=function($,wt,Wt,It,Lt,se){wt===null&&(wt=ct);let pe=Lt.isMesh&&Lt.matrixWorld.determinantAffine()<0,ie=eu($,wt,Wt,It,Lt);Nt.setMaterial(It,pe);let re=Wt.index,be=1;if(It.wireframe===!0){if(re=ht.getWireframeAttribute(Wt),re===void 0)return;be=2}let Ce=Wt.drawRange,He=Wt.attributes.position,ge=Ce.start*be,ze=(Ce.start+Ce.count)*be;se!==null&&(ge=Math.max(ge,se.start*be),ze=Math.min(ze,(se.start+se.count)*be)),re!==null?(ge=Math.max(ge,0),ze=Math.min(ze,re.count)):He!=null&&(ge=Math.max(ge,0),ze=Math.min(ze,He.count));let fn=ze-ge;if(fn<0||fn===1/0)return;Ft.setup(Lt,It,ie,Wt,re);let sn,rn=bt;if(re!==null&&(sn=S.get(re),rn=Mt,rn.setIndex(sn)),Lt.isMesh)It.wireframe===!0?(Nt.setLineWidth(It.wireframeLinewidth*dt()),rn.setMode(K.LINES)):rn.setMode(K.TRIANGLES);else if(Lt.isLine){let Gn=It.linewidth;Gn===void 0&&(Gn=1),Nt.setLineWidth(Gn*dt()),Lt.isLineSegments?rn.setMode(K.LINES):Lt.isLineLoop?rn.setMode(K.LINE_LOOP):rn.setMode(K.LINE_STRIP)}else Lt.isPoints?rn.setMode(K.POINTS):Lt.isSprite&&rn.setMode(K.TRIANGLES);if(Lt.isBatchedMesh)if(Ot.get("WEBGL_multi_draw"))rn.renderMultiDraw(Lt._multiDrawStarts,Lt._multiDrawCounts,Lt._multiDrawCount);else{let Gn=Lt._multiDrawStarts,xe=Lt._multiDrawCounts,Xn=Lt._multiDrawCount,qe=re?S.get(re).bytesPerElement:1,_s=$t.get(It).currentProgram.getUniforms();for(let En=0;En<Xn;En++)_s.setValue(K,"_gl_DrawID",En),rn.render(Gn[En]/qe,xe[En])}else if(Lt.isInstancedMesh)rn.renderInstances(ge,fn,Lt.count);else if(Wt.isInstancedBufferGeometry){let Gn=Wt._maxInstanceCount!==void 0?Wt._maxInstanceCount:1/0,xe=Math.min(Wt.instanceCount,Gn);rn.renderInstances(ge,fn,xe)}else rn.render(ge,fn)};function Qe($,wt,Wt,It){G!==null&&$.isNodeMaterial&&G.setObject(It,$),B===!0&&mt.setState($,Wt,!1),$.transparent===!0&&$.side===we&&$.forceSinglePass===!1?($.side=Yn,$.needsUpdate=!0,Fs($,wt,It),$.side=Ks,$.needsUpdate=!0,Fs($,wt,It),$.side=we):Fs($,wt,It)}this.compile=function($,wt,Wt=null){Wt===null&&(Wt=$),G!==null&&G.renderStart($,wt,Wt),E=lt.get(Wt),E.init(wt),M.push(E),Wt.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(wt.layers)&&(E.pushLight(Lt),Lt.castShadow&&E.pushShadow(Lt))}),$!==Wt&&$.traverseVisible(function(Lt){Lt.isLight&&Lt.layers.test(wt.layers)&&(E.pushLight(Lt),Lt.castShadow&&E.pushShadow(Lt))}),E.setupLights(),G!==null&&G.updateLights(E.state.lightsArray),V=this.localClippingEnabled,B=mt.init(this.clippingPlanes,V),B===!0&&mt.setGlobalState(this.clippingPlanes,wt),G!==null&&Tt.render(E.state.shadowsArray,Wt,wt);let It=new Set;return $.traverse(function(Lt){if(!(Lt.isMesh||Lt.isPoints||Lt.isLine||Lt.isSprite))return;let se=Lt.material;if(se)if(Array.isArray(se))for(let pe=0;pe<se.length;pe++){let ie=se[pe];Qe(ie,Wt,wt,Lt),It.add(ie)}else Qe(se,Wt,wt,Lt),It.add(se)}),E=M.pop(),G!==null&&G.renderEnd(),It},this.compileAsync=function($,wt,Wt=null){let It=this.compile($,wt,Wt);return new Promise(Lt=>{function se(){if(It.forEach(function(pe){let re=$t.get(pe).currentProgram;(re===void 0||re.isReady())&&It.delete(pe)}),It.size===0){Lt($);return}setTimeout(se,10)}Ot.get("KHR_parallel_shader_compile")!==null?se():setTimeout(se,10)})};let yn=null;function Ii($){yn&&yn($)}function oi(){ns.stop()}function Fo(){ns.start()}let ns=new c0;ns.setAnimationLoop(Ii),typeof self<"u"&&ns.setContext(self),this.setAnimationLoop=function($){yn=$,Bt.setAnimationLoop($),$===null?ns.stop():ns.start()},Bt.addEventListener("sessionstart",oi),Bt.addEventListener("sessionend",Fo),this.render=function($,wt){if(wt!==void 0&&wt.isCamera!==!0){Te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;G!==null&&G.renderStart($,wt);let Wt=Bt.enabled===!0&&Bt.isPresenting===!0,It=Q!==null&&(O===null||Wt)&&Q.begin(b,O);if($.matrixWorldAutoUpdate===!0&&$.updateMatrixWorld(),wt.parent===null&&wt.matrixWorldAutoUpdate===!0&&wt.updateMatrixWorld(),Bt.enabled===!0&&Bt.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(wt),wt=Bt.getCamera()),$.isScene===!0&&$.onBeforeRender(b,$,wt,O),E=lt.get($,M.length),E.init(wt),E.state.textureUnits=ne.getTextureUnits(),M.push(E),it.multiplyMatrices(wt.projectionMatrix,wt.matrixWorldInverse),wt.isArrayCamera?q.setFromArrayCamera(wt):X.setFromProjectionMatrix(it,Ni,wt.reversedDepth),V=this.localClippingEnabled,B=mt.init(this.clippingPlanes,V),A=vt.get($,x.length),A.init(),x.push(A),this.info.render.frame++,Bt.enabled===!0&&Bt.isPresenting===!0){let pe=b.xr.getDepthSensingMesh();pe!==null&&Lr(pe,wt,-1/0,b.sortObjects)}Lr($,wt,0,b.sortObjects),A.finish(),G!==null&&G.updateLights(E.state.lightsArray),b.sortObjects===!0&&A.sort(at,gt),_t=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,_t&&Ht.addToRenderList(A,$),this.info.autoReset===!0&&this.info.reset(),B===!0&&mt.beginShadows();let Lt=E.state.shadowsArray;if(Tt.render(Lt,$,wt),B===!0&&mt.endShadows(),(It&&Q.hasRenderPass())===!1){let pe=A.opaque,ie=A.transmissive;if(E.setupLights(),wt.isArrayCamera){let re=wt.cameras;if(ie.length>0)for(let be=0,Ce=re.length;be<Ce;be++){let He=re[be];hr(pe,ie,$,He)}_t&&Ht.render($);for(let be=0,Ce=re.length;be<Ce;be++){let He=re[be];Bo(A,$,He,He.viewport)}}else ie.length>0&&hr(pe,ie,$,wt),_t&&Ht.render($),Bo(A,$,wt)}O!==null&&N===0&&(ne.updateMultisampleRenderTarget(O),ne.updateRenderTargetMipmap(O)),It&&Q.end(b),$.isScene===!0&&$.onAfterRender(b,$,wt),Ft.resetDefaultState(),T=-1,k=null,M.pop(),M.length>0?(E=M[M.length-1],ne.setTextureUnits(E.state.textureUnits),B===!0&&mt.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?A=x[x.length-1]:A=null,G!==null&&G.renderEnd()};function Lr($,wt,Wt,It){if($.visible===!1)return;if($.layers.test(wt.layers)){if($.isGroup)Wt=$.renderOrder;else if($.isLOD)$.autoUpdate===!0&&$.update(wt);else if($.isLight)E.pushLight($),$.castShadow&&E.pushShadow($);else if($.isSprite){let pe=wt.isArrayCamera?q:X;if(!$.frustumCulled||$.intersectsFrustum(pe)){It&&J.setFromMatrixPosition($.matrixWorld).applyMatrix4(it);let ie=st.update($),re=$.material;re.visible&&A.push($,ie,re,Wt,J.z,null,wt)}}else if($.isMesh||$.isLine||$.isPoints){let pe=wt.isArrayCamera?q:X;if(!$.frustumCulled||$.intersectsFrustum(pe)){let ie=st.update($),re=$.material;if(It&&($.boundingSphere!==void 0?($.boundingSphere===null&&$.computeBoundingSphere(),J.copy($.boundingSphere.center)):(ie.boundingSphere===null&&ie.computeBoundingSphere(),J.copy(ie.boundingSphere.center)),J.applyMatrix4($.matrixWorld).applyMatrix4(it)),Array.isArray(re)){let be=ie.groups;for(let Ce=0,He=be.length;Ce<He;Ce++){let ge=be[Ce],ze=re[ge.materialIndex];ze&&ze.visible&&A.push($,ie,ze,Wt,J.z,ge,wt)}}else re.visible&&A.push($,ie,re,Wt,J.z,null,wt)}}}let se=$.children;for(let pe=0,ie=se.length;pe<ie;pe++)Lr(se[pe],wt,Wt,It)}function Bo($,wt,Wt,It){let{opaque:Lt,transmissive:se,transparent:pe}=$;E.setupLightsView(Wt),B===!0&&mt.setGlobalState(b.clippingPlanes,Wt),It&&Nt.viewport(Z.copy(It)),Lt.length>0&&Os(Lt,wt,Wt),se.length>0&&Os(se,wt,Wt),pe.length>0&&Os(pe,wt,Wt),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function hr($,wt,Wt,It){if((Wt.isScene===!0?Wt.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[It.id]===void 0){let ge=Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[It.id]=new Ei(1,1,{generateMipmaps:!0,type:ge?Zi:xi,minFilter:wr,samples:Math.max(4,zt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xe.workingColorSpace})}let se=E.state.transmissionRenderTarget[It.id],pe=It.viewport||Z;se.setSize(pe.z*b.transmissionResolutionScale,pe.w*b.transmissionResolutionScale);let ie=b.getRenderTarget(),re=b.getActiveCubeFace(),be=b.getActiveMipmapLevel();b.setRenderTarget(se),b.getClearColor(U),W=b.getClearAlpha(),W<1&&b.setClearColor(16777215,.5),b.clear(),_t&&Ht.render(Wt);let Ce=b.toneMapping;b.toneMapping=us;let He=It.viewport;if(It.viewport!==void 0&&(It.viewport=void 0),E.setupLightsView(It),B===!0&&mt.setGlobalState(b.clippingPlanes,It),Os($,Wt,It),ne.updateMultisampleRenderTarget(se),ne.updateRenderTargetMipmap(se),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let ge=!1;for(let ze=0,fn=wt.length;ze<fn;ze++){let sn=wt[ze],{object:rn,geometry:Gn,material:xe,group:Xn}=sn;if(xe.side===we&&rn.layers.test(It.layers)){let qe=xe.side;xe.side=Yn,xe.needsUpdate=!0,nl(rn,Wt,It,Gn,xe,Xn),xe.side=qe,xe.needsUpdate=!0,ge=!0}}ge===!0&&(ne.updateMultisampleRenderTarget(se),ne.updateRenderTargetMipmap(se))}b.setRenderTarget(ie,re,be),b.setClearColor(U,W),He!==void 0&&(It.viewport=He),b.toneMapping=Ce}function Os($,wt,Wt){let It=wt.isScene===!0?wt.overrideMaterial:null;for(let Lt=0,se=$.length;Lt<se;Lt++){let pe=$[Lt],{object:ie,geometry:re,group:be}=pe,Ce=pe.material;Ce.allowOverride===!0&&It!==null&&(Ce=It),ie.layers.test(Wt.layers)&&nl(ie,wt,Wt,re,Ce,be)}}function nl($,wt,Wt,It,Lt,se){G!==null&&Lt.isNodeMaterial&&G.setObject($,Lt),$.onBeforeRender(b,wt,Wt,It,Lt,se),$.modelViewMatrix.multiplyMatrices(Wt.matrixWorldInverse,$.matrixWorld),$.normalMatrix.getNormalMatrix($.modelViewMatrix),Lt.onBeforeRender(b,wt,Wt,It,$,se),Lt.transparent===!0&&Lt.side===we&&Lt.forceSinglePass===!1?(Lt.side=Yn,Lt.needsUpdate=!0,b.renderBufferDirect(Wt,wt,It,Lt,$,se),Lt.side=Ks,Lt.needsUpdate=!0,b.renderBufferDirect(Wt,wt,It,Lt,$,se),Lt.side=we):b.renderBufferDirect(Wt,wt,It,Lt,$,se),$.onAfterRender(b,wt,Wt,It,Lt,se)}function zo($){let wt=0;for(let Wt of $)Wt.texture!==null&&wt++;return wt}function Fs($,wt,Wt){wt.isScene!==!0&&(wt=ct);let It=$t.get($),Lt=E.state.lights,se=E.state.shadowsArray,pe=Lt.state.version,ie=tt.getParameters($,Lt.state,se,wt,Wt,E.state.lightProbeGridArray),re=tt.getProgramCacheKey(ie),be=It.programs;It.environment=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?wt.environment:null,It.fog=wt.fog;let Ce=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap;It.envMap=D.get($.envMap||It.environment,Ce),It.envMapRotation=It.environment!==null&&$.envMap===null?wt.environmentRotation:$.envMapRotation,be===void 0&&($.addEventListener("dispose",jt),be=new Map,It.programs=be,It.programVariants=new Map);let He=be.get(re);if(He!==void 0){if(It.currentProgram===He&&It.lightsStateVersion===pe)return Dr($,ie),He}else ie.uniforms=tt.getUniforms($),G!==null&&$.isNodeMaterial&&G.build($,Wt,ie),$.onBeforeCompile(ie,b),He=tt.acquireProgram(ie,re),be.set(re,He),It.uniforms=ie.uniforms;let ge=It.uniforms;return(!$.isShaderMaterial&&!$.isRawShaderMaterial||$.clipping===!0)&&(ge.clippingPlanes=mt.uniform),Dr($,ie),It.needsLights=nu($),It.lightsStateVersion=pe,It.needsLights&&(ge.ambientLightColor.value=Lt.state.ambient,ge.sunLights.value=Lt.state.sun,ge.sunLightShadows.value=Lt.state.sunShadow,ge.directionalLights.value=Lt.state.directional,ge.directionalLightShadows.value=Lt.state.directionalShadow,ge.spotLights.value=Lt.state.spot,ge.spotLightShadows.value=Lt.state.spotShadow,ge.rectAreaLights.value=Lt.state.rectArea,ge.ltc_1.value=Lt.state.rectAreaLTC1,ge.ltc_2.value=Lt.state.rectAreaLTC2,ge.pointLights.value=Lt.state.point,ge.pointLightShadows.value=Lt.state.pointShadow,ge.hemisphereLights.value=Lt.state.hemi,ge.sunShadowMatrix.value=Lt.state.sunShadowMatrix,ge.sunShadowCascade.value=Lt.state.sunShadowCascade,ge.directionalShadowMatrix.value=Lt.state.directionalShadowMatrix,ge.spotLightMatrix.value=Lt.state.spotLightMatrix,ge.spotLightMap.value=Lt.state.spotLightMap,ge.pointShadowMatrix.value=Lt.state.pointShadowMatrix),It.numLightProbeGrids=zo(E.state.lightProbeGridArray),It.currentProgram=He,It.uniformsList=null,He}function il($,wt,Wt,It,Lt){let se=$t.get($),pe=se.currentProgram.id+","+It+","+Lt,ie=se.programVariants.get(pe);return ie===void 0?(ie=Fs($,wt,Wt),se.programVariants.set(pe,ie)):(se.currentProgram=ie,se.uniformsList=null,se.outputColorSpace=It,se.toneMapping=Lt),ie}function sl($){if($.uniformsList===null){let wt=$.currentProgram.getUniforms();$.uniformsList=Ro.seqWithValue(wt.seq,$.uniforms)}return $.uniformsList}function Dr($,wt){let Wt=$t.get($);Wt.outputColorSpace=wt.outputColorSpace,Wt.batching=wt.batching,Wt.batchingColor=wt.batchingColor,Wt.instancing=wt.instancing,Wt.instancingColor=wt.instancingColor,Wt.instancingMorph=wt.instancingMorph,Wt.skinning=wt.skinning,Wt.morphTargets=wt.morphTargets,Wt.morphNormals=wt.morphNormals,Wt.morphColors=wt.morphColors,Wt.morphTargetsCount=wt.morphTargetsCount,Wt.numClippingPlanes=wt.numClippingPlanes,Wt.numIntersection=wt.numClipIntersection,Wt.vertexAlphas=wt.vertexAlphas,Wt.vertexTangents=wt.vertexTangents,Wt.toneMapping=wt.toneMapping}function eu($,wt,Wt,It,Lt){wt.isScene!==!0&&(wt=ct),ne.resetTextureUnits();let se=wt.fog,pe=It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial?wt.environment:null,ie=O===null?b.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Xe.workingColorSpace,re=It.isMeshStandardMaterial||It.isMeshLambertMaterial&&!It.envMap||It.isMeshPhongMaterial&&!It.envMap,be=D.get(It.envMap||pe,re),Ce=It.vertexColors===!0&&!!Wt.attributes.color&&Wt.attributes.color.itemSize===4,He=!!Wt.attributes.tangent&&(!!It.normalMap||It.anisotropy>0),ge=!!Wt.morphAttributes.position,ze=!!Wt.morphAttributes.normal,fn=!!Wt.morphAttributes.color,sn=us;It.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(sn=b.toneMapping);let rn=Wt.morphAttributes.position||Wt.morphAttributes.normal||Wt.morphAttributes.color,Gn=rn!==void 0?rn.length:0,xe=$t.get(It),Xn=E.state.lights;if(B===!0&&(V===!0||$!==k)){let nt=$===k&&It.id===T;mt.setState(It,$,nt)}let qe=!1,_s=!1;It.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Xn.state.version||Lt.isBatchedMesh&&xe.batching===!1||!Lt.isBatchedMesh&&xe.batching===!0||Lt.isBatchedMesh&&xe.batchingColor===!0&&Lt._colorsTexture===null||Lt.isBatchedMesh&&xe.batchingColor===!1&&Lt._colorsTexture!==null||Lt.isInstancedMesh&&xe.instancing===!1||!Lt.isInstancedMesh&&xe.instancing===!0||Lt.isSkinnedMesh&&xe.skinning===!1||!Lt.isSkinnedMesh&&xe.skinning===!0||Lt.isInstancedMesh&&xe.instancingColor===!0&&Lt.instanceColor===null||Lt.isInstancedMesh&&xe.instancingColor===!1&&Lt.instanceColor!==null||Lt.isInstancedMesh&&xe.instancingMorph===!0&&Lt.morphTexture===null||Lt.isInstancedMesh&&xe.instancingMorph===!1&&Lt.morphTexture!==null||xe.envMap!==be||It.fog===!0&&xe.fog!==se||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==mt.numPlanes||xe.numIntersection!==mt.numIntersection)||xe.vertexAlphas!==Ce||xe.vertexTangents!==He||xe.morphTargets!==ge||xe.morphNormals!==ze||xe.morphColors!==fn||xe.morphTargetsCount!==Gn||xe.numLightProbeGrids!==zo(E.state.lightProbeGridArray)?qe=!0:(xe.outputColorSpace!==ie||xe.toneMapping!==sn)&&(_s=!0):(qe=!0,xe.__version=It.version);let En=xe.currentProgram;(qe===!0||_s===!0)&&(En=_s===!0?il(It,wt,Lt,ie,sn):Fs(It,wt,Lt),G&&It.isNodeMaterial&&G.onUpdateProgram(It,En,xe));let Nr=!1,ki=!1,Li=!1,We=En.getUniforms(),Tn=xe.uniforms;if(Nt.useProgram(En.program)&&(Nr=!0,ki=!0,Li=!0),It.id!==T&&(T=It.id,ki=!0),Nr||k!==$){Nt.buffers.depth.getReversed()&&$.reversedDepth!==!0&&($._reversedDepth=!0,$.updateProjectionMatrix()),We.setValue(K,"projectionMatrix",$.projectionMatrix),We.setValue(K,"viewMatrix",$.matrixWorldInverse);let xt=We.map.cameraPosition;xt!==void 0&&xt.setValue(K,j.setFromMatrixPosition($.matrixWorld)),zt.logarithmicDepthBuffer&&We.setValue(K,"logDepthBufFC",2/(Math.log($.far+1)/Math.LN2)),(It.isMeshPhongMaterial||It.isMeshToonMaterial||It.isMeshLambertMaterial||It.isMeshBasicMaterial||It.isMeshStandardMaterial||It.isShaderMaterial)&&We.setValue(K,"isOrthographic",$.isOrthographicCamera===!0),k!==$&&(k=$,ki=!0,Li=!0)}if(xe.needsLights&&(Xn.state.sunShadowMap.length>0&&We.setValue(K,"sunShadowMap",Xn.state.sunShadowMap,ne),Xn.state.directionalShadowMap.length>0&&We.setValue(K,"directionalShadowMap",Xn.state.directionalShadowMap,ne),Xn.state.spotShadowMap.length>0&&We.setValue(K,"spotShadowMap",Xn.state.spotShadowMap,ne),Xn.state.pointShadowMap.length>0&&We.setValue(K,"pointShadowMap",Xn.state.pointShadowMap,ne)),Lt.isSkinnedMesh){We.setOptional(K,Lt,"bindMatrix"),We.setOptional(K,Lt,"bindMatrixInverse");let nt=Lt.skeleton;nt&&(nt.boneTexture===null&&nt.computeBoneTexture(),We.setValue(K,"boneTexture",nt.boneTexture,ne))}Lt.isBatchedMesh&&(We.setOptional(K,Lt,"batchingTexture"),We.setValue(K,"batchingTexture",Lt._matricesTexture,ne),We.setOptional(K,Lt,"batchingIdTexture"),We.setValue(K,"batchingIdTexture",Lt._indirectTexture,ne),We.setOptional(K,Lt,"batchingColorTexture"),Lt._colorsTexture!==null&&We.setValue(K,"batchingColorTexture",Lt._colorsTexture,ne));let pi=Wt.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&rt.update(Lt,Wt,En),(ki||xe.receiveShadow!==Lt.receiveShadow)&&(xe.receiveShadow=Lt.receiveShadow,We.setValue(K,"receiveShadow",Lt.receiveShadow)),(It.isMeshStandardMaterial||It.isMeshLambertMaterial||It.isMeshPhongMaterial)&&It.envMap===null&&wt.environment!==null&&(Tn.envMapIntensity.value=wt.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=Wv()),ki){if(We.setValue(K,"toneMappingExposure",b.toneMappingExposure),xe.needsLights&&rl(Tn,Li),se&&It.fog===!0&&ft.refreshFogUniforms(Tn,se),ft.refreshMaterialUniforms(Tn,It,et,Y,E.state.transmissionRenderTarget[$.id]),xe.needsLights&&xe.numLightProbeGrids>0){let nt=v,xt=0;for(let St of E.state.lightProbeGridArray)St.texture!==null&&(nt.textures[xt]=St.texture,nt.min[xt]=St.boundingBox.min,nt.max[xt]=St.boundingBox.max,nt.resolution[xt]=St.resolution,nt.intensity[xt]=St.intensity,xt++);for(let St in nt)nt[St].length=xt;Tn.probesSH.value=nt.textures,Tn.probesMin.value=nt.min,Tn.probesMax.value=nt.max,Tn.probesResolution.value=nt.resolution,Tn.probesIntensity.value=nt.intensity}Ro.upload(K,sl(xe),Tn,ne)}if(It.isShaderMaterial&&It.uniformsNeedUpdate===!0&&(Ro.upload(K,sl(xe),Tn,ne),It.uniformsNeedUpdate=!1),It.isSpriteMaterial&&We.setValue(K,"center",Lt.center),We.setValue(K,"modelViewMatrix",Lt.modelViewMatrix),We.setValue(K,"normalMatrix",Lt.normalMatrix),We.setValue(K,"modelMatrix",Lt.matrixWorld),It.uniformsGroups!==void 0){let nt=It.uniformsGroups;for(let xt=0,St=nt.length;xt<St;xt++){let Rt=nt[xt];Jt.update(Rt,En),Jt.bind(Rt,En)}}return En}function rl($,wt){$.ambientLightColor.needsUpdate=wt,$.sunLights.needsUpdate=wt,$.sunLightShadows.needsUpdate=wt,$.directionalLights.needsUpdate=wt,$.directionalLightShadows.needsUpdate=wt,$.pointLights.needsUpdate=wt,$.pointLightShadows.needsUpdate=wt,$.spotLights.needsUpdate=wt,$.spotLightShadows.needsUpdate=wt,$.rectAreaLights.needsUpdate=wt,$.hemisphereLights.needsUpdate=wt}function nu($){return $.isMeshLambertMaterial||$.isMeshToonMaterial||$.isMeshPhongMaterial||$.isMeshStandardMaterial||$.isShadowMaterial||$.isShaderMaterial&&$.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return N},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function($,wt,Wt){let It=$t.get($);It.__autoAllocateDepthBuffer=$.resolveDepthBuffer===!1,It.__autoAllocateDepthBuffer===!1&&(It.__useRenderToTexture=!1),$t.get($.texture).__webglTexture=wt,$t.get($.depthTexture).__webglTexture=It.__autoAllocateDepthBuffer?void 0:Wt,It.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function($,wt){let Wt=$t.get($);Wt.__webglFramebuffer=wt,Wt.__useDefaultFramebuffer=wt===void 0},this.setRenderTarget=function($,wt=0,Wt=0){O=$,P=wt,N=Wt;let It=null,Lt=!1,se=!1;if($){let ie=$t.get($);if(ie.__useDefaultFramebuffer!==void 0){Nt.bindFramebuffer(K.FRAMEBUFFER,ie.__webglFramebuffer),Z.copy($.viewport),w.copy($.scissor),I=$.scissorTest,Nt.viewport(Z),Nt.scissor(w),Nt.setScissorTest(I),T=-1;return}else if(ie.__webglFramebuffer===void 0)ne.setupRenderTarget($);else if(ie.__hasExternalTextures)ne.rebindTextures($,$t.get($.texture).__webglTexture,$t.get($.depthTexture).__webglTexture);else if($.depthBuffer){let Ce=$.depthTexture;if(ie.__boundDepthTexture!==Ce){if(Ce!==null&&$t.has(Ce)&&($.width!==Ce.image.width||$.height!==Ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer($)}}let re=$.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(se=!0);let be=$t.get($).__webglFramebuffer;$.isWebGLCubeRenderTarget?(Array.isArray(be[wt])?It=be[wt][Wt]:It=be[wt],Lt=!0):$.samples>0&&ne.useMultisampledRTT($)===!1?It=$t.get($).__webglMultisampledFramebuffer:Array.isArray(be)?It=be[Wt]:It=be,Z.copy($.viewport),w.copy($.scissor),I=$.scissorTest}else Z.copy(pt).multiplyScalar(et).round(),w.copy(yt).multiplyScalar(et).round(),I=ut;if(Wt!==0&&(It=F),Nt.bindFramebuffer(K.FRAMEBUFFER,It)&&Nt.drawBuffers($,It),Nt.viewport(Z),Nt.scissor(w),Nt.setScissorTest(I),Lt){let ie=$t.get($.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ie.__webglTexture,Wt)}else if(se){let ie=wt;for(let re=0;re<$.textures.length;re++){let be=$t.get($.textures[re]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+re,be.__webglTexture,Wt,ie)}}else if($!==null&&Wt!==0){let ie=$t.get($.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,ie.__webglTexture,Wt)}T=-1};function ko($){let wt=$t.get($);return(wt.__readFormat!==$.format||wt.__readType!==$.type)&&(wt.__readFormat=$.format,wt.__readType=$.type,wt.__formatReadable=zt.textureFormatReadable($.format),wt.__typeReadable=zt.textureTypeReadable($.type)),wt}this.readRenderTargetPixels=function($,wt,Wt,It,Lt,se,pe,ie=0){if(!($&&$.isWebGLRenderTarget)){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let re=$t.get($).__webglFramebuffer;if($.isWebGLCubeRenderTarget&&pe!==void 0&&(re=re[pe]),Array.isArray(re)&&(re=re[0]),re){let be=Nt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Nt.bindFramebuffer(K.READ_FRAMEBUFFER,re);try{let Ce=$.textures[ie],He=Ce.format,ge=Ce.type;$.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ie);let ze=ko(Ce);if(ze.__formatReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){Te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}wt>=0&&wt<=$.width-It&&Wt>=0&&Wt<=$.height-Lt&&K.readPixels(wt,Wt,It,Lt,kt.convert(He),kt.convert(ge),se)}finally{Nt.bindFramebuffer(K.READ_FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function($,wt,Wt,It,Lt,se,pe,ie=0){if(!($&&$.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let re=$t.get($).__webglFramebuffer;if($.isWebGLCubeRenderTarget&&pe!==void 0&&(re=re[pe]),Array.isArray(re)&&(re=re[0]),re)if(wt>=0&&wt<=$.width-It&&Wt>=0&&Wt<=$.height-Lt){let be=Nt.getBoundFramebuffer(K.READ_FRAMEBUFFER);Nt.bindFramebuffer(K.READ_FRAMEBUFFER,re);let Ce=$.textures[ie],He=Ce.format,ge=Ce.type;$.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+ie);let ze=ko(Ce);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let fn=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,fn),K.bufferData(K.PIXEL_PACK_BUFFER,se.byteLength,K.STREAM_READ),K.readPixels(wt,Wt,It,Lt,kt.convert(He),kt.convert(ge),0),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),Nt.bindFramebuffer(K.READ_FRAMEBUFFER,be);let sn=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await Ip(K,sn,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,fn),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,se),K.bindBuffer(K.PIXEL_PACK_BUFFER,null),K.deleteBuffer(fn),K.deleteSync(sn),se}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function($,wt=null,Wt=0){let It=Math.pow(2,-Wt),Lt=Math.floor($.image.width*It),se=Math.floor($.image.height*It),pe=wt!==null?wt.x:0,ie=wt!==null?wt.y:0;ne.setTexture2D($,0),Nt.activeTexture(K.TEXTURE0),K.copyTexSubImage2D(K.TEXTURE_2D,Wt,0,0,pe,ie,Lt,se),Nt.unbindTexture()},this.copyTextureToTexture=function($,wt,Wt=null,It=null,Lt=0,se=0){let pe,ie,re,be,Ce,He,ge,ze,fn,sn=$.isCompressedTexture?$.mipmaps[se]:$.image;if(Wt!==null)pe=Wt.max.x-Wt.min.x,ie=Wt.max.y-Wt.min.y,re=Wt.isBox3?Wt.max.z-Wt.min.z:1,be=Wt.min.x,Ce=Wt.min.y,He=Wt.isBox3?Wt.min.z:0;else{let We=Math.pow(2,-Lt);pe=Math.floor($.width*We),ie=Math.floor($.height*We),$.isDataArrayTexture?re=sn.depth:$.isData3DTexture?re=Math.floor(sn.depth*We):re=1,be=0,Ce=0,He=0}It!==null?(ge=It.x,ze=It.y,fn=It.z):(ge=0,ze=0,fn=0);let rn=kt.convert(wt.format),Gn=kt.convert(wt.type),xe;wt.isData3DTexture?(ne.setTexture3D(wt,0),xe=K.TEXTURE_3D):wt.isDataArrayTexture||wt.isCompressedArrayTexture?(ne.setTexture2DArray(wt,0),xe=K.TEXTURE_2D_ARRAY):(ne.setTexture2D(wt,0),xe=K.TEXTURE_2D),Nt.activeTexture(K.TEXTURE0),Nt.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,wt.flipY),Nt.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,wt.premultiplyAlpha),Nt.pixelStorei(K.UNPACK_ALIGNMENT,wt.unpackAlignment);let Xn=Nt.getParameter(K.UNPACK_ROW_LENGTH),qe=Nt.getParameter(K.UNPACK_IMAGE_HEIGHT),_s=Nt.getParameter(K.UNPACK_SKIP_PIXELS),En=Nt.getParameter(K.UNPACK_SKIP_ROWS),Nr=Nt.getParameter(K.UNPACK_SKIP_IMAGES);Nt.pixelStorei(K.UNPACK_ROW_LENGTH,sn.width),Nt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,sn.height),Nt.pixelStorei(K.UNPACK_SKIP_PIXELS,be),Nt.pixelStorei(K.UNPACK_SKIP_ROWS,Ce),Nt.pixelStorei(K.UNPACK_SKIP_IMAGES,He);let ki=$.isDataArrayTexture||$.isData3DTexture,Li=wt.isDataArrayTexture||wt.isData3DTexture;if($.isDepthTexture){let We=$t.get($),Tn=$t.get(wt),pi=$t.get(We.__renderTarget),nt=$t.get(Tn.__renderTarget);Nt.bindFramebuffer(K.READ_FRAMEBUFFER,pi.__webglFramebuffer),Nt.bindFramebuffer(K.DRAW_FRAMEBUFFER,nt.__webglFramebuffer);for(let xt=0;xt<re;xt++)ki&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$t.get($).__webglTexture,Lt,He+xt),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$t.get(wt).__webglTexture,se,fn+xt)),K.blitFramebuffer(be,Ce,be+pe,Ce+ie,ge,ze,ge+pe,ze+ie,K.DEPTH_BUFFER_BIT,K.NEAREST);Nt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(Lt!==0||$.isRenderTargetTexture||$t.has($)){let We=$t.get($),Tn=$t.get(wt);Nt.bindFramebuffer(K.READ_FRAMEBUFFER,z),Nt.bindFramebuffer(K.DRAW_FRAMEBUFFER,C);for(let pi=0;pi<re;pi++)ki?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,We.__webglTexture,Lt,He+pi):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,We.__webglTexture,Lt),Li?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Tn.__webglTexture,se,fn+pi):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Tn.__webglTexture,se),Lt!==0?K.blitFramebuffer(be,Ce,be+pe,Ce+ie,ge,ze,ge+pe,ze+ie,K.COLOR_BUFFER_BIT,K.NEAREST):Li?K.copyTexSubImage3D(xe,se,ge,ze,fn+pi,be,Ce,pe,ie):K.copyTexSubImage2D(xe,se,ge,ze,be,Ce,pe,ie);Nt.bindFramebuffer(K.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Li?$.isDataTexture||$.isData3DTexture?K.texSubImage3D(xe,se,ge,ze,fn,pe,ie,re,rn,Gn,sn.data):wt.isCompressedArrayTexture?K.compressedTexSubImage3D(xe,se,ge,ze,fn,sn.width,sn.height,re,rn,sn.data):K.texSubImage3D(xe,se,ge,ze,fn,pe,ie,re,rn,Gn,sn):$.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,se,ge,ze,pe,ie,rn,Gn,sn.data):$.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,se,ge,ze,sn.width,sn.height,rn,sn.data):K.texSubImage2D(K.TEXTURE_2D,se,ge,ze,pe,ie,rn,Gn,sn);Nt.pixelStorei(K.UNPACK_ROW_LENGTH,Xn),Nt.pixelStorei(K.UNPACK_IMAGE_HEIGHT,qe),Nt.pixelStorei(K.UNPACK_SKIP_PIXELS,_s),Nt.pixelStorei(K.UNPACK_SKIP_ROWS,En),Nt.pixelStorei(K.UNPACK_SKIP_IMAGES,Nr),se===0&&wt.generateMipmaps===!0&&wt.mipmapsAutoUpdate===!0&&K.generateMipmap(xe),Nt.unbindTexture()},this.initRenderTarget=function($){$t.get($).__webglFramebuffer===void 0&&ne.setupRenderTarget($)},this.initTexture=function($){$.isCubeTexture?ne.setTextureCube($,0):$.isData3DTexture?ne.setTexture3D($,0):$.isDataArrayTexture||$.isCompressedArrayTexture?ne.setTexture2DArray($,0):ne.setTexture2D($,0),Nt.unbindTexture()},this.resetState=function(){P=0,N=0,O=null,Nt.reset(),Ft.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xe._getUnpackColorSpace()}};var v0={type:"change"},Ff={type:"start"},M0={type:"end"},Ah=new Es,b0=new qn,Xv=Math.cos(70*Ln.DEG2RAD),Bn=new ot,_i=2*Math.PI,Je={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Of=1e-6,Rh=class extends Da{constructor(t,e=null){super(t,e),this.state=Je.NONE,this.target=new ot,this.cursor=new ot,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Zs.ROTATE,MIDDLE:Zs.DOLLY,RIGHT:Zs.PAN},this.touches={ONE:js.ROTATE,TWO:js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new ot,this._lastQuaternion=new li,this._lastTargetPosition=new ot,this._quat=new li().setFromUnitVectors(t.up,new ot(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new $s,this._sphericalDelta=new $s,this._scale=1,this._panOffset=new ot,this._rotateStart=new Dt,this._rotateEnd=new Dt,this._rotateDelta=new Dt,this._panStart=new Dt,this._panEnd=new Dt,this._panDelta=new Dt,this._dollyStart=new Dt,this._dollyEnd=new Dt,this._dollyDelta=new Dt,this._dollyDirection=new ot,this._mouse=new Dt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Yv.bind(this),this._onPointerDown=qv.bind(this),this._onPointerUp=$v.bind(this),this._onContextMenu=eb.bind(this),this._onMouseWheel=Kv.bind(this),this._onKeyDown=Jv.bind(this),this._onTouchStart=Qv.bind(this),this._onTouchMove=tb.bind(this),this._onMouseDown=Zv.bind(this),this._onMouseMove=jv.bind(this),this._interceptControlDown=nb.bind(this),this._interceptControlUp=ib.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Je.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(v0),this.update(),this.state=Je.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;Bn.copy(e).sub(this.target),Bn.applyQuaternion(this._quat),this._spherical.setFromVector3(Bn),this.autoRotate&&this.state===Je.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=_i:n>Math.PI&&(n-=_i),s<-Math.PI?s+=_i:s>Math.PI&&(s-=_i),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Bn.setFromSpherical(this._spherical),Bn.applyQuaternion(this._quatInverse),e.copy(this.target).add(Bn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){let l=Bn.length();o=this._clampDistance(l*this._scale);let a=l-o;this.object.position.addScaledVector(this._dollyDirection,a),this.object.updateMatrixWorld(),r=!!a}else if(this.object.isOrthographicCamera){let l=new ot(this._mouse.x,this._mouse.y,0);l.unproject(this.object);let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=a!==this.object.zoom;let c=new ot(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(l),this.object.updateMatrixWorld(),o=Bn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Ah.origin.copy(this.object.position),Ah.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ah.direction))<Xv?this.object.lookAt(this.target):(b0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ah.intersectPlane(b0,this.target))))}else if(this.object.isOrthographicCamera){let o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Of||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Of||this._lastTargetPosition.distanceToSquared(this.target)>Of?(this.dispatchEvent(v0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?_i/60*this.autoRotateSpeed*t:_i/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Bn.setFromMatrixColumn(e,0),Bn.multiplyScalar(-t),this._panOffset.add(Bn)}_panUp(t,e){this.screenSpacePanning===!0?Bn.setFromMatrixColumn(e,1):(Bn.setFromMatrixColumn(e,0),Bn.crossVectors(this.object.up,Bn)),Bn.multiplyScalar(t),this._panOffset.add(Bn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;Bn.copy(s).sub(this.target);let r=Bn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,l=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/l)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_i*this._rotateDelta.x/e.clientHeight),this._rotateUp(_i*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-_i*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(_i*this._rotateDelta.x/e.clientHeight),this._rotateUp(_i*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let o=(t.pageX+e.x)*.5,l=(t.pageY+e.y)*.5;this._updateZoomParameters(o,l)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Dt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function qv(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Yv(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function $v(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(M0),this.state=Je.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Zv(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Zs.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Je.DOLLY;break;case Zs.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}break;case Zs.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Je.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Je.PAN}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Ff)}function jv(i){switch(this.state){case Je.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Je.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Je.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Kv(i){this.enabled===!1||this.enableZoom===!1||this.state!==Je.NONE||(i.preventDefault(),this.dispatchEvent(Ff),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(M0))}function Jv(i){this.enabled!==!1&&this._handleKeyDown(i)}function Qv(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case js.ROTATE:if(this.enableRotate===!1){this.state=Je.NONE;break}this._handleTouchStartRotate(i),this.state=Je.TOUCH_ROTATE;break;case js.PAN:if(this.enablePan===!1){this.state=Je.NONE;break}this._handleTouchStartPan(i),this.state=Je.TOUCH_PAN;break;default:this.state=Je.NONE}break;case 2:switch(this.touches.TWO){case js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Je.TOUCH_DOLLY_PAN;break;case js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Je.TOUCH_DOLLY_ROTATE;break;default:this.state=Je.NONE}break;default:this.state=Je.NONE}this.state!==Je.NONE&&this.dispatchEvent(Ff)}function tb(i){switch(this._trackPointer(i),this.state){case Je.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Je.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Je.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Je.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Je.NONE}}function eb(i){this.enabled!==!1&&i.preventDefault()}function nb(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ib(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Pe={w:1316,d:944},er=-28,_n=205,Ph=260,Ih=[[0,0,1316,32],[0,0,32,944],[1284,0,1316,944],[0,912,383.5,944],[351,862,383.5,944],[351,862,965.5,894],[932.5,862,965.5,944],[932.5,912,1316,944],[217,32,227,402],[217,364.5,227,552],[32,211.5,217,221.5],[557,32,567,364.5],[867,32,877,364.5],[217,364.5,877,392],[32,552,965.5,579],[351,579,361.5,912],[607.5,579,617.5,862],[804,579,814,862],[814,715.5,965.5,725],[954.5,552,965.5,862]],nr=[525,579,582,609.5],Ar=[[217,37,227,117],[217,402,227,492],[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579],[698,552,798.5,579],[814,552,903.5,579],[607.5,767,617.5,857],[804,730,814,800],[698.5,862,798,894]],Rr=[{id:"wejsciowe",hinge:[792.5,867],closed:[-1,0],swing:[0,-1],w:88.5,exterior:!0},{id:"kotlownia",hinge:[617.5,852],closed:[0,-1],swing:[1,0],w:80,glass:0},{id:"wiatrolap",hinge:[704,552],closed:[1,0],swing:[0,-1],w:89,glass:0},{id:"wc",hinge:[899,552],closed:[-1,0],swing:[0,-1],w:80.5,glass:2},{id:"pokoj_pd",hinge:[345.5,579],closed:[-1,0],swing:[0,1],w:80,glass:5},{id:"sypialnia",hinge:[266,364.5],closed:[1,0],swing:[0,-1],w:80,glass:5},{id:"pokoj_pn",hinge:[783,364.5],closed:[-1,0],swing:[0,-1],w:80,glass:5},{id:"garderoba",hinge:[227,42],closed:[0,1],swing:[1,0],w:70,glass:5},{id:"lazienka",hinge:[227,406.5],closed:[0,1],swing:[1,0],w:80,glass:2}],ir={id:"spizarnia",x:800,y0:726,y1:804,travel:72,open:.25,glass:5},Zn=[{id:"sypialnia",rect:[297,0,437,32],z0:0,z1:230,outer:"n",depth:19,sashes:["sypialnia_l","sypialnia_p"]},{id:"pokoj_pn",rect:[637,0,777,32],z0:90,z1:230,outer:"n",depth:19,sashes:["pokoj_pn_l","pokoj_pn_p"]},{id:"salon",rect:[946,0,1215,32],z0:0,z1:230,outer:"n",depth:16,sashes:["salon",null],psk:!0},{id:"jadalnia",rect:[1284,426.5,1316,517],z0:0,z1:230,outer:"e",depth:19,sashes:["jadalnia"]},{id:"lazienka",rect:[0,301,32,421],z0:160,z1:230,outer:"w",depth:19,sashes:["lazienka"]},{id:"pokoj_pd",rect:[121.5,912,261.5,944],z0:90,z1:230,outer:"s",depth:19,sashes:["pokoj_pd_l","pokoj_pd_p"]},{id:"kotlownia",rect:[452.5,862,542.5,894],z0:90,z1:210,outer:"s",depth:19,sashes:["kotlownia"]},{id:"kuchnia",rect:[1054,912,1194,944],z0:93,z1:230,outer:"s",depth:19,sashes:["kuchnia_l","kuchnia_p"]}],yi=[{id:"garderoba",name:"Garderoba",floor:"panel",rect:[32,32,217,211.5],view:125,progi:[[217,37,227,117]]},{id:"lazienka",name:"Łazienka",floor:"jasny",rect:[32,221.5,217,552],label:[168,520],progi:[[217,402,227,492]]},{id:"sypialnia",name:"Sypialnia",floor:"panel",rect:[227,32,557,364.5],label:[318,335]},{id:"pokoj_pn",name:"Pokój",floor:"panel",rect:[567,32,867,364.5],label:[622,341]},{id:"salon",name:"Salon",floor:"gres",rect:[877,32,1284,364.5]},{id:"jadalnia",name:"Jadalnia",floor:"gres",rect:[877,364.5,1284,579],poly:[[877,364.5],[1284,364.5],[1284,579],[965.5,579],[965.5,552],[877,552]]},{id:"kuchnia",name:"Kuchnia",floor:"gres",rect:[965.5,579,1284,912],view:180},{id:"przedpokoj",name:"Przedpokój",floor:"gres",rect:[227,392,877,552],progi:[[261.5,364.5,351,392],[698,364.5,788,392],[261.5,552,351,579]]},{id:"pokoj_pd",name:"Pokój",floor:"panel",rect:[32,579,351,912],label:[292,700]},{id:"kotlownia",name:"Kotłownia",floor:"beton",rect:[361.5,579,607.5,862]},{id:"wiatrolap",name:"Wiatrołap",floor:"marmur",rect:[617.5,579,804,862],label:[718,752],progi:[[698,552,798.5,579],[607.5,767,617.5,857]]},{id:"wc",name:"WC",floor:"bialy",rect:[814,579,954.5,715.5],label:[848,594],progi:[[814,552,903.5,579]]},{id:"spizarnia",name:"Spiżarnia",floor:"marmur",rect:[814,725,954.5,862],view:-125,progi:[[804,730,814,800]]}],w0=[{room:"wc",n:"s",at:579,span:[814,954.5],joint:879.5,door:[814,903.5]},{room:"wc",n:"n",at:715.5,span:[814,954.5],joint:889},{room:"wc",n:"e",at:814,span:[579,715.5],joint:640.5},{room:"wc",n:"w",at:954.5,span:[579,715.5],joint:640.5}],qa={room:"wc",rect:[936.5,579.4,954.1,667],h:120},vi={room:[814,579,954.5,715.5],toilet:{wall:936.5,y:635,len:52,width:36,top:43},flush:{w:24,h:17,z:102},vanity:{rect:[825,677.5,873,715.1],bottom:30,top:86},shelf:{rect:[920,687,951,713],h:78,trays:[10,38,66]},mirror:{x:851,z:171,r:24,hook:221,wall:715.5},plafon:{x:884,y:647,r:15},wallArt:{y:637,z:172,w:26,h:28}},si={room:[227,32,557,364.5],walls:[{n:"s",at:32,span:[227,557],color:10984902,open:[297,437,230]},{n:"n",at:364.5,span:[227,557],color:10984902,open:[261.5,351]},{n:"e",at:227,span:[32,364.5],color:10984902,open:[37,117]},{n:"w",at:557,span:[32,364.5],color:10984902}],bed:{y:212,w:180,len:200,head:6},stand:{w:45,d:38,h:42},stands:[[336,1],[88,-1]],chest:{y0:146,y1:282,d:40,h:86},tv:{w:110,h:63},rug:[274,150,338,290],curtains:{rod:[250,492],z:244,panels:[[256,312],[424,486]]},picture:{x:462,z:165,w:23,h:31},switches:[[362,378],[388,396]],chandelier:{x:392,y:198,canopy:19,power2:25,power1:14,adapt:.02,pendants:{sypialnia_2:[[-11,8,82],[12,5,52]],sypialnia_1:[[0,-12,68]]}}},Ze={room:[567,32,867,364.5],walls:[{n:"s",at:32,span:[567,867],color:10263714,open:[637,777,230,90]},{n:"n",at:364.5,span:[567,867],color:12826296,open:[698,788]},{n:"e",at:567,span:[32,364.5],color:12826296},{n:"w",at:867,span:[32,364.5],color:10263714}],sofa:[568.5,112,656,312],desk:{rect:[646,45,786,107],h:74},chair:{x:712,y:126},wardrobe:{rect:[815,34,865.5,124],h:185},trolley:{rect:[832,129,864,161],h:80},chest:{rect:[821,167,865.5,281],h:85},shelf:{rect:[826,284,865.5,362],h:130},rug:[680,158,768,312],tables:{x:724,ys:[193,239],a:45,h:42},blind:{rod:[617,797],z:246,span:[626,788],bottom:160},clock:{y:228,z:185,r:18},poster:{y:216,z:200,w:34,h:46},tiles:{x:605,z:180,a:15,cells:[[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]],power:7},switches:[[655,663],[672,680]],lamp:{x:717,y:198,r:21,top:235,bottom:197,power:34,adapt:.012}},nn={room:[32,579,351,912],walls:[{n:"s",at:579,span:[32,351],color:10726056,open:[261.5,351]},{n:"n",at:912,span:[32,351],color:10726056,open:[121.5,261.5,230,90]},{n:"e",at:32,span:[579,912],color:10726056},{n:"w",at:351,span:[579,912],color:2763056}],corner:{x:122,y:674,d:38,h:194},shelves:[[674.5,730],[821,876]],chest:{y0:730.5,y1:820.5,h:119.5},depth:37,tv:{w:85,h:56},desk:{rect:[122.5,581,241,657],h:72},chair:{x:193,y:678},posters:{xs:[156,188,220],z:168.3,w:29,h:40},switches:[[204,212],[227,235]],sofa:[242,766,350,911],graffiti:{y:826.5,z:160,w:100,h:70},rug:{x:172.5,y:830,r:51},table:{x:173,y:832,a:41,h:45},basket:{x:50,y:893},blind:{rod:[98,285],z:246,span:[110,273],bottom:160},strip:{x:349,y:910,power:9},lamp:{x:191.5,y:745,z:215,power:26,adapt:.012}},zn={room:[32,221.5,217,552],walls:[{n:"s",at:221.5,span:[32,217],joint:37},{n:"e",at:32,span:[221.5,456],joint:251,open:[301,421,230,160]},{n:"e",at:32,span:[456,552],joint:462,dark:!0},{n:"n",at:552,span:[32,128],joint:38,dark:!0},{n:"n",at:552,span:[128,217],joint:128},{n:"w",at:217,span:[221.5,552],joint:312,open:[402,492]}],band:120,bath:{rect:[33,222.5,208,297],h:57},mixer:{x:128,shower:104,z:86},vanity:{rect:[170,303,216.5,391],bottom:33,top:78},mirror:{y:352,z:155,w:72,h:50},switches:[[299,307],[307.4,315.4]],cistern:{rect:[32.5,328,53,388],h:108},toilet:{y:358,len:53,width:37,top:43},paper:{x:62,y:397},rack:{rect:[34,410,66,444],h:80},shower:{rect:[32.5,461.5,122.5,551.5],h:5,glass:195,column:76},rug:[92,316,150,416],pendants:[[128,292],[128,470]],lamp:{x:128,y:384,z:200,power:30,adapt:.022}},jn={room:[617.5,579,804,862],walls:[{n:"s",at:579,span:[617.5,804],color:8365499,open:[698,798.5]},{n:"n",at:862,span:[617.5,804],color:8365499,open:[698.5,798]},{n:"e",at:617.5,span:[579,862],color:8365499,open:[767,857]},{n:"w",at:804,span:[579,862],color:8365499,open:[730,800]}],cabinet:{rect:[618.5,581,656,627],h:206,split:166},bench:{y1:731,h:46,panel:204,rail:[160,177]},vase:{x:634,y:744},niche:[698.5,862,798,867],mats:{leaves:[710,584,788,626],entrance:[705.5,812,784.5,866.5]},charms:[[684,168],[658,163]],switches:[667,691],keys:{y0:818,y1:846,z:152},plafon:{x:711,y:712,r:21,power:32,adapt:.022}},Ya={room:[32,32,217,211.5],walls:[{n:"s",at:32,span:[32,217],color:11775655},{n:"n",at:211.5,span:[32,217],color:11775655},{n:"e",at:32,span:[32,211.5],color:11775655},{n:"w",at:217,span:[32,211.5],color:11775655,open:[37,117]}],facing:{rect:[32.5,33,91,133],h:201},left:{rect:[32.5,153,133,211],h:201},lamp:{x:146,y:104,z:203,power:26,adapt:.02}},Lh={walls:[{n:"s",at:725,span:[814,954.5],color:10724776},{n:"n",at:862,span:[814,954.5],color:10724776},{n:"e",at:814,span:[725,862],color:10724776,open:[726,804]},{n:"w",at:954.5,span:[725,862],color:10724776}],racks:[{rect:[913,726.5,953,816.5],h:180,shelves:5,side:2},{rect:[863,820.5,953,860.5],h:180,shelves:5,side:3}],lamp:{x:884.25,y:793.5,power:1.05}},tr=11710122,ln={walls:[{n:"s",at:579,span:[361.5,525],color:tr},{n:"s",at:579,span:[582,607.5],color:tr},{n:"s",at:609.5,span:[524.6,582.4],color:tr,wall:[1,579]},{n:"w",at:525,span:[579,609.9],color:tr,wall:[1,579]},{n:"e",at:582,span:[579,609.9],color:tr,wall:[1,579]},{n:"n",at:862,span:[361.5,607.5],color:tr,open:[452.5,542.5,210,90]},{n:"e",at:361.5,span:[579,862],color:tr},{n:"w",at:607.5,span:[579,862],color:tr,open:[767,857]}],boiler:{x:458,back:635,w:67.5,body:63.5,deep:58,doors:64.5,top:66,belly:73.8,h:171,split:82,slit:148,burner:51},flue:{y:594,z:64,to:525},tank:{x:397,y:650,r:33.5,h:110},blue:{x:380,y:598,r:16,z:[151,188]},grey:{x:584,y:636,r:18,h:52},racks:{x:[363.5,393.5],y:[[706,766],[766,826]],h:130},strips:[[207,839.5,[47,20,30,30,20]],[180,839.5,[47,20,30,30,20]]],fuses:{x:[408.5,437.5],z:[129,229]},soot:{x:[543.5,563.5],z:[30,60]},grille:{x:[558.5,573.5],z:[221,251]},water:{y:851,copper:61,white:53,from:513,split:446,meter:402,end:371},bins:{rect:[569,667,604,757],z:80,colors:[3116885,1722296,15779870]},lamp:{x:484.5,y:720.5,rim:201,power:1.1}},Io=13026241,un={room:[877,32,1284,364.5],walls:[{n:"s",at:32,span:[877,1284],color:8368560,open:[946,1215,230]},{n:"e",at:877,span:[32,392],color:8368560},{n:"w",at:1284,span:[32,426.5],color:Io}],tv:{y:180,z:130,w:145,h:83},cabinet:{y0:72,y1:292,d:42,z0:8,h:40,splits:[[156,163],[218,225]]},speakers:[[879,295,914,321],[879,45.5,914,71.5]],aquarium:{rect:[880,326,915,361],h:84,tank:38},curtains:{rod:[890,1272],z:245,panels:[[899,948],[1213,1262]]},sofa:{x0:1078,x1:1282,y0:46,y1:300,d:98},table:{x:1124,y:204,w:80,l:80,h:42},rug:{x:1124,y:204,r:50},clock:{y:186,z:172,r:40},ac:{y0:246,y1:346,z0:214,z1:244},strip:{x:1279,y:37,h:200,power:6},under:{power:4},tree:{x:1010,y:92,r:50,h:165},moose:[[932,61],[949,73]],gift:{x:938,y:104,w:21,h:21},bauble:{x:1e3,y:176,r:27},lamp:{x:1080,y:205,z:230,power:36,adapt:.008}},ms={walls:[{n:"w",at:1284,span:[426.5,579],color:Io,open:[426.5,517,230]},{n:"e",at:965.5,span:[552,579],color:Io},{n:"n",at:552,span:[877,965.5],color:10003376,open:[877,903.5]}],table:{x:1196,y:471.75,l:160,w:80,h:76},chairs:[1157,1235],seat:48,plant:{x:1196,y:471.75,r:21,h:27,leaves:22,blooms:1},floorPlant:{x:1200,y:624,r:42,h:82,leaves:34,blooms:4},pendants:{step:32,z:186,power2:.62,power1:.31}},an={room:[965.5,579,1284,912],walls:[{n:"w",at:1284,span:[579,912],color:Io},{n:"e",at:965.5,span:[579,912],color:Io},{n:"n",at:912,span:[965.5,1284],color:Io,open:[1054,1194,230,93]}],depth:58,top:94.5,thick:3.8,plinth:10,drawers:[41.7,73.8],upper:{z0:151.4,z1:224,mid:189,depth:37},towerH:224,south:{filler:4,doors:[43.5,34.5,34.5,44.5,36.5]},east:{tower:[689.5,750],hob:[789,849],uppers:[750,789,849,911.5]},west:{end:689.5,split:789,sink:[974.6,795.2,1018.6,857.2],bowl:[978,798.5,1015,835.5],tap:[981.2,840.6],uppers:[689.5,737,788,849,911.5]},display:{rect:[1244,654.5,1283.5,689.3],h:224},fridge:{at:[966.5,594.8,686],h:179,d:69,split:645.3},tops:{airfryer:{x:1086,y:892,turn:180},kettle:{x:1046,y:895,turn:180},coffee:{x:1256,y:883,turn:225},thermomix:{x:996,y:891,turn:135},soda:{x:979,y:867.5,turn:90}},blind:{rod:[1023,1225],z:244,span:[1045,1204],bottom:163},stars:[[1049,196],[1072,150],[1095,199],[1118,151],[1141,201],[1164,149],[1187,197],[1210,152]].map(([i,t],e)=>[i,t,e%2===1]),pendant:{x:1124.75,y:744,z:186,a:8,h:50,power:.85},spots:{xs:[1032,1124.75,1217],y:872,power:.42}},E0=["plakat_1","plakat_2","plakat_3","obraz","szalik","koszulka"],Dh=["lustro_wc","sypialnia_2","sypialnia_1","panele_pn","pasek_pd","pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"],T0=[[383.5,894,932.5,951,-2.5],[383.5,951,932.5,979,-16.5]],S0=(([i,,t])=>(i+t)/2)(Zn.find(i=>i.id==="salon").rect),$n={x:[S0-200,S0+200],depth:400,top:er+14,board:14,gap:.5,thick:2.5},Bf=Array.from({length:Math.floor($n.depth/($n.board+$n.gap))},(i,t)=>{let e=-$n.gap-t*($n.board+$n.gap);return[e-$n.board,e]}),$a={x:[383.5,932.5],levels:[[894,952,0,-14,4],[952,981,-14,er,2]],skirting:8},ui={over:60,soffit:Ph,fascia:297,pitch:30,chimney:[551,575,613,620],chimneyTop:596},Cn={x0:383.5,x1:932.5,y:894},Ch=(i,t,e)=>Array.from({length:e},(n,s)=>i+(t-i)*s/(e-1)),Cr=(()=>{let i=ui.over/2,t=Ch(-i,Pe.w+i,4),e=-i,n=Pe.d+i,s=Pe.d/2;return[[t[0],n],[t[1],n],[t[2],n],[t[3],n],[t[3],s],[t[3],e],[t[2],e],[t[1],e],[t[0],e],[t[0],s]].map(([r,o],l)=>({n:l+1,x:r,y:o,group:[0,3,5,8].includes(l)?"halogen_rogi":"halogen_srodki"}))})(),A0=(()=>{let t=Pe.d+15,e=Cn.y+15,n=Cn.x1-15,s=Cn.x0+15;return[...Ch(Pe.w+15,n,9).map(r=>({x:r,y:t})),...Ch(n,s,12).map(r=>({x:r,y:e})),...Ch(s,-15,9).map(r=>({x:r,y:t}))]})(),Nh=(()=>{let i=[29,33,25,34,38,25,33,27,39,32,40,32,26,23,40,31,28,38,33,25,39,34],t=ui.over+3,e=[[-t,-t],[Pe.w+t,-t],[Pe.w+t,Pe.d+t],[-t,Pe.d+t]],n=[];return e.forEach(([s,r],o)=>{let[l,a]=e[(o+1)%4],c=Math.round(Math.hypot(l-s,a-r)/20);for(let h=0;h<c;h++)n.push({x:s+(l-s)*h/c,y:r+(a-r)*h/c,len:i[n.length%i.length]})}),n})(),Ki=[{id:"taras",x:916,y:0,dir:-1,top:230},{id:"taras",x:1245,y:0,dir:-1,top:230},{id:"kinkiet_sypialnia",x:267,y:0,dir:-1,top:230},{id:"kinkiety_wejscie",x:668.5,y:894,dir:1,top:230},{id:"kinkiety_wejscie",x:828,y:894,dir:1,top:230}],Za=["halogen_rogi","halogen_srodki","led_front","sople","taras","kinkiet_sypialnia","kinkiety_wejscie"],Uh=["wc","garderoba","salon","jadalnia","kuchnia","sypialnia","pokoj_pn","pokoj_pd","lazienka","wiatrolap","spizarnia","kotlownia"];{let i=(n,s)=>{for(let[r,o]of s){if(!Ie[n].includes(r))throw new Error(`Inna wersja three: ${n}`);Ie[n]=Ie[n].replaceAll(r,o)}},t="varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];",e=[["vPointShadowCoord[ i ]","( pointShadowMatrix[ i ] * vPointShadowWorld )"]];i("shadowmap_pars_vertex",[[t,"varying vec4 vPointShadowWorld;"]]),i("shadowmap_vertex",[["vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;","vPointShadowWorld = shadowWorldPosition;"]]),i("shadowmap_pars_fragment",[[t,`varying vec4 vPointShadowWorld;
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];`]]),i("lights_fragment_begin",e),i("shadowmask_pars_fragment",e)}function Vn(i,t,e,n){let s=new Ca(16777215,0,1100,.45);return s.position.set(t,e,n),s.castShadow=!0,s.shadow.mapSize.set(1024,1024),Object.assign(s.shadow.camera,{near:10,far:1100}),s.shadow.bias=-1e-4,s.shadow.normalBias=1,s.shadow.radius=3,s.shadow.autoUpdate=!1,s.visible=!1,i.add(s),{tint(r,o){s.color.setRGB(...r.map(l=>l/255),fe),s.intensity=o},refresh(){s.shadow.needsUpdate=!0},set(r,o,l){s.visible=r,s.color.setRGB(...o.map(a=>a/255),fe),s.intensity=l,s.shadow.needsUpdate=!0}}}function Oh(i){let t;return e=>{t??=[...new Set(i())].map(n=>[n,n.color.clone()]);for(let[n,s]of t)n.color.copy(s).multiplyScalar(e)}}var zf=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Un(n);return s.colorSpace=fe,s.anisotropy=8,s};function R0({add:i,box:t,rod:e,mat:n}){let s=17,r=()=>(s=s*16807%2147483647)/2147483647,o=n(1776413,{roughness:.5}),l=n(13214546,{roughness:.3,metalness:.4}),a=(b,L,G,F,z,C,P)=>i(new _e(b,L,G,28),F,z,C+G/2,P),c=(b,L,G,F,z,C=1,P=1,N=1)=>i(new ve(b,24,16).scale(C,P,N),L,G,F,z),h=(b,L,G,F,[z,C],P,N,O)=>{let T=[];for(let Z=0;Z<F;Z++){let w=r()*Math.PI*2,I=z+r()*(C-z),U=P*(.2+r()*.8),W=-Math.sin(w),H=Math.cos(w),Y=et=>[b+Math.cos(w)*(1+U*et*et),L+I*(et-.18*et*et*U/P),G+Math.sin(w)*(1+U*et*et)];for(let et=0;et<5;et++){let at=Y(et/5),gt=Y((et+1)/5),pt=N*(1-et/5),yt=N*(1-(et+1)/5),ut=[at[0]-W*pt,at[1],at[2]-H*pt],X=[at[0]+W*pt,at[1],at[2]+H*pt],q=[gt[0]+W*yt,gt[1],gt[2]+H*yt],B=[gt[0]-W*yt,gt[1],gt[2]-H*yt];T.push(...ut,...X,...q,...ut,...q,...B)}}let k=new Be;k.setAttribute("position",new he(T,3)),k.computeVertexNormals(),i(k,O)},u=n(5073724,{side:we}),f=n(3360570,{side:we}),[p,d,y,m]=vi.shelf.rect,[g,_,R]=vi.shelf.trays.map(b=>b+1),v=(d+m)/2;{let b=y-11;a(6,5,12,o,b,R,v),h(b,R+11,v,70,[38,72],13,.45,u);for(let[L,G,F]of[[7,-8,74],[-10,-4,70]])e([b,R+11,v],[b+L,R+F-8,v+G],.25,n(12167288)),c(2.4,n(15128244,{roughness:1}),b+L*1.08,R+F,v+G*1.08,1,3.6,1)}{let b=p+7.5;a(3.6,3.6,9,n(10119989,{roughness:.5}),b,R,v-3),a(3.9,3.9,12,n(14674154,{transparent:!0,opacity:.35,roughness:.1,depthWrite:!1}),b,R,v-3).castShadow=!1,a(2.6,2.6,2,n(12159573),b,R+12,v-3)}t([p+5,d+3,y-5,m-3],_,_+.8,n(5600636,{roughness:1})),a(4.6,3.8,7,o,(p+y)/2,_+.8,v),h((p+y)/2,_+7.5,v,26,[6,10],5,.8,f);{let b=p+9,L=v-5;a(3.2,2.8,5,o,b,g,L),e([b,g+5,L],[b+1,g+13,L],.3,u);for(let[G,F,z]of[[0,13,0],[-3,11,1],[3.5,12,-1],[1,16,1]])c(2.3,n(14256796,{roughness:.9}),b+G,g+F,L+z,1,.7,1),c(.8,n(11026268),b+G,g+F+1,L+z)}{let b=y-9,L=v+3;a(3.6,3.6,.6,o,b,g,L),i(new cn(3.9,.3,8,40).rotateX(Math.PI/2),n(6253170,{roughness:.3}),b,g+1,L),c(5,n(3422011,{roughness:1}),b,g+4.9,L,1,.9,1)}{let{rect:[b,,L,G],top:F}=vi.vanity,z=(b+L)/2+12,C=G-5,P=new le({roughness:.3,map:zf(256,256,(N,O,T)=>{N.fillStyle="#19181a",N.fillRect(0,0,O,T);for(let k=0;k<7;k++){let Z=r()*O,w=r()*T;N.beginPath(),N.moveTo(Z,w);for(let I=0;I<6;I++)N.lineTo(Z+=(r()-.3)*50,w+=(r()-.4)*50);N.strokeStyle=k%3?"#b98f45":"#d8d2c8",N.lineWidth=1.5+r()*2.5,N.stroke()}})});a(3.4,3.4,13,P,z,F,C),a(1.4,1.4,2,l,z,F+13,C),a(.5,.5,3,l,z,F+15,C),e([z,F+18,C+1],[z,F+17.6,C-4],.6,l)}let[A,E,x]=qa.rect,M=qa.h,Q=(A+x)/2;{let b=E+11;a(6.2,6.2,9,l,Q,M,b),a(6.5,6.5,2,l,Q,M+8,b);let L=M+10;t([Q-3,b-3,Q+3,b+3],L+.4,L+3.5,n(12618302,{roughness:.4})),t([Q-3.4,b-3.4,Q+3.4,b+3.4],L,L+8.5,n(15199726,{transparent:!0,opacity:.4,roughness:.1,depthWrite:!1})).castShadow=!1,a(1.6,1.6,2.5,n(13225168,{roughness:.25,metalness:.35}),Q,L+8.5,b);for(let[G,F]of[[-3,-6],[2,-4],[3,1],[-2,4],[1,7]])e([Q,L+3,b],[Q+G,L+22,b+F],.22,n(12618318))}{let b=E+26,L=42,G=20,F=x-7,z=[[0,6],[3,9.5],[0,13],[31,13],[31,17],[L,9.5],[31,2],[31,6]],C=new ye(z.map(k=>new Dt(...k))),P=k=>k.rotateY(-Math.PI/2),N=n(12853279,{roughness:.5});i(P(new De(C,{depth:2,bevelEnabled:!1})),N,F,M,b),t([F-2,b+3,F,b+7],M,M+7,N),t([F-2,b+26,F,b+30],M,M+7,N);let O=new le({transparent:!0,roughness:.6,depthWrite:!1,map:zf(840,400,k=>{k.textAlign="center",k.lineJoin="round",k.strokeStyle="#c4201f",k.fillStyle="#f4efe8",k.font="italic bold 170px Georgia, serif",k.lineWidth=34,k.strokeText("Santa",330,142),k.fillText("Santa",330,142),k.font="bold 84px Arial, sans-serif",k.fillText("Stop here!",350,228)})});i(P(new ke(L,G)),O,F-2.15,M+G/2,b+L/2).castShadow=!1;let T=n(16447212,{roughness:.3});for(let[k,Z]of[[5,6.7],[11,6.7],[17,6.7],[23,6.7],[29,6.7],[32.4,4.6],[35.6,7],[38.8,9.5],[35.6,12],[32.4,14.4]])c(.7,T,F-2.3,M+Z,b+k)}{let{y:b,z:L,w:G,h:F}=vi.wallArt,z=vi.room[0]+.5,C=new le({roughness:.8,map:zf(520,560,(O,T,k)=>{O.fillStyle="#27474a",O.fillRect(0,0,T,k),O.fillStyle="#d9bd8e",O.fillRect(10,10,T-20,k-20);let Z=(U,W,H,Y)=>{O.fillStyle=Y;for(let et of[0,Math.PI/4])O.save(),O.translate(U,W),O.rotate(et),O.fillRect(-H,-H,2*H,2*H),O.restore()},w=46;for(let U=36;U<T-20;U+=w*.96)for(let W=36;W<k-20;W+=w*.97){if(U>80&&U<T-80&&W>80&&W<k-80)continue;let H=(Math.round(U/w)+Math.round(W/w))%2;Z(U,W,13,H?"#1f5a60":"#8a6a45"),Z(U,W,6,"#e7d1a8")}O.fillStyle="#e6cfa4",O.fillRect(74,74,T-148,k-148),O.strokeStyle="#9c7a4d",O.lineWidth=3,O.strokeRect(74,74,T-148,k-148);for(let U=130;U<k-100;U+=34)O.beginPath(),O.moveTo(78,U),O.lineTo(T-78,U),O.globalAlpha=.35,O.stroke(),O.globalAlpha=1;let I=T/2;O.beginPath(),O.moveTo(I-72,k-118),O.lineTo(I-72,250),O.arc(I,250,72,Math.PI,0),O.lineTo(I+72,k-118),O.closePath(),O.fillStyle="#b4c1c7",O.fill(),O.lineWidth=12,O.strokeStyle="#2c2a28",O.stroke(),O.fillStyle="#6b4c2c",O.font="bold 34px Georgia, serif",O.textAlign="center",O.fillText("TUNISIA",I,k-84)})}),P=O=>O*G/520,N=n(11571039);t([z,b-G/2,z+1.2,b+G/2],L-F/2,L+F/2,N),i(new ke(G,F).rotateY(Math.PI/2),C,z+1.3,L,b).castShadow=!1,t([z+1.2,b-P(115),z+3.4,b+P(115)],L+F/2-P(150),L+F/2-P(112),n(3116966,{roughness:.6}));for(let[O,T]of[[-1,10119740],[1,2382430]]){let k=i(new Re(.4,P(250),P(72)).translate(0,0,O*P(36)),n(T),z+1.6,L-P(52),b+O*P(76));k.rotation.y=O*1.05}}}var sb=Array.from({length:13},(i,t)=>new oe().setHSL(t/12,1,.55)),rb=.62,ob=34;function C0({root:i,mat:t,wallHeight:e,ambient:n,surfaces:s=[]}){let r=new Map,o=(H,Y)=>{let et=t(H,Y);return r.has(et)||r.set(et,et.clone()),r.get(et)},l=new Me;l.userData.tap=["surface","wc"],i.add(l);let a=(H,Y,et=0,at=0,gt=0,pt=l)=>{let yt=new Ge(H,Y);return yt.position.set(et,at,gt),yt.castShadow=yt.receiveShadow=!0,pt.add(yt),yt},c=([H,Y,et,at],gt,pt,yt,ut)=>a(new Re(et-H,pt-gt,at-Y),yt,(H+et)/2,(gt+pt)/2,(Y+at)/2,ut),h=([H,Y,et,at],[gt,pt,yt,ut],X,q,B)=>{let V=new ye([[H,-Y],[et,-Y],[et,-at],[H,-at]].map(it=>new Dt(...it)));return V.holes.push(new xn([[gt,-pt],[yt,-pt],[yt,-ut],[gt,-ut]].map(it=>new Dt(...it)))),a(new De(V,{depth:q-X,bevelEnabled:!1}).rotateX(-Math.PI/2),B,0,X)},u=(H,Y,et,at,gt)=>{let pt=new ot(...H),yt=new ot(...Y),ut=a(new _e(et,et,pt.distanceTo(yt),12),at,0,0,0,gt);return ut.position.copy(pt).add(yt).multiplyScalar(.5),ut.quaternion.setFromUnitVectors(new ot(0,1,0),yt.sub(pt).normalize()),ut},f=o(15987180,{roughness:.25}),p=o(13225168,{roughness:.25,metalness:.35}),d=o(1776413,{roughness:.5});{let{wall:H,y:Y,len:et,width:at,top:gt}=vi.toilet,pt=[],yt=et*.45;pt.push([0,-at*.46]);for(let J=0;J<=24;J++){let ct=-Math.PI/2+Math.PI*J/24;pt.push([yt+Math.cos(ct)*(et-yt),Math.sin(ct)*at/2])}pt.push([0,at*.46]);let ut=[[8,.5,.45],[14,.62,.62],[24,.82,.85],[32,.95,.97],[gt-5,.97,.98]],X=pt.length,q=[],B=[];for(let[J,ct,_t]of ut)for(let[dt,K]of pt)q.push(H-dt*ct,J,Y+K*_t);for(let J=0;J<ut.length-1;J++)for(let ct=0;ct<X;ct++){let _t=J*X+ct,dt=J*X+(ct+1)%X;B.push(_t,dt,_t+X,dt,dt+X,_t+X)}for(let J=1;J<X-1;J++)B.push(0,J+1,J);let V=new Be;V.setAttribute("position",new he(q,3)),V.setIndex(B),V.computeVertexNormals(),a(V,o(15987180,{roughness:.25,side:we}));let it=(J,ct,_t)=>a(new De(new ye(pt.map(([dt,K])=>new Dt(H-1.5-dt*J,-(Y+K*J)))),{depth:_t,bevelEnabled:!0,bevelSize:.6,bevelThickness:.6,bevelSegments:2}).rotateX(-Math.PI/2),f,0,ct);it(.96,gt-4.4,1.2),it(.97,gt-1.6,1.4);let j=vi.flush;c([H-1,Y-j.w/2,H,Y+j.w/2],j.z-j.h/2,j.z+j.h/2,p),c([H-1.5,Y-j.w/2+2,H-1,Y+2.6],j.z-j.h/2+2,j.z+j.h/2-2,d),c([H-1.5,Y+3.2,H-1,Y+j.w/2-2],j.z-j.h/2+2,j.z+j.h/2-2,d)}{let{rect:[H,Y,et,at],bottom:gt,top:pt}=vi.vanity,yt=(H+et)/2,ut=[H+5,Y+4.5,et-5,at-10],X=o(3420984,{roughness:.3});h([H+1,Y+1,et-1,at],ut,gt,pt-4,X),h([H,Y,et,at],ut,pt-4,pt,f);let q=new Re(ut[2]-ut[0],11,ut[3]-ut[1]);a(q,o(15987180,{roughness:.25,side:Yn}),(ut[0]+ut[2])/2,pt-5.6,(ut[1]+ut[3])/2).castShadow=!1,a(new _e(2.6,2.6,.8,24),p,yt,pt-10.6,(ut[1]+ut[3])/2),c([H+1,Y+.8,et-1,Y+1.1],pt-16.3,pt-15.7,d),u([yt-8,pt-19,Y-1],[yt+8,pt-19,Y-1],.6,p);for(let B of[-7,7])u([yt+B,pt-19,Y-1],[yt+B,pt-19,Y+1],.4,p);a(new _e(2.2,2.4,9,20),p,yt,pt+4.5,at-5),u([yt,pt+6,at-5],[yt,pt+5,at-16],1.1,p),u([yt,pt+9.5,at-5],[yt,pt+12,at-11],.8,p)}{let{rect:[H,Y,et,at],h:gt,trays:pt}=vi.shelf,yt=o(13082472,{roughness:.6}),ut=1.8;for(let X of[H,et-ut])c([X,Y,X+ut,Y+ut],0,gt-ut,yt),c([X,at-ut,X+ut,at],0,gt-ut,yt),c([X,Y,X+ut,at],gt-ut,gt,yt);for(let X of pt){let q=[H+ut,Y+1,et-ut,at-1];c(q,X,X+1,d),h(q,[q[0]+1,q[1]+1,q[2]-1,q[3]-1],X+1,X+6,d)}}let y=new Me;y.userData.tap=["lamp","lustro_wc"],y.userData.wall=[1,vi.mirror.wall],i.add(y);let{x:m,z:g,r:_,hook:R,wall:v}=vi.mirror,A=_-2.6,E=A-.7,x=2.4,M=5,Q=H=>H.rotateY(Math.PI);a(new _e(_-.6,_-.6,x-.2,64).rotateX(Math.PI/2),d,m,g,v-x/2,y),a(Q(new Ti(A,96)),o(11846087,{roughness:.12}),m,g,v-x,y);let b=new ye().absarc(0,0,_,0,Math.PI*2);b.holes.push(new xn().absarc(0,0,A,0,Math.PI*2,!0)),a(new De(b,{depth:M-x+.2,bevelEnabled:!1,curveSegments:64}),d,m,g,v-M,y);let L=new _e(E,A,M-x-.3,96,1,!0).rotateX(Math.PI/2);L.setAttribute("color",new he(new Float32Array(L.attributes.position.count*3).fill(1),3)),a(L,new on({vertexColors:!0,toneMapped:!1,side:we}),m,g,v-(M+x)/2+.1,y).castShadow=!1;for(let H of[-1,1])u([m,R,v-1.5],[m+H*_*.86,g+_*.5,v-1.5],.6,d,y);a(new _e(2.4,2.4,4,24).rotateX(Math.PI/2),d,m,R,v-2,y);let G=document.createElement("canvas");G.width=G.height=256;let F=G.getContext("2d"),z=new Un(G);z.colorSpace=fe;let C=new Ge(Q(new Ti(E,96)),new on({map:z,transparent:!0,depthWrite:!1,toneMapped:!1}));C.position.set(m,g,v-x-.15),y.add(C);let P=(H,Y,et=1)=>{let at=Y?[new oe().setRGB(...Y.map(B=>B/255),fe)]:sb,gt=B=>{let V=B*(at.length-1),it=Math.min(Math.floor(V),Math.max(0,at.length-2));return at.length===1?at[0]:at[it].clone().lerp(at[it+1],V-it)},pt=L.attributes.color,yt=L.attributes.position,ut=new oe(14276562);for(let B=0;B<pt.count;B++){let V=H?gt((Math.atan2(yt.getY(B),yt.getX(B))/(2*Math.PI)+1)%1):ut;pt.setXYZ(B,V.r,V.g,V.b)}if(pt.needsUpdate=!0,C.visible=H,!H)return;F.globalCompositeOperation="source-over",F.clearRect(0,0,256,256);let X=F.createConicGradient(Math.PI,128,128);for(let B=0;B<=12;B++)X.addColorStop(B/12,`#${gt(B/12).getHexString()}`);F.fillStyle=X,F.fillRect(0,0,256,256),F.globalCompositeOperation="destination-in";let q=F.createRadialGradient(128,128,0,128,128,128);q.addColorStop(0,"rgba(0,0,0,.03)"),q.addColorStop(.55,"rgba(0,0,0,.12)"),q.addColorStop(.82,"rgba(0,0,0,.42)"),q.addColorStop(1,"rgba(0,0,0,1)"),F.fillStyle=q,F.fillRect(0,0,256,256),C.material.opacity=.35+.65*et,z.needsUpdate=!0};P(!1),R0({add:a,box:c,rod:u,mat:o});let{x:N,y:O,r:T}=vi.plafon,k=new le({color:16052974,roughness:.4,transparent:!0,opacity:.45,emissive:0}),Z=a(new _e(T,T-1.5,6,48),k,N,e-4,O);Z.castShadow=!1,Z.userData.tap=["room","wc"];let w=a(new cn(T,.9,10,64).rotateX(Math.PI/2),o(16052974,{roughness:.4}),N,e-1,O);w.castShadow=!1,w.userData.tap=["room","wc"];let I=Vn(i,N,e-12,O),U=Oh(()=>[...r.values(),...s]);return{setLamp:P,setPlafon:(H,Y,et=1)=>{I.set(H,Y,ob*(.3+.7*et)),U(H?n.eye("wc",1/rb-1):1),k.emissive.setRGB(...Y.map(at=>at/255),fe),k.emissiveIntensity=H?.6+.6*et:0,k.opacity=H?.8:.45},refreshShadows:I.refresh}}var ja=new ot;function Fi(i,t,e,n,s,r){let o=2*Math.PI*s/4,l=Math.max(r-2*s,0),a=Math.PI/4;ja.copy(t),ja[n]=0,ja.normalize();let c=.5*o/(o+l),h=1-ja.angleTo(i)/a;return Math.sign(ja[e])===1?h*c:l/(o+l)+c+c*(1-h)}var gs=class i extends Re{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let a=new ot,c=new ot,h=new ot(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,d=u.length/6,y=new ot,m=.5/o;for(let g=0,_=0;g<u.length;g+=3,_+=2)switch(a.fromArray(u,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[g+0]=h.x*Math.sign(a.x)+c.x*r,u[g+1]=h.y*Math.sign(a.y)+c.y*r,u[g+2]=h.z*Math.sign(a.z)+c.z*r,f[g+0]=c.x,f[g+1]=c.y,f[g+2]=c.z,Math.floor(g/d)){case 0:y.set(1,0,0),p[_+0]=Fi(y,c,"z","y",r,n),p[_+1]=1-Fi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),p[_+0]=1-Fi(y,c,"z","y",r,n),p[_+1]=1-Fi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),p[_+0]=1-Fi(y,c,"x","z",r,t),p[_+1]=Fi(y,c,"z","x",r,n);break;case 3:y.set(0,-1,0),p[_+0]=1-Fi(y,c,"x","z",r,t),p[_+1]=1-Fi(y,c,"z","x",r,n);break;case 4:y.set(0,0,1),p[_+0]=1-Fi(y,c,"x","y",r,t),p[_+1]=1-Fi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),p[_+0]=Fi(y,c,"x","y",r,t),p[_+1]=1-Fi(y,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function P0(i,t){try{let e=new Intl.DateTimeFormat("en-GB",{hour:"numeric",minute:"numeric",hourCycle:"h23",timeZone:t}).formatToParts(i);return["hour","minute"].map(n=>+e.find(s=>s.type===n).value)}catch{return[i.getHours(),i.getMinutes()]}}var I0=(i,t)=>[i,t].map(e=>String(e).padStart(2,"0")).join(":");var Ve=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new Un(n);return s.colorSpace=fe,s.anisotropy=8,s},ab={0:"111101101101111",1:"010110010010111",2:"111001111100111",3:"111001111001111",4:"101101111001001",5:"111100111001111",6:"111100111101111",7:"111001001001001",8:"111101111101111",9:"111101111001111",":":"000010000010000"},Pi=new on({colorWrite:!1,depthWrite:!1});function Wn({root:i,mat:t,wallHeight:e,room:n}){let s=new Map,r=[],o=(L,G)=>{let F=t(L,G);return s.has(F)||s.set(F,F.clone()),s.get(F)},l=(L,G={})=>{let F=new le({map:L,emissiveMap:L,emissive:0,roughness:.95,...G});return r.push(F),F},a=new Me;a.userData.tap=["surface",n],i.add(a);let c=(L,G,F=0,z=0,C=0,P=a)=>{let N=new Ge(L,G);return N.position.set(F,z,C),N.castShadow=N.receiveShadow=!0,P.add(N),N},h=(...L)=>{for(let G of L)G.userData.tap=["room",n],G.castShadow=!1},u=([L,G,F,z],C,P,N,O=0,T=a)=>c(O?new gs(F-L,P-C,z-G,4,O):new Re(F-L,P-C,z-G),N,(L+F)/2,(C+P)/2,(G+z)/2,T),f=(L,G,F,z,C,P,N,O)=>c(new _e(L,G,F,28),z,C,P+F/2,N,O),p=(L,G,F,z,C)=>{let P=new ot(...L),N=new ot(...G),O=c(new _e(F,F,P.distanceTo(N),8),z,0,0,0,C);return O.position.copy(P).add(N).multiplyScalar(.5),O.quaternion.setFromUnitVectors(new ot(0,1,0),N.sub(P).normalize()),O},d=(L,G,F,z,C,P,N,O)=>{let T=new ve(1,40,24),k=T.attributes.position,Z=I=>Math.sign(I)*Math.abs(I)**.45;for(let I=0;I<k.count;I++){let U=k.getX(I),W=k.getY(I),H=k.getZ(I),Y=Math.hypot(U,H)||1,et=Math.max(Math.abs(U),Math.abs(H))/Y||1,at=U/Y*Y**.6/et**.8,gt=H/Y*Y**.6/et**.8;k.setXYZ(I,at*L/2,Z(W)*Math.abs(W)**.35*F/2,gt*G/2),T.attributes.uv.setXY(I,at/2+.5,gt/2+.5)}T.computeVertexNormals();let w=c(T,z,C,P,N);return w.rotation.z=O,w},y=([L,G,F,z],C,P,N,O,T,k)=>{let Z=(U,W,H)=>{let Y=new U,[et,at,gt,pt]=[L+W,G+W,F-W,z-W];return Y.moveTo(et+H,at),Y.lineTo(gt-H,at),Y.quadraticCurveTo(gt,at,gt,at+H),Y.lineTo(gt,pt-H),Y.quadraticCurveTo(gt,pt,gt-H,pt),Y.lineTo(et+H,pt),Y.quadraticCurveTo(et,pt,et,pt-H),Y.lineTo(et,at+H),Y.quadraticCurveTo(et,at,et+H,at),Y},w=(U,W,H)=>c(new De(U,{depth:H-W,bevelEnabled:!1,curveSegments:10}).rotateX(Math.PI/2),k,0,H,0);w(Z(ye,.4,T),C,N);let I=Z(ye,0,T);return I.holes.push(Z(xn,O,Math.max(T-O*.4,1))),w(I,C,P)},m=L=>{let G=o(yi.find(F=>F.id===n)?.floor==="panel"?12237498:12169896,{roughness:.7});for(let{n:F,at:z,span:[C,P],open:N,color:O,tile:T,joint:k=C,wall:Z}of L){let w=T||o(O,{roughness:.95,side:we}),I=N?.[3]||0,U=F==="n"||F==="s",W=F==="s"||F==="e"?1:-1,H=e-.2,Y=[[C,0]];N&&!I&&Y.push([N[0],0],[N[0],N[2]??_n],[N[1],N[2]??_n],[N[1],0]),Y.push([P,0],[P,H],[C,H]);let et=j=>j.map(J=>new Dt(...J)),at=new ye(et(Y));I&&at.holes.push(new xn(et([[N[0],I],[N[0],N[2]],[N[1],N[2]],[N[1],I]])));let gt=new Oi(at),{position:pt,normal:yt,uv:ut}=gt.attributes,X=z+W*.4;for(let j=0;j<pt.count;j++){let J=pt.getX(j),ct=pt.getY(j);T&&ut.setXY(j,(J-k)/T.userData.w,ct/T.userData.h),U?(pt.setXYZ(j,J,ct,X),yt.setXYZ(j,0,0,W)):(pt.setXYZ(j,X,ct,J),yt.setXYZ(j,W,0,0))}(F==="n"||F==="e")&&gt.index.array.reverse();let q=Z||[U?1:0,z],B=c(gt,w);B.castShadow=!1,B.userData.wall=q;let V=(j,J,ct,_t,dt,K)=>{let[Vt,Ot]=[z,z+W*ct].sort((Nt,Yt)=>Nt-Yt),zt=u(U?[j,Vt,J,Ot]:[Vt,j,Ot,J],_t,dt,K);zt.castShadow=!1,zt.userData.wall=q};if(V(C,P,2.5,e-5,e-.3,o(15855596,{roughness:.45})),T)continue;let it=8;for(let[j,J]of N&&!I?[[C,N[0]-it],[N[1]+it,P]]:[[C,P]])J>j&&V(j,J,1.4,.3,6,G)}},g=(L,G,F,z)=>c(new De(new ye(L.map(C=>new Dt(...C))),{depth:F-G,bevelEnabled:!1}).rotateX(Math.PI/2),z,0,F,0),_=(L,G,F,z,C,P,N,O,T=1.5)=>{let k=L==="s"||L==="e"?1:-1,Z=L==="s"||L==="n",[w,I]=[G+k*.5,G+k*2].sort((H,Y)=>H-Y);u(Z?[F-C/2,w,F+C/2,I]:[w,F-C/2,I,F+C/2],z-P/2,z+P/2,N);let U=new ke(C-2*T,P-2*T).rotateY({s:0,n:Math.PI,e:Math.PI/2,w:-Math.PI/2}[L]),W=G+k*2.1;c(U,O,Z?F:W,z,Z?W:F).castShadow=!1},R=(L,G)=>{let F=new Me;return F.userData.wall=[L,G],a.add(F),F},v=({rod:[L,G],z:F,span:[z,C],bottom:P},N,O,T,k)=>{let Z=R(1,N),w=N+O*9,I=F-9,U=(I-P)/3;p([L,F,w],[G,F,w],1.1,k,Z);for(let W of[L,G])c(new ve(2.4,14,10),k,W,F,w,Z);for(let W=0;W<9;W++){let H=z+3+(C-z-6)*W/8;u([H-2.5,w-1.3,H+2.5,w+1.3],I-.5,F+1.3,T,0,Z)}for(let W=0;W<3;W++)u([z,w-.6-W*.5,C,w+.6+W*.5],I-(W+1)*U+.4,I-W*U,T,0,Z);u([z,w-2.6,C,w+2.6],P-3,P+4,T,1.2,Z)},A=(L,G,F)=>{u([L-3,F-11,L+3,F+11],G,G+7.6,o(15855596,{roughness:.45}),1);let z=Ve(128,40,()=>{});c(new ke(20,6).rotateY(Math.PI/2),new on({map:z,toneMapped:!1}),L+3.1,G+3.8,F).castShadow=!1;let C=(P,N)=>{let O=z.image.getContext("2d");O.fillStyle="#05070c",O.fillRect(0,0,128,40),O.fillStyle="#31b8ff",[...I0(P,N)].forEach((T,k)=>[...ab[T]].forEach((Z,w)=>Z==="1"&&O.fillRect(16+k*20+w%3*5,7+Math.floor(w/3)*5,4,4))),O.fillStyle="#ff4a3d",O.fillRect(100,34,18,3),z.needsUpdate=!0};return C(12,0),C},E=(L,G,F,z,C=29)=>{for(let P=0;P<5;P++){let N=P*1.2566+.3,O=L+Math.cos(N)*C,T=G+Math.sin(N)*C;p([L,12,G],[O,7.5,T],1.8,F),c(new ve(3,12,10),z,O,3.4,T)}f(2.4,2.4,32,F,L,10,G)},x=()=>[...s.values(),...r],M;return{track:L=>(r.push(L),L),group:a,onWall:R,isLamp:h,mat:o,textured:l,add:c,tub:y,box:u,cyl:f,rod:p,cushion:d,prism:g,picture:_,blind:v,pixelClock:A,starBase:E,paintWalls:m,materials:x,respond:(L,G,F=[])=>{M??=[...x().map(z=>[z,z.color.clone(),!0]),...F.map(z=>[z,z.color.clone(),!1])];for(let[z,C,P]of M)z.color.copy(C).multiplyScalar(L),P&&z.emissive.copy(C).multiply(G)}}}var Bi=(i,t)=>{let e=new oe(0,0,0),n=new oe;for(let{on:s,rgb:r,power:o}of i)s&&e.add(n.setRGB(...r.map(l=>l/255),fe).multiplyScalar(o*t));return e};function L0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let{onWall:r,mat:o,textured:l,add:a,box:c,cyl:h,rod:u,cushion:f,paintWalls:p,pixelClock:d,materials:y}=Wn({root:i,mat:t,wallHeight:e,room:"sypialnia"}),m=23,g=()=>(m=m*16807%2147483647)/2147483647,_=o(15855596,{roughness:.45}),R=o(4396863,{roughness:.12,metalness:.15}),v=o(12896203,{roughness:.3,metalness:.4}),A=o(1513242,{roughness:.35}),[E,x,M,Q]=si.room;p(si.walls);{let{y:Z,w,len:I,head:U}=si.bed,W=Z-w/2,H=Z+w/2,Y=M-U,et=Y-I;c([et-4,W-4,Y,W],12,36,_),c([et-4,H,Y,H+4],12,36,_),c([et-4,W,et,H],12,36,_),c([et+6,W+6,Y-6,H-6],.3,12,A),c([et,W,Y,H],20,50,o(8358540,{roughness:1}),5),c([Y,W+9,M-1,H-9],12,96,R);for(let j of[W-5,H-9])c([Y-1,j,M-.5,j+14],.3,98,_);let at=(j,J,ct,_t)=>{j.fillStyle="#7d62a8";for(let dt=0;dt<6;dt++)j.save(),j.translate(J,ct),j.rotate(dt*Math.PI/3),j.beginPath(),j.ellipse(_t*.6,0,_t*.55,_t*.22,0,0,7),j.fill(),j.restore()},gt=j=>Ve(1024,640,(J,ct,_t)=>{let dt=0;for(let[K,Vt,Ot]of j){J.fillStyle=Vt,J.fillRect(dt*ct,0,(K-dt)*ct+1,_t);let zt=(K-dt)*ct;if(Ot)for(let Nt=0;Nt<Ot;Nt++){let Yt=dt*ct+zt*(.15+g()*.7),$t=_t*(Nt+.2+g()*.6)/Ot;J.strokeStyle=Ot>6?"rgba(70,52,92,.75)":"rgba(80,50,110,.6)",J.lineWidth=2,J.beginPath(),J.moveTo(Yt,$t),J.quadraticCurveTo(Yt+(g()-.5)*90,$t+60,dt*ct+zt*(.2+g()*.6),Math.min(_t,$t+130)),J.stroke(),Ot>6?at(J,Yt,$t,20+g()*9):(J.fillStyle="#d9c9ea",J.beginPath(),J.ellipse(Yt,$t,9,4,g()*3,0,7),J.fill())}dt=K}J.globalAlpha=.025;for(let K=0;K<40;K++)J.fillStyle=g()<.5?"#000":"#fff",J.beginPath(),J.ellipse(g()*ct,g()*_t,30+g()*130,6+g()*16,g()*3,0,7),J.fill();J.globalAlpha=1}),pt="#33285c",yt="#a77fc0",q=l(gt([[.1,pt],[.32,yt,5],[.58,"#4c3a58"],[.86,"#e9e1da",9],[1,pt]])),B=Y-38,V=et-3;for(let[j,J]of[[W-7,Z-.5],[Z+.5,H+7]]){let ct=B-V,_t=J-j,dt=new gs(ct,26,_t,6,7),K=dt.attributes.position;for(let Vt=0;Vt<K.count;Vt++){let Ot=K.getX(Vt)/ct,zt=K.getZ(Vt)/_t;dt.attributes.uv.setXY(Vt,.5-Ot,.5-zt)}a(dt,q,(V+B)/2,48,(j+J)/2)}let it=l(Ve(128,128,j=>{j.fillStyle=yt,j.fillRect(0,0,128,128),j.fillStyle=pt,j.fillRect(0,78,128,50)}));for(let j of[-1,1])f(46,74,16,it,Y-22,58,Z+j*45,.35)}let b=(Z,w,I,U)=>{let W=o(4864562),H=o(11545186,{roughness:.7,side:we});h(2.6,2,12,o(14279910,{transparent:!0,opacity:.5,roughness:.1,depthWrite:!1}),Z,w,I).castShadow=!1;let Y=[Z,w+2,I];for(let et=1;et<=7;et++){let at=[Z+Math.sin(et*.9)*3-et*.7,w+2+U*et/7,I+Math.cos(et*1.3)*3];if(u(Y,at,.3,W),Y=at,et>2)for(let gt=0;gt<5;gt++){let pt=gt*1.257+et;a(new ve(2,10,6).scale(1,.35,.7),H,at[0]+Math.cos(pt)*2,at[1],at[2]+Math.sin(pt)*2).rotation.set(.4,-pt,.3)}}};for(let[Z,w]of si.stands){let{w:I,d:U,h:W}=si.stand,H=M-1-U,Y=Z-I/2,et=Z+I/2;c([H+1.6,Y,M-1,et],2,W-2,_),c([H-.5,Y-.5,M-1,et+.5],W-2,W,_),c([H,Y+.4,H+1.6,et-.4],W/2+.3,W-2.4,R),c([H,Y+.4,H+1.6,et-.4],2.4,W/2-.3,_);for(let yt of[W*.73,W*.28])u([H-1.6,yt,Z-8],[H-1.6,yt,Z+8],.6,v);let at=M-17,gt=Z-w*3;h(5,5.5,1.5,_,at,W,gt),h(.7,.7,7,v,at,W+1.5,gt),h(8,5.5,13,o(15327437,{roughness:.9}),at,W+8,gt),b(M-9,W,Z+w*15,34);let pt=c([M-32,Z+w*8-6,M-30.6,Z+w*8+6],W,W+17,w>0?o(15129796):o(3811874));if(pt.rotation.z=-.15,w<0){let yt=M-27,ut=Z+14;h(3.6,3.6,.6,A,yt,W,ut),a(new cn(3.9,.3,8,40).rotateX(Math.PI/2),o(6253170,{roughness:.3}),yt,W+1,ut),a(new ve(5,28,18).scale(1,.9,1),o(3422011,{roughness:1}),yt,W+4.9,ut)}}let L;{let{y0:Z,y1:w,d:I,h:U}=si.chest,W=E+1.5,H=W+I,Y=w-Z,et=Y*.33;c([W,Z,H-1.8,w],2,U-2,_),c([W,Z-.6,H+.6,w+.6],U-2,U,_);for(let[X,q]of[[Z,Z+et],[w-et,w]]){c([H-1.8,X+.3,H,q-.3],2.4,U-2.4,_);let B=(X+q)/2;u([H+1.8,U-13,B-9],[H+1.8,U-13,B+9],.7,v)}let at=(U-4.8)/4;for(let X=0;X<4;X++){c([H-1.8,Z+et+.3,H,w-et-.3],2.4+X*at+.3,2.4+(X+1)*at-.3,R);let q=2.4+(X+.72)*at,B=(Z+w)/2;u([H+1.8,q,B-10],[H+1.8,q,B+10],.7,v)}let gt=(Z+w)/2,pt=W+14,{w:yt,h:ut}=si.tv;c([pt-2,gt-yt/2,pt+1.6,gt+yt/2],U+7,U+7+ut,A),c([pt+1.6,gt-yt/2+1,pt+1.8,gt+yt/2-1],U+8.5,U+6+ut,o(723984,{roughness:.12}));for(let X of[-1,1])u([pt,U+7,gt+X*12],[pt+15,U+.8,gt+X*30],.8,v),u([pt,U+7,gt+X*12],[pt-9,U+.8,gt+X*26],.8,v);c([H-25,gt-24,H-2,gt+24],U,U+.4,o(2828846,{roughness:1})),L=d(H-11,U+.4,gt)}{let Z=Ve(256,512,(w,I,U)=>{w.fillStyle="#6d4660",w.fillRect(0,0,I,U);for(let W=0;W<9e3;W++)w.fillStyle=["rgba(150,108,134,.5)","rgba(62,34,54,.5)","rgba(112,72,98,.6)"][W%3],w.fillRect(g()*I,g()*U,2,3)});c(si.rug,.4,2.2,l(Z,{roughness:1}),.8)}{let{rod:[Z,w],z:I,panels:U}=si.curtains,W=r(1,x),H=x+11,Y=o(15328993,{roughness:1,side:we});u([Z,I,H],[w,I,H],1.2,v,W);for(let et of[Z,w])a(new ve(2.2,16,12),v,et,I,H,W);for(let[et,at]of U){let gt=Math.round((at-et)/11),pt=new ke(at-et,I+2,gt*10,1),yt=pt.attributes.position;for(let ut=0;ut<yt.count;ut++)yt.setZ(ut,Math.sin((yt.getX(ut)/(at-et)+.5)*gt*Math.PI*2)*(yt.getY(ut)>0?3.6:4.8));pt.computeVertexNormals(),a(pt,Y,(et+at)/2,(I+4)/2+1,H,W)}}{let{x:Z,z:w,w:I,h:U}=si.picture,W=l(Ve(128,176,H=>{H.fillStyle="#e6dcd0",H.fillRect(0,0,128,176),H.fillStyle="rgba(120,80,104,.8)";for(let[Y,et,at]of[[60,60,9],[34,104,12],[98,96,9],[84,136,12]])H.beginPath(),H.ellipse(Y,et,at,at*.55,.3,0,7),H.fill()}));c([Z-I/2,Q-2,Z+I/2,Q-.5],w-U/2,w+U/2,o(11041605,{roughness:.4})),a(new ke(I-3,U-3).rotateY(Math.PI),W,Z,w,Q-2.1).castShadow=!1;for(let[H,Y]of si.switches)c([H,Q-1.6,Y,Q-.4],101,109,_)}let{x:G,y:F,canopy:z,pendants:C}=si.chandelier,P=new le({color:10984075,roughness:.5,transparent:!0,opacity:.35,depthWrite:!1}),N=[a(new _e(z,z,3,48),P,G,e-3,F),a(new cn(z,.7,8,64).rotateX(Math.PI/2),o(10984075),G,e-3,F)];for(let Z of N)Z.castShadow=!1,Z.raycast=()=>{};let O=(()=>{let Z=[[-11,5.5],[-5,8],[2,8],[8,6],[11,3.5]],w=7,I=(W,H)=>{let Y=(H+W%2/2)/w*Math.PI*2;return new ot(Math.cos(Y)*Z[W][1],Z[W][0],Math.sin(Y)*Z[W][1])},U=[];for(let W=0;W<Z.length;W++)for(let H=0;H<w;H++)U.push([I(W,H),I(W,H+1)]),W+1<Z.length&&U.push([I(W,H),I(W+1,H)],[I(W,H),I(W+1,W%2?H+1:H-1)]);return U})(),T={};for(let[Z,w]of[["sypialnia_2",si.chandelier.power2],["sypialnia_1",si.chandelier.power1]]){let I=new Me;I.userData.tap=["lamp",Z],i.add(I);let U=new le({color:14203274,roughness:.4,emissive:0}),W=new le({color:15921128,roughness:.4,emissive:0}),H=C[Z];for(let[et,at,gt]of H){let pt=G+et,yt=F+at,ut=e-gt;u([pt,e-4,yt],[pt,ut+11,yt],.25,o(13617858),I).castShadow=!1;let X=new ni(new _e(.38,.38,1,5),U,O.length),q=new Rn;O.forEach(([B,V],it)=>{q.position.copy(B).add(V).multiplyScalar(.5),q.scale.set(1,B.distanceTo(V),1),q.quaternion.setFromUnitVectors(new ot(0,1,0),V.clone().sub(B).normalize()),q.updateMatrix(),X.setMatrixAt(it,q.matrix)}),X.position.set(pt,ut,yt),I.add(X),a(new ve(12,12,8),Pi,pt,ut,yt,I).castShadow=!1,a(new ve(4.2,20,14),W,pt,ut,yt,I).castShadow=!1}let Y=et=>H.reduce((at,gt)=>at+gt[et],0)/H.length;T[Z]={bulb:Vn(i,G+Y(0),e-Y(2),F+Y(1)),cage:U,glow:W,power:w,on:!1}}let k=Oh(()=>[...y(),s]);return{setTime:L,refreshShadows(){for(let Z of Object.values(T))Z.bulb.refresh()},setLamp(Z,w,I,U=1){let W=T[Z];W.on=w,W.bulb.set(w,I,W.power*(.3+.7*U)),W.glow.emissive.setRGB(...I.map(Y=>Y/255),fe),W.cage.emissive.copy(W.glow.emissive),W.glow.emissiveIntensity=w?1:0,W.cage.emissiveIntensity=w?.35:0;let H=Object.values(T).reduce((Y,et)=>Y+(et.on?et.power:0),0);k(H?n.eye("sypialnia",H*si.chandelier.adapt):1)}}}var D0=["sypialnia_2","sypialnia_1"];function zi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,a=new Be;a.morphTargetsRelative=l;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,p=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[d].length!==i[0].morphAttributes[d].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+d+'" morph attribute.'),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let d;if(e)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;a.addGroup(c,d,h),c+=d}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let p=i[f].index;for(let d=0;d<p.count;++d)u.push(p.getX(d)+h);h+=i[f].attributes.position.count}a.setIndex(u)}for(let h in r){let u=N0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;a.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){a.morphAttributes=a.morphAttributes||{},a.morphAttributes[h]=[];for(let f=0;f<u;++f){let p=[];for(let y=0;y<o[h].length;++y)p.push(o[h][y][f]);let d=N0(p);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;a.morphAttributes[h].push(d)}}}return a}function N0(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?hi:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new mi(o,e,n),a=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=a/e;for(let f=0,p=h.count;f<p;f++)for(let d=0;d<e;d++){let y=h.getComponent(f,d);l.setComponent(f+u,d,y)}}else o.set(h.array,a);a+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var lb=new Float64Array(1),xE=new Int32Array(lb.buffer);function U0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=41,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,cushion:d,picture:y,blind:m,starBase:g,paintWalls:_,respond:R}=Wn({root:i,mat:t,wallHeight:e,room:"pokoj_pn"}),[v,A,E,x]=Ze.room,M=a(15724011,{roughness:.5}),Q=a(14924206,{roughness:.6}),b=a(1776672,{roughness:.55}),L=a(12172223,{roughness:.3,metalness:.4}),G=a(13608563,{roughness:.6});_(Ze.walls);{let[ut,X,q,B]=Ze.sofa,V=c(Ve(64,128,(J,ct,_t)=>{for(let dt=0;dt<_t;dt++){let K=Math.abs(Math.sin(dt/_t*Math.PI*4))**.6;J.fillStyle=`rgb(${34+44*K},${40+48*K},${52+54*K})`,J.fillRect(0,dt,ct,1)}J.globalAlpha=.1;for(let dt=0;dt<40;dt++)J.fillStyle=o()<.5?"#000":"#cfd6e6",J.fillRect(o()*ct,o()*_t,12,5)}),{roughness:1});V.map.wrapS=V.map.wrapT=An;let it=J=>{let{position:ct,uv:_t}=J.geometry.attributes;for(let dt=0;dt<ct.count;dt++)_t.setXY(dt,ct.getZ(dt)/60,(ct.getX(dt)-ct.getY(dt))/13);return J};it(u([ut+2,X,q,B],2,42,V,4)),it(u([ut+2,X+5,ut+17,B-5],40,74,V,5));let j=(X+B)/2;for(let J of[-1,1])it(d(50,82,20,V,ut+27,63,j+J*42,-1.2)),it(h(new _r(11,52,8,20).rotateZ(Math.PI/2),V,ut+52,52,j+J*((B-X)/2-12)))}{let{rect:[ut,X,q,B],h:V}=Ze.desk;u([ut,X,q,B],V-2.5,V,b,1);for(let zt of[ut+20,q-20])u([zt-3.5,X+2,zt+3.5,B-2],.4,3.5,b),u([zt-4,X+25,zt+4,X+33],3,V-2,b);let it=ut+23,j=X+28,J=17,ct=[];f(J+3,J+4,1.5,M,it,V,j),f(J,J-1,10,M,it,V+1.5,j);for(let zt=0;zt<14;zt++){let Nt=zt/14*Math.PI*2,Yt=($t,ne)=>new ot(Math.cos(Nt)*$t,ne,Math.sin(Nt)*$t);ct.push(new Sn(new In([Yt(J-1,11),Yt(J-1,28),Yt(J-1,44),Yt(J*.8,53),Yt(J*.4,58),Yt(1,60)]),14,.22,4))}for(let zt=14;zt<46;zt+=4)ct.push(new cn(J-1,.18,4,32).rotateX(Math.PI/2).translate(0,zt,0));h(zi(ct.map(zt=>zt.toNonIndexed())),M,it,V,j),f(4,5,3,M,it,V+59,j),p([it-J+1,V+24,j],[it+J-1,V+24,j],.7,G);let _t=q-38,dt=X+22;f(7,7.5,1.5,M,_t,V,dt),p([_t,V+1,dt],[_t,V+32,dt],1,M),u([_t-20,dt-2.5,_t+2,dt+2.5],V+31,V+33,M,.8);let K=zt=>a(zt,{transparent:!0,opacity:.85,roughness:.25});[15186123,15116740,10476754].forEach((zt,Nt)=>u([q-25,X+4,q-4,X+32],V+Nt*9,V+Nt*9+8.4,K(zt),1));let Vt=93,Ot=A-1;u([691,Ot-5,701,Ot+5],Vt,Vt+14,a(16053490,{transparent:!0,opacity:.8})),h(new As(8,7,4).rotateY(Math.PI/4),M,696,Vt+17.5,Ot),f(.8,.8,8,G,724,Vt,Ot);for(let zt=0;zt<4;zt++)u([715+zt*2,Ot-.8,733-zt*2,Ot+.8],Vt+7+zt*6,Vt+13+zt*6,M);u([752,Ot-6,772,Ot+6],Vt,Vt+16,a(14258096)),[8367690,14205258,13194828,15328474].forEach((zt,Nt)=>u([754+Nt*4,Ot-4,757+Nt*4,Ot+4],Vt+1,Vt+24-Nt*2,a(zt)))}{let{x:ut,y:X}=Ze.chair;g(ut,X,M,M),u([ut-22,X-22,ut+22,X+20],42,49,a(14258069,{roughness:.9}),3);let q=u([ut-20,X+20,ut+20,X+24],56,96,M,1.9);q.rotation.x=.12,u([ut-3,X+14,ut+3,X+24],42,60,M);for(let B of[-1,1])p([ut+B*21,45,X],[ut+B*26,64,X],1,M),u([ut+B*26-2.5,X-12,ut+B*26+2.5,X+10],64,66.5,M,1);h(new _e(14,11,34,28,1,!0),a(2237223,{side:we}),Ze.desk.rect[2]-42,17.5,Ze.desk.rect[1]+22)}let F=(ut,X,q)=>{p([ut,X,q],[ut-3,X,q],.8,Q),h(new ve(2,14,10).scale(.6,1,1),M,ut-3.4,X,q)},z=([ut,X,q,B],V)=>{u([ut-1.5,X-1,q,B+1],V-2.5,V,Q);for(let it of[X,B-4])for(let j of[ut,q-5])u([j,it,j+5,it+4],.3,V-2.5,M)},C=a(9276298),P=(ut,X,q,B,V)=>{u([ut+.5,X,ut+1.5,q],B,V,C),u([ut,X+.4,ut+1.4,q-.4],B+.4,V-.4,M)};{let ut=Ze.wardrobe.rect,X=Ze.wardrobe.h,[q,B,V,it]=ut,j=(B+it)/2;z(ut,X),u([q+1.5,B+1,V,it-1],9,X-2.5,M),P(q+.3,B+4,j,35,X-6),P(q+.3,j,it-4,35,X-6),P(q+.3,B+4,it-4,12,32),u([q,B+4,q+1.5,it-4],32,34,Q);for(let J of[-1,1])F(q,98,j+J*6),F(q,22,j+J*26)}{let ut=Ze.chest.rect,X=Ze.chest.h,[q,B,V,it]=ut,j=(B+it)/2;z(ut,X),u([q+1.5,B+1,V,it-1],9,X-2.5,M);for(let[K,Vt]of[[B+4,j],[j,it-4]])for(let[Ot,zt]of[[31,55],[55,X-4]])P(q+.3,K,Vt,Ot,zt),F(q,(Ot+zt)/2,(K+Vt)/2);P(q+.3,B+4,it-4,11,28),u([q,B+4,q+1.5,it-4],28,30,Q);for(let K of[-1,1])F(q,19,j+K*28);let J=104,ct=new ye;ct.moveTo(-J/2,0),ct.lineTo(J/2,0),ct.lineTo(J/2,62),ct.bezierCurveTo(J/2-14,74,34,62,24,72),ct.bezierCurveTo(12,84,-12,84,-24,72),ct.bezierCurveTo(-34,62,-J/2+14,74,-J/2,62),h(new De(ct,{depth:1.8,bevelEnabled:!1,curveSegments:20}).rotateY(-Math.PI/2),M,V-3,X,j).userData.keep=!0;let _t=new Ti(1,48).scale(17,23,1).rotateY(-Math.PI/2);h(_t,a(11450818,{roughness:.08,metalness:.35}),V-5,X+40,j);let dt=[15316899,15785082,12034012,9422746,15986664,14252175];for(let K of[-1,1]){u([V-18,j+K*(J/2)-.8,V-4,j+K*(J/2)+.8],X,X+60,M);for(let Vt of[16,34,50]){h(new _e(13,13,1.4,20,1,!1,K>0?Math.PI:-Math.PI/2,Math.PI/2),M,V-5,X+Vt,j+K*(J/2-1));for(let Ot=0;Ot<2;Ot++){let zt=7+o()*5;f(1.5,1.6,zt,a(dt[Math.floor(o()*6)],{roughness:.4}),V-8-Ot*3,X+Vt+.7,j+K*(J/2-4-Ot*3))}}}for(let[K,Vt]of[[-34,15255245],[4,2763310],[30,15044533]])u([V-28,j+K-8,V-16,j+K+8],X,X+7,a(Vt),1)}{let ut=Ze.shelf.rect,X=Ze.shelf.h,[q,B,V,it]=ut;z(ut,X),u([V-1.5,B,V,it],9,X-2,M);for(let J of[B,it-1.8])u([q,J,V,J+1.8],6,X-2,M);for(let J of[30,62,84,106])u([q+1,B,V,it],J-2,J,M);P(q+.3,B+4,it-4,10,27);for(let J of[-1,1])F(q,18,(B+it)/2+J*20);u([q+5,B+5,V-4,B+36],30,52,a(2068374),2),u([q+5,B+40,V-4,it-5],30,52,a(9083445),2);for(let J=0;J<13;J++){let ct=12+o()*7;u([V-22,B+6+J*3.4,V-4,B+9+J*3.4],62,62+ct,a([6000442,13589068,4157360,15058250,14253992][J%5]))}[[84,15380934,12],[84,15786692,40],[106,15770938,10],[106,6268632,38],[106,13208122,56]].forEach(([J,ct,_t])=>u([V-28,B+_t,V-6,B+_t+15],J,J+12,a(ct),1.5));let j=new Me;j.position.set(q+20,X,(B+it)/2),j.rotation.y=-.3,l.add(j),u([-1.5,-36,1.5,36],4,47,b,1,j),u([-7,-12,7,12],0,1,b,0,j),u([-1,-3,1,3],1,5,b,0,j),u([-1.8,-34.5,-1.5,34.5],6,45.5,a(723984,{roughness:.12}),0,j)}{let{rect:[ut,X,q,B],h:V}=Ze.trolley;for(let it of[ut,q-2])for(let j of[X,B-2])u([it,j,it+2,j+2],.3,V,G);for(let it of[10,38,66]){u([ut+1,X+1,q-1,B-1],it,it+1.5,M);for(let j of[X+1,B-2.4])u([ut+1,j,q-1,j+1.4],it,it+10,M);for(let j of[ut+1,q-2.4])u([j,X+1,j+1.4,B-1],it,it+10,M)}u([ut+6,X+5,q-6,B-6],11.5,26,a(14197705),1),u([ut+6,X+5,q-6,B-6],39.5,52,a(14276826),1),[[15311807,9,9],[10121144,20,12],[15326411,13,22]].forEach(([it,j,J])=>h(new ve(6,18,14),a(it,{roughness:1}),ut+j,74,X+J))}{let ut=c(Ve(256,420,(dt,K,Vt)=>{dt.fillStyle="#a2a4a6",dt.fillRect(0,0,K,Vt);for(let Ot=0;Ot<700;Ot++)dt.fillStyle=Ot%2?"rgba(200,202,204,.13)":"rgba(112,115,119,.12)",dt.beginPath(),dt.ellipse(o()*K,o()*Vt,6+o()*14,3+o()*6,o()*3,0,7),dt.fill()}),{roughness:1});u(Ze.rug,.4,3,ut,1.2);let{x:X,ys:q,a:B,h:V}=Ze.tables,it=B/2,j=c(Ve(256,256,dt=>{dt.fillStyle="#d9c3a4",dt.fillRect(0,0,256,256),dt.strokeStyle="rgba(140,110,78,.4)",dt.lineWidth=1.6;for(let K=5;K<128;K+=6)dt.beginPath(),dt.arc(128,128,K,0,7),dt.stroke()}));q.forEach((dt,K)=>{u([X-it,dt-it,X+it,dt+it],V-1.8,V,b),u([X-it,dt-it,X+it,dt+it],3,4.8,b);for(let Ot of[-1,1])u([X-it,dt+Ot*(it-.9)-.9,X+it,dt+Ot*(it-.9)+.9],3,V,b);let Vt=K?dt+it:dt-it;for(let Ot=0;Ot<9;Ot++)u([X-it+1+Ot*5,Vt-.7,X-it+4+Ot*5,Vt+.7],3.5,V-2,G);f(20,20,.7,j,X,V,dt)});let J=q[0]-2,ct=[10230847,13187688,11740238];f(3.4,2.8,15,a(14674670,{transparent:!0,opacity:.45,roughness:.1,depthWrite:!1}),X,V+.7,J).castShadow=!1;for(let dt=0;dt<7;dt++){let K=dt?6:0,Vt=dt*1.047,Ot=X+Math.cos(Vt)*K,zt=J+Math.sin(Vt)*K,Nt=V+(dt?24:27);p([X,V+3,J],[Ot,Nt,zt],.3,a(5143109)),h(new vr(4,1),a(ct[dt%3],{roughness:.9,flatShading:!0}),Ot,Nt,zt)}let _t=c(Ve(64,64,dt=>{dt.fillStyle="#f0ead9",dt.fillRect(0,0,64,64);for(let K=0;K<26;K++){dt.fillStyle=["#2f62b5","#c23a3a","#2f9c77"][K%3];let Vt=K*2.4,Ot=6+K;dt.fillRect(29+Math.cos(Vt)*Ot,29+Math.sin(Vt)*Ot,6,6)}}));f(5.5,5.5,1.4,_t,X,V+.7,q[1])}let N={};{let ut=c(Ve(512,128,(ct,_t,dt)=>{ct.fillStyle="#efe6e6",ct.fillRect(0,0,_t,dt);for(let K=0;K<15;K++){let Vt=18+K*34,Ot=26+K%3*36;if(ct.fillStyle=["#eba9b8","#cfe3dc","#f0d9b5"][K%3],K%3){ct.beginPath();for(let zt=0;zt<10;zt++){let Nt=zt*Math.PI/5,Yt=zt%2?4:9;ct.lineTo(Vt+Math.sin(Nt)*Yt,Ot-Math.cos(Nt)*Yt)}ct.fill()}else ct.beginPath(),ct.moveTo(Vt,Ot-12),ct.quadraticCurveTo(Vt+4,Ot+2,Vt+15,Ot+10),ct.lineTo(Vt-15,Ot+10),ct.quadraticCurveTo(Vt-4,Ot+2,Vt,Ot-12),ct.fill()}}));m(Ze.blind,A,1,ut,L);let{y:X,z:q,r:B}=Ze.clock,V=a(13214285,{roughness:.3,metalness:.5}),it=c(Ve(256,256,ct=>{for(let _t=0;_t<16;_t++)ct.fillStyle=_t%2?"#e3bcc0":"#f4efee",ct.fillRect(_t*16,0,16,256);ct.fillStyle="#a8843a",ct.font="600 26px system-ui, sans-serif",ct.textAlign="center",ct.textBaseline="middle";for(let _t=1;_t<=12;_t++)ct.fillText(_t,128+Math.sin(_t*Math.PI/6)*100,128-Math.cos(_t*Math.PI/6)*100)}));h(new Ti(B-.6,48).rotateY(Math.PI/2),it,v+2.4,q,X).castShadow=!1,h(new _e(B,B,1.8,48).rotateZ(Math.PI/2),V,v+1.4,q,X),h(new cn(B,.9,10,56).rotateY(Math.PI/2),V,v+2.4,q,X);for(let[ct,_t]of[["h",8],["m",12.5]])N[ct]=h(new _e(.35,.35,_t,8).translate(0,_t/2,0),V,v+3,q,X);let j=Ze.poster,J=c(Ve(192,264,(ct,_t,dt)=>{ct.fillStyle="#efe3df",ct.fillRect(0,0,_t,dt),ct.fillStyle="#8d8763",ct.fillRect(16,18,_t-32,dt-36),ct.fillStyle="#241f1c";for(let K=0;K<150;K++)ct.beginPath(),ct.ellipse(22+o()*(_t-44),24+o()*(dt-48),4+o()*4,3+o()*3,o()*3,0,7),ct.fill();ct.fillStyle="#e6b6cf",ct.font="700 27px system-ui, sans-serif",ct.textAlign="center",["MORE","AMOUR","AND","BISOUS","PLEASE"].forEach((K,Vt)=>ct.fillText(K,_t/2,68+Vt*38))}));y("w",E,j.y,j.z,j.w,j.h,a(14857908,{roughness:.6}),J,2.5);for(let[ct,_t]of Ze.switches)u([ct,x-1.6,_t,x-.4],101,109,M)}let O=new Me;O.userData.tap=["lamp","panele_pn"],i.add(O);let T=new le({color:15329510,roughness:.5,emissive:0});for(let[ut,X]of Ze.tiles.cells){let{x:q,z:B,a:V}=Ze.tiles;u([q+ut*V+.15,x-2.4,q+(ut+1)*V-.15,x-.5],B+X*V+.15,B+(X+1)*V-.15,T,.4,O).castShadow=!1}u([Ze.tiles.x+1,x-2.4,Ze.tiles.x+7,x-.5],Ze.tiles.z-4,Ze.tiles.z,M);let{x:k,y:Z,r:w,top:I,bottom:U}=Ze.lamp,W=new Me,H=a(15132650,{roughness:.5,side:we,flatShading:!0}),Y=a(11777209,{roughness:.5,side:we,flatShading:!0});{i.add(W),W.userData.tap=["room","pokoj_pn"];let ut=14,X=4,q=(it,j)=>{let J=(it+j%2/2)/ut*Math.PI*2;return[Math.cos(J)*w,U+(I-U)*j/X,Math.sin(J)*w]},B=[],V=[];for(let it=0;it<X;it++)for(let j=0;j<ut;j++){let J=it%2;B.push(...q(j,it),...q(j+J,it+1),...q(j+1,it)),V.push(...q(j,it+1),...q(j+1,it+1),...q(j+1-J,it))}for(let[it,j]of[[B,H],[V,Y]]){let J=new Be;J.setAttribute("position",new he(it,3)),J.computeVertexNormals(),h(J,j,k,0,Z,W)}f(4,4,7,M,k,e-7.5,Z,W).castShadow=!1,p([k,I-12,Z],[k,e-5,Z],.4,M,W).castShadow=!1}let et=new le({color:16052974,roughness:.4,emissive:0}),at=U+13;h(new ve(4.5,20,14),et,k,at,Z,W).castShadow=!1;let gt={bulb:Vn(i,k,at,Z),on:!1,rgb:[255,255,255],power:0},pt={bulb:Vn(i,Ze.tiles.x+28,Ze.tiles.z+22,x-16),on:!1,rgb:[255,255,255],power:0},yt=(ut,X,q,B,V,it)=>{Object.assign(ut,{on:B,rgb:V,power:q*(.3+.7*it)}),ut.bulb.set(B,V,ut.power),X.emissive.setRGB(...V.map(J=>J/255),fe),X.emissiveIntensity=B?.4+.6*it:0;let j=[gt,pt].reduce((J,ct)=>J+(ct.on?ct.power:0),0);R(j?n.eye("pokoj_pn",j*Ze.lamp.adapt):1,Bi([gt,pt],.006),[s])};return{setTime(ut,X){N.m.rotation.x=-X*Math.PI/30,N.h.rotation.x=-(ut%12+X/60)*Math.PI/6},refreshShadows(){gt.bulb.refresh(),pt.bulb.refresh()},setCeiling(ut,X,q=1){yt(gt,et,Ze.lamp.power,ut,X,q)},setTiles(ut,X,q=1){yt(pt,T,Ze.tiles.power,ut,X,q)}}}function O0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=77,o=()=>(r=r*16807%2147483647)/2147483647,{group:l,mat:a,textured:c,add:h,box:u,cyl:f,rod:p,prism:d,picture:y,blind:m,pixelClock:g,starBase:_,paintWalls:R,respond:v}=Wn({root:i,mat:t,wallHeight:e,room:"pokoj_pd"}),[A,E,x,M]=nn.room,Q=a(15526630,{roughness:.5}),b=a(5592410,{roughness:.6}),L=a(3618362,{roughness:.6}),G=a(1579292,{roughness:.5}),F=a(11117723,{roughness:.35,metalness:.4}),z=a(13181995,{roughness:.8}),C=a(2377375,{roughness:.8});R(nn.walls);let P={},N=new ci(new Uint8Array([214,212,207,255]),1,1);N.colorSpace=fe,N.needsUpdate=!0;let O=(q,B)=>(P[q]={material:c(N,B)}).material,T=A+.8,k=T+nn.depth;for(let[q,[B,V]]of nn.shelves.entries()){let it=nn.corner.h,j=(B+V)/2;u([T,B,T+1.5,V],2,it-2,L);for(let ct of[B,V-1.8])u([T,ct,k-1.5,ct+1.8],.3,it-2,b);u([T,B-.4,k+.8,V+.4],it-2.5,it,b);let J=[42,78,122,155];for(let ct of J)u([T,B+1,k-2,V-1],ct-2,ct,b);u([k-2,B+.4,k,V-.4],2,40,Q),u([k,j-15,k+2.4,j+15],30,36,L),J.forEach((ct,_t)=>{let dt=B+5;for(;dt<V-8;){let K=q?2+o()*2:5+o()*7,Vt=q?16+o()*8:5+o()*13;u([T+6,dt,T+(q?20:17+o()*9),dt+K],ct,ct+Vt,a((q?[2303534,13059901,15328474,3112847,14197306,3495055]:[7303799,5016133,9067062,3895216,14251823,12172480])[Math.floor(o()*6)])),dt+=K+(q?.3:2+o()*6),q&&o()<.07*(_t+1)&&(dt+=9)}})}let Z,w=(q,B,V,it,j,J,ct)=>{let _t=(B+V)/2,dt=(j-it)/J;for(let[K,Vt]of[[B,_t],[_t,V]])for(let Ot=0;Ot<J;Ot++)u([K+.3,ct,Vt-.3,ct+1.8],it+Ot*dt+.35,it+(Ot+1)*dt-.35,Q,0,q)},I=(q,B,V)=>{let it=new Me;return it.position.set(q,0,B),it.rotation.y=V,l.add(it),it};{let{y0:q,y1:B,h:V}=nn.chest,it=(q+B)/2,j=(B-q)/2;u([T,q,k-2,B],.3,V-2.5,L),u([T,q,k+.8,B],V-2.5,V,b);let J=I(k-2,it,Math.PI/2);w(J,-j,j,2,V-3,3,0);for(let dt of[-1,1])u([dt*4-3.4,1.8,dt*4+3.4,4],61,93,L,0,J);let ct=T+14,_t=nn.tv;u([ct-2,it-_t.w/2,ct+1.6,it+_t.w/2],V+5,V+5+_t.h,G,1),u([ct-9,it-22,ct+11,it+22],V,V+1.2,G),u([ct-1.5,it-5,ct+1,it+5],V+1,V+6,G),u([ct+1.6,it-_t.w/2+3,ct+1.8,it+_t.w/2-3],V+9,V+2+_t.h,a(723984,{roughness:.1})),Z=g(k-9,V,it+2)}{let{x:q,y:B,d:V,h:it}=nn.corner,j=A+.8,J=E+.8,ct=j+V,_t=[[j,J],[q,J],[q,J+V],[ct,B],[j,B]];d(_t,.3,it-2.5,L),d(_t.map(([$t,ne])=>[$t+($t>j?.8:0),ne]),it-2.5,it,b);let dt=ct,K=B,Vt=q,Ot=J+V,zt=Math.hypot(Vt-dt,Ot-K),Nt=I((dt+Vt)/2,(K+Ot)/2,Math.atan2(K-Ot,Vt-dt));w(Nt,-zt/2+.6,zt/2-.6,2,it-3,5,0);for(let $t of[-1,1])u([$t*4-3.4,1.8,$t*4+3.4,4],62,93,L,0,Nt);let Yt=($t,ne,D,S,ht,st)=>{let tt=new ke(ne,ht-S,24,1),ft=tt.attributes.position;for(let lt=0;lt<ft.count;lt++)ft.setZ(lt,st(ft.getX(lt)+D));tt.computeVertexNormals();let vt=h(tt,O($t,{alphaTest:.5,roughness:.9}),D,(S+ht)/2,0,Nt);vt.castShadow=!1,vt.visible=!1,P[$t].mesh=vt};Yt("szalik",26,-zt/2+21.5,104,194,()=>2.4),Yt("koszulka",68,20,90,194,$t=>2.6+3*Math.max(0,Math.cos(($t-18)/30*Math.PI/2)))}{let{rect:[q,B,V,it],h:j}=nn.desk;u([q,B,V,it],j-2.5,j,G,1);for(let Yt of[q+14,V-14])u([Yt-3.5,B+2,Yt+3.5,it-2],.4,3.5,G),u([Yt-4,B+22,Yt+4,B+30],3,j-2,G);let J=q+76;u([J-31,B+14,J+31,B+17],j+5,j+38,G,.8),u([J-30,B+17,J+30,B+17.3],j+6.5,j+37,a(789777,{roughness:.12})),u([J-12,B+6,J+12,B+24],j,j+1,L),u([J-2.5,B+12,J+2.5,B+15],j+1,j+12,L);let ct=a(4869460,{roughness:.4,metalness:.25}),_t=q+25,dt=B+15,K=j+2.4,Vt=(Yt,$t=.75)=>new on({color:new oe().setHSL(Yt*.83,.9,.5).multiplyScalar($t)});u([_t-15,dt+1,_t+15,dt+23],j,K,G,.8),u([_t-17.7,dt,_t+17.7,dt+25.9],K,K+2.2,ct,.7);for(let Yt=0;Yt<15;Yt++){let $t=_t-16+Yt*2.15,ne=Vt(Yt/14);u([$t,dt+6.2,$t+2.1,dt+16.6],K+2.2,K+2.35,ne).castShadow=!1;for(let D=0;D<5;D++)u([$t+.25,dt+6.4+D*2.05,$t+1.85,dt+8+D*2.05],K+2.35,K+2.7,G);u([_t-17+Yt*2.27,dt+25.7,_t-14.8+Yt*2.27,dt+26.2],K+.3,K+1,Vt(Yt/14,1)).castShadow=!1}u([_t-6,dt+17.8,_t+5,dt+24.4],K+2.2,K+2.35,a(3685185,{roughness:.3}));let Ot=new Me;Ot.position.set(_t,K+2,dt+2.4),Ot.rotation.x=-.32,l.add(Ot);for(let[Yt,$t,ne,D,S]of[[35.4,23,.8,0,ct],[34.6,20.6,.2,.45,a(1316895,{roughness:.12})]])h(new Re(Yt,$t,ne),S,0,12,D,Ot);u([J-25,B+30,J+18,B+44],j,j+2.4,a(2368810),.8);for(let Yt=0;Yt<4;Yt++)for(let $t=0;$t<14;$t++)u([J-24+$t*2.95,B+31+Yt*3.1,J-21.6+$t*2.95,B+33.5+Yt*3.1],j+2.4,j+3,L);u([V-28,B+27,V-1,B+57],j,j+.4,z,0),u([V-27.2,B+27.8,V-1.8,B+56.2],j+.1,j+.6,a(2302246,{roughness:1})),h(new ve(1,16,10).scale(3,1.8,5),L,V-14,j+1.6,B+41);let zt=q+6,Nt=B+8;p([zt,j,Nt],[zt,j+52,Nt],1,G),p([zt,j+52,Nt],[zt+6,j+78,Nt+12],1,G),p([zt+6,j+78,Nt+12],[zt+20,j+74,Nt+34],1.4,G)}{let{x:q,y:B}=nn.chair,V=a(1908001,{roughness:.4});_(q,B,G,L,32),u([q-26,B-26,q+26,B+22],42,52,V,4);for(let j of[-1,1])u([q+j*31-3.5,B-14,q+j*31+3.5,B+12],64,67,G,1.2),p([q+j*26,47,B],[q+j*31,64,B],1.6,G);let it=j=>new ye([[-18,0],[18,0],[25,26],[25,46],[16,58],[15,78],[9,84],[-9,84],[-15,78],[-16,58],[-25,46],[-25,26]].map(([J,ct])=>new Dt(J*j,42+(ct-42)*j)));for(let[j,J,ct,_t]of[[1,5,Q,1.5],[.955,8,V,0]]){let dt=h(new De(it(j),{depth:J,bevelEnabled:!1}),ct,q,48,B+19+_t);dt.rotation.x=.16}}{let{xs:q,z:B,w:V,h:it}=nn.posters;q.forEach((j,J)=>y("s",E,j,B,V,it,Q,O(`plakat_${J+1}`,{roughness:.6}),.2));for(let[j,J]of nn.switches)u([j,E+.4,J,E+1.6],110,118,Q)}{let[q,B,V,it]=nn.sofa,j=a(10397101,{roughness:1}),J=7;for(let[_t,dt]of[[B,B+J],[it-J,it]])u([q,_t,V-8,dt],1,60,j,3);u([q+5,B+J,V-4,it-J],3,43,j,3);let ct=(it-B-2*J)/3;for(let _t=0;_t<3;_t++)for(let[dt,K,Vt]of[[43,60,0],[59,77,3]])u([V-24+Vt,B+J+_t*ct,V-5,B+J+(_t+1)*ct],dt,K,j,4);u([V-7,B+6,V-1,it-3],3,78,j,2),u([q+3.5,B+J+2,V-22,it-J-1],30,45,a(3816769,{roughness:1}),2.5)}{let{y:q,z:B,w:V,h:it}=nn.graffiti;y("w",x,q,B,V,it,Q,O("obraz",{roughness:.35}),.2)}{let q=c(Ve(256,256,dt=>{dt.fillStyle="#1c1c1f",dt.fillRect(0,0,256,256);for(let K=0;K<3e3;K++)dt.fillStyle=K%2?"rgba(70,70,76,.28)":"rgba(0,0,0,.3)",dt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});f(nn.rug.r,nn.rug.r,2.6,q,nn.rug.x,.4,nn.rug.y);let{x:B,y:V,a:it,h:j}=nn.table,J=it/2,ct=1.1;u([B-J,V-J,B+J,V+J],j-2.5,j,a(2303533,{roughness:.35}));for(let dt of[-1,1]){for(let K of[-1,1])u([B+dt*(J-ct)-ct,V+K*(J-ct)-ct,B+dt*(J-ct)+ct,V+K*(J-ct)+ct],3,j-2,G);u([B-J,V+dt*(J-ct)-ct,B+J,V+dt*(J-ct)+ct],3,5,G),u([B+dt*(J-ct)-ct,V-J,B+dt*(J-ct)+ct,V+J],3,5,G)}let _t=c(Ve(512,512,dt=>{dt.clearRect(0,0,512,512),dt.lineWidth=4;for(let K=0;K<150;K++){let Vt=o()*6.283,Ot=Vt+.5+o()*1.3,zt=60+o()*185,Nt=40+o()*205;dt.strokeStyle=K%3?"#cbb8a6":"#efe8df",dt.beginPath(),dt.moveTo(256+Math.cos(Vt)*zt,256+Math.sin(Vt)*zt),dt.quadraticCurveTo(256+Math.cos((Vt+Ot)/2)*235,256+Math.sin((Vt+Ot)/2)*235,256+Math.cos(Ot)*Nt,256+Math.sin(Ot)*Nt),dt.stroke()}for(let K of[40,120,190,246])dt.beginPath(),dt.arc(256,256,K,0,7),dt.stroke()}),{alphaTest:.4,side:we});h(new Ti(21,48).rotateX(-Math.PI/2),_t,B,j+.5,V).castShadow=!1,h(new _e(11.5,9.5,32,28,1,!0),a(2237223,{side:we}),nn.basket.x,16.4,nn.basket.y),m(nn.blind,M,-1,a(4880299,{roughness:1}),F)}let U=new Me;U.userData.tap=["lamp","pasek_pd"],i.add(U);let W=new le({color:15132392,roughness:.6,emissive:0});{let{x:q,y:B}=nn.strip,V=e-.4,it=h(new Re(1.6,V,2.6),W,q,V/2+.2,B,U);it.rotation.y=Math.PI/4,it.castShadow=!1,h(new Re(20,V,20),Pi,q-7,V/2+.2,B-7,U).castShadow=!1}let H=nn.lamp,Y=new Me;Y.userData.tap=["room","pokoj_pd"],i.add(Y);let et=new le({color:16052714,roughness:.4,emissive:0});{let q=a(10719352,{roughness:.4,metalness:.35}),B=[];B.push(f(8,8,3.5,q,H.x,e-4,H.y,Y),p([H.x,H.z+34,H.y],[H.x,e-3,H.y],.5,F,Y)),B.push(f(7.5,9,13,q,H.x,H.z+20,H.y,Y));for(let it=0;it<4;it++)B.push(h(new cn(8.6,.8,8,32).rotateX(Math.PI/2),q,H.x,H.z+22+it*3,H.y,Y));let V=[[0,-16],[7,-14.5],[12.5,-10],[15.5,-3],[15.5,3],[12.5,10],[9.5,15],[8.5,21]].map(it=>new Dt(...it));B.push(h(new Ri(new Cs(V).getPoints(36),40),new le({color:15265778,transparent:!0,opacity:.28,roughness:.05,side:we,depthWrite:!1}),H.x,H.z,H.y,Y));for(let it=0;it<26;it++){let j=()=>{let _t=o()*6.283,dt=o()*2-1,K=11*Math.sqrt(1-dt*dt);return[H.x+Math.cos(_t)*K,H.z+dt*11,H.y+Math.sin(_t)*K]},J=j(),ct=j();B.push(p(J,J.map((_t,dt)=>_t+(ct[dt]-_t)*.45),.13,F,Y))}B.push(h(new ve(5,20,16),et,H.x,H.z,H.y,Y));for(let it of B)it.castShadow=!1}let at={bulb:Vn(i,H.x,H.z,H.y),on:!1,rgb:[255,255,255],power:0},gt={bulb:Vn(i,nn.strip.x-13,e/2,nn.strip.y-13),on:!1,rgb:[255,255,255],power:0},pt=(q,B,V,it,j,J)=>{Object.assign(q,{on:it,rgb:j,power:V*(.3+.7*J)}),q.bulb.set(it,j,q.power),B.emissive.setRGB(...j.map(ct=>ct/255),fe),B.emissiveIntensity=it?.4+.6*J:0,yt()},yt=()=>{let q=[at,gt].reduce((B,V)=>B+(V.on?V.power:0),0);v(q?n.eye("pokoj_pd",q*H.adapt):1,Bi([at,gt],.004),[s])},ut=null,X=q=>{ut?.image.height!==q?.length&&(ut?.dispose(),ut=q&&new ci(new Uint8Array(q.length*4),1,q.length),ut&&(ut.colorSpace=fe,ut.magFilter=ut.minFilter=Mn),!W.emissiveMap!=!ut&&(W.needsUpdate=!0),W.emissiveMap=ut),W.color.set(q?2763308:15132392),q&&(q.forEach((B,V)=>ut.image.data.set([...B,255],V*4)),ut.needsUpdate=!0)};return{setTime:Z,setPicture(q,B){let{material:V,mesh:it}=P[q];V.map=V.emissiveMap=B,it&&(it.visible=!0)},refreshShadows(){at.bulb.refresh(),gt.bulb.refresh()},setCeiling(q,B,V=1){pt(at,et,H.power,q,B,V)},adapt:yt,setStrip(q,B,V=1){X(null),pt(gt,W,nn.strip.power,q,B,V)},setLeds(q){gt.on||pt(gt,W,nn.strip.power,!0,[255,255,255],1),X(q),W.emissive.set(16777215),W.emissiveIntensity=1;let B=[0,1,2].map(it=>q.reduce((j,J)=>j+J[it],0)/q.length),V=Math.max(...B);gt.rgb=V?B.map(it=>it*255/V):[0,0,0],gt.power=nn.strip.power*Math.min(1,V/128),gt.bulb.tint(gt.rgb,gt.power),yt()}}}function F0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=53,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,tub:h,box:u,cyl:f,rod:p,paintWalls:d,respond:y,isLamp:m}=Wn({root:i,mat:t,wallHeight:e,room:"lazienka"}),[g,_,R,v]=zn.room,A=l(16118767,{roughness:.2}),E=l(15855596,{roughness:.3}),x=l(13027789,{roughness:.25,metalness:.3}),M=l(13672524,{roughness:.3,metalness:.25}),Q=l(1842206,{roughness:.5}),b=l(13673062,{roughness:.6}),L=({base:w,joint:I,vein:U,waves:W})=>{let H=a(Ve(1080,1620,(Y,et,at)=>{let gt=et/2,pt=at/9;for(let yt=0;yt<2;yt++)for(let ut=0;ut<9;ut++){let X=yt*gt,q=ut*pt;Y.save(),Y.beginPath(),Y.rect(X,q,gt,pt),Y.clip(),Y.fillStyle=w,Y.fillRect(X,q,gt,pt);for(let B=0;B<10;B++){Y.save(),Y.translate(X+o()*gt,q+o()*pt),Y.scale(gt*(.1+o()*.2),pt*(.2+o()*.4));let V=Y.createRadialGradient(0,0,0,0,0,1),it=o()<.5?"60,50,46":"255,250,244";V.addColorStop(0,`rgba(${it},.05)`),V.addColorStop(1,`rgba(${it},0)`),Y.fillStyle=V,Y.fillRect(-1,-1,2,2),Y.restore()}for(let B=0;B<U.n;B++){let V=X+o()*gt,it=q+o()*pt;Y.strokeStyle=B%5?U.color:U.warm,Y.lineWidth=.8+o()*1.6,Y.beginPath(),Y.moveTo(V,it);for(let j=0;j<7;j++)V+=8+o()*22,it+=o()*44-20,Y.lineTo(V,it);Y.stroke()}if(W)for(let B=0;B<8;B++){let V=X+o()*gt,it=q+pt*(.3+o()*.6);Y.strokeStyle="rgba(120,112,106,.2)",Y.lineWidth=4,Y.beginPath(),Y.moveTo(V-34,it+34),Y.lineTo(V,it),Y.lineTo(V+34,it+34),Y.stroke()}Y.restore()}Y.fillStyle=I;for(let yt=0;yt<=9;yt++)Y.fillRect(0,yt*pt-1.5,et,3);for(let yt=0;yt<=2;yt++)Y.fillRect(yt*gt-1.5,0,3,at)}),{roughness:.35,side:we});return H.map.wrapS=H.map.wrapT=An,H.userData={w:180,h:270},H},G={base:"#dedad5",joint:"#8d857d",vein:{n:2,color:"rgba(255,255,255,.5)",warm:"rgba(170,160,150,.35)"}},F=L(G),z=L({...G,waves:!0}),C=L({base:"#635957",joint:"#3d3634",vein:{n:7,color:"rgba(214,206,202,.42)",warm:"rgba(196,142,104,.55)"}});d(zn.walls.map(w=>({...w,tile:w.dark?C:w.n==="w"?z:F})));let P=l(9069895,{roughness:.25}),N=zn.band;for(let{n:w,at:I,span:[U,W],open:H}of zn.walls)for(let[Y,et]of H&&!H[3]?[[U,H[0]-6],[H[1]+6,W]]:[[U,W]]){let at=w==="s"||w==="e"?[I+.3,I+.9]:[I-.9,I-.3];u(w==="s"||w==="n"?[Y,at[0],et,at[1]]:[at[0],Y,at[1],et],N,N+2,P).castShadow=!1}let O=(w,I,U)=>{let W=u(w,I,U,F),{position:H,uv:Y,normal:et}=W.geometry.attributes;for(let at=0;at<H.count;at++)Y.setXY(at,((Math.abs(et.getX(at))>.5?H.getZ(at):H.getX(at))+30)/180,(Math.abs(et.getY(at))>.5?H.getZ(at)+14:H.getY(at)+(U-I)/2)/270);return W};{let{rect:[w,I,U,W],h:H}=zn.bath,Y=[w,I,U,W];O([w,W-3,R-.5,W-.8],.3,H-3.4),O([U,I,R-.5,W-3],.3,H-2),h(Y,6,H,17,6,9,A),f(3,3,.8,x,U-34,17,(I+W)/2);let et=c(new _e(3.4,3.4,1,24).rotateZ(Math.PI/2),x,w+6.4,H-11,(I+W)/2);et.castShadow=!1;let{x:at,shower:gt,z:pt}=zn.mixer;u([at-14,_+3,at+14,_+8],pt-2.5,pt+2.5,M,.8);for(let ut of[-1,1])u([at+ut*9-3,_+.5,at+ut*9+3,_+4],pt-3,pt+3,M);u([at-2,_+7,at+2,_+19],pt-4.6,pt-2.6,M),u([gt-2,_+.5,gt+2,_+5],pt+4,pt+9,M),p([gt,pt-2,_+6],[gt,pt+20,_+9],1.1,M),u([gt-3,_+7,gt+3,_+11],pt+18,pt+27,M,1);let yt=[[gt,pt-2,_+6],[gt-3,pt-26,_+14],[gt+2,H-34,_+26],[gt+15,H-33,_+28],[at-4,pt-28,_+13],[at-3,pt-3,_+6]];c(new Sn(new In(yt.map(ut=>new ot(...ut))),48,.7,8),M)}{let{rect:[w,I,U,W],bottom:H,top:Y}=zn.vanity,et=(I+W)/2,at=a(Ve(256,256,X=>{X.fillStyle="#8f8a84",X.fillRect(0,0,256,256);for(let q=0;q<400;q++)X.fillStyle=q%2?"rgba(200,195,188,.12)":"rgba(70,64,58,.12)",X.beginPath(),X.ellipse(o()*256,o()*256,3+o()*16,2+o()*9,o()*3,0,7),X.fill()}),{roughness:.7});u([w+2,I,U,W],H,Y-3,at),u([w-.5,I-.5,U,W+.5],Y-3,Y,at);let gt=(H+Y-3)/2;for(let[X,q]of[[H,gt-.4],[gt+.4,Y-3.4]]){u([w,I+.3,w+2,W-.3],X,q,E);let B=q-7;p([w-3,B,et-13],[w-3,B,et+13],.7,x);for(let V of[-12,12])u([w-3,et+V-1,w,et+V+1],B-.7,B+.7,x)}h([w+4,et-25,w+38,et+25],Y,Y+14,Y+3,1.6,9,A),f(3,3,1,x,w+22,Y+3,et),u([U-7,et-2.2,U-2.6,et+2.2],Y,Y+29,M,.4),u([U-20,et-2,U-3,et+2],Y+21,Y+23.4,M,.4),u([U-9,et-2,U-3,et+2],Y+29.6,Y+31,M,.4);let pt=W-9,yt=U-14;f(4,4,12,l(12163682,{roughness:.2,transparent:!0,opacity:.85}),yt,Y,pt),f(1.4,2.2,3,M,yt,Y+12,pt),p([yt,Y+14,pt],[yt,Y+19,pt],.6,M),p([yt,Y+19,pt],[yt-6,Y+19,pt],.6,M);let ut=zn.mirror;u([R-3,ut.y-ut.w/2,R-.5,ut.y+ut.w/2],ut.z-ut.h/2,ut.z+ut.h/2,x),u([R-3.3,ut.y-ut.w/2+.4,R-3,ut.y+ut.w/2-.4],ut.z-ut.h/2+.4,ut.z+ut.h/2-.4,l(11977416,{roughness:.08}));for(let[X,q]of zn.switches)u([R-1.6,X,R-.4,q],101,109,E)}{let{rect:[w,I,U,W],h:H}=zn.cistern,{y:Y,len:et,width:at,top:gt}=zn.toilet;O([w,I,U,W],.3,H);for(let B of[I,W])u([U-.5,B-.5,U+.4,B+.5],.3,H,P);u([U-.5,I,U+.4,W],H-.6,H+.3,P),u([U,Y-12,U+1,Y+12],85,101,E,.4),u([U+1,Y-8,U+1.4,Y+4],91,95,A),u([U+1,Y+4.6,U+1.4,Y+8.6],91,95,A);let pt=et*.42,yt=B=>{let V=new ye;return V.moveTo(0,-at*.46*B),V.lineTo(pt*B,-at/2*B),V.absellipse(pt*B,0,(et-pt)*B,at/2*B,-Math.PI/2,Math.PI/2),V.lineTo(0,at*.46*B),V.closePath(),V},ut=(B,V,it,j)=>c(new De(yt(B),{depth:it-V,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2),j,U+.6,it,Y);for(let B=0;B<10;B++){let V=B/9;ut(.55+.43*Math.sin(V*Math.PI/2),9+V*27,12.2+V*27,A)}ut(1,gt-3.4,gt-1.8,E),ut(1.01,gt-1.4,gt+.6,E),f(5.5,5.5,7,l(11022922,{roughness:.3}),w+11,H+.3,Y+4),f(5.8,5.8,1.2,M,w+11,H+7.3,Y+4);let{x:X,y:q}=zn.paper;p([X,1,q],[X,66,q],.5,M),c(new cn(8,.5,8,28).rotateX(Math.PI/2),M,X,1.4,q),c(new cn(6.6,.4,8,28).rotateX(Math.PI/2),M,X,32,q),f(5.4,5.4,10,E,X,2,q),c(new _e(5.4,5.4,10,28).rotateX(Math.PI/2),E,X+4,56,q)}{let{rect:[w,I,U,W],h:H}=zn.rack;for(let q of[w,U-2.4])for(let B of[I,W-2.4])u([q,B,q+2.4,B+2.4],.3,H,b);for(let q of[14,46,H-2]){for(let B of[I+.4,W-2])u([w,B,U,B+1.6],q-2.6,q,b);for(let B=0;B<6;B++)u([w+1+B*5.2,I,w+4.4+B*5.2,W],q,q+1.4,b)}u([w+4,I+5,U-4,W-5],15.4,34,E,1);let Y=(w+U)/2,et=(I+W)/2,at=[];f(6.5,5,11,Q,Y,H-.6,et);for(let q=0;q<70;q++){let B=o()*6.283,V=5+o()*17,it=30+o()*26,j=(J,ct)=>new ot(Math.max(g+2-Y,Math.cos(B)*V*J),ct*it,Math.sin(B)*V*J);at.push(new Sn(new In([j(.12,0),j(.3,.55),j(1,1-V/90)]),6,.32,4))}c(zi(at),l(5929541,{roughness:.9}),Y,H+9,et);let[gt,pt,yt,ut]=zn.rug,X=l(1918807,{roughness:1});u(zn.rug,.4,1.8,X,.5);for(let q=pt+2.6;q<ut-1;q+=4.2)u([gt+1,q-1.7,yt-1,q+1.7],1,3,X,.95)}{let{rect:[w,I,U,W],h:H,glass:Y,column:et}=zn.shower;h([w,I,U,W],.3,H,2.4,4,3,A),f(5,5,.6,x,w+45,2.4,I+45);let at=l(12572378,{transparent:!0,opacity:.2,roughness:.05,depthWrite:!1});for(let ut of[[U-2.4,I+2,U-1.8,W-2],[w+2,I+1.8,U-2,I+2.4]])u(ut,H+1,Y,at).castShadow=!1;for(let[ut,X]of[[U-2,W-2],[w+1.4,I+2],[U-2,I+2]])u([ut-1.3,X-1.3,ut+1.3,X+1.3],H,Y,x);let gt=(w+U)/2,pt=(I+W)/2;u([gt-.5,I+1.5,gt+.5,I+2.7],H+1,Y,x),u([U-2.7,pt-.5,U-1.5,pt+.5],H+1,Y,x);for(let ut of[0,1])u(ut?[U-3,I+1,U-1,W]:[w,I+1,U-1,I+3],H,H+1.6,x);c(new ve(1.8,16,12),x,U-.6,105,I+14),c(new ve(1.8,16,12),x,U-14,105,I+.4);let yt=v-6;p([et,100,yt],[et,212,yt],1.1,x),u([et-14,yt-2.2,et+14,yt+2.2],98,102.4,x,1.6);for(let ut of[-8,8])p([et+ut,100,yt],[et+ut,100,v-.5],1.6,x);c(new Sn(new In([[et,211,yt],[et,219,yt-5],[et,220,yt-22],[et,217,yt-33],[et,207,yt-36]].map(ut=>new ot(...ut))),24,1.1,10),x),f(12,12.5,1.4,x,et,205,yt-36),p([et,190,yt],[et,190,v-.5],1,x),p([et-2,124,yt-3],[et+3,130,yt-12],1.2,x),c(new _e(5,4.4,2,24).rotateX(1),x,et+3,129,yt-14)}{let I=g-4,U=l(5583420,{roughness:.7}),W=l(5008198,{roughness:.8});f(5.5,4.6,10,Q,I,163,366);for(let H=0;H<6;H++){let Y=H*1.05,et=7+H%3*3;c(new ve(1,14,10).scale(6.5,.7,3.6),H%2?U:W,I+Math.cos(Y)*4,177+et,366+Math.sin(Y)*et).rotation.set(0,-Y,.6),p([I,172,366],[I+Math.cos(Y)*3,176+et,366+Math.sin(Y)*(et-2)],.35,W)}f(5.2,5.2,11,E,I,163,342);for(let H=0;H<9;H++)c(new vr(2.4,1),H%3?A:W,I+Math.cos(H*2.4)*3.6,163+12.5+H%2*1.5,342+Math.sin(H*2.4)*3.6);for(let H of[323,402]){f(3.8,3.4,6,E,I,163,H);for(let Y=0;Y<9;Y++)p([I,168,H],[I+Math.cos(Y*.7)*2.6,176+Y%3*2,H+Math.sin(Y*.7)*2.6],.5,Y%3?l(9404334):W)}}let T=new le({color:16118508,roughness:.4,emissive:0});for(let[w,I]of zn.pendants){let U=[],W=[[4,0],[11,-17],[7.5,-25]];for(let et=0;et<12;et++){let at=et/12*6.283,gt=([pt,yt])=>new ot(Math.cos(at)*pt,yt,Math.sin(at)*pt);for(let pt=0;pt<2;pt++)U.push(new Sn(new Rs(gt(W[pt]),gt(W[pt+1])),1,.35,5))}for(let[et,at]of[W[0],W[2]])U.push(new cn(et,.45,6,32).rotateX(Math.PI/2).translate(0,at,0));let H=216,Y=[c(zi(U),M,w,H,I),f(3,3,9,M,w,H-8,I),p([w,H,I],[w,e-4,I],.5,Q),f(6,6,3,Q,w,e-4.5,I),c(new ve(4,20,16),T,w,H-14,I)];m(...Y)}let k=zn.lamp,Z=Vn(i,k.x,k.z,k.y);return{refreshShadows:Z.refresh,setCeiling(w,I,U=1){let W=k.power*(.3+.7*U);Z.set(w,I,W),T.emissive.setRGB(...I.map(H=>H/255),fe),T.emissiveIntensity=w?.4+.6*U:0,y(w?n.eye("lazienka",W*k.adapt):1,Bi([{on:w,rgb:I,power:W}],.005),[s])}}}function B0({root:i,mat:t,wallHeight:e,ambient:n,floor:s}){let r=87,o=()=>(r=r*16807%2147483647)/2147483647,{mat:l,textured:a,add:c,box:h,cyl:u,rod:f,paintWalls:p,respond:d,isLamp:y}=Wn({root:i,mat:t,wallHeight:e,room:"wiatrolap"}),[m,,g,_]=jn.room,R=l(3421755,{roughness:.6}),v=l(14931656,{roughness:.85}),A=l(13870438,{roughness:.6}),E=l(1710620,{roughness:.6});p(jn.walls);{let{rect:[b,L,G,F],h:z,split:C}=jn.cabinet,{y1:P,h:N,panel:O,rail:[T,k]}=jn.bench;h([b,L,G-2,F-3],.3,z-2,R);for(let w of[.3,C,z-2.2])h([b,L-.4,G+.4,F-2.4],w,w+2.2,A);h([G-2,L+.4,G,F-3],C+2.6,z-2.6,R),h([G-2,L+.4,G,F-3],2.8,C-.4,R),h([G,L+9,G+.4,F-11],16,C-19,l(11124939,{roughness:.08}));for(let[w,I]of[[N,80],[80,114],[114,146],[146,C],[C,z]])h([b+.5,F-3.4,G-.8,F],w+.2,I-.2,v,1.5);let Z=(F+P)/2;h([b,F,G-2,P],.3,N-6,R),h([b,F,G,P+.4],N-6,N-4.4,A),h([b,F,G,P+.4],.3,1.8,A);for(let[w,I]of[[F,Z],[Z,P]]){h([G-2,w+.3,G,I-.3],2.2,N-6.4,R),h([b,w+.15,G+.4,I-.15],N-4.4,N,v,1.6);for(let[U,W]of[[N,86],[86,124],[124,T],[k,O]])h([b,w+.15,b+4,I-.15],U+.2,W-.2,v,1.7)}h([b,F,b+3,P],T,k,A).userData.keep=!0;for(let w=0;w<6;w++){let I=F+9+w*(P-F-18)/5,U=b+3;h([U,I-.8,U+.6,I+.8],T+4,k-3,E),f([U,k-4,I],[U+4.5,k-1,I],.5,E),f([U,T+6,I],[U+3.5,T+7.5,I],.5,E),c(new ve(.9,10,8),E,U+4.5,k-1,I)}}{let{x:b,y:L}=jn.vase,G=[],F=[14865076,12160872];c(new Ri([[0,0],[6.5,0],[8,8],[7.4,20],[5.6,31],[6.2,34]].map(C=>new Dt(...C)),8),l(15855595,{roughness:.4,flatShading:!0,side:we}),b,.3,L);let z=[[],[]];for(let C=0;C<11;C++){let P=C*2.4,N=5+C%4*2.6,O=92-C%5*7,T=new ot(Math.max(-11,Math.cos(P)*N),O,Math.sin(P)*N),k=new ot(0,28,0);G.push(new Sn(new Rs(k,T),1,.3,5));for(let Z=0;Z<26;Z++){let w=.52+.5*Z/26,I=k.clone().lerp(T,w),U=Z*2.4,W=4.6*Math.sin(Math.PI*Math.min(1,(w-.46)/.62))+.8;z[C%3?0:1].push(new Sn(new Rs(I,I.clone().add(new ot(Math.cos(U)*W,7,Math.sin(U)*W))),1,.55,4))}}c(zi(G),l(13085548),b,0,L),z.forEach((C,P)=>c(zi(C),l(F[P],{roughness:1}),b,0,L))}{let b=a(Ve(512,280,(P,N,O)=>{P.fillStyle="#b9a67a",P.fillRect(0,0,N,O),P.strokeStyle="#ddd2ba",P.lineCap="round";for(let T=0;T<26;T++){P.save(),P.translate(T%7*82+Math.floor(T/7)%2*40,Math.floor(T/7)*82+30),P.rotate(o()*6.283),P.lineWidth=4,P.beginPath(),P.moveTo(-46,0),P.quadraticCurveTo(0,-8,46,0),P.stroke(),P.lineWidth=6;for(let k=-4;k<5;k++)for(let Z of[-1,1]){let w=26-Math.abs(k)*3.4;P.beginPath(),P.moveTo(k*10,-3),P.lineTo(k*10+12,Z*w-3),P.stroke()}P.restore()}}),{roughness:1}),L=([P,N,O,T],k,Z)=>{let w=c(new ke(O-P,T-N).rotateX(-Math.PI/2),Z,(P+O)/2,k,(N+T)/2);w.castShadow=!1};h(jn.mats.leaves,.4,1.2,l(12166778,{roughness:1})),L(jn.mats.leaves,1.3,b);{let[P,N,O,T]=jn.niche,k=l(jn.walls[1].color,{roughness:.9});h([P,N,O,T],0,.35,l(15131615,{roughness:.4})),h([P,N,P+.4,T],0,_n,k),h([O-.4,N,O,T],0,_n,k),h([P,N,O,T],_n-.4,_n,k)}h(jn.mats.entrance,.4,1.2,l(2105636,{roughness:1}));let[G,F,z,C]=jn.mats.entrance;h([G+3,F+3,z-3,C-3],1,1.6,l(2895153,{roughness:1}))}for(let[b,[L,G]]of jn.charms.entries())f([L,G+6,_-1.4],[L,G+22,_-1.4],.3,l(b?3108755:12169892)),c(new _e(6,6,1.4,b?9:28).rotateX(Math.PI/2),b?l(4166589,{roughness:.3}):l(14011318,{roughness:.3}),L,G,_-1.4),c(new _e(3.6,3.6,.6,28).rotateX(Math.PI/2),b?l(10474214,{roughness:.3}):l(10850146),L,G,_-2.3);h([jn.switches[0],_-1.6,jn.switches[1],_-.4],101,109,E),h([675,_-1.6,683,_-.4],26,34,E);{let{y0:b,y1:L,z:G}=jn.keys;h([g-1.6,b,g-.4,L],G,G+3,E);for(let F=b+3;F<L;F+=5)f([g-1.4,G,F],[g-3.4,G-2,F],.4,E)}let x=jn.plafon,M=new le({color:16052974,roughness:.4,transparent:!0,opacity:.4,emissive:0});y(u(x.r,x.r-2,6,M,x.x,e-7,x.y),c(new cn(x.r,.9,10,64).rotateX(Math.PI/2),l(16052974,{roughness:.4}),x.x,e-1,x.y));let Q=Vn(i,x.x,e-12,x.y);return{refreshShadows:Q.refresh,setCeiling(b,L,G=1){let F=x.power*(.3+.7*G);Q.set(b,L,F),M.emissive.setRGB(...L.map(z=>z/255),fe),M.emissiveIntensity=b?.5+.5*G:0,M.opacity=b?.75:.4,d(b?n.eye("wiatrolap",F*x.adapt):1,Bi([{on:b,rgb:L,power:F}],.005),[s])}}}function z0({root:i,mat:t,wallHeight:e,floor:n,ambient:s}){let{mat:r,add:o,box:l,cyl:a,rod:c,paintWalls:h,respond:u,isLamp:f}=Wn({root:i,mat:t,wallHeight:e,room:"garderoba"}),p=r(15328993,{roughness:.85}),d=r(4396863,{roughness:.12,metalness:.15}),y=r(12172480,{roughness:.3,metalness:.4}),m=r(13617859,{roughness:.8});h(Ya.walls);{let{rect:[v,A,E,x],h:M}=Ya.facing,Q=(A+x)/2;l([v,A,E-6,x],.3,7,m),l([v,A,E-2,x],7,M,p),l([E-1.8,A+.2,E,Q-.2],7.4,M-.2,p),l([E-1.8,Q+.2,E-.4,x-.2],7.4,M-.2,y),l([E-.4,Q+.5,E,x-.5],7.8,M-.6,r(11124939,{roughness:.08})),l([E+1.6,Q-5,E+2.8,Q-3.6],78,146,y);for(let b of[82,142])c([E,b,Q-4.3],[E+2,b,Q-4.3],.5,y)}{let{rect:[v,A,E,x],h:M}=Ya.left,Q=(v+E)/2;l([v,A+6,E,x],.3,7,m),l([v,A+2,E,x],7,M,p);for(let[b,L]of[[v,v+1.8],[E-1.8,E]])l([b,A,L,A+2],7,M,p);for(let[b,L]of[[v+2,Q-.2],[Q+.2,E-2]])l([b,A+.2,L,A+2],7.4,M-.2,d)}let g=Ya.lamp,_=new le({color:16184302,roughness:.4,emissive:0,side:we});f(a(5,5,3,p,g.x,e-4,g.y),c([g.x,g.z+24,g.y],[g.x,e-4,g.y],.3,y),o(new Ri([[2.2,24],[3.6,23],[6.4,16],[8.4,8],[9,2],[8.4,0]].map(v=>new Dt(...v)),40),_,g.x,g.z,g.y));let R=Vn(i,g.x,g.z+2,g.y);return{refreshShadows:R.refresh,setCeiling(v,A,E=1){let x=g.power*(.3+.7*E);R.set(v,A,x),_.emissive.setRGB(...A.map(M=>M/255),fe),_.emissiveIntensity=v?.5+.5*E:0,u(v?s.eye("garderoba",x*g.adapt):1,Bi([{on:v,rgb:A,power:x}],.005),[n])}}}function Lo(i,[t,e,n],s=[],{fade:r=.6,base:o=.16,open:l=!1,near:a=40}={}){let c={uLampInv:{value:new Oe},uLampAt:{value:new ot(t,n,e)},uLampColor:{value:new oe(0,0,0)}},h=p=>Number(p).toFixed(2),u=s.map(([p,d,y,m,g])=>`shade *= lampGap(vLampP, vec4(${h(p)}, ${h(d)}, ${h(y)}, ${h(m)}), ${h(g)});`).join(`
`);return{patch:p=>{let d=p.onBeforeCompile,y=p.customProgramCacheKey();p.onBeforeCompile=(m,g)=>{d.call(p,m,g),i.updateWorldMatrix(!0,!1),c.uLampInv.value.copy(i.matrixWorld).invert(),Object.assign(m.uniforms,c),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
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
          }`)},p.customProgramCacheKey=()=>y+"|lamp"+u+r+l+a,p.needsUpdate=!0},set(p,d,y){c.uLampColor.value.setRGB(...d.map(m=>m/255),fe).multiplyScalar(p?y:0)}}}function k0({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,box:r,cyl:o,paintWalls:l,materials:a,isLamp:c}=Wn({root:i,mat:t,wallHeight:e,room:"spizarnia"}),h=s(9409947,{roughness:.45,metalness:.35}),u=s(13216636,{roughness:.9}),f=s(1908257),p=[];l(Lh.walls);for(let{rect:[R,v,A,E],h:x,shelves:M,side:Q}of Lh.racks){let G=(...F)=>{r(...F).userData.stands=Q};for(let[F,z]of[[R,1],[A,-1]])for(let[C,P]of[[v,1],[E,-1]]){let N=(H,Y,et)=>Y>0?[H,H+et]:[H-et,H],[O,T]=N(F,z,3.5),[k,Z]=N(C,P,.35),[w,I]=N(F,z,.35),[U,W]=N(C,P,3.5);G([O,k,T,Z],1,x,h),G([w,U,I,W],1,x,h),G([O,U,T,W],.3,1,f)}for(let F=0;F<M;F++){let z=12+(x-13.2)*F/(M-1);for(let C of[v+.4,E-1.2])G([R+.4,C,A-.4,C+.8],z-4,z,h);for(let C of[R+.4,A-1.2])G([C,v+.4,C+.8,E-.4],z-4,z,h);G([R+1.3,v+1.3,A-1.3,E-1.3],z-1,z+.2,u),p.push([R,v,A,E,z])}}let{x:d,y,power:m}=Lh.lamp,g=Lo(i,[d,y,e-6],p);for(let R of[...a(),n])g.patch(R);let _=new le({color:16052974,roughness:.4,emissive:0});return c(o(5.5,5.5,1.6,_,d,e-2,y),o(4,4,.6,_,d,e-2.5,y)),{setCeiling(R,v,A=1){g.set(R,v,m*(.3+.7*A)),_.emissive.setRGB(...v.map(E=>E/255),fe),_.emissiveIntensity=R?1:0}}}var Bh=0,cb=1,hb=new ot,H0=new La,kf=new qn,G0=new ot,Fh=new Gs,zh=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new kh,this.unassigned=new kh,this.vertices=[]}setFromPoints(t){if(t.length>=4){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.vertices.push(new Hf(t[e]));this._compute()}return this}setFromObject(t){let e=[];return t.updateMatrixWorld(!0),t.traverse(function(n){let s=n.geometry;if(s!==void 0){let r=s.attributes.position;if(r!==void 0)for(let o=0,l=r.count;o<l;o++){let a=new ot;a.fromBufferAttribute(r,o).applyMatrix4(n.matrixWorld),e.push(a)}}}),this.setFromPoints(e)}containsPoint(t){let e=this.faces;for(let n=0,s=e.length;n<s;n++)if(e[n].distanceToPoint(t)>this.tolerance)return!1;return!0}intersectRay(t,e){let n=this.faces,s=-1/0,r=1/0;for(let o=0,l=n.length;o<l;o++){let a=n[o],c=a.distanceToPoint(t.origin),h=a.normal.dot(t.direction);if(c>0&&h>=0)return null;let u=h!==0?-c/h:0;if(!(u<=0)&&(h>0?r=Math.min(u,r):s=Math.max(u,s),s>r))return null}return s!==-1/0?t.at(s,e):t.at(r,e),e}intersectsRay(t){return this.intersectRay(t,hb)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(t,e){return t.face=e,e.outside===null?this.assigned.append(t):this.assigned.insertBefore(e.outside,t),e.outside=t,this}_removeVertexFromFace(t,e){return t===e.outside&&(t.next!==null&&t.next.face===e?e.outside=t.next:e.outside=null),this.assigned.remove(t),this}_removeAllVerticesFromFace(t){if(t.outside!==null){let e=t.outside,n=t.outside;for(;n.next!==null&&n.next.face===t;)n=n.next;return this.assigned.removeSubList(e,n),e.prev=n.next=null,t.outside=null,e}}_deleteFaceVertices(t,e){let n=this._removeAllVerticesFromFace(t);if(n!==void 0)if(e===void 0)this.unassigned.appendChain(n);else{let s=n;do{let r=s.next;e.distanceToPoint(s.point)>this.tolerance?this._addVertexToFace(s,e):this.unassigned.append(s),s=r}while(s!==null)}return this}_resolveUnassignedPoints(t){if(this.unassigned.isEmpty()===!1){let e=this.unassigned.first();do{let n=e.next,s=this.tolerance,r=null;for(let o=0;o<t.length;o++){let l=t[o];if(l.mark===Bh){let a=l.distanceToPoint(e.point);if(a>s&&(s=a,r=l),s>1e3*this.tolerance)break}}r!==null&&this._addVertexToFace(e,r),e=n}while(e!==null)}return this}_computeExtremes(){let t=new ot,e=new ot,n=[],s=[];for(let r=0;r<3;r++)n[r]=s[r]=this.vertices[0];t.copy(this.vertices[0].point),e.copy(this.vertices[0].point);for(let r=0,o=this.vertices.length;r<o;r++){let l=this.vertices[r],a=l.point;for(let c=0;c<3;c++)a.getComponent(c)<t.getComponent(c)&&(t.setComponent(c,a.getComponent(c)),n[c]=l);for(let c=0;c<3;c++)a.getComponent(c)>e.getComponent(c)&&(e.setComponent(c,a.getComponent(c)),s[c]=l)}return this.tolerance=3*Number.EPSILON*(Math.max(Math.abs(t.x),Math.abs(e.x))+Math.max(Math.abs(t.y),Math.abs(e.y))+Math.max(Math.abs(t.z),Math.abs(e.z))),{min:n,max:s}}_computeInitialHull(){let t=this.vertices,e=this._computeExtremes(),n=e.min,s=e.max,r=0,o=0;for(let f=0;f<3;f++){let p=s[f].point.getComponent(f)-n[f].point.getComponent(f);p>r&&(r=p,o=f)}let l=n[o],a=s[o],c,h;r=0,H0.set(l.point,a.point);for(let f=0,p=this.vertices.length;f<p;f++){let d=t[f];if(d!==l&&d!==a){H0.closestPointToPoint(d.point,!0,G0);let y=G0.distanceToSquared(d.point);y>r&&(r=y,c=d)}}r=-1,kf.setFromCoplanarPoints(l.point,a.point,c.point);for(let f=0,p=this.vertices.length;f<p;f++){let d=t[f];if(d!==l&&d!==a&&d!==c){let y=Math.abs(kf.distanceToPoint(d.point));y>r&&(r=y,h=d)}}let u=[];if(kf.distanceToPoint(h.point)<0){u.push(Ji.create(l,a,c),Ji.create(h,a,l),Ji.create(h,c,a),Ji.create(h,l,c));for(let f=0;f<3;f++){let p=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge(p)),u[f+1].getEdge(1).setTwin(u[p+1].getEdge(0))}}else{u.push(Ji.create(l,c,a),Ji.create(h,l,a),Ji.create(h,a,c),Ji.create(h,c,l));for(let f=0;f<3;f++){let p=(f+1)%3;u[f+1].getEdge(2).setTwin(u[0].getEdge((3-f)%3)),u[f+1].getEdge(0).setTwin(u[p+1].getEdge(1))}}for(let f=0;f<4;f++)this.faces.push(u[f]);for(let f=0,p=t.length;f<p;f++){let d=t[f];if(d!==l&&d!==a&&d!==c&&d!==h){r=this.tolerance;let y=null;for(let m=0;m<4;m++){let g=this.faces[m].distanceToPoint(d.point);g>r&&(r=g,y=this.faces[m])}y!==null&&this._addVertexToFace(d,y)}}return this}_reindexFaces(){let t=[];for(let e=0;e<this.faces.length;e++){let n=this.faces[e];n.mark===Bh&&t.push(n)}return this.faces=t,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let t,e=0,n=this.assigned.first().face,s=n.outside;do{let r=n.distanceToPoint(s.point);r>e&&(e=r,t=s),s=s.next}while(s!==null&&s.face===n);return t}}_computeHorizon(t,e,n,s){this._deleteFaceVertices(n),n.mark=cb;let r;e===null?r=e=n.getEdge(0):r=e.next;do{let o=r.twin,l=o.face;l.mark===Bh&&(l.distanceToPoint(t)>this.tolerance?this._computeHorizon(t,o,l,s):s.push(r)),r=r.next}while(r!==e);return this}_addAdjoiningFace(t,e){let n=Ji.create(t,e.tail(),e.head());return this.faces.push(n),n.getEdge(-1).setTwin(e.twin),n.getEdge(0)}_addNewFaces(t,e){this.newFaces=[];let n=null,s=null;for(let r=0;r<e.length;r++){let o=e[r],l=this._addAdjoiningFace(t,o);n===null?n=l:l.next.setTwin(s),this.newFaces.push(l.face),s=l}return n.next.setTwin(s),this}_addVertexToHull(t){let e=[];return this.unassigned.clear(),this._removeVertexFromFace(t,t.face),this._computeHorizon(t.point,null,t.face,e),this._addNewFaces(t,e),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let t;for(this._computeInitialHull();(t=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(t);return this._reindexFaces(),this._cleanup(),this}},Ji=class i{constructor(){this.normal=new ot,this.midpoint=new ot,this.area=0,this.constant=0,this.outside=null,this.mark=Bh,this.edge=null}static create(t,e,n){let s=new i,r=new Ka(t,s),o=new Ka(e,s),l=new Ka(n,s);return r.next=l.prev=o,o.next=r.prev=l,l.next=o.prev=r,s.edge=r,s.compute()}getEdge(t){let e=this.edge;for(;t>0;)e=e.next,t--;for(;t<0;)e=e.prev,t++;return e}compute(){let t=this.edge.tail(),e=this.edge.head(),n=this.edge.next.head();return Fh.set(t.point,e.point,n.point),Fh.getNormal(this.normal),Fh.getMidpoint(this.midpoint),this.area=Fh.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(t){return this.normal.dot(t)-this.constant}},Ka=class{constructor(t,e){this.vertex=t,this.prev=null,this.next=null,this.twin=null,this.face=e}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceTo(t.point):-1}lengthSquared(){let t=this.head(),e=this.tail();return e!==null?e.point.distanceToSquared(t.point):-1}setTwin(t){return this.twin=t,t.twin=this,this}},Hf=class{constructor(t){this.point=t,this.prev=null,this.next=null,this.face=null}},kh=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(t,e){return e.prev=t.prev,e.next=t,e.prev===null?this.head=e:e.prev.next=e,t.prev=e,this}insertAfter(t,e){return e.prev=t,e.next=t.next,e.next===null?this.tail=e:e.next.prev=e,t.next=e,this}append(t){return this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail,t.next=null,this.tail=t,this}appendChain(t){for(this.head===null?this.head=t:this.tail.next=t,t.prev=this.tail;t.next!==null;)t=t.next;return this.tail=t,this}remove(t){return t.prev===null?this.head=t.next:t.prev.next=t.next,t.next===null?this.tail=t.prev:t.next.prev=t.prev,this}removeSubList(t,e){return t.prev===null?this.head=e.next:t.prev.next=e.next,e.next===null?this.tail=t.prev:e.next.prev=t.prev,this}isEmpty(){return this.head===null}};var Hh=class extends Be{constructor(t=[]){super();let e=[],n=[],r=new zh().setFromPoints(t).faces;for(let o=0;o<r.length;o++){let l=r[o],a=l.edge;do{let c=a.head().point;e.push(c.x,c.y,c.z),n.push(l.normal.x,l.normal.y,l.normal.z),a=a.next}while(a!==l.edge)}this.setAttribute("position",new he(e,3)),this.setAttribute("normal",new he(n,3))}};function V0({add:i,mat:t,group:e,x:n,rows:[s,r],from:o}){let l=t(11844030,{roughness:.24,metalness:.5}),a=t(8685966,{roughness:.38,metalness:.45}),c=t(3882304,{roughness:.42,metalness:.35}),h=t(1776670,{roughness:.75}),u=t(10231579,{roughness:.5}),f=t(1454172,{roughness:.45}),p=t(12866586,{roughness:.5}),d=t(10121538,{roughness:.65}),y=t(7031352,{roughness:.8}),m=o,g=s,_=(w,I,U,W=0,H=[],Y=.1)=>{let et=new ye(w.map(at=>new Dt(...at)));for(let[at,gt,pt,yt=24]of H)et.holes.push(new xn(Array.from({length:yt},(ut,X)=>new Dt(at+pt*Math.cos(X/yt*Math.PI*2),gt+pt*Math.sin(X/yt*Math.PI*2)))));return i(new De(et,{depth:Math.max(I-2*Y,.02),bevelEnabled:Y>0,bevelSize:Y,bevelThickness:Y,bevelOffset:-Y,bevelSegments:2}).rotateY(Math.PI/2),U,n+W+Y,g,m,e)},R=(w,I,U,W,H,Y=20)=>i(new Ri(w.map(et=>new Dt(...et)),Y),I,n+H,g+W,m-U,e),v=(w,I,U,W,H,Y,et=18)=>i(new _e(U,U,W,et).rotateZ(Math.PI/2),H,n+Y+W/2,g+I,m-w,e),A=(w,I,U,W,H=.75)=>{let Y=new In(w.map(([B,V])=>new ot(n+W,g+V,m-B))),et=22,at=14,gt=new Sn(Y,et,1,at),pt=gt.attributes.position,yt=gt.attributes.normal,ut=new ot;for(let B=0;B<=et;B++){Y.getPointAt(B/et,ut);let V=B/et*(I.length-1),it=Math.min(Math.floor(V),I.length-2),j=I[it]+(I[it+1]-I[it])*(V-it);for(let J=0;J<=at;J++){let ct=B*(at+1)+J;pt.setXYZ(ct,ut.x+yt.getX(ct)*j*H,ut.y+yt.getY(ct)*j,ut.z+yt.getZ(ct)*j)}}gt.computeVertexNormals(),i(gt,U,0,0,0,e);let X=Y.getPointAt(1),q=i(new ve(I.at(-1),14,10),U,X.x,X.y,X.z,e);q.scale.x=H},E=(w,I)=>w.map(([U,W])=>[U*Math.cos(I)-W*Math.sin(I),U*Math.sin(I)+W*Math.cos(I)]),x=w=>{let I=w*.098,U=I*.47,W=I*.4,H=[];for(let et=0;et<=26;et++){let at=Math.PI*(.67+1.66*et/26);H.push([I*Math.cos(at),I*Math.sin(at)*1.05])}_(E([...H,[U,I*.1],[U*.55,-I*.28],[-U*.55,-I*.28],[-U,I*.1]],.26),.62,l);let Y=-w+I*1.9;_([[-W*1.7,-I*.75],[-W*1.05,-I*1.7],[-W*.85,Y+I*1.3],[-W*1.2,Y+I*.55],[W*1.2,Y+I*.55],[W*.85,Y+I*1.3],[W*1.05,-I*1.7],[W*1.7,-I*.75]],.46,l,.08),_([[-W*.5,-I*2.2],[-W*.42,Y+I*1.7],[W*.42,Y+I*1.7],[W*.5,-I*2.2]],.04,a,.54,[],0),_(Array.from({length:30},(et,at)=>[I*.84*Math.cos(at/15*Math.PI),Y+I*.84*Math.sin(at/15*Math.PI)]),.78,l,0,[[0,Y,I*.52,12]])},M=[[0,10.4],[.75,10.3],[1.2,9.7],[1.35,8.4],[1.3,6.6],[1.08,5],[1.22,3.4],[1.3,2.4],[.95,1.4],[.62,.5],[.5,0],[0,0]],Q=(w,I,U,W=1)=>{R(M.map(([H,Y])=>[H*W,Y*W]),I,0,0,U),R([[1.33,8.7],[1.42,8.2],[1.37,6.7],[1.15,5.1],[1.1,5]].map(([H,Y])=>[H*W,Y*W]),h,0,0,U),R([[0,.2],[.32*W,.2],[.3*W,-w+1.6],[.12,-w],[0,-w]],l,0,0,U,12)},b=(w,I)=>{let U=[[0,-w],[0,-.9],[-.25,-.25],[-.9,0],[-w*.36,0]];A(U.map(([W,H])=>[W,H+1]),[I,I],c,I+.02,1)},L=({J:w,w:I,L:U,main:W,lean:H=0,spread:Y=2.2})=>{for(let et of[-1,1])_(E([[.05,.3],[.05,w],[I*.32,w],[I*.62,w*.62],[I,w*.2],[I*1.12,-.5],[.85,-2.2],[.1,-2.3]],H).map(([at,gt])=>[at*et,gt]).map(at=>et<0&&H?E([at],2*H)[0]:at),1,a,et>0?0:.03,[],.16),A([[et*.75,-1.6],[et*1.15,-3.2],[et*1.7,-4.8]],[.62,.5,.52],a,.55),A([[et*1.45,-4],[et*Y,-7],[et*(Y+.15),-U*.62],[et*(Y-.35),-U]],[.72,.86,.9,.82,.74],h,.62),A([[et*(Y+.12),-6.6],[et*(Y+.3),-U*.62],[et*(Y-.05),-U+1.2]],[.5,.72,.6],W,.72,.95);v(0,-.8,1.05,.25,a,.95),v(0,-.8,.55,.2,c,1.15)},G=w=>{_([[-1.9,2.4],[-2.3,1.4],[-2.2,-3.6],[-1.2,-4.6],[1.2,-4.6],[2.2,-3.6],[2.3,1.4],[1.9,2.4]],1.5,c,0,[],.25),_([[-1.2,1.5],[-1.2,-.3],[1.2,-.3],[1.2,1.5]],.12,a,1.45,[],0),v(-.9,-2.6,.55,.2,l,1.5),v(.9,-2.6,.55,.2,l,1.5);for(let I of[-1,1])A([[I*1.3,-4],[I*2.1,-7.4]],[.8,.75],c,.75),A([[I*1.95,-6.6],[I*2.7,-10.5],[I*2.6,-15],[I*2.2,-18.5]],[.95,1.08,1,1.05],w,.8)},F=()=>{_([[-5.4,1],[-4.2,1.2],[-2,.9],[-1.5,1.35],[1.5,1.35],[2.1,.75],[3.2,.85],[3.2,-.85],[2.1,-.75],[1.5,-1.35],[-1.5,-1.35],[-2.2,-.3],[-4,.1],[-5.6,.7]],2.2,c,0,[],.3),i(new _e(1.35,1.35,1.6,24).rotateX(Math.PI/2),a,n+1.1,g,m-3.7,e),A([[0,-1],[0,-7],[0,-15],[0,-21]],[.85,.72,.95,1.05],d,1.1,.8),A([[0,-11.5],[0,-17],[0,-23.5]],[.98,1.12,1.2],h,1.1,.82)},z=()=>{_(E([[-1,2.6],[-2.4,1.6],[-2.5,-.6],[-1.2,-2.4],[1.1,-2.6],[2.3,-1],[2.3,.3],[.9,.3],[.9,.7],[-.7,.7],[-.7,2.5]],.2),1.2,l,0,[],.16),_(E([[1,.9],[2.3,.9],[2,2.3],[1,2.4]],.2),.9,l,.12),i(new _e(.55,.55,1.1,16).rotateX(Math.PI/2),c,n+.9,g-.75,m-.95,e),_([[-1.1,-1.8],[-.85,-5],[-1.15,-18],[-.8,-19.6],[.8,-19.6],[1.15,-18],[.85,-5],[1.1,-1.8]],.75,l,.15,[[0,-18,.55]],.14),_([[-.45,-5.5],[-.6,-16],[.6,-16],[.45,-5.5]],.04,a,.9,[],0)},C=(w,I,U,W,H,Y)=>Array.from({length:H*2+1},(et,at)=>[w+(U-w)*at/(2*H)-(at%2?Y:0),I+(W-I)*at/(2*H)]),P=()=>{_([...C(-3.6,2,-4.4,-20,34,.32),[3.4,-20.4],[-1.6,2]],.12,a,.5,[],0),_([[-4.8,-18.6],[-1,-17.8],[3.9,-18.8],[4.4,-21],[3.6,-25.5],[3.9,-28.6],[2.6,-29.6],[.6,-28.8],[-2.6,-29.4],[-4.8,-28],[-5.2,-23]],1.7,h,0,[[-.7,-24.4,2.1]],.3),_([[-4.2,-19.4],[-1,-18.7],[3.3,-19.5],[3.6,-21],[1.8,-21.4],[-.7,-21],[-3.2,-22],[-4.4,-22.6]],.14,p,1.68,[],.05);for(let[I,U]of[[-2.7,-20.4],[2.4,-20.3]])v(I,U,.42,.15,l,1.8)},N=()=>{_([...C(-.9,1.5,-1.5,-14,24,.28),[1,-14],[-.2,1.5]],.14,a,.4,[],0),A([[0,-13.2],[.1,-17],[.5,-21],[1.2,-23.4]],[1.1,1.25,1.1,1.25],p,.9),A([[.02,-14.8],[.12,-17.5],[.4,-20.4]],[1.2,1.36,1.16],h,.95)},O=(w,I,U)=>{_([[-I,2],[-I,-w],[-.3,-w-1],[.3,-w-1],[I,-w],[I,2]],.45,U,0,[],.05);let W=g;g-=w+11.2,R(M.map(([H,Y])=>[H*.92,10.4-Y]),h,0,0,1.2),R([[1,.2],[1.22,1],[1.3,2.2]].map(([H,Y])=>[H*.95,Y]),u,0,0,1.2),g=W},T=(w,I,U)=>{R([[0,2],[I,2],[I,-2.5],[I*.72,-2.8],[I*.72,-w+I],[0,-w]],U,0,0,I,14);for(let W of[0,Math.PI]){let H=new In(Array.from({length:60},(Y,et)=>{let at=W+et*.55*(w/16);return new ot(n+I+Math.cos(at)*I*.72,g-2.6-(w-3)*et/59,m+Math.sin(at)*I*.72)}));i(new Sn(H,120,I*.3,6),U,0,0,0,e)}};m=o-10,g=s,i(new Re(3.4,1,17.5),h,n+1.7,g+.4,m,e),i(new Re(.5,4,17.5),h,n+.25,g-.6,m,e),i(new Re(.35,1.8,17.5),f,n+3.4,g+.2,m,e);let k=m;[15,13,12,10,9,8,7].forEach((w,I)=>{m=k+7.3-I*2.43,g=s+.9,Q(w,f,1.8,.84)}),g=s,m=o-25;for(let w=0;w<9;w++){let I=22-w*1.35;g=s+1.2,x(I),m-=5.9-w*.28}g=s,m-=6.5,G(f),m-=10;for(let w=0;w<8;w++)b(13.5-w*1.15,.42-w*.034),m-=3.7-w*.12;m-=3.2,T(21,.6,y),m-=3,T(18,.5,c),m-=2.7,T(15,.42,a),m-=2.4,T(12.5,.35,a),m-=2.1,T(10,.28,a),m-=5,g=s+1.5,Q(12,u,1.4,.95),m-=4.4,Q(10,u,1.4,.95),g=r,m=o-7,L({J:4.2,w:1.7,L:19,main:u,lean:.35,spread:2}),m-=12,G(p),m-=12,L({J:2.3,w:1.7,L:14.5,main:u}),m-=10,L({J:5,w:1,L:14,main:f,spread:1.9}),m-=15,F(),m-=12,z(),m-=10.5,N(),m-=12,P(),m-=10.5,_([[-1.4,2.4],[1.4,2.4],[1.4,-27],[-1.4,-27]],.12,a,0,[[0,-25.7,.45]],0);for(let w=0;w<28;w++)i(new Re(.02,.07,w%5?.6:1.1),c,n+.14,r+1.6-w,m+1.35-(w%5?.3:.55),e).castShadow=!1;m-=8,O(13,1.05,c),m-=4.6,O(11.5,.8,c),m-=4.3,O(10,.55,c);let Z=new Map;for(let w of[...e.children]){w.updateMatrix();let I=w.geometry.index?w.geometry.toNonIndexed():w.geometry.clone();I.clearGroups(),I.applyMatrix4(w.matrix),Z.has(w.material)||Z.set(w.material,[]),Z.get(w.material).push(I),w.geometry.dispose(),e.remove(w)}for(let[w,I]of Z)i(zi(I),w,0,0,0,e)}function W0({root:i,mat:t,wallHeight:e,floor:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,onWall:h,paintWalls:u,materials:f,isLamp:p}=Wn({root:i,mat:t,wallHeight:e,room:"kotlownia"}),d=s(13833490,{roughness:.4}),y=s(4146250,{roughness:.55}),m=s(1513498,{roughness:.6}),g=s(11843772,{roughness:.35,metalness:.4}),_=s(11569738,{roughness:.35,metalness:.4}),R=s(15657956,{roughness:.5}),v=(C,P,N,O,T=0)=>o(new Ri(C.map(k=>new Dt(...k)),48),P,N,T,O),A=(C,P,N,O,T,k)=>{let Z=N*.55,w=[];for(let I=0;I<=10;I++)w.push([N*Math.sin(I*Math.PI/20),O+Z-Z*Math.cos(I*Math.PI/20)]);for(let I=10;I>=0;I--)w.push([N*Math.sin(I*Math.PI/20),T-Z+Z*Math.cos(I*Math.PI/20)]);v(w,k,C,P)};u(ln.walls);{let C=h(1,nr[1]),P=e-.5;l(nr,0,P,s(ln.walls[0].color,{roughness:.95}),0,C),l(nr,P,e,s(4014924,{roughness:.9}),0,C)}{let C=h(1,nr[1]),P=nr[3]+.4,N=s(14276045,{roughness:.6});{let{x:[O,T],z:[k,Z]}=ln.soot;l([O,P,T,P+.8],k,Z,N,0,C),l([O+1.3,P+.8,T-1.3,P+1],k+1.3,Z-1.3,s(9275778,{roughness:.8}),0,C),l([O+1.6,P+.8,T-1.6,P+1.4],k+1.6,Z-1.6,N,0,C),l([T-4,P+1.4,T-2.8,P+1.8],(k+Z)/2-1.5,(k+Z)/2+1.5,g,0,C)}{let{x:[O,T],z:[k,Z]}=ln.grille,w=17,I=(Z-k-5)/w;l([O,P,T,P+.3],k,Z,s(3486511,{roughness:.9}),0,C);for(let U of[[O,O+2.5,k,Z],[T-2.5,T,k,Z],[O,T,k,k+2.5],[O,T,Z-2.5,Z]])l([U[0],P+.2,U[1],P+1.2],U[2],U[3],R,0,C);for(let U=0;U<w;U++)l([O+2.5,P+.3,T-2.5,P+.9],k+2.7+U*I,k+2.7+U*I+.75,R,0,C)}}{let{x:C,back:P,w:N,body:O,deep:T,doors:k,top:Z,belly:w,h:I,split:U,slit:W,burner:H}=ln.boiler,Y=C+N/2,et=N/2,at=O/2,gt=(Yt,$t)=>o(new Hh(Yt.flatMap(([ne,D,S])=>[new ot(Y+ne,S,P+D),new ot(Y-ne,S,P+D)])),$t),pt=(Yt,$t,ne,D,S)=>l([Y-Yt,P+$t[0],Y+Yt,P+$t[1]],ne,D,S);for(let Yt of[-at+6,at-6])for(let $t of[7,T-7]){let ne=Y+Yt,D=P+$t;a(.7,.7,5,g,ne,1,D),a(1.6,2.9,1.8,m,ne,.3,D)}pt(at-2,[2,T-2],4.8,8.8,m),pt(at,[0,T],8.8,U,d);for(let[Yt,$t]of[[10.5,41.5],[45.5,77]]){pt(28,[T,T+.6],Yt-.7,$t+.7,m),gt([[27,T,Yt],[27,T,$t],[27,k-2.4,Yt],[27,k-2.4,$t],[24.4,k,Yt+2.6],[24.4,k,$t-2.6]],y);let ne=Y-23.4,D=P+k,S=(Yt+$t)/2;l([ne-.9,D,ne+.9,D+2.6],S+2.5,S+4.7,m),l([ne-1.1,D+1.6,ne+1.1,D+3.2],S-8,S+4.7,m,.7)}gt([[et,0,W],[et,Z,W],[et,0,U+.1],[at,T,U+.1],[et,Z,U+6],[26.5,w,U+7]],d),pt(et-1,[.5,Z-2.5],W,W+2,m),pt(et,[0,Z],W+2,I-1.4,d),pt(et-.8,[.8,Z-.8],I-1.4,I,y);for(let Yt of[-8,8])l([Y+Yt-.7,P+32,Y+Yt+.7,P+33.4],I,I+3.6,m);l([Y-8.7,P+31.7,Y+8.7,P+33.7],I+3,I+4.5,m,.6);{let Yt=C+N;l([Yt,P+8,Yt+.8,P+49],87,93.5,m);for(let $t=0;$t<5;$t++)l([Yt+.8,P+12+$t*7.4,Yt+1.6,P+15.5+$t*7.4],88.8,91.6,y)}let yt=W-U-7,ut=Yt=>P+w-(w-Z)*(Yt-U-7)/yt,X=new Me;X.position.set(Y,124,ut(124)),X.rotation.x=-Math.atan2(w-Z,yt),X.userData.tap=["surface","kotlownia"],i.add(X),o(new Re(21,13,1.4),m,0,0,.4,X);let q=Ve(180,100,(Yt,$t,ne)=>{Yt.fillStyle="#0d1116",Yt.fillRect(0,0,$t,ne),Yt.fillStyle="#d8dde2",Yt.fillRect(66,34,48,20),Yt.fillStyle="#e0563a",Yt.fillRect(22,28,26,34),Yt.fillStyle="#58626d";for(let D=0;D<4;D++)Yt.fillRect(20+D*38,76,26,10)});o(new ke(14.5,8.4),r(q,{roughness:.25}),1.6,0,1.2,X).castShadow=!1;let B=k+H,[V,it,j,J,ct]=[16.5,10,10,27.5,38];gt([[V,k,j],[V,k,ct-7.5],[it,k,ct],[V,B-4,j],[V-4,B,j],[V,B-4,J],[V-4,B,J],[V,B-13,ct-7.5],[it,B-13,ct]],d);let _t=new ye;_t.moveTo(-6.5,0),_t.lineTo(6.5,0),_t.lineTo(6.5,8.5),_t.absarc(0,8.5,6.5,0,Math.PI),_t.lineTo(-6.5,0),o(new De(_t,{depth:.5,bevelEnabled:!1,curveSegments:16}),y,Y,j+.8,P+B),o(new _e(2.2,2.2,.4,20).rotateX(Math.PI/2),m,Y,j+9.3,P+B+.6),l([Y-7.5,P+k+1,Y+7.5,P+k+27],ct-.2,ct+.5,y);let dt=P+80,K=ut(U+10);l([Y-5,dt-5,Y+5,dt+5],ct+.5,ct+1.4,m),a(4,4,5,m,Y,ct+1.4,dt),o(new _e(4.6,4.6,.5,28).rotateX(Math.PI/2),m,Y,U+12.5,ut(U+12.5));let Vt=new In([[Y,U+13,K-3],[Y,U+12,K+2],[Y,U+7,dt-.5],[Y,U-2,dt+1.5],[Y,62,dt+1],[Y,ct+5,dt]].map(Yt=>new ot(...Yt))),Ot=new Sn(Vt,170,3.3,18),zt=Ot.attributes.position,Nt=Ot.attributes.normal;for(let Yt=0;Yt<zt.count;Yt++){let $t=.42*Math.sin(Math.floor(Yt/19)*1.05);zt.setXYZ(Yt,zt.getX(Yt)+Nt.getX(Yt)*$t,zt.getY(Yt)+Nt.getY(Yt)*$t,zt.getZ(Yt)+Nt.getZ(Yt)*$t)}Ot.computeVertexNormals(),o(Ot,s(13086066,{roughness:.45})),c([Y,ln.flue.z,P],[Y,ln.flue.z,ln.flue.y-1],7.5,y),c([Y-7,ln.flue.z,ln.flue.y],[ln.flue.to,ln.flue.z,ln.flue.y],7.5,y),o(new ve(7.6,20,14),y,Y,ln.flue.z,ln.flue.y)}{let{y:C,copper:P,white:N,from:O,split:T,meter:k,end:Z}=ln.water,w=861.5,I=s(9065776,{roughness:.4,metalness:.35}),U=s(15328467,{roughness:.5}),W=s(1920926,{roughness:.45}),H=s(12067612,{roughness:.5}),Y=(at,gt,pt,yt,ut=P,X=C)=>o(new _e(gt,gt,pt,6).rotateZ(Math.PI/2),yt,at,ut,X),et=C-2;c([O,P,w],[O,P,C],1.9,_),o(new ve(2.3,16,12),_,O,P,C),Y(O-4,2.6,4,_),c([O,P,C],[T,P,C],1.75,I),c([O+1,N,w],[O+1,N,et],1.5,g),o(new ve(1.9,16,12),g,O+1,N,et),Y(O-2,2.1,3.5,g,N,et),c([O,N,et],[T+3,N,et],1.6,U),Y(T+1,2.3,4,g,N,et),Y(T-3,1.9,5,g,N,et),c([T-3,N,et],[T-3,N-3,et-2.5],.5,W),l([T-6,et-4,T-1.5,et-2.4],N-3.8,N-2.8,W),c([T-5,N,et],[T-9,N,et],1.3,U),c([T-9,N,et],[T-9,P,C],1.8,_);for(let[at,gt,pt]of[[T-1,2.7,4],[T-9,2.6,5],[T-14,2.3,4],[T-19,2.8,6],[T-24.5,2.4,4]])Y(at,gt,pt,_);c([T,P,C],[Z,P,C],1.6,_);{let at=T-4.5;a(1.7,1.7,6,g,at,P,C),a(2.4,2.4,4,g,at,P+5,C),a(1.9,2.1,4,s(9405028),at,P+9,C),c([at,P+4,C],[at+5,P+8,C-3],.7,g);let gt=new Me;gt.position.set(at+6,P+10,C-3.6),gt.rotation.x=.25,gt.userData.tap=["surface","kotlownia"],i.add(gt),o(new _e(3.3,3.3,2.2,28).rotateX(Math.PI/2),m,0,0,0,gt);let pt=Ve(128,128,(yt,ut)=>{yt.fillStyle="#f4f2ec",yt.fillRect(0,0,ut,ut),yt.strokeStyle="#222",yt.lineWidth=3;for(let X=0;X<=10;X++){let q=Math.PI*(.75+.15*X),B=Math.cos(q),V=Math.sin(q);yt.beginPath(),yt.moveTo(64+B*42,64+V*42),yt.lineTo(64+B*54,64+V*54),yt.stroke()}yt.strokeStyle="#c3281f",yt.lineWidth=5,yt.beginPath(),yt.moveTo(64,64),yt.lineTo(38,40),yt.stroke()});o(new Ti(2.9,28).rotateY(Math.PI),r(pt,{roughness:.4}),0,0,-1.15,gt).castShadow=!1}{let at=k+13;Y(at,2.7,6,_),a(.8,.8,3,_,at,P+2,C),l([at-9,C-1,at+1,C+1],P+4.4,P+5.2,H,.35)}for(let at of[k-9.5,k+7.5])l([at-.3,C-2.6,at+.3,w],P-2.6,P+2.6,W),Y(at+1.8,2.5,2.6,_);l([k-9.8,w-.5,k+7.8,w],P-2.6,P+2.6,W),a(3.6,3.2,6,_,k-1,P-3,C),a(4.1,4.1,2.2,W,k-1,P+3,C),a(3.9,3.9,1.4,m,k-1,P+5.2,C),o(new _e(3.9,3.9,.7,28),m,k-1,P+6.9,C),l([k-3.2,C-1,k+1.2,C+1],P+7.2,P+7.35,R),Y(Z+7,2.6,5,_),o(new ve(2,16,12),_,Z,P,C),c([Z,P,C],[Z,.3,C],1.6,U),Y(Z+3,2.2,3,_)}{let{x:C,y:P,r:N,h:O}=ln.tank,T=s(7172470,{roughness:.6}),k=s(11118238,{roughness:.6});a(N-2,N-2,4,m,C,.3,P),o(new _e(N,N,O-9,64),T,C,2+(O-9)/2,P),v([[N+.6,O-8],[N+.6,O-2.5],[N-.5,O-.6],[N-3,O],[0,O]],k,C,P),v([[N-.5,O-8],[N+.6,O-8]],k,C,P)}{let{x:C,y:P,r:N,z:[O,T]}=ln.blue,k=s(2058917,{roughness:.3}),Z=h(0,361.5);A(C,P,N,O,T,k),a(N+.25,N+.25,1.4,g,C,(O+T)/2-.7,P),a(1.6,2,2.4,m,C,T,P),l([361.9,P-3,C-N+.6,P+3],(O+T)/2-4,(O+T)/2+4,m,0,Z),a(1.3,1.3,O-118,_,C,118,P),a(2.2,2.2,4,_,C,O-13,P),l([C+2,P-.8,C+7,P+.8],O-12,O-10.6,s(12067612)),a(1,1,118,g,C,.3,P)}{let{x:C,y:P,r:N,h:O}=ln.grey,T=s(12895944,{roughness:.35});for(let k=0;k<3;k++){let Z=k*2.094+.5;l([C+Math.cos(Z)*(N-4)-1.2,P+Math.sin(Z)*(N-4)-1.2,C+Math.cos(Z)*(N-4)+1.2,P+Math.sin(Z)*(N-4)+1.2],.3,14,T)}A(C,P,N,5,O,T),a(N+.3,N+.3,1.2,T,C,5+(O-5)*.5,P),a(1.4,1.4,6,_,C,O-.5,P)}let E=[],x=s(2303015,{roughness:.65});{let{x:[C,P],y:N,h:O}=ln.racks,T=Z=>(Z.userData.stands=0,Z),k=r(Ve(512,256,(Z,w,I)=>{Z.fillStyle="#26272a",Z.fillRect(0,0,w,I),Z.strokeStyle="#131416",Z.lineWidth=5;let U=44,W=U*Math.sqrt(3);for(let H=-1;H<9;H++)for(let Y=-1;Y<5;Y++){Z.beginPath();for(let et=0;et<=6;et++)Z.lineTo(H*U*1.5+U*Math.cos(et*Math.PI/3),(Y+(H&1)/2)*W+U*Math.sin(et*Math.PI/3));Z.stroke()}}),{roughness:.65});for(let[Z,w]of N){for(let I of[C+3.2,P-3.2])for(let U of[Z+3.4,w-3.4])T(a(2.5,2.5,O-3,x,I,2,U)),T(a(2.4,3.2,4.5,x,I,.3,U));for(let I of[10,50,90,O]){T(l([C,Z+.3,P,w-.3],I-4.5,I,x,.8));let U=T(o(new ke(w-Z-2,P-C-2).rotateX(-Math.PI/2).rotateY(Math.PI/2),k,(C+P)/2,I+.1,(Z+w)/2));U.castShadow=!1,E.push([C,Z,P,w,I])}}}{let C=h(0,361.5),P=s(1842464,{roughness:.5}),N=s(987154,{roughness:.5});for(let[O,T,k]of ln.strips){let Z=T;for(let w of k){l([361.9,Z-w+.2,363,Z-.2],O-1.3,O+1.3,N,0,C),l([363,Z-w+2.6,363.7,Z-2.6],O-1.05,O+1.05,P,0,C);for(let I of[Z-1.5,Z-w+1.5])o(new _e(.45,.45,.3,12).rotateZ(Math.PI/2),g,363.1,O,I,C);Z-=w}}}V0({add:o,mat:s,group:h(0,361.5),x:363.75,rows:ln.strips.map(C=>C[0]),from:ln.strips[0][1]});{let{x:[C,P],y:[[N,O],[T,k]]}=ln.racks,Z=j=>(j.userData.stands=0,j),w=(j,J,ct,_t,dt=0)=>Z(l(j,J,ct,_t,dt)),I=P-1.5,U=s(8886330,{roughness:.55}),W=s(14674158,{roughness:.25,transparent:!0,opacity:.42}),H=s(2044755,{roughness:.5}),Y=s(1918006,{roughness:.55}),et=s(3422011,{roughness:.6}),at=s(9211795,{roughness:.35,metalness:.4}),gt=s(9053216,{roughness:.5}),pt=s(9278619,{roughness:.6}),yt=s(12687976,{roughness:.9}),ut=(j,J,ct,_t,dt,K,Vt=24)=>{let Ot=I-Vt,zt=(j+J)/2,Nt=ct+_t*.66,Yt=I-Vt/2;w([Ot,j,I,J],ct+.2,Nt,dt,1.2),w([Ot-.4,j-.4,I+.4,J+.4],Nt,ct+_t,K,1.4);for(let $t of[zt-(J-j)*.28,zt+(J-j)*.28])w([I,$t-2,I+1,$t+2],Nt-3.4,Nt+2.6,at,.4);for(let $t of[zt-7,zt+7])w([Yt-1,$t-1,Yt+1,$t+1],ct+_t-.3,ct+_t+3,dt);w([Yt-1.3,zt-8,Yt+1.3,zt+8],ct+_t+2.4,ct+_t+4.4,dt,.9)},X=(j,J,ct,_t,dt)=>{w([C+2.5,j,I-1,J],ct+.2,ct+_t,dt,1.1),w([C+2.3,j-.1,I-.9,J+.1],ct+_t/2-.3,ct+_t/2+.3,m);let K=(j+J)/2;w([I-1.2,K-6,I+.8,K+6],ct+_t/2-1.2,ct+_t/2+1.2,m,.6);for(let Vt of[j+5,J-5])w([I-1.2,Vt-1.6,I-.4,Vt+1.6],ct+_t/2-2,ct+_t/2+2,pt)},q=(j,J,ct,_t)=>{w([C+3,j+.6,I-.8,J-.6],ct+.2,ct+_t-2,U,1.2),w([C+2.4,j,I,J],ct+_t-2.4,ct+_t,U,.8),w([I-.9,(j+J)/2-5,I-.4,(j+J)/2+5],ct+_t*.45,ct+_t*.45+5,R)},B=(j,J,ct,_t,dt)=>{w([C+4,j+1.6,I-2.2,J-1.6],ct+.8,ct+_t*.6,dt),w([C+3,j+.6,I-1,J-.6],ct+.2,ct+_t-1.8,W,1),w([C+2.4,j,I-.4,J],ct+_t-1.8,ct+_t,H,.8)},V=(j,J,ct,_t,dt,K)=>{w([C+6,j,I-2,J],ct+.2,ct+K,m,.5);let Vt=(J-j-1.2)/_t,Ot=(K-1.4)/dt,zt=[pt,at,et,yt,pt,at];for(let Nt=0;Nt<_t;Nt++)for(let Yt=0;Yt<dt;Yt++){let $t=j+.6+Nt*Vt,ne=ct+.8+Yt*Ot;w([I-2.6,$t+.6,I-1.9,$t+Vt-.6],ne+.6,ne+Ot*.55,zt[(Nt*2+Yt)%6]),w([I-2,$t+.3,I-1.2,$t+Vt-.3],ne+.3,ne+Ot-.3,W),w([I-1.2,$t+Vt/2-1.2,I-.5,$t+Vt/2+1.2],ne+Ot*.62,ne+Ot*.62+.8,R)}},it=(j,J,ct,_t,dt,K,Vt)=>{Z(a(_t,_t,dt,K,j,ct+.2,J)),Z(a(_t*.92,_t,1.2,Vt,j,ct+dt,J))};ut(T+6,k-6,130,21,et,m),V(N+5,O-5,130,5,3,17),q(T+4,T+29,90,22),q(T+31,T+56,90,22),B(N+4,N+29,90,23,yt),B(N+31,N+56,90,23,pt),X(T+8,k-8,50,11,Y),X(T+8,k-8,61.2,11,et);for(let j=0;j<5;j++)it(I-6,N+7+j*7.6,50,3.1,17,[pt,et,gt,et,pt][j],j%2?gt:m);w([I-20,O-17,I-1,O-4],50.2,72,yt,.4),ut(T+5,k-5,10,25,m,gt,26);for(let j=0;j<3;j++)it(I-9,N+12+j*18,10,7.6,17,R,pt)}{let{x:[C,P],z:[N,O]}=ln.fuses,T=h(1,862);l([C,860.8,P,861.6],N,O,R,0,T),l([C+2,860.6,P-2,861],N+2,O-2,s(9275778,{roughness:.8}),0,T),l([C+2.3,860,P-2.3,861],N+2.3,O-2.3,R,0,T),l([P-5,859.7,P-3.6,860.1],(N+O)/2-2.2,(N+O)/2+2.2,s(13618114,{roughness:.5}),0,T)}{let{rect:[C,P,N,O],z:T,colors:k}=ln.bins,Z=k.length,w=(O-P)/Z;for(let I of[C,N]){c([I,T,P],[I,T,O],1.1,g);for(let U of[P,O])c([I,T,U],[I===C?C-1:N,.6,U],1.1,g)}for(let I of[P,O])c([C,T,I],[N,T,I],1.1,g);k.forEach((I,U)=>{let W=P+U*w+1,H=W+w-2,Y=s(I,{roughness:.35}),et=s(new oe(I).lerp(new oe(15263968),U===2?.55:.25).getHex(),{roughness:.3,transparent:!0,opacity:.78,side:we});l([C+1,W,N-1,H],T-1.2,T+1.6,m,.8);let at=new _e(1,.86,T-5,40,12),gt=at.attributes.position;for(let pt=0;pt<gt.count;pt++){let yt=Math.atan2(gt.getZ(pt),gt.getX(pt)),ut=Math.hypot(gt.getX(pt),gt.getZ(pt)),X=V=>Math.sign(V)*Math.abs(V)**.55,q=.5-gt.getY(pt)/(T-5),B=1+.035*q*Math.sin(yt*9+U)+.02*q*Math.sin(yt*17);gt.setX(pt,X(Math.cos(yt))*ut*B*(N-C-6)/2),gt.setZ(pt,X(Math.sin(yt))*ut*B*(H-W-3)/2)}at.computeVertexNormals(),o(at,et,(C+N)/2,1.5+(T-5)/2,(W+H)/2),l([C-1.5,W+.5,N-1.5,H-.5],T+1.6,T+5.4,Y,1.8);for(let pt=0;pt<3;pt++)l([C+5,W+7+pt*5.5,N-8,W+8+pt*5.5],T+5.2,T+5.7,Y,.2)})}let{x:M,y:Q,rim:b,power:L}=ln.lamp,G=Lo(i,[M,Q,b+6],E);for(let C of[...f(),n])G.patch(C);let F=new le({color:15789542,roughness:.4,emissive:0,side:we});return p(v([[13.2,0],[12.9,5],[11.8,11],[9.8,17],[7,22],[4.2,25.5],[2,27],[1.2,33]],F,M,Q,b),a(6.6,.9,9,R,M,e-9.2,Q),a(.4,.4,e-9-b-32,R,M,b+32,Q)),{setCeiling(C,P,N=1){G.set(C,P,L*(.3+.7*N)),F.emissive.setRGB(...P.map(O=>O/255),fe),F.emissiveIntensity=C?.95:0}}}function X0(i,t,e){let n=t.length,s={uSoftInv:{value:new Oe},uSoftOn:{value:!1},uSoftAt:{value:t.map(({at:[r,o,l],reach:a})=>new Ke(r,l,o,a))},uSoftColor:{value:t.map(()=>new ot)}};return{patch(r){let o=r.onBeforeCompile,l=r.customProgramCacheKey();r.onBeforeCompile=(a,c)=>{o.call(r,a,c),i.updateWorldMatrix(!0,!1),s.uSoftInv.value.copy(i.matrixWorld).invert(),Object.assign(a.uniforms,s),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
            }`)},r.customProgramCacheKey=()=>l+"|soft"+n,r.needsUpdate=!0},set(r,o){o.forEach((l,a)=>s.uSoftColor.value[r+a].set(...l)),s.uSoftOn.value=s.uSoftColor.value.some(l=>l.lengthSq()>0)}}}var ub=i=>(i/=255,i<=.04045?i/12.92:((i+.055)/1.055)**2.4);function Vf(i,t,e,n,s){return Array.from({length:t},(r,o)=>{let l=e+(n-e)*(o+.5)/t,a=[0,0,0];for(let h=0;h<i.length;h++){let u=Math.exp(-((((h+.5)/i.length-l)/s)**2));for(let f=0;f<3;f++)a[f]+=u*ub(i[h][f])}let c=1/(s*Math.sqrt(Math.PI)*i.length);return a.map(h=>Math.min(1,h*c))})}var Gf=48;function Gh(i,t,{from:e=0,to:n=1,spread:s=.09,tint:r=16777215,strength:o=1}){let l=new ci(new Uint8Array(Gf*4),1,Gf),a=64,c=new Uint8Array(a*4);for(let f=0;f<a;f++)c.fill(255*Math.min(1,t((f+.5)/a)),f*4,f*4+4);let h=new ci(c,a,1);for(let f of[l,h])f.magFilter=f.minFilter=Mn,f.needsUpdate=!0;let u=new Ge(i,new on({map:l,alphaMap:h,transparent:!0,blending:hs,depthWrite:!1,toneMapped:!1,side:we,color:new oe(r).multiplyScalar(o)}));return u.visible=!1,u.raycast=()=>{},{mesh:u,show(f){u.visible=!!f,f&&(Vf(f,Gf,e,n,s).forEach((p,d)=>l.image.data.set([...p.map(y=>y*255),255],d*4)),l.needsUpdate=!0)}}}var fb=[[/netflix/i,"NETFLIX",["#4a0508","#070303"],"#e50914"],[/prime ?video|amazonvideo|avod/i,"prime video",["#1a98ff","#04244a"],"#ffffff"],[/spotify/i,"Spotify",["#1ed760","#06270f"],"#ffffff"],[/youtube/i,"YouTube",["#ff2a2a","#3a0505"],"#ffffff"],[/disney/i,"Disney+",["#0f58c8","#050c2e"],"#ffffff"],[/hbo|wbd|\bmax\b/i,"HBO Max",["#5a2be0","#0b0620"],"#ffffff"],[/skyshowtime/i,"SkyShowtime",["#7a2fd0","#12062a"],"#ffffff"],[/canal/i,"CANAL+",["#3a3a3e","#060607"],"#ffffff"],[/redlabs|tvn|^player$/i,"Player",["#ff7a1a","#3a1002"],"#ffffff"],[/polsat/i,"Polsat Box Go",["#ffb020","#5a1c00"],"#ffffff"],[/tvp/i,"TVP VOD",["#d3203a","#2a0610"],"#ffffff"],[/apple/i,"Apple TV+",["#4b4b52","#0a0a0c"],"#ffffff"],[/playtv|^tv$|watch tv/i,"TV",["#2f8fd8","#0a2f1c"],"#ffffff"],[/hdmi/i,"",["#3c4c66","#0c1018"],"#ffffff"]];function db(i){let t=String(i||"").trim(),[,e,n,s]=fb.find(([r])=>r.test(t))??[0,"",["#3b5f8a","#0c1424"],"#ffffff"];return{text:e||t.slice(0,18)||"TV",colors:n,ink:s}}function q0(i){if(!i||["off","standby","unavailable","unknown"].includes(i.state))return null;let t=i.attributes||{};return t.app_name||t.source||t.app_id||"TV"}function Y0(i){let{text:t,colors:e,ink:n}=db(i),s=document.createElement("canvas");s.width=768,s.height=432;let r=s.getContext("2d"),o=r.createLinearGradient(0,0,500,432);o.addColorStop(0,e[0]),o.addColorStop(1,e[1]),r.fillStyle=o,r.fillRect(0,0,768,432);let l=r.createRadialGradient(170,40,0,170,40,460);l.addColorStop(0,"rgba(255,255,255,.22)"),l.addColorStop(1,"rgba(255,255,255,0)"),r.fillStyle=l,r.fillRect(0,0,768,432);let a=150;do r.font=`800 ${a-=6}px system-ui, sans-serif`;while(r.measureText(t).width>620);return r.fillStyle=n,r.textAlign="center",r.textBaseline="middle",r.fillText(t,384,216),s}function $0(i,t,e,[n,s]){let r=t.length,o=c=>Number(c).toFixed(2),l={uDownInv:{value:new Oe},uDownOn:{value:!1},uDownAt:{value:t.map(({at:[c,h,u]})=>new ot(c,u,h))},uDownCone:{value:t.map(({inner:c,outer:h})=>new Dt(h,c))},uDownColor:{value:t.map(()=>new ot)}},a=e.map(c=>`k *= downGap(vDownP, uDownAt[i], vec4(${c.slice(0,4).map(o)}), ${o(c[4])});`).join(`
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
            }`)},c.customProgramCacheKey=()=>u+"|down"+r,c.needsUpdate=!0},set(c,h,u,f){let p=new oe().setRGB(...u.map(d=>d/255),fe).multiplyScalar(f);for(let d=c;d<c+h;d++)l.uDownColor.value[d].set(p.r,p.g,p.b);l.uDownOn.value=l.uDownColor.value.some(d=>d.lengthSq()>0)}}}function pb(i,t=4,e=48){let n=[],s=[],r=([l,a,c,h])=>{for(let u=0;u<e;u++){let f=u/e*2*Math.PI,p=Math.cos(f),d=Math.sin(f),y=m=>Math.sign(m)*Math.abs(m)**(2/t);n.push(y(p)*a,l,(c+h)/2+y(d)*(h-c)/2)}};i.forEach(r);for(let l=0;l<i.length-1;l++)for(let a=0;a<e;a++){let c=l*e+a,h=l*e+(a+1)%e;s.push(c,c+e,h,h,c+e,h+e)}for(let[l,a]of[[i[0],!1],[i.at(-1),!0]]){let c=n.length/3;r(l);for(let h=1;h<e-1;h++)s.push(c,...a?[c+h+1,c+h]:[c+h,c+h+1])}let o=new Be;return o.setAttribute("position",new he(n,3)),o.setAttribute("uv",new he(new Float32Array(n.length/3*2),2)),o.setIndex(s),o.computeVertexNormals(),o}var Wf=(i,t,e,n=i/2)=>{let s=new ye,r=i/2-n,o=t/2-n;return[[r,o],[-r,o],[-r,-o],[r,-o]].forEach(([l,a],c)=>s.absarc(l,a,n,c*Math.PI/2,(c+1)*Math.PI/2)),new De(s,{depth:e,bevelThickness:.3,bevelSize:.3,bevelSegments:2,curveSegments:12})};function Z0({kit:i,room:t,top:e,tops:n,low:s,clear:r}){let{mat:o,add:l,box:a,cyl:c,rod:h}=i,u=({x:_,y:R,turn:v})=>{let A=(x=new Me)=>({g:x,b:(M,Q,b,L,G=0)=>s(a(M,Q,b,L,G,x)),c:(M,Q,b,L,G,F,z)=>s(c(M,Q,b,L,G,F,z,x)),r:(M,Q,b,L)=>s(h(M,Q,b,L,x)),a:(M,Q,b=0,L=0,G=0)=>s(l(M,Q,b,L,G,x)),l:(M,Q,b)=>s(l(pb(M,b),Q,0,0,0,x)),face:(M,Q,b,L)=>{let G=A();return G.g.position.set(M,Q,b),G.g.rotation.x=-L,x.add(G.g),G}}),E=A();return E.g.position.set(_,e,R),E.g.rotation.y=v*Math.PI/180,t.add(E.g),E},f=o(1513242,{roughness:.4}),p=o(1052690,{roughness:.16}),d=o(658189,{roughness:.08}),y=o(12172480,{roughness:.25,metalness:.45}),m=o(13948634,{roughness:.18,metalness:.5}),g=o(15526367,{roughness:.35});{let _=u(n.airfryer),R=o(4144450,{roughness:.5}),v=o(12162668,{roughness:.28,metalness:.35}),A=(E,x,M)=>[E,x,-3-M,-3+M];_.l([A(.3,20.4,13.8),A(1.2,21.4,14.8),A(3,21.8,15.4)],f,5),_.l([A(3,21.8,15.4),A(17,22.1,15.7)],R,5),_.l([A(17,22.2,15.8),A(18.4,22.2,15.8)],p,5),_.l([A(18.4,22.1,15.7),A(26.4,21.1,14.7),A(28.2,20.5,14.1),A(29,19.4,13)],R,5),_.l([A(29,19.5,13.1),A(30.8,19.5,13.1),A(31.4,18.9,12.5)],d,5),_.b([-.12,12,.12,12.75],3,17,f);for(let E of[-10.6,10.6])_.a(new _e(2.1,2.5,4.6,20).rotateX(Math.PI/2),f,E,14.2,14.6),_.a(Wf(4.4,13.6,1.1),v,E,9.6,16.8)}{let _=u(n.coffee),R=-2.6;_.b([-11.8,-21.4,11.8,5],.4,34,p,1.2),_.b([-11.8,3,11.8,14.6],18.6,34,p,1.4),_.b([-11.8,4,-10.4,13],4,19.5,p,.4),_.b([10.4,4,11.8,13],4,19.5,p,.4),_.b([-11.8,4,11.8,21.4],.4,4.6,f,1),_.b([-10.2,6,10.2,20],4.6,4.9,y);for(let v=-9;v<=9;v+=1.5)_.b([v-.35,6.4,v+.35,19.6],4.9,5.05,f);_.a(Wf(9.4,15.4,.3,2),m,R,25.8,14.4),_.a(Wf(8.2,14.2,.4,1.5),d,R,25.8,14.6),_.b([R-3.2,15,R+3.2,15.4],27.4,31.6,o(5333098,{roughness:.25}),.1);for(let v of[-2,2])for(let A=0;A<4;A++)_.b([R+v-.8,15,R+v+.8,15.42],20.6+A*1.8,21.2+A*1.8,m);_.b([R-3,9.6,R+3,14],15.4,19,p,.8);for(let v of[-1.3,1.3])_.c(.55,.55,2.4,m,R+v,13.4,12.4);_.b([-10,-5,10,12.4],34,34.3,f,.1);for(let v=-4;v<=11.6;v+=1.7)_.b([-9.4,v-.3,9.4,v+.3],34.3,34.7,y,.1);_.b([-10,-20,10,-6.4],34,34.8,f,.35),_.b([-3,-8.6,3,-7.4],34.8,35.3,p,.2)}{let _=u(n.thermomix),R=o(16053490,{roughness:.16}),v=1.5;_.l([[.4,11,-11.5,12],[1.2,13.4,-14,14.8],[3,15,-15.6,16],[6,16,-16.2,15.6],[10,16.3,-16.3,13.8],[14,16.1,-16.3,11.2],[19,15.3,-16.1,7.6],[24,14,-15.6,4.2],[28,12.6,-14.7,1.8],[30.4,11.4,-13.6,.4],[31.4,10,-12.4,-.8]],R,3),_.l([[12,6.2,v-6.2,v+6.2],[30.2,9.9,v-9.9,v+9.9],[30.8,10.2,v-10.2,v+10.2]],y,2),_.l([[30.6,10.5,v-10.5,v+10.5],[31.8,10.5,v-10.5,v+10.5],[32.8,8.6,v-8.6,v+8.6],[33,4.4,v-4.4,v+4.4]],f,2),_.c(3.5,3.8,1.8,o(14672612,{roughness:.2}),0,32.8,v),_.c(2.6,2.6,.1,y,0,34.6,v),_.l([[14.5,1.5,v+6,v+8.4],[20,1.9,v+7,v+10.4],[27,2.4,v+8.4,v+12.4],[31,2.7,v+8.6,v+13],[32,2.2,v+8.6,v+12.4]],f,3);for(let x of[-11.4,11.4])_.r([x,31,-4],[x,31,5.5],1.35,f),_.a(new ve(1.35,14,10),f,x,31,5.5);let A=_.face(-1.6,7.6,14.9,.52);A.b([-8.4,-1.4,8.4,.7],-5.3,5.3,R,.6),A.b([-7.2,.2,7.2,.9],-4.4,4.4,d,.15);let E=_.face(10.2,7.8,13.6,.52);E.a(new _e(2.3,2.5,3.2,28).rotateX(Math.PI/2),m),E.a(new _e(1.9,1.9,.3,28).rotateX(Math.PI/2),R,0,0,1.7)}{let _=u(n.soda);_.b([-6.5,-10,6.5,0],.4,42,p,2.4),_.b([-6.5,-8,6.5,9],29,43,p,2.6),_.b([-6.5,-8,6.5,9],.4,2.4,p,.8),_.c(3.8,4.2,20,r,0,2.6,3.4),_.c(1.6,3.8,5.5,r,0,22.6,3.4)}{let _=u(n.kettle);_.c(8,8.3,2.6,g,0,.2,0),_.l([[3,7.9,-7.9,7.9],[12,7.4,-7.4,7.4],[21,6.7,-6.7,6.7],[22.4,6.2,-6.2,6.2],[23,5,-5,5]],g,2),_.c(4.6,5,.5,o(14276299,{roughness:.4}),0,22.9,0),_.b([-8.2,-1.8,-5,1.8],19.6,22,g,.8),_.a(new Sn(new In([[5.6,21],[9.4,21.4],[11.8,19.4],[12.2,12],[11.6,6.6],[9.6,5],[6.8,5.4]].map(([R,v])=>new ot(R,v,0))),32,1.15,10),g),_.b([-2.1,6,2.1,7.5],15.6,18.4,new on({color:4156415,toneMapped:!1}));for(let R of[-1.2,1.2])for(let v of[11.6,13.6])_.b([R-.6,6.4,R+.6,7.8],v,v+.6,y);_.b([-.8,7,.8,9.2],.9,2.2,f,.3)}}var j0=["kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];function K0({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=19,f=()=>(u=u*16807%2147483647)/2147483647,p=(st,tt,ft=i)=>{let vt=new Me;return vt.userData.tap=[st,tt],ft.add(vt),vt},d=p("surface","kuchnia"),y=st=>(st.userData.stands=-1,st),m=t.track(new le({color:15855854,roughness:.1})),g=t.track(new le({color:723725,roughness:.08})),_=s(11118500,{roughness:.8}),R=s(15658475,{roughness:.3}),v=s(1315862,{roughness:.95}),A=s(1513242,{roughness:.4}),E=s(12172480,{roughness:.25,metalness:.45}),x=s(2500651,{roughness:.6}),M=s(3816255,{roughness:.45}),Q=s(12618316,{roughness:.6});h(an.walls);let b=220,L=64,G=Ve(1024,300,(st,tt,ft)=>{st.fillStyle="#c99a62",st.fillRect(0,0,tt,ft);for(let lt=0;lt<420;lt++)st.fillStyle=`rgba(${["150,100,52","226,184,126","178,126,70"][lt%3]},${.08+f()*.16})`,st.fillRect(f()*tt-100,f()*ft,120+f()*420,1+f()*3);let vt=(lt,mt,Tt,Ht,rt)=>{st.strokeStyle=`rgba(74,44,20,${rt})`,st.lineWidth=Ht,st.beginPath(),st.moveTo(lt,mt),st.bezierCurveTo(lt+Tt*.3,mt+f()*8-4,lt+Tt*.6,mt+f()*8-4,lt+Tt,mt+f()*6-3),st.stroke()};for(let lt=0;lt<46;lt++)vt(f()*tt,f()*ft,40+f()*160,.8+f()*1.6,.22+f()*.4);for(let lt=0;lt<7;lt++){let mt=f()*tt,Tt=20+f()*(ft-40);st.fillStyle="rgba(88,54,26,.55)",st.beginPath(),st.ellipse(mt,Tt,7,4,0,0,7),st.fill();for(let Ht of[-7,7])vt(mt-40,Tt+Ht,80,1,.3)}});G.wrapS=G.wrapT=An;let F=r(G,{roughness:.45}),z=(st,tt,ft=d)=>{let{position:vt,normal:lt,uv:mt}=st.attributes;for(let Tt=0;Tt<vt.count;Tt++){let Ht=[vt.getX(Tt),vt.getZ(Tt)],rt=Math.abs(tt?lt.getZ(Tt):lt.getX(Tt))>.7;mt.setXY(Tt,(rt?vt.getY(Tt):Ht[tt])/b,(Math.abs(lt.getY(Tt))>.7||rt?Ht[1-tt]:vt.getY(Tt))/L)}return o(st,F,0,0,0,ft)},C=([st,tt,ft,vt],lt,mt)=>new Re(ft-st,mt-lt,vt-tt).translate((st+ft)/2,(lt+mt)/2,(tt+vt)/2),[P,,N,O]=an.room,{depth:T,top:k,thick:Z,plinth:w,upper:I}=an,U=k-Z,W={e:(st,tt,ft,vt)=>[N-vt,st,N-ft,tt],w:(st,tt,ft,vt)=>[P+ft,st,P+vt,tt],s:(st,tt,ft,vt)=>[st,O-vt,tt,O-ft]},H=(st,tt,ft,vt,lt,mt,Tt=m)=>l(W[st](tt+.2,ft-.2,mt-1.9,mt),vt,lt,Tt,.3,d),Y=(st,tt,ft,vt,lt)=>lt.slice(1).forEach((mt,Tt)=>y(H(st,tt,ft,lt[Tt]+.2,mt-(Tt<lt.length-2?1.8:.4),vt))),et=(st,tt,ft,vt=U)=>{y(l(W[st](tt,ft,.5,T-2),w,vt,_,0,d)),y(z(C(W[st](tt,ft,.5,T-6),.4,w),st==="s"?0:1))},at=an.east,gt=an.west,pt=an.south,yt=O-T;et("s",P+T-2,N-T+2),et("e",at.tower[1],O-.5),et("w",gt.end,gt.bowl[1]-2),et("w",gt.bowl[1]-2,gt.bowl[3]+2,76),et("w",gt.bowl[3]+2,O-.5),y(l(W.w(gt.bowl[1]-2,gt.bowl[3]+2,.5,3),76,U,_,0,d));let ut=[w+.3,U-2];{let st=N-T-pt.filler;for(let tt of pt.doors)y(H("s",st-tt,st,...ut,T)),st-=tt;for(let[tt,ft]of[[N-T-pt.filler,N-T],[P+T,st]])y(H("s",tt,ft,...ut,T-.6))}for(let st of["e","w"])y(H(st,yt-5,yt,...ut,T-.6));y(H("e",at.tower[1],at.hob[0],...ut,T)),Y("e",...at.hob,T,[w,...an.drawers,U]),y(H("w",gt.split,yt-5,...ut,T)),Y("w",gt.end,gt.split,T,[w,...an.drawers,U]),y(l(W.w(gt.end-1.8,gt.end,.5,T),.4,U,R,.2,d));let X=Zn.find(st=>st.id==="kuchnia"),q=T+2,B=gt.bowl,V=(st,tt)=>{let ft=lt=>lt.map(mt=>new Dt(...mt)),vt=new ye(ft(st));return tt&&vt.holes.push(new xn(ft(tt))),new De(vt,{depth:Z,bevelEnabled:!1}).rotateX(Math.PI/2).translate(0,k,0)},it=([st,tt,ft,vt])=>[[st,tt],[ft,tt],[ft,vt],[st,vt]],j=O-.5;y(z(V(it([P+.5,gt.end-1.8,P+q,j]),it([B[0]+1,B[1]+1,B[2]-1,B[3]-1])),1)),y(z(V(it([N-q,at.tower[1],N-.5,j])),1)),y(z(V(it([P+q+.1,O-q,N-q-.1,j])),0)),z(V(it([X.rect[0]+.2,j,X.rect[2]-.2,X.rect[3]-X.depth-3.6])),0),z(C(W.e(at.tower[1],j,.5,1.6),k,I.z0),1),z(C(W.w(gt.end,j,.5,1.6),k,I.z0),1);for(let[st,tt]of[[P+1.6,X.rect[0]],[X.rect[2],N-1.6]])z(C(W.s(st,tt,.5,1.6),k,I.z0),0);for(let[st,tt]of[["e",at.uppers],["w",gt.uppers]]){let ft=I.mid;l(W[st](tt[0],tt.at(-1),.5,I.depth-2),I.z0,I.z1,R,0,d),tt.slice(1).forEach((vt,lt)=>{H(st,tt[lt],vt,I.z0+.1,ft-1.8,I.depth),H(st,tt[lt],vt,ft+.2,I.z1,I.depth)})}{let[st,tt]=at.tower,ft=an.towerH,vt=(Ft,Jt,te,Bt=T)=>H("e",st,tt,Ft,Jt,Bt,te),lt=N-T;l(W.e(st,tt,.5,T-2),w,ft,R,0,d),z(C(W.e(st,tt,.5,T-6),.4,w),1),vt(w+.2,36.4,m),vt(38.3,65.4,m),vt(65.4,68.2,R,T-1.5);let mt=[68.7,128.2],Tt=[129.7,169];vt(...mt,g,T+.4),vt(...Tt,g,T+.4),vt(171.9,ft,m);let Ht=new on({color:16722464,toneMapped:!1}),rt=lt-.55,bt=(Ft,Jt,te,Bt,Pt,Ut=.2)=>{let Xt=l([rt-Ut,Ft,rt+.2,Jt],te,Bt,Pt,0,d);return Xt.castShadow=!1,Xt},Mt=s(2500394,{roughness:.15}),kt=s(3947841,{roughness:.4});bt(st+9,tt-9,78.5,110.5,Mt),bt(st,tt,116.7,117.2,kt),bt(st+26,st+34,121.5,123.5,Ht,.25),l([lt-5,st+5,lt-3.4,tt-5],113,114.5,A,.5,d);for(let Ft of[st+7,tt-7])l([lt-3.6,Ft-1,lt,Ft+1],113.2,114.3,A,0,d);bt(st+11,tt-23,139.5,154.5,Mt),bt(tt-14.2,tt-13.8,Tt[0]+.5,Tt[1]-.5,kt),bt(tt-10,tt-4.5,160.5,162.7,Ht,.25);for(let Ft=0;Ft<6;Ft++)bt(tt-8.5,tt-6,140.5+Ft*2.8,140.9+Ft*2.8,kt)}let J=new le({color:9407108,transparent:!0,opacity:.22,roughness:.05,depthWrite:!1}),ct=new le({color:14674154,transparent:!0,opacity:.38,roughness:.05,depthWrite:!1});{let[st,tt,ft,vt]=an.display.rect,lt=an.display.h,mt=[92,130];for(let rt of[[st,tt+2,st+1.8,vt],[ft-1.8,tt+2,ft,vt]])l(rt,w,lt,R,0,d);l([st+1.8,vt-1.5,ft-1.8,vt],w,lt,Q,0,d),l([st,tt+2,ft,vt],lt-1.8,lt,R,0,d),z(C([st+1,tt+6,ft,vt],.4,w),0);for(let rt of[w,48,mt[0]-1.8,110,mt[1],160,190])z(C([st+1.8,tt+2.4,ft-1.8,vt-1.5],rt,rt+1.8),0);z(C([(st+ft)/2-.9,tt+2.4,(st+ft)/2+.9,vt-1.5],mt[0],mt[1]),0);for(let[rt,bt]of[[w+.3,mt[0]-2],[mt[1]+2,lt]]){let Mt=(Ft,Jt,te,Bt)=>[[Ft,Jt],[te,Jt],[te,Bt],[Ft,Bt]].map(Pt=>new Dt(...Pt)),kt=new ye(Mt(st,rt,ft,bt));kt.holes.push(new xn(Mt(st+7,rt+7,ft-7,bt-7))),o(new De(kt,{depth:2,bevelEnabled:!1}),m,0,0,tt,d),o(new ke(ft-st-14,bt-rt-14).rotateY(Math.PI),J,(st+ft)/2,(rt+bt)/2,tt+1,d).castShadow=!1}let Tt=(rt,bt,Mt,kt,Ft)=>{a(kt,kt*.8,Ft,ct,rt,Mt,bt,d).castShadow=!1},Ht=(st+ft)/2;for(let rt of[131.8,161.8,191.8])for(let bt of[-9,0,9])Tt(Ht+bt,tt+15,rt,3.2,11);for(let[rt,bt]of[[-9,111.8],[9,111.8]])Tt(Ht+rt,tt+14,bt,4.2,14);[[3096362,1710620],[8014366,13213770],[2106410,10132898],[5909020,1710620]].forEach(([rt,bt],Mt)=>{let kt=Ht+(Mt%2?7:-7),Ft=Mt<2?w+1.8:49.8;a(3.6,3.6,17,s(rt,{roughness:.15}),kt,Ft,tt+15,d),a(1.3,3.4,5,s(rt,{roughness:.15}),kt,Ft+17,tt+15,d),a(1.4,1.4,5,s(bt,{roughness:.4}),kt,Ft+22,tt+15,d)})}{let[st,tt,ft]=an.fridge.at,{h:vt,d:lt,split:mt}=an.fridge,Tt=st+lt,Ht=6;l([st,tt+.3,Tt-7.5,ft-.3],2,vt-1,v,.5,d),l([Tt-7,tt+.5,Tt-2,ft-.5],.4,Ht,A,0,d);for(let[Bt,Pt]of[[tt,mt-.3],[mt+.3,ft]])l([Tt-7,Bt,Tt,Pt],Ht,vt,g,1.6,d);for(let Bt of[mt-4,mt+4]){l([Tt+2.6,Bt-1.3,Tt+4.6,Bt+1.3],66,142,g,.8,d);for(let Pt of[69,139])l([Tt-.5,Bt-1,Tt+3,Bt+1],Pt-1.5,Pt+1.5,A,0,d)}let rt=(Bt,Pt,Ut,Xt,jt,de=.25)=>{let Qt=l([Tt-.4,Bt,Tt+de,Pt],Ut,Xt,jt,0,d);return Qt.castShadow=!1,Qt},[bt,Mt]=[mt+9,ft-5];rt(bt,Mt,74,124,M,.35),rt(bt+1.2,Mt-1.2,75.2,109,s(328966,{roughness:.6}),.45),rt(bt+1.2,Mt-1.2,75.2,77.5,M,1.6);for(let Bt of[bt+8,Mt-8])rt(Bt-2.6,Bt+2.6,98,108,E,.9);let kt=new on({color:3842303,toneMapped:!1});rt((bt+Mt)/2+.4,(bt+Mt)/2+1.8,115,116.4,kt,.5);let Ft=s(3816255,{roughness:.4}),[Jt,te]=[tt+3.5,mt-7.5];for(let Bt of[90,124])rt(Jt,te,Bt,Bt+.4,Ft);for(let Bt of[Jt,te])rt(Bt-.2,Bt+.2,90,124.4,Ft);rt(tt+4,tt+12,vt-9,vt-8,E)}y(l([N-56.8,(at.hob[0]+at.hob[1])/2-29.5,N-4.8,(at.hob[0]+at.hob[1])/2+29.5],k,k+.6,s(789518,{roughness:.35}),.2,d));{let[st,tt,ft,vt]=gt.sink,[lt,mt]=gt.tap,Tt=k+.9,Ht=s(13948634,{roughness:.18,metalness:.5}),rt=s(1052947,{roughness:.6}),bt=new ye(it(gt.sink).map(jt=>new Dt(...jt)));bt.holes.push(new xn(it([B[0]+.6,B[1]+.6,B[2]-.6,B[3]-.6]).map(jt=>new Dt(...jt)))),y(o(new De(bt,{depth:.9,bevelEnabled:!1}).rotateX(Math.PI/2),x,0,Tt,0,d)),y(t.tub(B,77,Tt-.1,78.6,.8,4,x));for(let jt of[11,18.4,25.7,33])y(l([st+jt-.8,B[3]+.4,st+jt+.8,vt-3.3],Tt-.2,Tt+.35,x,.25,d));for(let[jt,de,Qt,Qe]of[[st+3.3,vt-3.4,ft-3.3,vt-3.1],[st+3.2,B[3],st+3.5,vt-3.2],[ft-3.5,B[3],ft-3.2,vt-3.2]])y(l([jt,de,Qt,Qe],Tt,Tt+.06,rt,0,d));let Mt=(B[0]+B[2])/2,kt=B[1]+26;y(a(5.7,5.7,.4,E,Mt,78.6,kt,d)),y(a(3.9,3.9,.1,rt,Mt,79,kt,d)),y(a(1.9,1.9,.5,Ht,Mt,79,kt,d)),y(a(2,2,.5,Ht,st+37.5,Tt,mt,d));let Ft=new Me;Ft.position.set(lt,Tt,mt),Ft.rotation.y=Math.atan2(mt-kt,Mt-lt)+.25,d.add(Ft);let Jt=(...jt)=>y(a(...jt,Ft)),te=7.65,Bt=23.15;Jt(2.65,2.65,.9,Ht,0,0,0),Jt(2.25,2.25,8.4,x,0,.9,0),Jt(1.2,1.2,Bt-9.3,x,0,9.3,0);let Pt=170*Math.PI/180;y(o(new cn(te,1.2,12,28,Pt).rotateY(Math.PI),x,te,Bt,0,Ft));let Ut=te-Math.cos(Pt)*te,Xt=Bt+Math.sin(Pt)*te;y(c([Ut,Xt,0],[Ut+Math.sin(Math.PI-Pt)*1.8,Xt-1.8,0],1.22,Ht,Ft)),y(c([0,4.4,0],[-6.8,4.4,0],2.05,x,Ft)),y(c([-5.7,5,0],[-5.7,11.9,0],.55,x,Ft))}Z0({kit:t,room:d,top:k,tops:an.tops,low:y,clear:ct});let _t=s(15722972,{roughness:1});t.blind(an.blind,O,-1,_t,s(9077624,{roughness:.5,metalness:.3}));let dt=p("lamp","gwiazdy_kuchnia",e),K=new le({color:13885168,transparent:!0,opacity:.75,roughness:.2,emissive:7317759,emissiveIntensity:0}),Vt=new le({color:11126e3,roughness:.3,emissive:3112447,emissiveIntensity:0});dt.userData.wall=[1,O];let Ot=new on({map:Ve(64,64,(st,tt)=>{let ft=st.createRadialGradient(tt/2,tt/2,0,tt/2,tt/2,tt/2);ft.addColorStop(0,"rgba(214,232,255,1)"),ft.addColorStop(.22,"rgba(120,176,255,.75)"),ft.addColorStop(1,"rgba(120,176,255,0)"),st.fillStyle=ft,st.fillRect(0,0,tt,tt)}),transparent:!0,depthWrite:!1,toneMapped:!1,opacity:0});{let st=an.blind,tt=O-4,ft=[],vt=bt=>(bt.castShadow=!1,dt.add(bt),bt);an.stars.forEach(([bt,Mt,kt],Ft)=>{let Jt=kt?11:6,te=Jt*.42,Bt=(Xt,jt)=>Array.from({length:10},(de,Qt)=>{let Qe=Math.PI/2+Qt*Math.PI/5,yn=Qt%2?jt:Xt;return new Dt(Math.cos(Qe)*yn,Math.sin(Qe)*yn)}),Pt=new ye(Bt(Jt,te));kt&&Pt.holes.push(new xn(Bt(Jt*.72,te*.72)));let Ut=vt(new Ge(new De(Pt,{depth:1,bevelEnabled:!1}).translate(0,0,-.5),K));Ut.position.set(bt,Mt,tt),Ut.rotation.y=[.5,-.35,.1,.3,-.6,.15,-.3,.2][Ft%8];for(let Xt=0;Xt<10;Xt++)if(kt||Xt%2===0){let jt=Math.PI/2+Xt*Math.PI/5,de=(Xt%2?te:Jt*(kt?.8:.6))*(kt?.88:1),Qt=Math.cos(jt)*de;ft.push([bt+Qt*Math.cos(Ut.rotation.y),Mt+Math.sin(jt)*de,tt-Qt*Math.sin(Ut.rotation.y)])}c([bt,Mt+Jt,tt],[bt,st.z-2,tt],.15,_t,dt).castShadow=!1;for(let Xt=Mt+Jt+8,jt=Ft;Xt<st.z-4;Xt+=10,jt++)ft.push([bt+(jt%2?1.6:-1.6),Xt,tt]);vt(new Ge(new ve(kt?11:7,8,6),Pi)).position.set(bt,Mt,tt)});let lt=new Oe,mt=vt(new ni(new ve(.75,8,6),Vt,ft.length));ft.forEach(([bt,Mt,kt],Ft)=>mt.setMatrixAt(Ft,lt.makeTranslation(bt,Mt,kt)));let Tt=O-12,Ht=ft.filter(([bt,Mt])=>bt>st.span[0]+3&&bt<st.span[1]-3&&Mt>st.bottom&&Mt<st.z-9),rt=vt(new ni(new ke(7,7).rotateY(Math.PI),Ot,Ht.length));rt.raycast=()=>{},rt.receiveShadow=!1,Ht.forEach(([bt,Mt],kt)=>rt.setMatrixAt(kt,lt.makeTranslation(bt,Mt,Tt)))}let zt=an.pendant,Nt=s(15790060,{roughness:.5}),Yt=s(12884554,{roughness:.3,metalness:.45}),$t={},ne=st=>st.traverse(tt=>{tt.isMesh&&(tt.castShadow=!1)});{let st=p("lamp","kuchnia_sufit"),tt=zt.a/2,ft=lt=>[zt.x-lt,zt.y-lt,zt.x+lt,zt.y+lt],vt=$t.kuchnia_sufit=new le({color:16052972,roughness:.4,emissive:0});l(ft(6),n-3.4,n-.4,Nt,.4,st),l(ft(3),n-4,n-3.4,Q,0,st),c([zt.x,n-4,zt.y],[zt.x,zt.z+zt.h,zt.y],.3,Nt,st),l(ft(tt),zt.z,zt.z+11,Nt,.2,st),l(ft(tt+.1),zt.z+11,zt.z+14.5,Q,0,st),l(ft(tt),zt.z+14.5,zt.z+zt.h,Nt,.2,st),o(new _e(tt-.6,tt-.6,.6,24),vt,zt.x,zt.z-.1,zt.y,st),o(new ve(16,10,8).scale(1,1.6,1),Pi,zt.x,zt.z+18,zt.y,st),ne(st)}{let st=p("lamp","kuchnia_blat"),tt=$t.kuchnia_blat=new le({color:16052972,roughness:.4,emissive:0});for(let ft of an.spots.xs)a(4.8,4.8,11,Nt,ft,n-11.4,an.spots.y,st),a(4.2,4.2,.5,Yt,ft,n-11.7,an.spots.y,st),a(2.9,2.9,.4,tt,ft,n-11.95,an.spots.y,st),o(new ve(12,10,8),Pi,ft,n-7,an.spots.y,st);ne(st)}let D=$0(i,[{at:[zt.x,zt.y,zt.z-.5],inner:.72,outer:.05},...an.spots.xs.map(st=>({at:[st,an.spots.y,n-12],inner:.93,outer:.5}))],[[P,gt.end,P+q,O,k-.5],[N-q,at.tower[1],N,O,k-.5],[P,O-q,N,O,k-.5],[P,gt.end,P+I.depth,O,I.z0+.5],[N-I.depth,at.tower[1],N,O,I.z0+.5]],[P,552]),S=st=>{let tt=st.onBeforeCompile,ft=st.customProgramCacheKey(),vt=lt=>lt.toFixed(2);st.onBeforeCompile=(lt,mt)=>{tt.call(st,lt,mt),lt.fragmentShader=lt.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 eyeP = (uDownInv * vec4(cameraPosition, 1.0)).xyz, look = normalize(vDownP - eyeP), nrm = normalize(mat3(uDownInv) * inverseTransformDirection(normal, viewMatrix)), ray = reflect(look, nrm);
          float fres = 0.06 + 0.32 * pow(1.0 - clamp(-dot(look, nrm), 0.0, 1.0), 4.0);
          vec3 around = (reflectedLight.indirectDiffuse + reflectedLight.directDiffuse + totalEmissiveRadiance) / max(diffuseColor.rgb, vec3(0.003));
          vec3 env = mix(vec3(0.42, 0.40, 0.38), vec3(0.95), smoothstep(-0.25, 0.35, ray.y));
          float t = (${vt(O)} - vDownP.z) / max(ray.z, 0.001); vec3 q = vDownP + ray * t;
          if (ray.z > 0.001) env += 1.6 * smoothstep(${vt(X.rect[0])}, ${vt(X.rect[0]+6)}, q.x) * (1.0 - smoothstep(${vt(X.rect[2]-6)}, ${vt(X.rect[2])}, q.x)) * smoothstep(${vt(k)}, ${vt(k+6)}, q.y) * (1.0 - smoothstep(${vt(an.blind.bottom-6)}, ${vt(an.blind.bottom)}, q.y));
          env *= mix(1.0, 0.35, smoothstep(0.5, 0.9, nrm.y));                 // płyta: nad nią jest ciemny spód szafek
          outgoingLight += around * env * fres * 0.8;
          if (uDownOn) for (int i = 0; i < ${D.n}; i++) {
            vec3 d = uDownAt[i] - vDownP; float along = dot(d, ray), miss = length(d - ray * along);
            if (along > 0.0) outgoingLight += uDownColor[i] * (0.9 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.10 * (1.0 - smoothstep(4.0, 26.0, miss)));
          }
        }
        #include <opaque_fragment>`)},st.customProgramCacheKey=()=>ft+"|lakier",st.needsUpdate=!0},ht={kuchnia_sufit:{power:zt.power,first:0,count:1,on:!1,rgb:[255,255,255],level:0},kuchnia_blat:{power:an.spots.power,first:1,count:3,on:!1,rgb:[255,255,255],level:0}};return{patch(st){D.patch(st),(st===m||st===g)&&S(st)},lamps:Object.values(ht),setLamp(st,tt,ft=[255,255,255],vt=1){let lt=tt?.3+.7*vt:0;if(st==="gwiazdy_kuchnia"){Vt.emissiveIntensity=1.6*lt,K.emissiveIntensity=.55*lt,Ot.opacity=.8*lt;return}let mt=ht[st];Object.assign(mt,{on:tt,rgb:ft,level:mt.power*lt}),D.set(mt.first,mt.count,ft,mt.level),$t[st].emissive.setRGB(...ft.map(Tt=>Tt/255),fe),$t[st].emissiveIntensity=lt}}}var J0=["jadalnia_2","jadalnia_1"];function Q0({root:i,kit:t,season:e,wallHeight:n}){let{mat:s,textured:r,add:o,box:l,cyl:a,rod:c,paintWalls:h}=t,u=77,f=()=>(u=u*16807%2147483647)/2147483647,p=(X,q,B=i)=>{let V=new Me;return V.userData.tap=[X,q],B.add(V),V},d=p("surface","jadalnia"),y=s(15921389,{roughness:.22}),m=s(1776414,{roughness:.42}),g=s(723725,{roughness:.7}),_=s(12172480,{roughness:.25,metalness:.45}),R=s(15000287,{roughness:.4});h(ms.walls);let{x:v,y:A,l:E,w:x,h:M}=ms.table,Q=t.track(y.clone());Q.roughness=.08;{let X=r(Ve(64,256,(V,it,j)=>{V.fillStyle="#b89d80",V.fillRect(0,0,it,j);for(let J=0;J<90;J++)V.fillStyle=`rgba(${f()<.5?"120,92,66":"214,190,162"},${.1+f()*.18})`,V.fillRect(f()*it,f()*j,1+f()*2,30+f()*120)}),{roughness:.7});l([v-E/2,A-x/2,v+E/2,A+x/2],M-4,M,Q,.4,d);let q=l([v-62,A-28,v+62,A+28],M-12,M-4,y,0,d).geometry.attributes.position;for(let V=0;V<q.count;V++)q.getY(V)<0&&q.setXYZ(V,q.getX(V)*.985,q.getY(V),q.getZ(V)*.96);l([v-55,A-27,v+55,A+27],.4,4.4,y,.3,d);let B=(V,it,j)=>{let _t=new ye([[-it*34-11,M-12],[-it*34+11,M-12],[it*34+11,4.4],[it*34-11,4.4]].map(Vt=>new Dt(...Vt))),dt=new De(_t,{depth:15,bevelEnabled:!1}),K=dt.attributes.uv;for(let Vt=0;Vt<K.count;Vt++)K.setXY(Vt,K.getX(Vt)/60,K.getY(Vt)/90);o(dt,j,v,0,V,d)};B(A-16,1,X),B(A+1,-1,y)}let b=s(3107381,{roughness:.55,side:we}),L=s(4950591,{roughness:.55,side:we}),G=s(15987170,{roughness:.7,side:we}),F=(X,q,B,V,it)=>{let j=[],J=[];for(let{a:dt,reach:K,rise:Vt,sag:Ot,width:zt,from:Nt}of X){let Yt=Math.cos(dt),$t=Math.sin(dt),ne=S=>[K*S**1.25,Vt*Math.sin(S*Ot)/Math.sin(Math.min(Ot,Math.PI/2))],D=j.length/3;for(let S=0;S<=9;S++){let ht=S/9,[st,tt]=ne(ht),ft=(ht-Nt)/(1-Nt),vt=ft<=0?.35:Math.max(.3*(1-ft),zt/2*Math.sin(Math.PI*Math.min(1,ft)**.75));for(let lt of[-1,0,1])j.push(Yt*st-$t*lt*vt,tt+Math.abs(lt)*vt*.28,$t*st+Yt*lt*vt);if(S<9)for(let lt of[0,1]){let mt=D+S*3+lt;J.push(mt,mt+3,mt+1,mt+1,mt+3,mt+4)}}}let _t=new Be;return _t.setAttribute("position",new he(j,3)),_t.setIndex(J),_t.computeVertexNormals(),o(_t,q,B,V,it,d)},z=({x:X,y:q,r:B,h:V,leaves:it,blooms:j},J)=>{let ct=Array.from({length:it},(_t,dt)=>{let K=(dt+.5)/it;return{a:dt*2.4+f()*.3,reach:B*(.3+.7*K)*(.88+f()*.12),rise:V*(1-.5*K)*(.88+f()*.12),sag:1.45+K*.95,width:B*(.27+f()*.07),from:.4}});F(ct.filter((_t,dt)=>dt%3),b,X,J,q),F(ct.filter((_t,dt)=>dt%3===0),L,X,J,q),F(Array.from({length:j},(_t,dt)=>({a:.6+dt*2.3,reach:B*.5,rise:V*1.12,sag:1.5,width:B*.2,from:.8})),G,X,J,q)};{let X=ms.plant,q=s(13213770,{roughness:.25,metalness:.45});a(5.6,5,7.5,m,X.x,M,X.y,d),a(5.7,5.6,4,q,X.x,M+7.5,X.y,d),z(X,M+10);let B=ms.floorPlant;a(17,13,28,s(9277588,{roughness:.6}),B.x,.4,B.y,d),a(15.5,15.5,.6,s(3812386,{roughness:1}),B.x,28,B.y,d),z(B,27)}let C=new Me;e.add(C);let P=s(12850716,{roughness:.95}),N=new le({transparent:!0,roughness:1,map:Ve(256,256,mb)});t.track(N);let O=43,T=56,k=.13,Z=I(),w=(X,q,B)=>{let V=dt=>{let K=new Me;return K.position.set(X,0,q),K.rotation.y=B,dt.add(K),K},it=V(d),j=(dt,K,Vt,Ot,zt=0,Nt=it)=>o(dt,K,Vt,Ot,zt,Nt);j(Z.sled,_,0,.4),j(Z.legBack,R,0,0),j(Z.legFront,m,0,0),j(Z.seat,m,0,0);let J=new Me;J.position.set(-19,44,0),J.rotation.z=k,it.add(J),j(Z.pad,m,-2.2,0,0,J),j(Z.shell,y,-4.2,0,0,J);for(let dt of[10,17,24,31,38])j(Z.seam,g,1.85,dt,0,J);j(Z.handle,_,-1,T-1.6,0,J);let ct=V(C),_t=new Me;_t.position.copy(J.position),_t.rotation.copy(J.rotation),ct.add(_t),j(Z.cover,P,-1.2,T-21.6,0,_t),j(Z.print,N,-6.35,T-23,0,_t).castShadow=!1};for(let X of ms.chairs)w(X,A-ms.seat,-Math.PI/2),w(X,A+ms.seat,Math.PI/2);function I(){let X=Nt=>new ye(Nt.map(Yt=>new Dt(...Yt))),q=(Nt,Yt,$t)=>new De(Nt,{depth:Yt-2*$t,bevelEnabled:$t>0,bevelThickness:$t,bevelSize:$t,bevelOffset:-$t,bevelSegments:3,curveSegments:16}).translate(0,0,$t),B=O/2,V=O/2-3,it=X([[-V,0],[V,0],[B,T],[8.5,T]]);it.absarc(0,T,8.5,0,Math.PI,!0),it.lineTo(-B,T),it.closePath();let j=(Nt,Yt=0)=>Nt.rotateY(Math.PI/2).translate(Yt,0,0),J=[17,38],ct=[-19,3],_t=Math.hypot(J[0]-ct[0],J[1]-ct[1]),dt=Math.atan2(J[0]-ct[0],J[1]-ct[1]),K=(Nt,Yt)=>j(q(X([[-10.5,0],[10.5,0],[19.5,_t],[-19.5,_t]]),Nt,0)).translate(Yt,0,0).rotateZ(-dt).translate(ct[0],ct[1],0),Vt=new ye;Vt.moveTo(-21,40),Vt.lineTo(-21,47),Vt.quadraticCurveTo(0,45,14,47),Vt.absarc(15,40,7,Math.PI/2,-Math.PI/2,!0),Vt.lineTo(13,35),Vt.absarc(14,39.5,1.5,-Math.PI/2,Math.PI/2,!1),Vt.closePath();let Ot=new ye;Ot.moveTo(24,-19),Ot.lineTo(-8,-19),Ot.absarc(-8,0,19,-Math.PI/2,Math.PI/2,!0),Ot.lineTo(24,19),Ot.lineTo(24,15.5),Ot.lineTo(-8,15.5),Ot.absarc(-8,0,15.5,Math.PI/2,-Math.PI/2,!1),Ot.lineTo(24,-15.5),Ot.closePath();let zt=X([[-B+1.5,-21],[B-1.5,-21],[B+1,23],[-B-1,23]]);return{pad:j(q(it,4,1.4)),shell:j(q(it,2,.4)),handle:new _e(1,1,18,14).rotateX(Math.PI/2),seam:new Re(.2,.7,O-5),legBack:K(1.6,-1.6),legFront:K(2.2,0),seat:q(Vt,O-2,1).translate(0,0,-(O-2)/2),sled:new De(Ot,{depth:1.6,bevelEnabled:!1,curveSegments:24}).rotateX(Math.PI/2).translate(0,1.6,0),cover:j(q(zt,9.6,2.4),-4.8),print:new ke(38,38).rotateY(-Math.PI/2)}}let U=ms.pendants,W=s(2500138,{roughness:.35,metalness:.3}),H={},Y=l([v-U.step-5,A-4,v+U.step+5,A+4],n-3.5,n-.5,m,0,d);Y.castShadow=!1,Y.raycast=()=>{};let et=new le({color:13620180,transparent:!0,opacity:.2,roughness:.05,depthWrite:!1}),at=(()=>{let B=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([j,J])=>new ot(j*14.5,11.5,J*14.5)),V=B.map(j=>new ot(j.x*1.08,-11.5,j.z*1.08)),it=new ot(0,11.5-1.5,0);return B.flatMap((j,J)=>{let ct=(J+1)%4,_t=j.clone().add(B[ct]).multiplyScalar(.5).lerp(it,.45);return[[j,V[ct]],[B[ct],V[J]],[j,_t],[_t,B[ct]]]})})();for(let[X,q,B]of[["jadalnia_2",[-U.step,U.step],U.power2],["jadalnia_1",[0],U.power1]]){let V=p("lamp",X),it=new le({color:16052972,roughness:.4,emissive:0});for(let j of q){let J=v+j,ct=[c([J,n-3,A],[J,U.z+13,A],.35,W,V),a(1.3,1.3,4,W,J,U.z+11,A,V),a(4.8,4.8,2.4,_,J,U.z+8.6,A,V)],_t=new ni(new _e(.42,.42,1,6),W,at.length),dt=new Rn;at.forEach(([K,Vt],Ot)=>{dt.position.copy(K).add(Vt).multiplyScalar(.5),dt.scale.set(1,K.distanceTo(Vt),1),dt.quaternion.setFromUnitVectors(new ot(0,1,0),Vt.clone().sub(K).normalize()),dt.updateMatrix(),_t.setMatrixAt(Ot,dt.matrix)}),_t.position.set(J,U.z,A),V.add(_t),ct.push(o(new ve(10,32,22),et,J,U.z,A,V),o(new ve(3.6,20,14),it,J,U.z+.5,A,V),o(new ve(15,12,8),Pi,J,U.z,A,V));for(let K of ct)K.castShadow=!1}H[X]={opal:it,power:B,on:!1,rgb:[255,255,255],level:0}}let gt=Lo(i,[v,A,U.z],[[v-E/2,A-x/2,v+E/2,A+x/2,M-1]],{fade:1.25,base:.1,open:!0,near:190}),pt={value:[-U.step,0,U.step].map(X=>new Ke(v+X,U.z,A,0))},yt={value:new oe},ut=X=>{let q=X.onBeforeCompile,B=X.customProgramCacheKey(),V=J=>J.toFixed(2),it=Zn.find(J=>J.id==="jadalnia"),j=ms.plant;X.onBeforeCompile=(J,ct)=>{q.call(X,J,ct),Object.assign(J.uniforms,{uShine:pt,uShineTint:yt}),J.fragmentShader=J.fragmentShader.replace("#include <common>",`#include <common>
uniform vec4 uShine[3]; uniform vec3 uShineTint;`).replace("#include <opaque_fragment>",`if (vLampP.y > ${V(M-.3)}) {
            vec3 ray = normalize(vLampP - (uLampInv * vec4(cameraPosition, 1.0)).xyz); float grazing = pow(1.0 - abs(ray.y), 2.0); ray.y = abs(ray.y);
            vec3 lit = outgoingLight;
            float t = (${V(it.rect[0])} - vLampP.x) / max(ray.x, 0.001); vec3 q = vLampP + ray * t;                         // jasne okno na wschodniej ścianie
            if (ray.x > 0.001) outgoingLight += lit * (0.1 + 0.5 * grazing) * smoothstep(${V(it.rect[1])}, ${V(it.rect[1]+9)}, q.z) * (1.0 - smoothstep(${V(it.rect[3]-9)}, ${V(it.rect[3])}, q.z)) * (1.0 - smoothstep(${V(it.z1-9)}, ${V(it.z1)}, q.y));
            vec3 c = vec3(${V(j.x)}, ${V(M+22)}, ${V(j.y)}) - vLampP, away = (c - ray * max(dot(c, ray), 0.0)) / vec3(17.0, 12.0, 17.0);       // liście
            outgoingLight = mix(outgoingLight, lit * vec3(0.42, 0.6, 0.42), (0.16 + 0.5 * grazing) * (1.0 - smoothstep(0.55, 1.1, length(away))));
            for (int i = 0; i < 3; i++) {                       // kule: ostry środek i miękka poświata
              vec3 d = uShine[i].xyz - vLampP; float miss = length(d - ray * dot(d, ray));
              outgoingLight += uShineTint * uShine[i].w * (0.75 * (1.0 - smoothstep(3.0, 5.0, miss)) + 0.16 * (1.0 - smoothstep(4.0, 20.0, miss)));
            }
          }
          #include <opaque_fragment>`)},X.customProgramCacheKey=()=>B+"|gloss",X.needsUpdate=!0};return{patch(X){gt.patch(X),X===Q&&ut(X)},lamps:Object.values(H),setLamp(X,q,B,V=1){let it=H[X],j=.3+.7*V;Object.assign(it,{on:q,rgb:B,level:it.power*j}),it.opal.emissive.setRGB(...B.map(dt=>dt/255),fe),it.opal.emissiveIntensity=q?j:0;let J=Object.values(H).filter(dt=>dt.on),ct=J.reduce((dt,K)=>dt+K.level,0),_t=ct?[0,1,2].map(dt=>J.reduce((K,Vt)=>K+Vt.rgb[dt]*Vt.level,0)/ct):[0,0,0];gt.set(ct>0,_t,ct),yt.value.setRGB(..._t.map(dt=>dt/255),fe),pt.value.forEach((dt,K)=>{let Vt=H[K===1?"jadalnia_1":"jadalnia_2"];dt.w=Vt.on?Vt.level/Vt.power:0})}}}function mb(i){let t=(n,s,r,o,l=r)=>{i.fillStyle=o,i.beginPath(),i.ellipse(n,s,r,l,0,0,7),i.fill()},e=(n,s,r)=>{for(let o=0;o<6;o++)i.save(),i.translate(n,s),i.rotate(o*Math.PI/3),t(0,-r*.62,r*.26,"#f1efec",r*.42),i.restore()};e(42,40,20),e(214,92,20),e(190,226,17),t(70,84,13,"#f1efec");for(let n=0;n<16;n++){let s=n/16*Math.PI*2;t(126+Math.cos(s)*50,158+Math.sin(s)*42,15,"#f1efec")}t(126,158,54,"#f1efec",46),t(126,144,34,"#eab99b",22),i.fillStyle="#f1efec",i.fillRect(84,112,84,14),t(98,150,7,"#e39a86"),t(154,150,7,"#e39a86"),t(113,140,4,"#1a1a1a"),t(139,140,4,"#1a1a1a"),t(106,168,24,"#fbfaf8",10),t(146,168,24,"#fbfaf8",10),t(126,155,7,"#c4161c"),t(126,180,7,"#c4161c",4)}var tm=i=>{let t=[0,1,2].map(n=>i.reduce((s,r)=>s+r[n],0)/i.length),e=Math.max(...t);return{rgb:e?t.map(n=>n*255/e):[0,0,0],level:Math.min(1,e/128)}};function em({root:i,mat:t,wallHeight:e,ambient:n,floors:s}){let r=51,o=()=>(r=r*16807%2147483647)/2147483647,l=Wn({root:i,mat:t,wallHeight:e,room:"salon"}),{group:a,onWall:c,mat:h,textured:u,add:f,box:p,cyl:d,rod:y,prism:m,paintWalls:g,respond:_,materials:R}=l,[v,A,E]=un.room,x=h(15789802,{roughness:.3}),M=h(15525852,{roughness:.5}),Q=h(1381914,{roughness:.45}),b=h(12172480,{roughness:.25,metalness:.45}),L=h(4934736,{roughness:1}),G=new le({color:12574940,transparent:!0,opacity:.3,roughness:.05,depthWrite:!1}),F=(D,S,ht=i)=>{let st=new Me;return st.userData.tap=[D,S],ht.add(st),st};g(un.walls);let z=un.cabinet,C=v+.8+z.d;{let D=v+.8;p([D,z.y0,C-2,z.y1],z.z0,z.h-1.8,x),p([D,z.y0,C,z.y1],z.h-1.8,z.h,x);let S=[[z.y1,z.y1],...[...z.splits].reverse(),[z.y0,z.y0]];for(let ht=0;ht<3;ht++){let[[st,tt],[ft,vt]]=[S[ht],S[ht+1]],lt=.35,mt=z.z0,Tt=z.h-2.1,Ht=new ye([[-(st-lt),Tt],[-(tt-lt),mt],[-(vt+lt),mt],[-(ft+lt),Tt]].map(rt=>new Dt(...rt)));f(new De(Ht,{depth:1.8,bevelEnabled:!1}).rotateY(Math.PI/2),x,C-1.9,0,0)}for(let ht of[D+4,C-6])for(let st of[z.y0+5,(z.y0+z.y1)/2,z.y1-5])p([ht-1.2,st-1.2,ht+1.2,st+1.2],.3,z.z0,b);p([D+6,un.tv.y-42,D+15,un.tv.y+42],z.h,z.h+6,Q,1);for(let ht of un.speakers)p(ht,.3,41,Q,.8)}let P=c(0,v);P.userData.tap=["tv","salon"];let N=un.tv,O={y0:N.y-N.w/2,y1:N.y+N.w/2,z0:N.z-N.h/2,z1:N.z+N.h/2},T=h(658190,{roughness:.08}),k=new on({toneMapped:!1});p([v+4,N.y-45,v+8,N.y+45],O.z0+12,O.z1-12,Q,0,P),p([v+8,O.y0,v+11,O.y1],O.z0,O.z1,b,.6,P);let Z=f(new ke(N.w-1.6,N.h-3).rotateY(Math.PI/2),T,v+11.15,N.z+.7,N.y,P);Z.castShadow=!1;let w={margin:78,w:72,h:60},I=N.w+2*w.margin,U=N.h+2*w.margin,W=new ci(new Uint8Array(w.w*w.h*4),w.w,w.h);W.magFilter=W.minFilter=Mn,W.colorSpace=fe;let H=f(new ke(I,U).rotateY(Math.PI/2),new on({map:W,color:11854047,transparent:!0,blending:hs,depthWrite:!1,toneMapped:!1}),v+.95,N.z,N.y,P);H.castShadow=H.receiveShadow=H.visible=!1,H.raycast=()=>{};let Y=D=>{let S=W.image.data,ht=[0,0,0],st=0;for(let tt=0;tt<w.h;tt++)for(let ft=0;ft<w.w;ft++){let vt=(ft+.5)/w.w*I-w.margin,lt=(tt+.5)/w.h*U-w.margin,mt=Math.min(N.w,Math.max(0,vt)),Tt=Math.min(N.h,Math.max(0,lt)),Ht=Math.hypot(vt-mt,lt-Tt)/w.margin,rt=D(mt/N.w,Tt/N.h),bt=Math.max(0,1-Ht)**1.5;if(S.set([rt[0]*bt,rt[1]*bt,rt[2]*bt,255],(tt*w.w+ft)*4),!Ht){st++;for(let Mt=0;Mt<3;Mt++)ht[Mt]+=rt[Mt]}}return W.needsUpdate=!0,tm([ht.map(tt=>tt/st)])},et=F("aquarium","salon",a),at=un.aquarium,gt=new le({color:7313978,roughness:.8,emissive:8370234,emissiveIntensity:0}),pt=new le({color:14673642,roughness:.5,emissive:15268863,emissiveIntensity:0}),yt=Gh(new ke(1,1).rotateY(Math.PI/2),D=>Math.sin(Math.PI*D)**2,{from:-.9,to:1.9,spread:.35,tint:10478312,strength:.75});{let[D,S,ht,st]=at.rect,tt=at.h,ft=tt+at.tank;p([D,S,ht,st],.3,tt-.4,x,0,et),p([D+.5,S+.5,ht-.5,st-.5],tt,tt+5,h(1710877,{roughness:1}),0,et),p([D+.1,S+.3,D+.7,st-.3],tt,ft-.4,Q,0,et);let vt=30,lt=13,mt=new ni(new Sa(1,0).scale(2.3,.5,2.3),gt,vt*lt),Tt=new Oe,Ht=new li,rt=new qi;for(let Ft=0;Ft<vt;Ft++){let Jt=D+3+o()*20,te=S+3.5+o()*(st-S-7),Bt=17+o()*13;for(let Pt=0;Pt<lt;Pt++){rt.set(o()*.8-.4,o()*6,o()*.8-.4);let Ut=.7+o()*.6;Tt.compose(new ot(Jt+o()*2,tt+5+Bt*(Pt+1)/lt,te+o()*2),Ht.setFromEuler(rt),new ot(Ut,Ut,Ut)),mt.setMatrixAt(Ft*lt+Pt,Tt),mt.setColorAt(Ft*lt+Pt,new oe().setHSL(.21+o()*.08,.6,.35+o()*.3))}}mt.castShadow=!1,mt.receiveShadow=!0,et.add(mt);let bt=p([D,S,ht,st],tt,ft,G,0,et);bt.castShadow=!1;for(let Ft of[D,ht])for(let Jt of[S,st])p([Ft-.25,Jt-.25,Ft+.25,Jt+.25],tt,ft,h(9418676,{roughness:.2}),0,et);p([D+9,S+1,D+21,st-1],ft+4.4,ft+6.6,Q,.5,et);let Mt=p([D+10,S+2,D+20,st-2],ft+4,ft+4.4,pt,0,et);Mt.castShadow=!1;for(let Ft of[S+1.5,st-1.5])p([D+9,Ft-.4,D+21,Ft+.4],ft,ft+5,Q,0,et);let kt=c(0,v);yt.mesh.scale.set(1,72,100),yt.mesh.position.set(v+.95,ft+12,(S+st)/2),kt.add(yt.mesh)}{let{rod:[D,S],z:ht,panels:st}=un.curtains,tt=c(1,A),ft=A+11;y([D,ht,ft],[S,ht,ft],1.2,b,tt);for(let lt of[D,S])f(new ve(2.2,16,12),b,lt,ht,ft,tt);let vt=u(Ve(256,1024,(lt,mt,Tt)=>{lt.fillStyle="#6d6762",lt.fillRect(0,0,mt,Tt),lt.fillStyle="#f0efed",lt.fillRect(0,Tt*.26,mt,Tt*.35);for(let Ht=0;Ht<9;Ht++)for(let rt=0;rt<6;rt++){let bt=(rt+.5)*mt/6,Mt=Tt*.283+Ht*Tt*.038;lt.fillStyle="#4b4844",lt.beginPath(),lt.arc(bt,Mt,15,0,7),lt.fill(),lt.fillStyle="rgba(0,0,0,.25)",lt.beginPath(),lt.arc(bt+10,Mt+7,15,0,7),lt.fill(),lt.fillStyle="#ffffff",lt.beginPath(),lt.arc(bt+9,Mt+4,15,0,7),lt.fill()}for(let Ht of[.23,.61])lt.fillStyle="#17171a",lt.fillRect(0,Tt*Ht,mt,Tt*.033),lt.fillStyle="#c9c9cc",lt.fillRect(0,Tt*(Ht===.23?.228:.643),mt,3)}),{side:we});for(let[lt,mt]of st){let Ht=new ke(mt-lt,ht+2,50,1),rt=Ht.attributes.position;for(let bt=0;bt<rt.count;bt++)rt.setZ(bt,Math.sin((rt.getX(bt)/(mt-lt)+.5)*5*Math.PI*2)*3.8);Ht.computeVertexNormals(),f(Ht,vt,(lt+mt)/2,(ht+4)/2+1,ft,tt)}}{let{x0:D,x1:S,y0:ht,y1:st,d:tt}=un.sofa,ft=st-30,vt=27,lt=[22,45];m([[D+2,ht+1],[S-1,ht+1],[S-1,st-4],[S-tt+4,st-4],[S-tt+4,ht+tt-3],[D+2,ht+tt-3]],7,26,M);for(let[Tt,Ht]of[[D+14,ht+14],[D+14,ht+tt-16],[S-tt+14,st-16],[S-14,st-16],[S-14,ht+14]])p([Tt-6,Ht-4,Tt+6,Ht+4],.3,7,b);p([D+2,ht+vt-4,S-tt+1,ht+tt-1],...lt,L,5),p([S-tt+1.5,ht+vt-4,S-vt+4,ht+tt-1],...lt,L,5);let mt=(ht+tt+ft)/2;for(let[Tt,Ht]of[[ht+tt-.5,mt-.4],[mt+.4,ft]])p([S-tt+2,Tt,S-vt+4,Ht],...lt,L,5);p([D+2,ht,S,ht+vt],24,67,L,6),p([S-vt,ht+4,S,ft+3],24,67,L,6),p([D+3,ht+1,D+78,ht+18],60,88,L,6);for(let[Tt,Ht]of[[mt-74,mt-.4],[mt+.4,mt+74]])p([S-18,Tt,S-1,Ht],60,88,L,6);p([S-15,ht+2,S,mt-75],56,74,L,5),p([D+79,ht+1,S-4,ht+15],56,74,L,5),p([S-tt,ft,S-1,st],7,56,M,6),p([S-tt+6,ft-2,S-2,st-1],50,64,L,5)}{let D=u(Ve(256,256,lt=>{lt.fillStyle="#17181c",lt.fillRect(0,0,256,256);for(let mt=0;mt<3e3;mt++)lt.fillStyle=mt%2?"rgba(66,68,78,.28)":"rgba(0,0,0,.3)",lt.fillRect(o()*256,o()*256,2,5)}),{roughness:1});d(un.rug.r,un.rug.r,2.4,D,un.rug.x,.4,un.rug.y);let{x:S,y:ht,w:st,l:tt,h:ft}=un.table;p([S-23,ht-32,S+23,ht+32],2.9,7,x),p([S-23,ht+8,S+23,ht+32],7,26,x),p([S-23,ht-32,S+23,ht+32],26,29,x);for(let lt of[-1,1])d(2.2,2.2,ft-30,b,S,29,ht+lt*21);let vt=p([S-st/2,ht-tt/2,S+st/2,ht+tt/2],ft-1,ft,G);vt.castShadow=!1;for(let lt of[-1,1])p([S-st/2,ht+lt*tt/2-.2,S+st/2,ht+lt*tt/2+.2],ft-1,ft,h(8368296,{roughness:.2})),p([S+lt*st/2-.2,ht-tt/2,S+lt*st/2+.2,ht+tt/2],ft-1,ft,h(8368296,{roughness:.2}))}let ut={};{let{y:D,z:S,r:ht}=un.clock,st=c(0,E),tt=ht*2+24,ft=512/tt,vt=new le({transparent:!0,depthWrite:!1,roughness:.4,map:Ve(512,512,Tt=>{Tt.fillStyle="#4a4e55",Tt.textAlign="center",Tt.textBaseline="middle",["twelve","1","2","three","4","5","six","7","8","nine","10","11"].forEach((Ht,rt)=>{let bt=rt*Math.PI/6,Mt=Ht.length>2;Tt.save(),Tt.translate(256+Math.sin(bt)*ht*ft,256-Math.cos(bt)*ht*ft),(rt===0||rt===6)&&Tt.rotate(-Math.PI/2),Tt.font=Mt?"700 34px system-ui, sans-serif":`700 ${Ht==="7"?66:52}px Georgia, serif`,Tt.fillText(Ht,0,0),Tt.restore()})})}),lt=f(new ke(tt,tt).rotateY(-Math.PI/2),vt,E-1.2,S,D,st);lt.castShadow=!1;let mt=f(new _e(3.6,3.6,1.6,28).rotateZ(Math.PI/2),b,E-1.6,S,D,st);mt.castShadow=!1;for(let[Tt,Ht,rt,bt]of[["h",20,2.6,2.8],["m",31,1.7,3.4]]){let Mt=f(new Re(.4,Ht+6,rt).translate(0,Ht/2-3,0),h(4014150,{roughness:.3,metalness:.3}),E-bt,S,D,st);Mt.castShadow=!1,ut[Tt]=Mt}}{let{y0:D,y1:S,z0:ht,z1:st}=un.ac,tt=c(0,E),ft=h(16053232,{roughness:.25});p([E-21,D,E-.6,S],ht+3,st,ft,4,tt),p([E-16,D+1,E-.6,S-1],ht,ht+8,ft,3,tt),p([E-21.2,D+6,E-18,S-6],ht+6.5,ht+7.1,h(5593180),0,tt),p([E-19,D+7,E-12,S-7],ht+1.6,ht+2.6,h(14277339),0,tt)}let X={};{let D=un.strip,S=F("lamp","pasek_salon"),ht=new le({color:15132392,roughness:.6,emissive:0}),st=ft=>{ft.rotation.y=Math.PI/4,ft.castShadow=!1,ft.userData.keep=ft.userData.solid=!0};st(f(new Re(2,D.h,1),b,D.x-.7,D.h/2+.3,D.y+.7,S)),st(f(new Re(2.2,D.h,1.4),ht,D.x,D.h/2+.3,D.y,S)),f(new Re(20,D.h,20),Pi,D.x-7,D.h/2+.3,D.y+7,S).castShadow=!1;let tt=(ft,vt,lt)=>{let mt=e-6,Tt=Gh(new ke(ft,mt),Ht=>.12/(.12+(Ht*ft/55)**2)*(1-Ht)**1.2,{to:mt/D.h,spread:.075,tint:vt?14210772:11065558,strength:.95});return lt(Tt.mesh,ft,mt),c(vt?0:1,vt?E:A).add(Tt.mesh),Tt};X.pasek_salon={on:!1,rgb:[255,255,255],power:0,full:D.power,tape:ht,glows:[tt(68,0,(ft,vt,lt)=>{ft.scale.x=-1,ft.position.set(E-vt/2,lt/2,A+.95)}),tt(170,1,(ft,vt,lt)=>{ft.rotation.y=-Math.PI/2,ft.position.set(E-.95,lt/2,A+vt/2)})]}}{let D=F("lamp","pasek_rtv"),S=new le({color:15132392,roughness:.6,emissive:0}),ht=z.y1-z.y0,st=f(new Re(1.2,ht-4,.6).rotateX(Math.PI/2),S,C-5,z.z0-.4,(z.y0+z.y1)/2,D);st.castShadow=!1,p([C-6,z.y0,C+20,z.y1],.4,z.z0-.5,Pi,0,D).castShadow=!1;let tt=z.d+95,ft=45,vt=Gh(new ke(tt,ht+2*ft).rotateX(-Math.PI/2),lt=>{let mt=lt*tt-(z.d-5);return mt<0?.55+.45*Math.exp(-((mt/16)**2)):1/(1+(mt/20)**2)*(1-mt/100)},{from:-ft/ht,to:1+ft/ht,spread:.07,tint:11775142,strength:1});vt.mesh.position.set(v+.8+tt/2,.75,(z.y0+z.y1)/2),D.add(vt.mesh),X.pasek_rtv={on:!1,rgb:[255,255,255],power:0,full:un.under.power,tape:S,glows:[vt]}}let q=un.lamp,B=new le({color:16184302,roughness:.4,emissive:0});{let D=F("room","salon"),S=[],ht=tt=>Math.sin(tt*Math.PI)*9,st=e-13;S.push(f(new _e(8,8,2.4,36),Q,q.x,e-2,q.y,D));for(let tt of[-3.5,3.5]){let ft=new In(Array.from({length:13},(vt,lt)=>{let mt=lt/6-1;return new ot(q.x+mt*48,st,q.y+ht(mt)+tt)}));S.push(f(new Sn(ft,40,.8,8),b,0,0,0,D),y([q.x+tt,st,q.y+tt*.8],[q.x+tt,e-2,q.y+tt*.8],.6,b,D))}for(let tt of[-.84,-.28,.28,.84]){let ft=q.x+tt*48,vt=q.y+ht(tt);S.push(p([ft-1.5,vt-6,ft+1.5,vt+6],st-1,st+1,Q,0,D),d(1.4,1.4,5,b,ft,st-6,vt,D)),S.push(d(4.4,4.4,17,B,ft,st-23,vt,D),d(5.6,5.6,19,G,ft,st-24.5,vt,D))}for(let tt of S)tt.castShadow=!1}let V=new Me;V.visible=!1,a.add(V);let it={};{let D=un.tree,S=F("lamp","choinka",V),ht=h(2639930,{roughness:1,side:we,flatShading:!0});d(13,10,22,h(9182244,{roughness:.6}),D.x,.4,D.y,S),d(2.5,3,30,h(5915184),D.x,20,D.y,S);let st=9,tt=26,ft=Mt=>D.r*Math.max(.05,1-((Mt-tt)/(D.h-tt))**1.15);for(let Mt=0;Mt<st;Mt++){let kt=tt+(D.h-tt)*Mt/st,Ft=ft(kt),Jt=44,te=new As(Ft,30-Mt*.9,Jt,1,!0),Bt=te.attributes.position;for(let Pt=0;Pt<Bt.count;Pt++)if(Bt.getY(Pt)<0){let Ut=Pt%(Jt+1)%Jt,Xt=(Ut%2?.74:1)*(.9+.1*Math.sin(Ut*2.7+Mt));Bt.setXYZ(Pt,Bt.getX(Pt)*Xt,Bt.getY(Pt)+(Ut%2?4:-1.5),Bt.getZ(Pt)*Xt)}te.computeVertexNormals(),f(te,ht,D.x,kt+12,D.y,S).rotation.y=Mt*1.3}let vt=(Mt,kt,Ft=.93)=>[D.x+Math.cos(kt)*ft(Mt)*Ft,Mt,D.y+Math.sin(kt)*ft(Mt)*Ft],lt=[h(1911902,{roughness:.2,metalness:.3}),h(13225686,{roughness:.2,metalness:.4})];for(let Mt=0;Mt<34;Mt++){let kt=tt+6+(D.h-tt-24)*Mt/34,[Ft,Jt,te]=vt(kt,Mt*2.4);f(new ve(3,14,10),lt[Mt%2],Ft,Jt,te,S)}for(let[Mt,kt,Ft,Jt]of[[5,0,1.7,h(11450831,{roughness:.4,metalness:.3})]]){let te=Array.from({length:90},(Bt,Pt)=>new ot(...vt(tt+8+(D.h-tt-20)*Pt/89,kt+Pt/89*Mt*6.283,.95)));f(new Sn(new In(te),260,Ft,6),Jt,0,0,0,S)}let mt=130,Tt=[3101439,15266047].map(Mt=>{let kt=new ni(new ve(1.25,8,6),new on({color:Mt,toneMapped:!1}),mt/2);return kt.visible=!1,S.add(kt),kt}),Ht=new Oe;for(let Mt=0;Mt<mt;Mt++)Tt[Mt%2].setMatrixAt(Mt>>1,Ht.makeTranslation(...vt(tt+4+(D.h-tt-12)*Mt/mt,Mt*2.39996,.99)));d(.2,1.6,12,lt[1],D.x,D.h,D.y,S);let rt=Ve(32,32,Mt=>{let kt=Mt.createRadialGradient(16,16,0,16,16,16);kt.addColorStop(0,"rgba(255,255,255,.85)"),kt.addColorStop(.3,"rgba(255,255,255,.3)"),kt.addColorStop(1,"rgba(255,255,255,0)"),Mt.fillStyle=kt,Mt.fillRect(0,0,32,32)}),bt=[4877567,13622527].map((Mt,kt)=>{let Ft=Array.from({length:mt/2},(Bt,Pt)=>Pt*2+kt).flatMap(Bt=>vt(tt+4+(D.h-tt-12)*Bt/mt,Bt*2.39996,1.03)),Jt=new Be;Jt.setAttribute("position",new he(Ft,3));let te=new xr(Jt,new Ws({map:rt,color:Mt,size:24,transparent:!0,depthWrite:!1,blending:hs,toneMapped:!1}));return te.visible=!1,te.raycast=()=>{},S.add(te),te});it.choinka=Mt=>{[...Tt,...bt].forEach(kt=>{kt.visible=Mt}),Ot("choinka",Mt&&[[.2,.32,1.25],[.42,.57,1.25],[.37,.52,1.25]])}}{let D=F("lamp","domki",V),S=h(15987697,{roughness:.9}),ht=new le({color:8018490,emissive:16754240,emissiveIntensity:0}),st=(Pt,Ut,Xt,jt,de,Qt)=>{let Qe=z.h+3;p([Pt-jt/2,Ut-Xt/2,Pt+jt/2,Ut+Xt/2],Qe,Qe+de,Qt,0,D);let yn=new ye([[-Xt/2-1,0],[Xt/2+1,0],[0,Xt*.55]].map(Ii=>new Dt(...Ii)));f(new De(yn,{depth:jt+2,bevelEnabled:!1}).rotateY(Math.PI/2),S,Pt-jt/2-1,Qe+de,Ut,D);for(let Ii of Xt>8?[-.25,.25]:[0]){let oi=p([Pt+jt/2,Ut+Ii*Xt-1,Pt+jt/2+.3,Ut+Ii*Xt+1],Qe+de*.3,Qe+de*.75,ht,0,D);oi.castShadow=!1}},tt=v+25,ft=h(11028538),vt=h(14203274);for(let Pt of[z.y1-36,z.y0+18])p([tt-10,Pt-12,tt+10,Pt+12],z.h,z.h+3,S,1.2,D);st(tt-1,z.y1-36,15,11,8,ft),st(tt-4,z.y0+12,9,8,7,vt),st(tt+1,z.y0+21,8,8,6,ft),d(.3,2,12,ft,tt-4,z.h+3,z.y0+20,D);for(let[Pt,Ut]of[[tt+6,z.y1-27],[tt-5,z.y1-46],[tt+6,z.y0+9]])d(.1,2.6,9,h(3955272),Pt,z.h+3,Ut,D);it.domki=Pt=>{ht.emissiveIntensity=Pt?1.4:0,Ot("domki",Pt&&[[1,.42,.1],[1,.42,.1]])};let lt=h(12098140,{roughness:.45,metalness:.35}),mt=h(15326388,{roughness:.5}),Tt=h(14605014,{roughness:1}),Ht=h(4874568,{roughness:1}),rt=new ye(Array.from({length:72},(Pt,Ut)=>{let Xt=Ut/72*Math.PI*2,jt=Ut%6===0&&Math.abs(Math.cos(Xt))<.9?.6:1;return new Dt(Math.cos(Xt)*19*jt,Math.sin(Xt)*10.5*jt)}));f(new De(rt,{depth:.3,bevelEnabled:!1}).rotateX(-Math.PI/2).rotateY(Math.PI/2),lt,tt+5,z.h+.1,187,V);for(let[Pt,Ut]of[[210,1],[163,-1]]){f(new ve(1,20,16).scale(4.6,5.6,5),Tt,tt,z.h+5.4,Pt,V),f(new ve(1.1,12,10),h(14855574),tt+4.6,z.h+8.4,Pt,V);for(let de of[-3,3])f(new ve(1.9,14,12),S,tt+6,z.h+1.9,Pt+de,V);let Xt=new As(4.9,20,20,8,!0),jt=Xt.attributes.position;for(let de=0;de<jt.count;de++){let Qt=(jt.getY(de)+10)/20;jt.setZ(de,jt.getZ(de)+Ut*Qt*Qt*1.6)}Xt.computeVertexNormals(),f(Xt,S,tt,z.h+18.5,Pt,V)}for(let[Pt,Ut,Xt]of[[195.5,9,9.5],[177,8.5,9]]){let jt=tt+4,de=z.h+.4;p([jt-Ut/2,Pt-Ut/2,jt+Ut/2,Pt+Ut/2],de,de+Xt,lt,.4,V),p([jt-Ut/2-.15,Pt-.8,jt+Ut/2+.15,Pt+.8],de,de+Xt+.15,mt,0,V),p([jt-.8,Pt-Ut/2-.15,jt+.8,Pt+Ut/2+.15],de,de+Xt+.15,mt,0,V);for(let Qt of[-1,1])f(new cn(1.5,.4,8,18).rotateX(Qt*.7),mt,jt,de+Xt+1.4,Pt+Qt*1.4,V).rotation.y=Math.PI/2;for(let Qt=0;Qt<9;Qt++)f(new As(.9,8,6).translate(0,4,0),Ht,jt-3,de+Xt-.5,Pt,V).rotation.set((Qt-4)*.36,0,.25+Qt%3*.2)}for(let[Pt,Ut,Xt,jt]of[[1062,62,11542058,8198176],[1070,80,12172482,9277332]]){let de=h(Xt,{roughness:1});for(let Qt of[-4,4])d(1.6,1.8,44,h(jt),Pt+Qt,.4,Ut,V);f(new ve(1,18,14).scale(9,13,8),h(6974064),Pt,54,Ut,V),f(new ve(6.5,16,12),S,Pt,66,Ut+3,V),d(.6,7.5,46,de,Pt,70,Ut,V)}let bt=h(11102015,{roughness:1}),Mt=h(14997702,{roughness:1}),kt=h(10194822,{roughness:1}),Ft=h(6175270,{roughness:1}),Jt=h(1513242,{roughness:.4}),te=(Pt,Ut,Xt,jt,de,[Qt,Qe,yn]=[1,1,1])=>f(new ve(Pt,20,14).scale(Qt,Qe,yn),Ut,Xt,jt,de,V);un.moose.forEach(([Pt,Ut],Xt)=>{let jt=62-Xt*5,de=Xt?1:-1;for(let Qt of[-3.4,3.4])y([Pt+Qt,2,Ut],[Pt+Qt,jt,Ut],1.3,bt,V),te(2.6,Jt,Pt+Qt,2.2,Ut+1.4,[1,.8,1.5]);te(8,Xt?Mt:bt,Pt,jt+3,Ut,[1,.7,.85]);for(let Qt=0;Qt<4;Qt++)te(8.6-Qt*.7,Mt,Pt,jt+7+Qt*4.6,Ut,[1,.42,.85]);for(let Qt of[-1,1])y([Pt+Qt*7,jt+20,Ut],[Pt+Qt*11.5,jt+8,Ut+3],2.4,Mt,V),te(2.4,bt,Pt+Qt*11.8,jt+6.4,Ut+3.2);for(let Qt of[0,1,2])te(.8,Jt,Pt,jt+8.4+Qt*4.6,Ut+7.2-Qt*.5);te(6,bt,Pt,jt+28,Ut+1,[.95,1.1,.95]),te(5.4,bt,Pt,jt+25,Ut+6,[1.15,.8,1]);for(let Qt of[-1,1])te(1.4,S,Pt+Qt*2.3,jt+31,Ut+5.8),te(.7,Jt,Pt+Qt*2.3,jt+31,Ut+7),y([Pt+Qt*5,jt+31,Ut],[Pt+Qt*11,jt+35,Ut],1,Ft,V),y([Pt+Qt*8.5,jt+33.4,Ut],[Pt+Qt*9.4,jt+39,Ut],.9,Ft,V);for(let Qt=0;Qt<7;Qt++)d(5.2-Qt*.68,5.6-Qt*.68,3.4,Qt%2?kt:Mt,Pt+de*Qt*Qt*.16,jt+32.5+Qt*3.2,Ut,V);te(2.7,Mt,Pt+de*7.5,jt+56,Ut)});{let{x:Pt,y:Ut,w:Xt,h:jt}=un.gift,de=h(11866655,{roughness:.45}),Qt=Xt/2;p([Pt-Qt,Ut-Qt,Pt+Qt,Ut+Qt],.4,jt,S,.3,V),p([Pt-1.4,Ut-Qt-.2,Pt+1.4,Ut+Qt+.2],.5,jt+.25,de,0,V),p([Pt-Qt-.2,Ut-1.4,Pt+Qt+.2,Ut+1.4],.5,jt+.25,de,0,V);for(let Qe of[-1,1])f(new cn(3,1,8,20).scale(1.3,.8,1.4),de,Pt+Qe*4,jt+2.4,Ut,V).rotation.z=Qe*.35}{let{x:Pt,y:Ut,r:Xt}=un.bauble,jt=h(12753466,{roughness:.3,metalness:.5}),de=h(12728870,{roughness:.8}),Qt=h(10246708,{roughness:.8}),Qe=h(15124900,{roughness:.8}),yn=te(Xt,new le({color:15266552,transparent:!0,opacity:.17,roughness:.04,depthWrite:!1}),Pt,Xt+.6,Ut);yn.castShadow=!1;let Ii=f(new ve(Xt,40,28),new gi({transparent:!0,depthWrite:!1,clipping:!0,vertexShader:`#include <clipping_planes_pars_vertex>
varying vec3 n, v; void main(){ vec4 mvPosition = modelViewMatrix * vec4(position, 1.); n = normalize(normalMatrix * normal); v = normalize(-mvPosition.xyz); gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
}`,fragmentShader:`#include <clipping_planes_pars_fragment>
varying vec3 n, v; void main(){
#include <clipping_planes_fragment>
float k = pow(1. - abs(dot(normalize(n), normalize(v))), 3.); gl_FragColor = vec4(.82, .9, .96, k * .55); }`}),Pt,Xt+.6,Ut,V);Ii.castShadow=!1,d(5.4,5.8,7,jt,Pt,Xt*2-.6,Ut,V),f(new cn(2.4,.5,8,20),jt,Pt,Xt*2+8,Ut,V),d(12,13,1.6,S,Pt,2.6,Ut,V),te(8.6,de,Pt,14,Ut,[1,1.25,.9]),te(7.2,Qt,Pt,29,Ut,[1,1.2,.95]),te(4.6,Qe,Pt,26.4,Ut+4.4,[1.1,.9,.8]),te(2,de,Pt,28.6,Ut+8),te(2.6,Qe,Pt,33.6,Ut+5,[.8,1.5,.7]);for(let oi of[-1,1])te(.9,Jt,Pt+oi*2.8,31.6,Ut+6.1),te(2.4,Qt,Pt+oi*7.4,34.5,Ut,[1.3,.7,.5]),y([Pt+oi*3,36,Ut],[Pt+oi*6,43,Ut],.8,Ft,V),y([Pt+oi*4.6,39.6,Ut],[Pt+oi*8,41,Ut],.7,Ft,V);te(3,h(5012026,{roughness:.9}),Pt,13,Ut+7,[1.3,.6,.5])}let Bt=c(1,A);V.add(Bt);for(let[Pt,Ut,Xt]of[[1022,178,15921646],[1150,182,11739180]]){let jt=new ye(Array.from({length:14},(de,Qt)=>{let Qe=Qt*Math.PI/7,yn=Qt%2?9:27;return new Dt(Math.sin(Qe)*yn,Math.cos(Qe)*yn)}));f(new De(jt,{depth:1,bevelEnabled:!0,bevelThickness:3.5,bevelSize:.1,bevelOffset:-4,bevelSegments:1}),h(Xt,{roughness:.9,flatShading:!0}),Pt,Ut,A+20,Bt),y([Pt,Ut+24,A+20.5],[Pt,228,A+20.5],.2,S,Bt)}}let j=Q0({root:i,kit:l,season:V,wallHeight:e}),J=K0({root:i,kit:l,season:V,wallHeight:e}),ct=un.tree,_t=un.strip,dt=D=>(D+.5)/4,K={pasek_salon:[0,1,2,3].map(D=>({at:[_t.x-14,_t.y+14,_t.h*dt(D)],reach:60})),pasek_rtv:[0,1,2,3].map(D=>({at:[C+4,z.y1-(z.y1-z.y0)*dt(D),7],reach:45})),choinka:[45,90,135].map(D=>({at:[ct.x,ct.y,D],reach:75})),domki:[z.y1-36,z.y0+18].map(D=>({at:[v+38,D,z.h+9],reach:22}))},Vt=X0(i,Object.values(K).flat(),v-1);for(let D of new Set([...R(),...s]))Vt.patch(D),j.patch(D),J.patch(D);function Ot(D,S){let ht=Object.keys(K),st=ht.slice(0,ht.indexOf(D)).reduce((tt,ft)=>tt+K[ft].length,0);Vt.set(st,K[D].map((tt,ft)=>S?S[ft]:[0,0,0]))}let zt={bulb:Vn(i,q.x,q.z,q.y),on:!1,rgb:[255,255,255],power:0},Nt={on:!1,rgb:[255,255,255],power:0},Yt=()=>{let D=[zt,...Object.values(X),Nt,...[...j.lamps,...J.lamps].map(S=>({...S,power:S.level*8}))];_(zt.on?n.eye("salon",zt.power*q.adapt):1,Bi(D,.004),s)},$t=(D,S)=>{let ht=X[D];ht.on=!!S,Ot(D,S&&Vf(S,4,0,1,.14).map(st=>st.map(tt=>tt*.9)));for(let st of ht.glows)st.show(S);if(S){let{rgb:st,level:tt}=tm(S);Object.assign(ht,{rgb:st,power:ht.full*tt}),ht.tape.emissive.setRGB(...st.map(ft=>ft/255),fe),ht.tape.emissiveIntensity=tt}else ht.tape.emissiveIntensity=0;Yt()},ne;return{refreshShadows:zt.bulb.refresh,adapt:Yt,setCeiling(D,S,ht=1){Object.assign(zt,{on:D,rgb:S,power:q.power*(.3+.7*ht)}),zt.bulb.set(D,S,zt.power),B.emissive.setRGB(...S.map(st=>st/255),fe),B.emissiveIntensity=D?.4+.6*ht:0,Yt()},setLamp(D,S,ht,st=1){J0.includes(D)?(j.setLamp(D,S,ht,st),Yt()):j0.includes(D)?(J.setLamp(D,S,ht,st),Yt()):it[D]?it[D](S):$t(D,S?Array(24).fill((ht??[255,255,255]).map(tt=>tt*(.35+.65*st))):null)},setLeds(D,S){$t(D,S)},setTv(D,S){let ht=JSON.stringify([D,S]);if(ht===ne)return;ne=ht,k.map?.dispose();let st=D===null?null:Y0(D);if(st){let tt=new Un(st);tt.colorSpace=fe,tt.anisotropy=8,k.map||(k.needsUpdate=!0),k.map=tt}if(Z.material=st?k:T,Nt.on=H.visible=!!(st&&S),Nt.on){let tt=document.createElement("canvas");tt.width=16,tt.height=9,tt.getContext("2d").drawImage(st,0,0,16,9);let ft=document.createElement("canvas");ft.width=96,ft.height=54;let vt=ft.getContext("2d");vt.drawImage(tt,0,0,96,54);let lt=vt.getImageData(0,0,96,54).data,mt=Array.isArray(S)&&S,{rgb:Tt,level:Ht}=Y((rt,bt)=>{if(mt)return mt;let Mt=(Math.min(53,Math.floor((1-bt)*54))*96+Math.min(95,Math.floor(rt*96)))*4,kt=[lt[Mt],lt[Mt+1],lt[Mt+2]];return kt.map(Ft=>Ft*Math.min(2.2,200/Math.max(80,...kt)))});Object.assign(Nt,{rgb:Tt,power:5*Ht})}Yt()},setAquarium(D,S=1){let ht=D?.35+.65*S:0;pt.emissiveIntensity=ht,gt.emissiveIntensity=.7*ht,yt.show(D?Array(8).fill([190,235,240].map(st=>st*ht)):null)},setSeason(D){return V.visible===D?!1:(V.visible=D,zt.bulb.refresh(),!0)},setTime(D,S){let ht=D%12+S/60;ut.m.rotation.x=S*Math.PI/30,ut.h.rotation.x=ht*Math.PI/6}}}var nm=[7,14,21].flatMap(i=>Array.from({length:8},(t,e)=>[Math.cos(e*Math.PI/4)*i,Math.sin(e*Math.PI/4)*i])),im=i=>!!i&&["lamp","room","outdoor"].includes(i[0]),Ja=i=>{for(;i;i=i.parent)if(i.userData.tap)return i.userData.tap;return null},sm=(i=400,t=40)=>{let e=null;return(n,s,r)=>{let o=!!e&&n!==void 0&&r-e[2]<=i&&Math.hypot(n-e[0],s-e[1])<=t;return e=o||n===void 0?null:[n,s,r],o}};var rm=[[5.5,0],[6,5],[8.1,11.2],[11.9,16.6],[16.6,19.8],[21.6,21.4]],gb=[[6.5,0],[7,4.8],[9,10.4],[12.7,15.5],[17.1,18.7],[21.8,20.3]],xb=[[21.3,22.1],[19.6,22.1],[16.6,21.3],[11.9,18.9],[7.3,14.6],[5,11.6],[3.1,10.7],[0,10.5]],Xf={w:8,d:21.8,h:22.1};function om(i,t){let e=new le({color:3554624,roughness:.55}),n=a=>new Cs(a.map(c=>new Dt(...c))).getPoints(28),s=(a,c)=>new De(new ye([...a,...c]),{depth:Xf.w,bevelEnabled:!1}).translate(0,0,-Xf.w/2),r=s([new Dt(0,0),...n(rm)],n(xb)),o=s(n(rm),n(gb).reverse()),l={};for(let{id:a,x:c,y:h,dir:u,top:f}of Ki){l[a]??=new le({color:15330542,roughness:.35,emissive:0});let p=new Me;p.position.set(c,f-Xf.h,h),p.rotation.y=-u*Math.PI/2,p.userData.tap=["outdoor",a];for(let[d,y]of[[r,e],[o,l[a]]]){let m=new Ge(d,y);m.castShadow=m.receiveShadow=!0,p.add(m)}i.add(p)}return{set(a,c,h=[255,226,186],u=1){let f=l[a];if(!f)return;let p=new oe().setRGB(...h.map(y=>y/255),fe),d=c?.4+.6*u:0;f.emissive.copy(p),f.emissiveIntensity=d,Ki.forEach((y,m)=>{y.id===a&&t.uniforms.uSconceCol.value[m].copy(p).multiplyScalar(d*70)})}}}var sr=i=>i*Math.PI/180,Vh=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)};function lm(i,t,e=0){let n=sr(i-e),s=sr(t);return[Math.sin(n)*Math.cos(s),Math.sin(s),-Math.cos(n)*Math.cos(s)]}var _b={sunny:0,"clear-night":0,windy:.2,partlycloudy:.45,"windy-variant":.6},yb=["rainy","pouring","lightning","lightning-rainy","hail","snowy-rainy","fog"];function cm(i){if(!i||["unavailable","unknown"].includes(i.state))return{clouds:0,wet:!1};let t=i.attributes?.cloud_coverage;return{clouds:typeof t=="number"?t/100:_b[i.state]??1,wet:yb.includes(i.state)}}function hm(i,{clouds:t=0,wet:e=!1}={}){let n=Vh(-6,10,i);return{dusk:n,day:n*(e?.78:.95-.08*t),direct:Vh(-.6,7,i)*(1-Vh(.3,.95,t)),warm:1-Vh(1,22,i),clouds:t}}var ri=8,rr=16,Dn=Math.ceil((Pe.w+2*rr)/ri),Qi=Math.ceil((Pe.d+2*rr)/ri),vb=380,qf=([i,t,e,n],s,r)=>s>=i&&s<e&&r>=t&&r<n,bb=Ar.map(i=>Rr.find(({hinge:[t,e]})=>t>=i[0]&&t<=i[2]&&e>=i[1]&&e<=i[3])?.id??ir.id),Mb=0,um=1,Wh=2,fm=3,dm=4,Sb=(()=>{let i=new Uint8Array(Dn*Qi),t=new Uint8Array(Dn*Qi),e=new Uint8Array(Dn*Qi);for(let n=0;n<Qi;n++)for(let s=0;s<Dn;s++){let r=(s+.5)*ri-rr,o=(n+.5)*ri-rr,l=s+Dn*n,a=(u,f)=>u<0||f<0||u>Pe.w||f>Pe.d||u>Cn.x0&&u<Cn.x1&&f>Cn.y;if(a(r,o)){i[l]=Wh;continue}e[l]=[[-16,0],[16,0],[0,-16],[0,16]].some(([u,f])=>a(r+u,o+f))?1:0;let c=Ar.findIndex(u=>qf(u,r,o)),h=Zn.findIndex(u=>qf(u.rect,r,o));c>=0?(i[l]=dm,t[l]=c):h>=0?(i[l]=fm,t[l]=h):i[l]=[...Ih,nr].some(u=>qf(u,r,o))?Mb:um}return{kind:i,ref:t,skin:e}})(),am=null;function pm(i={},t={}){let{kind:e,ref:n,skin:s}=Sb,r=Dn*Qi,o=am??new Float32Array(r),l=new Float32Array(r),a=new Float32Array(r),c=(ri/vb)**2;for(let d=0;d<r;d++)if(e[d]===um)l[d]=1;else if(e[d]===fm){let y=Zn[n[d]];l[d]=1,a[d]=.5*(1-(i[y.id]??0))*(y.z1-y.z0)/230}else if(e[d]===dm){let y=bb[n[d]],m=t[y]??0;l[d]=m,y==="wejsciowe"&&(a[d]=.5*m)}let h=[];for(let d=0;d<r;d++)l[d]>0&&h.push(d);for(let d=0;d<500;d++){let y=0;for(let m of h){let g=l[m],_=Math.min(g,l[m-1]),R=Math.min(g,l[m+1]),v=Math.min(g,l[m-Dn]),A=Math.min(g,l[m+Dn]),E=a[m]+_*o[m-1]+R*o[m+1]+v*o[m-Dn]+A*o[m+Dn],x=a[m]+c+_+R+v+A,M=1.965*(E/x-o[m]);o[m]+=M,M>y?y=M:-M>y&&(y=-M)}if(y<2e-5)break}for(let d=0;d<r;d++)l[d]||(o[d]=0);am=o;let u=new Float32Array(r),f=new Float32Array(r),p=new Uint8Array(r);for(let d=0;d<r;d++)(e[d]===Wh||s[d])&&(f[d]=1),l[d]>0&&(u[d]=Math.min(1,Math.max(0,o[d])**.75*1.12),p[d]=1),e[d]===Wh&&(u[d]=1);for(let d=0;d<4;d++){let y=[];for(let m=1;m<Qi-1;m++)for(let g=1;g<Dn-1;g++){let _=g+Dn*m;if(p[_]||e[_]===Wh)continue;let R=[_-1,_+1,_-Dn,_+Dn].filter(v=>p[v]);R.length&&y.push([_,R.reduce((v,A)=>v+u[A],0)/R.length])}for(let[m,g]of y)u[m]=g,p[m]=1}return{level:u,open:f}}function mm({level:i},[t,e,n,s]){let r=0,o=0;for(let l=e+ri;l<s-ri;l+=ri)for(let a=t+ri;a<n-ri;a+=ri)r+=i[Math.floor((a+rr)/ri)+Dn*Math.floor((l+rr)/ri)],o++;return r/o}function gm(i,t,e){let n=i.getTime()/864e5-10957.5,s=n/36525,r=(280.46646+36000.76983*s)%360,o=sr(357.52911+35999.05029*s),l=(1.914602-.004817*s)*Math.sin(o)+.019993*Math.sin(2*o)+289e-6*Math.sin(3*o),a=sr(r+l-.00569),c=sr(23.439291-.0130042*s),h=Math.asin(Math.sin(c)*Math.sin(a)),u=Math.atan2(Math.cos(c)*Math.sin(a),Math.cos(a)),f=sr((280.46061837+360.98564736629*n+e)%360)-u,p=sr(t),d=Math.asin(Math.sin(p)*Math.sin(h)+Math.cos(p)*Math.cos(h)*Math.cos(f))/Math.PI*180,y=Math.atan2(-Math.sin(f)*Math.cos(h),Math.sin(h)*Math.cos(p)-Math.cos(h)*Math.cos(f)*Math.sin(p))/Math.PI*180,m=d>-1?1.02/Math.tan(sr(d+10.3/(d+5.11)))/60:0;return{azimuth:(y+360)%360,elevation:d+m}}function xm(i,t){i.updateWorldMatrix(!0,!1);let e=new Uint8Array(Dn*Qi*4),n=new ci(e,Dn,Qi);n.magFilter=n.minFilter=Mn;let s={uDayMap:{value:n},uDayInv:{value:i.matrixWorld.clone().invert()},uDayIn:{value:new oe},uDark:{value:new oe},uDayOut:{value:new oe}},r=f=>f.toFixed(1),o=new WeakSet,l=Ie.lights_fragment_begin,a="irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );",c="getDirectionalLightInfo( directionalLight, directLight );";if(!l.includes(a)||!l.includes(c))throw new Error("Inna wersja three: lights_fragment_begin");let h=`vec3 dayN = mat3(uDayInv) * inverseTransformDirection(normal, viewMatrix);
    vec2 dayAt = texture2D(uDayMap, (vDay.xz + dayN.xz * 4.0 + ${r(rr)}) / vec2(${r(Dn*ri)}, ${r(Qi*ri)})).rg;
    if (vDay.y > ${r(t-.6)}) dayAt = vec2(1.0);
    vec3 dayLevel = mix(uDark + uDayIn * dayAt.r, uDayOut, dayAt.g);
    `+l.replace(a,a.replace(");",") * dayLevel;")).replace(c,`${c}
      #if UNROLLED_LOOP_INDEX >= NUM_DIR_LIGHT_SHADOWS
        directLight.color *= dayLevel;
      #endif`),u=f=>{if(!f.isMeshStandardMaterial||o.has(f))return;o.add(f);let p=f.onBeforeCompile,d=f.customProgramCacheKey();f.onBeforeCompile=(y,m)=>{p.call(f,y,m),Object.assign(y.uniforms,s),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; varying vec3 vDay;`).replace("#include <project_vertex>",`#include <project_vertex>
          vec4 dayP = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            dayP = instanceMatrix * dayP;
          #endif
          vDay = (uDayInv * modelMatrix * dayP).xyz;`),y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
uniform mat4 uDayInv; uniform sampler2D uDayMap; uniform vec3 uDayIn, uDark, uDayOut; varying vec3 vDay;`).replace("#include <lights_fragment_begin>",h)},f.customProgramCacheKey=()=>d+"|day",f.needsUpdate=!0};return{uniforms:s,cover(f){f.traverse(p=>{for(let d of[p.material].flat())d&&u(d)})},fill({level:f,open:p}){for(let d=0;d<Dn*Qi;d++)e[d*4]=f[d]*255,e[d*4+1]=p[d]*255,e[d*4+3]=255;n.needsUpdate=!0}}}function _m(i,t){let e=19,n=()=>(e=e*16807%2147483647)/2147483647,s=6,r=Ve(2048,s*96,(p,d,y)=>{let m=y/s;for(let g=0;g<s;g++){p.save(),p.beginPath(),p.rect(0,g*m,d,m),p.clip(),p.fillStyle=["#8c664b","#85604a","#916b4e","#7f5b44","#8a644c","#947052"][g],p.fillRect(0,g*m,d,m);for(let _=0;_<90;_++){let R=n()*d,v=(g+n())*m,A=d*(.08+n()*.3),E=n()*10-5;p.globalAlpha=.12+n()*.3,p.strokeStyle=n()<.62?"#4d3427":"#b18c70",p.lineWidth=.8+n()*(_%9?1.6:5),p.beginPath(),p.moveTo(R,v),p.bezierCurveTo(R+A*.3,v+E,R+A*.7,v-E,R+A,v),p.stroke()}p.restore()}});r.wrapS=An;let o=t.apply(new le({map:r,roughness:.75})),[l,a]=$a.x,c=(p,d,y,m,g,_,R=.4)=>{let v=m-p,A=g-d,E=_-y,x=new gs(v,E,A,3,R),{position:M,uv:Q}=x.attributes,b=Math.floor(n()*s),L=n(),G=v>A,F=Math.max(G?A:v,E);for(let z=0;z<M.count;z++){let C=G?M.getX(z):M.getZ(z),P=(Math.max(G?A:v,E)===E?M.getY(z):G?M.getZ(z):M.getX(z))/F+.5;Q.setXY(z,C/330+L,(b+.04+P*.92)/s)}i(x,o).position.set((p+m)/2,(y+_)/2,(d+g)/2)};for(let[p,d,y,m,g]of $a.levels){let _=(d-p)/g;for(let v=0;v<g;v++){let A=v===g-1;c(l,p+v*_+.25,y-(A?3.4:2.4),a,p+(v+1)*_-.25+(A?1.2:0),y,A?1.6:.4)}c(l,d-2,m,a,d-.4,y-3);let R=Math.max(p,Pe.d);for(let v of[l-.6,a-1])c(v,R,m,v+1.6,d-.4,y-2.6)}let h=Cn.y,u=$a.levels[0][2],f=u+$a.skirting;for(let[p,d]of[[l,698],[798.5,a]])c(p,h,u,d,h+1.8,f);c(l,h+1.8,u,l+1.8,Pe.d,f),c(a-1.8,h+1.8,u,a,Pe.d,f)}function ym(i,t){let e=41,n=()=>(e=e*16807%2147483647)/2147483647,s=4,[r,o]=$n.x,l=o-r,a=Ve(1024,s*256,(m,g)=>{for(let _=0;_<s;_++){let R=_*256;m.fillStyle=["#8f5a49","#895546","#94604e","#8c5848"][_],m.fillRect(0,R,g,256);for(let v=0;v<260;v++)m.globalAlpha=.05+n()*.12,m.fillStyle=n()<.5?"#5d372c":"#b98672",m.fillRect(n()*g,R+n()*256,30+n()*160,1+n()*2);m.globalAlpha=1;for(let v=0;v<17;v++){let A=R+11+v*6.3;m.fillStyle="#4a2a21",m.fillRect(0,A,g,2.6),m.fillStyle="rgba(214,166,146,.35)",m.fillRect(0,A+2.6,g,.9)}m.fillStyle="#24130e",m.fillRect(0,R,g,10),m.fillRect(0,R+118,g,12)}});a.wrapS=An,a.anisotropy=16;let c=t.apply(new le({map:a,roughness:.8})),h=t.apply(new le({color:1907224,roughness:1})),u=[],f=(m,g,_,R,v,A,E=.3)=>{let x=R-m,M=v-g,Q=A-_,b=new gs(x,Q,M,2,E),{position:L,normal:G,uv:F}=b.attributes,z=Math.floor(n()*s),C=n();for(let P=0;P<L.count;P++){let N=M>5&&x>5,T=(N?G.getY(P)>.9:Math.abs(G.getY(P))<.5)?.02+(N?L.getZ(P)/M+.5:L.getY(P)/Q+.5)*.46:.6+(L.getY(P)/Q+.5)*.3;F.setXY(P,(x>M?L.getX(P):L.getZ(P))/200+C,1-(z+T)/s)}u.push(b.translate((m+R)/2,(_+A)/2,(g+v)/2))};Bf.forEach(([m,g])=>f(r,m,$n.top-$n.thick,o,g,$n.top));let p=Bf.at(-1)[0],d=$n.gap,y=$n.thick;f(r-d-y,p-d-y,er,o+d+y,p-d,$n.top);for(let m of[r-d-y,o+d])f(m,p-d,er,m+y,-.2,$n.top);i(zi(u),c),i(new Re(l+2*d,1,d-p),h).position.set((r+o)/2,$n.top-y-3,(p-d)/2)}function vm(i,t){let e=[...i,...t],n=(d,y)=>[...new Set(e.flatMap(m=>[m[d],m[y]]))].sort((m,g)=>m-g),s=n("x0","x1"),r=n("y0","y1"),o=n("z0","z1"),l=s.length-1,a=r.length-1,c=o.length-1,h=new Array(l*a*c).fill(null),u=(d,y,m)=>d<0||y<0||m<0||d>=l||y>=a||m>=c?null:h[d+l*(y+a*m)],f=(d,y)=>{let m=s.indexOf(d.x0),g=s.indexOf(d.x1),_=r.indexOf(d.y0),R=r.indexOf(d.y1),v=o.indexOf(d.z0),A=o.indexOf(d.z1);for(let E=v;E<A;E++)for(let x=_;x<R;x++)for(let M=m;M<g;M++)h[M+l*(x+a*E)]=y};i.forEach(d=>f(d,d.tag)),t.forEach(d=>f(d,null));let p=[];for(let d=0;d<c;d++)for(let y=0;y<a;y++)for(let m=0;m<l;m++){let g=u(m,y,d);if(g===null)continue;let[_,R,v,A,E,x]=[s[m],s[m+1],r[y],r[y+1],o[d],o[d+1]],M=(Q,b)=>{u(m+Q[0],y+Q[1],d+Q[2])===null&&p.push({tag:g,dir:Q,pts:b})};M([1,0,0],[[R,v,E],[R,A,E],[R,A,x],[R,v,x]]),M([-1,0,0],[[_,A,E],[_,v,E],[_,v,x],[_,A,x]]),M([0,1,0],[[R,A,E],[_,A,E],[_,A,x],[R,A,x]]),M([0,-1,0],[[_,v,E],[R,v,E],[R,v,x],[_,v,x]]),M([0,0,1],[[_,v,x],[R,v,x],[R,A,x],[_,A,x]]),M([0,0,-1],[[_,A,E],[R,A,E],[R,v,E],[_,v,E]])}return p}var Qa=([i,t,e,n],s,r,o)=>({x0:i,y0:t,x1:e,y1:n,z0:s,z1:r,tag:o});function Yf(i){let t=[[0,0,1316,862],[0,862,383.5,Pe.d],[383.5,862,932.5,894],[932.5,862,1316,Pe.d]],e=[...T0.map(([s,r,o,l,a])=>Qa([s,r,o,l],er,a,"deck")),...t.map(s=>Qa(s,er,0,"wall")),...Ih.map(s=>Qa(s,0,i,"wall"))],n=[...Ar.map(s=>Qa(s,0,_n,null)),...Zn.map(s=>Qa(s.rect,s.z0,s.z1,null))];return vm(e,n)}var{over:kn,soffit:fi}=ui,Kn=Pe.w,Hn=Pe.d,Do=[...Cr,...A0],Xh=Do.length,bm=([i,t,e])=>new oe().setRGB(i/255,t/255,e/255,fe);function Mm(i){i.updateWorldMatrix(!0,!1);let t={uOutside:{value:0},uPlanInv:{value:i.matrixWorld.clone().invert()},uLampPos:{value:Do.map(n=>new ot(n.x,fi,n.y))},uLampCol:{value:Do.map(()=>new oe(0,0,0))},uIcicles:{value:0},uSconcePos:{value:Ki.map(n=>new ot(n.x,n.top-7.5,n.y+n.dir*16))},uSconceCol:{value:Ki.map(()=>new oe(0,0,0))}};return{uniforms:t,apply:n=>(n.onBeforeCompile=s=>{Object.assign(s.uniforms,t),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 uPlanInv; varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <project_vertex>",`#include <project_vertex>
          mat4 toPlan = uPlanInv * modelMatrix;
          vPlan = (toPlan * vec4(transformed, 1.0)).xyz; vPlanN = mat3(toPlan) * objectNormal;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
          uniform float uOutside, uIcicles; uniform vec3 uLampPos[${Xh}]; uniform vec3 uLampCol[${Xh}];
          uniform vec3 uSconcePos[${Ki.length}]; uniform vec3 uSconceCol[${Ki.length}];
          varying vec3 vPlan; varying vec3 vPlanN;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          bool inRecess = vPlan.x > ${(Cn.x0-1).toFixed(1)} && vPlan.x < ${(Cn.x1+1).toFixed(1)} && vPlan.z > ${(Cn.y-20).toFixed(1)};
          bool outer = vPlan.x < 20.0 || vPlan.x > ${(Kn-20).toFixed(1)} || vPlan.z < 20.0 || vPlan.z > ${(Hn-20).toFixed(1)} || inRecess;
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
            for (int i = 0; i < ${Ki.length}; i++) {
              vec3 l = uSconcePos[i] - vPlan; float d = length(l) + 0.001;
              totalEmissiveRadiance += diffuseColor.rgb * uSconceCol[i] * max(dot(n, l / d), 0.0) / (d + 25.0) / (1.0 + d * d / 32000.0);
            }
          }`)},n.customProgramCacheKey=()=>"wash",n)}}function Sm({wash:i,oak:t,wallHeight:e}){let n=new Me,s=(O,T,k=!0)=>{let Z=new Ge(O,T);return Z.castShadow=Z.receiveShadow=k,n.add(Z),Z},r=(O,T,k)=>{let Z=document.createElement("canvas");Z.width=O,Z.height=T,k(Z.getContext("2d"));let w=new Un(Z);return w.colorSpace=fe,w.wrapS=w.wrapT=An,w.anisotropy=16,w},o=new le({color:3488320,roughness:.6}),l=Math.max(ui.fascia,e-25),a=Math.tan(Ln.degToRad(ui.pitch)),c=kn+6,h=Hn/2+c,u=l-6*a+1,f=u+h*a,p=[-c,u,-c],d=[Kn+c,u,-c],y=[Kn+c,u,Hn+c],m=[-c,u,Hn+c],g=[-c+h,f,Hn/2],_=[Kn+c-h,f,Hn/2];{let O=r(512,512,gt=>{let pt=11,yt=()=>(pt=pt*16807%2147483647)/2147483647;for(let ut=0;ut<4;ut++)for(let X=0;X<4;X++){let q=X*128,B=ut*128,V=(yt()-.5)*7,it=gt.createLinearGradient(q,0,q+128,0);for(let[J,ct]of[[0,34],[.12,44],[.38,72],[.62,60],[.88,42],[1,32]])it.addColorStop(J,`rgb(${ct+V},${ct+4+V},${ct+10+V})`);gt.fillStyle=it,gt.fillRect(q,B,128,128);let j=gt.createLinearGradient(0,B,0,B+128);j.addColorStop(0,"rgba(0,0,0,.55)"),j.addColorStop(.16,"rgba(0,0,0,.08)"),j.addColorStop(.85,"rgba(255,255,255,.03)"),j.addColorStop(1,"rgba(255,255,255,.14)"),gt.fillStyle=j,gt.fillRect(q,B,128,128)}}),T=[],k=[],Z=Math.cos(Ln.degToRad(ui.pitch)),w=(gt,pt,yt)=>{for(let ut=1;ut<gt.length-1;ut++)for(let X of[gt[0],gt[ut],gt[ut+1]])T.push(...X),k.push(pt(X)/120,yt(X)/Z/140)};w([m,y,_,g],gt=>gt[0],gt=>Hn+c-gt[2]),w([d,p,g,_],gt=>gt[0],gt=>gt[2]+c),w([p,m,g],gt=>gt[2],gt=>gt[0]+c),w([y,d,_],gt=>gt[2],gt=>Kn+c-gt[0]);let I=new Be;I.setAttribute("position",new he(T,3)),I.setAttribute("uv",new he(k,2)),I.computeVertexNormals(),s(I,new le({map:O,roughness:.6,side:we,shadowSide:we}));for(let[gt,pt]of[[g,_],[p,g],[m,g],[d,_],[y,_]]){let yt=new ot(...gt),ut=new ot(...pt),X=yt.distanceTo(ut),q=s(new _r(8,X,4,12),o);q.position.copy(yt).add(ut).multiplyScalar(.5),q.quaternion.setFromUnitVectors(new ot(0,1,0),ut.sub(yt).normalize())}let[U,W,H,Y]=ui.chimney,et=Math.max(ui.chimneyTop,f+15),at=(gt,pt,yt,ut)=>s(new Re(H-U+gt,pt,Y-W+gt),ut).position.set((U+H)/2,yt,(W+Y)/2);at(0,200,et-106,o),at(8,6,et-3,o)}let R=(O,T)=>{let k=new O;return k.moveTo(-T,-T),k.lineTo(Kn+T,-T),k.lineTo(Kn+T,Hn+T),k.lineTo(-T,Hn+T),k.closePath(),k};{let O=R(ye,kn+2);O.holes.push(R(xn,kn-.5)),s(new De(O,{depth:l-fi+1,bevelEnabled:!1}).rotateX(Math.PI/2),o).position.y=l}{let O=r(500,512,w=>{for(let I=0;I<5;I++)w.drawImage(t,I*37,0,100,256,I*100,0,100,512),w.fillStyle="rgba(60,32,8,.75)",w.fillRect(I*100,0,5,512),w.fillStyle="rgba(255,225,170,.25)",w.fillRect(I*100+5,0,3,512)}),T=new le({map:O,roughness:.6}),k=(w,I)=>{let U=new Oi(new ye(w.map(Y=>new Dt(...Y)))).rotateX(Math.PI/2),W=U.attributes.position,H=U.attributes.uv;for(let Y=0;Y<W.count;Y++){let et=W.getX(Y),at=W.getZ(Y);H.setXY(Y,(I?at:et)/50,(I?et:at)/200)}s(U,T).position.y=fi};k([[-kn,-kn],[Kn+kn,-kn],[Kn,0],[0,0]],!0),k([[0,Hn],[Cn.x0,Hn],[Cn.x0,Cn.y],[Cn.x1,Cn.y],[Cn.x1,Hn],[Kn,Hn],[Kn+kn,Hn+kn],[-kn,Hn+kn]],!0),k([[-kn,-kn],[0,0],[0,Hn],[-kn,Hn+kn]],!1),k([[Kn,0],[Kn+kn,-kn],[Kn+kn,Hn+kn],[Kn,Hn]],!1),s(new ke(Kn-8,Cn.y-8).rotateX(Math.PI/2),new le({color:16052974,roughness:1}),!1).position.set(Kn/2,e-1.5,Cn.y/2)}let v=new oe(10131600),A=new ni(new _e(1,1,1,20),new on,Xh),E=new ni(new _e(6,6,1,24),o,Cr.length),x=new Oe;Do.forEach((O,T)=>{let k=T<Cr.length?4.4:2.4;A.setMatrixAt(T,x.makeScale(k,1.6,k).setPosition(O.x,fi-.6,O.y)),A.setColorAt(T,v),T<Cr.length&&E.setMatrixAt(T,x.makeTranslation(O.x,fi-.4,O.y))}),A.frustumCulled=E.frustumCulled=!1,n.add(A,E);let M=r(64,64,O=>{let T=O.createRadialGradient(32,32,0,32,32,32);T.addColorStop(0,"rgba(255,255,255,1)"),T.addColorStop(.18,"rgba(255,255,255,.75)"),T.addColorStop(.45,"rgba(255,255,255,.16)"),T.addColorStop(1,"rgba(255,255,255,0)"),O.fillStyle=T,O.fillRect(0,0,64,64)}),Q=1/Math.tan(Ln.degToRad(12)),b=(O,T,k)=>{let Z=new Be().setAttribute("position",new he(O.flat(),3));k&&Z.setAttribute("color",new he(new Float32Array(O.length*3),3));let w=new xr(Z,new Ws({map:M,size:T*Q,vertexColors:!!k,color:k?16777215:14281215,transparent:!0,depthWrite:!1,blending:hs}));return w.renderOrder=5,w},L=b(Do.map(O=>[O.x,fi-3,O.y]),26,!0);n.add(L);let G=new Me,F=new Me;{let O=5,T=()=>(O=O*16807%2147483647)/2147483647,k=[],Z=[],w=[];Nh.forEach((I,U)=>{let W=Nh[(U+1)%Nh.length];k.push(I.x,fi,I.y,W.x,fi,W.y,I.x,fi,I.y,I.x,fi-I.len,I.y);for(let H=5;H<=I.len;H+=5.5)(T()<.1?w:Z).push([I.x+T()*2-1,fi-H,I.y+T()*2-1])}),G.add(new ua(new Be().setAttribute("position",new he(k,3)),new _o({color:12897492,transparent:!0,opacity:.55}))),F.add(b(Z,7),b(w,17)),G.add(F),n.add(G)}let z=(O,T,k,Z)=>{A.setColorAt(O,T?k.clone().lerp(new oe(1,1,1),.55):v),i.uniforms.uLampCol.value[O].copy(k).multiplyScalar(T?Z:0);let w=T?k:new oe(0,0,0);L.geometry.attributes.color.setXYZ(O,w.r,w.g,w.b)},C=()=>{A.instanceColor.needsUpdate=!0,L.geometry.attributes.color.needsUpdate=!0},P={season:!1,sople:!1},N=()=>{G.visible=P.season,F.visible=P.sople,i.uniforms.uIcicles.value=P.season&&P.sople?.18:0};return N(),{group:n,set(O,T,k=[255,214,165],Z=1){if(O==="sople"){P.sople=T,N();return}Do.forEach((w,I)=>{let U=I<Cr.length;(U?w.group!==O:O!=="led_front")||z(I,T,bm(k),(U?190:260)*(.25+.75*Z))}),C()},setLeds(O){O.forEach((T,k)=>z(Cr.length+k,Math.max(...T)>6,bm(T),260)),C()},setSeason(O){P.season=O,N()}}}function $f(i,t,e=30){let n=null,s=e;for(let{id:r,rect:[o,l,a,c]}of yi){let h=Math.hypot(Math.max(o-i,0,i-a),Math.max(l-t,0,t-c));h<s&&(s=h,n=r)}return n}var wm=["salon","jadalnia","kuchnia","przedpokoj"];function qh(i){let{rect:t}=yi.find(n=>n.id===i),e=[0,1,2,3].map(n=>{let s=n%2,r=1-s,o=n<2?-1:1,l=yi.filter(c=>c.id!==i&&c.rect[r]<t[r+2]&&c.rect[r+2]>t[r]).map(c=>o*(c.rect[(n+2)%4]-t[n])).filter(c=>c>=0),a=o<0?t[n]:(s?Pe.d:Pe.w)-t[n];return Math.abs(Math.min(32,a,...l))});return{rect:t,walls:e}}function Em(i,t,e,n,s){let r=0,o=1/0,l=null;for(let[a,c,h,u,f]of[[0,e[0],e[2],0,2],[1,e[1],e[3],1,3],[2,0,s,null,null]]){if(Math.abs(t[a])<1e-9){if(i[a]<c||i[a]>h)return!1;continue}let p=t[a]>0,d=((p?c:h)-i[a])/t[a],y=((p?h:c)-i[a])/t[a];r=Math.max(r,d),y<o&&(o=y,l=p?f:u)}return r<o&&(l===null||!n[l])}var or=ot,Tm=["pasek_salon","pasek_rtv","choinka","domki","jadalnia_2","jadalnia_1","kuchnia_sufit","kuchnia_blat","gwiazdy_kuchnia"];for(let i of["clipping_planes_pars_vertex","clipping_planes_pars_fragment"])Ie[i]=Ie[i].replace(/(?<!centroid )varying vec3 vClipPosition/,"centroid varying vec3 vClipPosition");async function Am(i){let t=await new Ea().loadAsync(i);return t.colorSpace=fe,t.anisotropy=16,t}function Rm(i,t){let{wallHeight:e,elevation:n,azimuth:s,labels:r,names:o={},mirror:l,interactive:a,onTap:c,onZoom:h,orientation:u}=t,f=new wh({antialias:!0,alpha:!0});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.shadowMap.enabled=!0,f.shadowMap.type=br,i.appendChild(f.domElement),f.domElement.style.display="block";let p=new gr,d=new Me;d.position.set(-Pe.w/2,0,-Pe.d/2);let y=new Me;y.add(d),l&&(y.scale.x=-1),p.add(y);let m=Mm(d),g={},_={eye:(nt,xt)=>Math.min(1,1/((g[nt]??1)+xt))},R=new Map,v=(nt,xt={})=>{let St=nt+JSON.stringify(xt);return R.has(St)||R.set(St,new le({color:nt,roughness:.8,...xt})),R.get(St)},A=(nt,xt,St=!0)=>{let Rt=new Ge(nt,xt);return Rt.castShadow=Rt.receiveShadow=St,d.add(Rt),Rt};{let nt=[],xt=[],St=[],Rt=new oe;for(let{tag:Et,dir:qt,pts:Ct}of Yf(e)){let Zt=Math.max(...Ct.map(Kt=>Kt[2]));Et==="deck"?Rt.set(qt[2]>0?11117723:9209727):qt[2]>0&&Zt===e?Rt.set(4014924):Zt===0&&qt[2]>0?Rt.set(9402979):Zt<=0?Rt.set(10130570):Rt.set(15855336);let Gt=[Ct[0],Ct[3],Ct[2],Ct[1]];for(let Kt of[0,1,2,0,2,3])nt.push(Gt[Kt][0],Gt[Kt][2],Gt[Kt][1]),xt.push(qt[0],qt[2],qt[1]),St.push(Rt.r,Rt.g,Rt.b)}let At=new Be;At.setAttribute("position",new he(nt,3)),At.setAttribute("normal",new he(xt,3)),At.setAttribute("color",new he(St,3)),A(At,m.apply(new le({vertexColors:!0,roughness:.9})))}let E=nt=>{let At=document.createElement("canvas");At.width=2*525,At.height=1750;let Et=At.getContext("2d"),qt=31,Ct=()=>(qt=qt*16807%2147483647)/2147483647;for(let Gt=0;Gt<10;Gt++)for(let Kt=0;Kt<2;Kt++){let ee=Kt*525,ae=(9-Gt)*175;Et.save(),Et.beginPath(),Et.rect(ee,ae,525,175),Et.clip(),Et.fillStyle=nt.base,Et.fillRect(ee,ae,525,175);for(let ue=0;ue<16;ue++){Et.save(),Et.translate(ee+Ct()*525,ae+Ct()*175),Et.scale(525*(.08+Ct()*.2),175*(.15+Ct()*.35));let me=Et.createRadialGradient(0,0,0,0,0,1),Se=Ct()<.5?"120,114,108":"230,227,222";me.addColorStop(0,`rgba(${Se},.16)`),me.addColorStop(1,`rgba(${Se},0)`),Et.fillStyle=me,Et.fillRect(-1,-1,2,2),Et.restore()}if(nt.waves==="all"||Gt>=4&&Gt<7)for(let ue=0;ue<9;ue++){let me=ae+(ue+.5)*175/9,Se=3+Ct()*4,Ye=Ct()*6;for(let[Fe,pn]of[[0,"rgba(95,89,83,.28)"],[4,"rgba(255,253,248,.3)"]]){Et.beginPath();for(let Ne=0;Ne<=525;Ne+=15)Et.lineTo(ee+Ne,me+Fe+Math.sin(Ne/60+Ye)*Se+Math.sin(Ne/23+Ye*2)*1.5);Et.strokeStyle=pn,Et.lineWidth=3,Et.stroke()}}Et.restore()}Et.fillStyle=nt.joint;for(let Gt=0;Gt<=10;Gt++)Et.fillRect(0,Gt*175-2,2*525,4);for(let Gt=0;Gt<=2;Gt++)Et.fillRect(Gt*525-2,0,4,1750);let Zt=new Un(At);return Zt.colorSpace=fe,Zt.wrapS=Zt.wrapT=An,Zt.anisotropy=8,Zt},x=nt=>new le({map:E(nt),roughness:.45,side:we}),M=x({base:"#dedbd6",joint:"#6f6962"}),Q=x({base:"#aba7a2",joint:"#7c7771",waves:"all"}),b=({room:nt,n:xt,at:St,span:[Rt,At],joint:Et,door:qt,z:[Ct,Zt]=[0,e-.2],zJoint:Gt=0},Kt)=>{let ee=xt==="n"||xt==="s",ae=xt==="s"||xt==="e"?1:-1,ue=qt?[[qt[1],Ct],[At,Ct],[At,Zt],[Rt,Zt],[Rt,_n],[qt[1],_n]]:[[Rt,Ct],[At,Ct],[At,Zt],[Rt,Zt]],me=new Oi(new ye(ue.map(([Ee,tn])=>new Dt(Ee,tn)))),{position:Se,uv:Ye,normal:Fe}=me.attributes,pn=St+ae*.4;for(let Ee=0;Ee<Se.count;Ee++){let tn=Se.getX(Ee),$e=Se.getY(Ee);Ye.setXY(Ee,(tn-Et)/150,($e-Gt)/250),ee?(Se.setXYZ(Ee,tn,$e,pn),Fe.setXYZ(Ee,0,0,ae)):(Se.setXYZ(Ee,pn,$e,tn),Fe.setXYZ(Ee,ae,0,0))}let Ne=A(me,Kt,!1);return Ne.receiveShadow=!0,Ne.userData.tap=["surface",nt],{m:Ne,wall:[ee?1:0,St]}};for(let nt of w0){let{m:xt,wall:St}=b(nt,M);xt.userData.wall=St}let L=[M,Q];{let{room:nt,rect:[xt,St,Rt,At],h:Et}=qa,qt=A(new Re(Rt-xt,Et,At-St),v(10131089));qt.position.set((xt+Rt)/2,Et/2,(St+At)/2),qt.userData.tap=["surface",nt],b({room:nt,n:"w",at:xt,span:[St,At],joint:At-75,z:[0,Et],zJoint:Et},Q),b({room:nt,n:"s",at:At,span:[xt,Rt],joint:xt,z:[0,Et],zJoint:Et},Q);let Ct=Q.clone();Ct.color.setScalar(.8);let Zt=new ke(Rt-xt,At-St).rotateX(-Math.PI/2).translate((xt+Rt)/2,Et+.1,(St+At)/2);for(let ee=0,ae=Zt.attributes.position;ee<ae.count;ee++)Zt.attributes.uv.setXY(ee,(ae.getZ(ee)-(At-75))/150,(ae.getX(ee)-xt+3)/250);L.push(Ct);let Gt=A(Zt,Ct,!1);Gt.receiveShadow=!0,Gt.userData.tap=["surface",nt],A(new Re(1.2,1.2,At-St),new le({color:14210252,roughness:.35,metalness:.3})).position.set(xt,Et,(St+At)/2)}let G=C0({root:d,mat:v,wallHeight:e,ambient:_,surfaces:L}),F={gres:{seed:41,tones:["#a8a29e","#a19b97","#aea9a5","#9b9591","#a6a19e"],dark:"98,90,85",light:"205,201,197",grain:["#776d66","#dbd6d0"],knots:.25,joint:"#2c2322",jointPx:6},panel:{seed:97,tones:["#c1bfbb","#bab8b5","#c8c6c2","#b5b3b0","#bebcb8"],dark:"112,111,111",light:"224,224,222",grain:["#86837f","#e5e3df"],fine:380,knots:.55,joint:"#3b3a3b",jointPx:4}},z=240,C=nt=>{let St=2048/z,Rt=document.createElement("canvas");Rt.width=Rt.height=2048;let At=Rt.getContext("2d"),Et=nt.seed,qt=()=>(Et=Et*16807%2147483647)/2147483647,Ct=20*St,Zt=120*St,Gt=nt.tones,Kt=document.createElement("canvas");Kt.width=Math.ceil(Ct),Kt.height=Math.ceil(Zt);let ee=Kt.getContext("2d");for(let ae=0;ae<12;ae++)for(let ue=0;ue<2;ue++){ee.globalAlpha=1,ee.fillStyle=Gt[Math.floor(qt()*Gt.length)],ee.fillRect(0,0,Ct,Zt);for(let Se=0;Se<9;Se++){let Ye=qt()*Ct,Fe=qt()*Zt,pn=Ct*(.08+qt()*.2),Ne=Zt*(.12+qt()*.3);ee.save(),ee.translate(Ye,Fe),ee.scale(pn,Ne);let Ee=ee.createRadialGradient(0,0,0,0,0,1),tn=qt()<.62;Ee.addColorStop(0,`rgba(${tn?nt.dark:nt.light},.22)`),Ee.addColorStop(1,`rgba(${tn?nt.dark:nt.light},0)`),ee.fillStyle=Ee,ee.fillRect(-1,-1,2,2),ee.restore()}for(let Se=0;Se<(nt.fine||170);Se++){let Ye=qt()*Ct,Fe=qt()*Zt,pn=Zt*(.05+qt()*.3),Ne=qt()*6-3;ee.globalAlpha=.08+qt()*.18,ee.strokeStyle=nt.grain[qt()<.7?0:1],ee.lineWidth=.6+qt()*1.1,ee.beginPath(),ee.moveTo(Ye,Fe),ee.quadraticCurveTo(Ye+Ne,Fe+pn/2,Ye,Fe+pn),ee.stroke()}if(qt()<nt.knots){let Se=Ct*(.25+qt()*.5),Ye=Zt*(.1+qt()*.8);for(let Fe=4;Fe>0;Fe--)ee.globalAlpha=.08,ee.fillStyle="#5d524b",ee.beginPath(),ee.ellipse(Se,Ye,Fe*2.2,Fe*5,0,0,7),ee.fill()}let me=(ae%2*40+ue*120)*St;for(let Se of[me,me-2048])At.drawImage(Kt,ae*Ct,Se),At.fillStyle=nt.joint,At.fillRect(ae*Ct,Se-nt.jointPx/2,Ct,nt.jointPx)}At.fillStyle=nt.joint;for(let ae=0;ae<=12;ae++)At.fillRect(ae*Ct-nt.jointPx/2,0,nt.jointPx,2048);return Rt},P={marmur:{seed:23,origin:[804,852],base:["#e9e5e0","#e6e2dd","#ebe8e3"],joint:"#6b645c",jointPx:5},beton:{seed:61,origin:[600,804],base:["#b4afa9","#b1aca6","#b7b2ac"],joint:"#4d4843",jointPx:5},jasny:{seed:13,origin:[152,312],base:["#d8d2c9","#d5cfc6","#dbd5cc"],joint:"#5a5048",jointPx:5},bialy:{seed:7,origin:[872,675.5],base:["#e8e5e0"],joint:"#4a3a30",jointPx:5}},N=(nt,xt)=>{let At=document.createElement("canvas");At.width=At.height=2048;let Et=At.getContext("2d"),qt=xt.seed,Ct=()=>(qt=qt*16807%2147483647)/2147483647,Zt=(Kt,ee,ae,ue,me,Se)=>{Et.save(),Et.translate(Kt,ee),Et.scale(ae,ue);let Ye=Et.createRadialGradient(0,0,0,0,0,1);Ye.addColorStop(0,`rgba(${me},${Se})`),Ye.addColorStop(1,`rgba(${me},0)`),Et.fillStyle=Ye,Et.fillRect(-1,-1,2,2),Et.restore()},Gt=(Kt,ee,ae,ue,me)=>{let Se=ae,Ye=[],Fe=[],pn=Math.ceil(ue/9);for(let Ne=0;Ne<=pn;Ne++){let Ee=Math.sin(Math.PI*Ne/pn),tn=me*Ee*(.35+Ct()*.65)+.6;ae+=(Ct()-.5)*.7+(Se-ae)*.25,Kt+=Math.cos(ae)*9,ee+=Math.sin(ae)*9;let $e=-Math.sin(ae),mn=Math.cos(ae);Ye.push([Kt+$e*tn,ee+mn*tn]),Fe.unshift([Kt-$e*tn*.6,ee-mn*tn*.6])}Et.beginPath(),[...Ye,...Fe].forEach(([Ne,Ee],tn)=>tn?Et.lineTo(Ne,Ee):Et.moveTo(Ne,Ee)),Et.closePath(),Et.fillStyle="rgba(168,154,142,.55)",Et.fill(),Et.beginPath(),Ye.forEach(([Ne,Ee],tn)=>tn?Et.lineTo(Ne,Ee):Et.moveTo(Ne,Ee)),Et.strokeStyle="rgba(128,108,94,.6)",Et.lineWidth=1.8,Et.stroke()};for(let Kt=0;Kt<4;Kt++)for(let ee=0;ee<4;ee++){let ae=Kt*512,ue=ee*512;if(Et.save(),Et.beginPath(),Et.rect(ae,ue,512,512),Et.clip(),Et.fillStyle=xt.base[Math.floor(Ct()*xt.base.length)],Et.fillRect(ae,ue,512,512),nt==="marmur"){let me=(Ct()<.7?.95:2.2)+(Ct()-.5)*.4;Gt(ae+Ct()*512*.45,ue-10,me,512*(.8+Ct()*.6),13),Ct()<.75&&Gt(ae+Ct()*512,ue+Ct()*512*.4,me+.3,512*(.4+Ct()*.5),7);for(let Se=0;Se<2;Se++)Gt(ae+Ct()*512,ue+Ct()*512,me-.8+Ct(),512*(.2+Ct()*.4),1.5)}else if(nt==="beton"){for(let me=0;me<26;me++)Zt(ae+Ct()*512,ue+Ct()*512,512*(.08+Ct()*.25),512*(.06+Ct()*.18),Ct()<.5?"128,119,110":"214,208,199",.09);Et.fillStyle="rgba(96,88,80,.22)";for(let me=0;me<160;me++)Et.fillRect(ae+Ct()*512,ue+Ct()*512,1.5,1.5)}Et.restore()}Et.fillStyle=xt.joint;for(let Kt=0;Kt<=4;Kt++)Et.fillRect(Kt*512-xt.jointPx/2,0,xt.jointPx,2048),Et.fillRect(0,Kt*512-xt.jointPx/2,2048,xt.jointPx);return At},O=nt=>{let xt=new Un(F[nt]?C(F[nt]):N(nt,P[nt]));return xt.colorSpace=fe,xt.wrapS=xt.wrapT=An,xt.anisotropy=8,xt},T=Object.fromEntries([...Object.keys(F),...Object.keys(P)].map(nt=>[nt,O(nt)])),k=new Map;for(let nt of yi){let[xt,St,Rt,At]=nt.rect,qt=[nt.poly||[[xt,St],[Rt,St],[Rt,At],[xt,At]],...(nt.progi||[]).map(([Se,Ye,Fe,pn])=>[[Se,Ye],[Fe,Ye],[Fe,pn],[Se,pn]])],Ct=new Oi(qt.map(Se=>new ye(Se.map(([Ye,Fe])=>new Dt(Ye,-Fe))))).rotateX(-Math.PI/2),Zt=Ct.attributes.uv,Gt=Ct.attributes.position,Kt=z,[ee,ae]=P[nt.floor]?.origin||[0,0];for(let Se=0;Se<Zt.count;Se++)Zt.setXY(Se,(Gt.getX(Se)-ee)/Kt,(Gt.getZ(Se)-ae)/Kt);let ue=new le({map:T[nt.floor],roughness:.85}),me=A(Ct,ue,!1);me.receiveShadow=!0,me.position.y=.3,me.userData.tap=["surface",nt.id],k.set(nt.id,me),nt.id==="wc"&&L.push(me.material),r&&d.add(yt(o[nt.id]||nt.name,...nt.label||[(xt+Rt)/2,(St+At)/2]))}let Z=L0({root:d,mat:v,wallHeight:e,ambient:_,floor:k.get("sypialnia").material}),w=U0({root:d,mat:v,wallHeight:e,ambient:_,floor:k.get("pokoj_pn").material}),I=O0({root:d,mat:v,wallHeight:e,ambient:_,floor:k.get("pokoj_pd").material}),U=F0({root:d,mat:v,wallHeight:e,ambient:_,floor:k.get("lazienka").material}),W=B0({root:d,mat:v,wallHeight:e,ambient:_,floor:k.get("wiatrolap").material}),H=z0({root:d,mat:v,wallHeight:e,ambient:_,floor:k.get("garderoba").material}),Y=k0({root:d,mat:v,wallHeight:e,floor:k.get("spizarnia").material}),et=W0({root:d,mat:v,wallHeight:e,floor:k.get("kotlownia").material}),at=em({root:d,mat:v,wallHeight:e,ambient:_,floors:["salon","jadalnia","kuchnia","przedpokoj"].map(nt=>k.get(nt).material)});_m(A,m),ym(A,m);let gt=om(d,m),pt=()=>{G.refreshShadows(),Z.refreshShadows(),w.refreshShadows(),I.refreshShadows(),U.refreshShadows(),W.refreshShadows(),H.refreshShadows(),at.refreshShadows()};function yt(nt,xt,St){let Rt=document.createElement("canvas"),At=Rt.getContext("2d"),Et="600 40px system-ui, sans-serif";At.font=Et,Rt.width=Math.ceil(At.measureText(nt).width)+36,Rt.height=60,At.font=Et,At.fillStyle="rgba(25,30,38,.72)",At.beginPath(),At.roundRect(0,0,Rt.width,60,30),At.fill(),At.fillStyle="#fff",At.textAlign="center",At.textBaseline="middle",At.fillText(nt,Rt.width/2,32);let qt=new Un(Rt);qt.colorSpace=fe;let Ct=new ha(new go({map:qt,depthTest:!1}));return Ct.position.set(xt,e,St),Ct.scale.set(Rt.width*.42,Rt.height*.42,1),Ct.renderOrder=10,Ct}let ut=(nt,xt)=>{let St=document.createElement("canvas");St.width=St.height=256;let Rt=St.getContext("2d");Rt.fillStyle=nt,Rt.fillRect(0,0,256,256);let At=7,Et=()=>(At=At*16807%2147483647)/2147483647;for(let qt=0;qt<90;qt++){let Ct=Et()*256,Zt=.6+Et()*2.2,Gt=Et()*6-3;Rt.strokeStyle=xt[qt%xt.length],Rt.lineWidth=Zt,Rt.globalAlpha=.25+Et()*.5,Rt.beginPath(),Rt.moveTo(Ct,0),Rt.bezierCurveTo(Ct+Gt,80,Ct-Gt,170,Ct,256),Rt.stroke()}return St},X=(nt,xt)=>{let St=new Un(nt);return St.colorSpace=fe,St.wrapS=St.wrapT=An,St.repeat.set(...xt),new le({map:St,roughness:.6})},q=ut("#b57d35",["#8a5418","#d29c4e","#70420f"]),B=(()=>{let xt=document.createElement("canvas");xt.width=xt.height=1024;let St=xt.getContext("2d");St.fillStyle="#d8d8d6",St.fillRect(0,0,1024,1024);let Rt=11,At=()=>(Rt=Rt*16807%2147483647)/2147483647,Et=qt=>{for(let Ct of[-1024,0,1024])St.save(),St.translate(Ct,0),qt(),St.restore()};for(let qt=0;qt<46;qt++){let Ct=At()*1024,Zt=14+At()*60,Gt=At()<.5,Kt=.12+At()*.2;Et(()=>{let ee=St.createLinearGradient(Ct-Zt,0,Ct+Zt,0),ae=Gt?"188,188,186":"236,236,234";ee.addColorStop(0,`rgba(${ae},0)`),ee.addColorStop(.5,`rgba(${ae},${Kt*2})`),ee.addColorStop(1,`rgba(${ae},0)`),St.fillStyle=ee,St.fillRect(Ct-Zt,0,2*Zt,1024)})}for(let qt=0;qt<2600;qt++){let Ct=At()*1024,Zt=At()*1024,Gt=60+At()*260,Kt=(At()-.35)*Gt*.09,ee=(At()-.5)*7,ae=At();St.strokeStyle=ae<.55?"rgb(182,182,180)":ae<.6?"rgb(150,150,149)":"rgb(238,238,236)",St.globalAlpha=.1+At()*.22,St.lineWidth=.8+At()*1.4;for(let ue of[0,-1024])Et(()=>{St.beginPath(),St.moveTo(Ct,Zt+ue),St.quadraticCurveTo(Ct+Kt/2+ee,Zt+ue+Gt/2,Ct+Kt,Zt+ue+Gt),St.stroke()})}St.strokeStyle="rgb(160,160,161)",St.lineWidth=1;for(let qt=0;qt<70;qt++){let Ct=At()*1024,Zt=At()*1024,Gt=8+At()*22;for(let Kt=0;Kt<Gt;Kt++){let ee=Ct+(At()-.5)*20,ae=(Zt+Kt*14+At()*10)%1024;St.globalAlpha=.12+At()*.2,St.beginPath(),St.moveTo(ee,ae),St.lineTo(ee,ae+4+At()*9),St.stroke()}}return xt})(),V=m.apply(X(q,[1/90,1/90])),it=m.apply(X(q,[1,1])),j=X(B,[1/100,1/100]),J=v(11842480,{metalness:.15,roughness:.4}),ct=(nt,xt,St,Rt,At,Et,qt,Ct)=>{let Zt=new ye;Zt.moveTo(xt,0),Zt.lineTo(xt,_n),Zt.lineTo(St,_n),Zt.lineTo(St,0),Zt.lineTo(At,0),Zt.lineTo(At,_n-5),Zt.lineTo(Rt,_n-5),Zt.lineTo(Rt,0),Zt.closePath();let Gt=new De(Zt,{depth:qt-Et,bevelEnabled:!1}),Kt=A(Gt,Ct);nt?Kt.position.z=Et:(Kt.rotation.y=-Math.PI/2,Kt.position.x=qt)},_t=(nt,xt,St,Rt,At,Et,qt)=>{let Ct=new ye,Zt=5,Gt=_n+Zt;Ct.moveTo(xt-Zt,0),Ct.lineTo(xt-Zt,Gt),Ct.lineTo(St+Zt,Gt),Ct.lineTo(St+Zt,0),Ct.lineTo(At,0),Ct.lineTo(At,_n-5),Ct.lineTo(Rt,_n-5),Ct.lineTo(Rt,0),Ct.closePath();let Kt=A(new De(Ct,{depth:1.2,bevelEnabled:!1}),j),ee=qt>0?Et:Et-1.2;Kt.userData.wall=[nt?1:0,Et],nt?Kt.position.z=ee:(Kt.rotation.y=-Math.PI/2,Kt.position.x=ee+1.2)},dt=_n-6,K=.161,Vt=[.068,.911],Ot=[[.183,.21],[.331,.357],[.477,.502],[.624,.652],[.769,.797]],zt=new le({color:15923450,emissive:14675698,emissiveIntensity:.32,transparent:!0,opacity:.9,roughness:.3}),Nt=nt=>{let Rt=document.createElement("canvas");Rt.width=768,Rt.height=1920;let At=Rt.getContext("2d"),Et=K*768,qt=B.width,Ct=[0,Vt[0],...Ot.map(([Gt,Kt])=>(Gt+Kt)/2),Vt[1],1].map(Gt=>Gt*1920);for(let Gt=0;Gt+1<Ct.length;Gt++){let Kt=Ct[Gt+1]-Ct[Gt];At.save(),At.translate(0,Ct[Gt+1]),At.rotate(-Math.PI/2),At.drawImage(B,Gt*311%(qt-Kt),0,Kt,qt,0,0,Kt,768*1.3),At.restore()}[0,768-Et].forEach((Gt,Kt)=>{for(let ee=0;ee<1920;ee+=qt)At.drawImage(B,90+Kt*480,0,Et,qt,Gt,ee,Et,qt)});let Zt=(Gt,Kt=.6,ee=3)=>{At.fillStyle=`rgba(112,112,114,${Kt})`,At.fillRect(Et,Gt,768-2*Et,ee)};for(let Gt of Vt)Zt(Gt*1920);return At.fillStyle="rgba(112,112,114,.75)",At.fillRect(Et-1,0,3,1920),At.fillRect(768-Et-2,0,3,1920),Ot.slice(nt).forEach(([Gt,Kt])=>{At.fillStyle="rgba(96,96,98,.08)",At.fillRect(Et,Gt*1920,768-2*Et,(Kt-Gt)*1920),Zt(Gt*1920,.65,3),Zt(Kt*1920,.65,3)}),Rt},Yt=new Map,$t=(nt,xt)=>{let St=new Me,Rt=new ye,At=K*nt;Rt.moveTo(0,0),Rt.lineTo(nt,0),Rt.lineTo(nt,dt),Rt.lineTo(0,dt),Rt.closePath();for(let[qt,Ct]of Ot.slice(0,xt)){let Zt=dt*(1-qt),Gt=dt*(1-Ct),Kt=new xn;Kt.moveTo(At,Gt),Kt.lineTo(At,Zt),Kt.lineTo(nt-At,Zt),Kt.lineTo(nt-At,Gt),Kt.closePath(),Rt.holes.push(Kt);let ee=new Ge(new Re(nt-2*At,Zt-Gt,1.2),zt);ee.position.set(nt/2,(Gt+Zt)/2,0),St.add(ee)}Yt.has(xt)||Yt.set(xt,Nt(xt));let Et=new Ge(new De(Rt,{depth:4,bevelEnabled:!1}).translate(0,0,-2),X(Yt.get(xt),[1/nt,1/dt]));return Et.material.map.anisotropy=8,Et.castShadow=Et.receiveShadow=!0,St.add(Et),St},ne=(nt,xt,St)=>(nt.userData.tap=[xt,St],nt),D=new Map;for(let nt of Rr){let xt=nt.closed[0]!==0,[St,Rt]=nt.hinge,At=Ar.find(([Ne,Ee,tn,$e])=>St>=Ne&&St<=tn&&Rt>=Ee&&Rt<=$e),Et=xt?St:Rt,qt=Et+(xt?nt.closed[0]:nt.closed[1])*nt.w,Ct=xt?Rt:St,Zt=-(xt?nt.swing[1]:nt.swing[0]),Gt=xt?At[3]-At[1]:At[2]-At[0],Kt=nt.exterior?12:Gt,[ee,ae]=[Ct,Ct+Zt*Kt].sort((Ne,Ee)=>Ne-Ee),[ue,me]=xt?[At[0],At[2]]:[At[1],At[3]];if(ct(xt,ue,me,Math.min(Et,qt),Math.max(Et,qt),ee,ae,nt.exterior?v(3093559):j),!nt.exterior)for(let[Ne,Ee]of[[ee,-1],[ae,1]])_t(xt,ue,me,Math.min(Et,qt),Math.max(Et,qt),Ne,Ee);let Se=ne(new Me,"door",nt.id);Se.position.set(St,0,Rt),Se.userData.wall=[xt?1:0,Ct],d.add(Se);let Ye=Math.atan2(-nt.closed[1],nt.closed[0]),Fe=-Math.sign(Math.sin(Ye)*nt.swing[0]+Math.cos(Ye)*nt.swing[1]),pn=(Ne,Ee,tn,$e,mn)=>{let wn=new Ge(Ne,Ee);wn.position.set(tn,$e,mn),wn.castShadow=wn.receiveShadow=!0,Se.add(wn)};if(nt.exterior){pn(new Re(nt.w,dt,4),v(3685954),nt.w/2,dt/2+.8,Fe*2);let Ne=($e,mn,wn)=>pn(new De(new ye($e.map(Ur=>new Dt(...Ur))),{depth:mn,bevelEnabled:!1}).translate(0,0,-mn/2),wn,0,0,Fe*2),Ee=$e=>30+22*(($e-98)/68)**2,tn=18;for(let[$e,mn]of[[30,58],[63,93],[99,129],[136,166]])for(let[wn,Ur,Ho]of[[0,4.8,v(12894909,{roughness:.4})],[3.2,5.2,v(11123910,{roughness:.12})]])Ne([[Ee($e)+wn,$e+wn],[Ee($e)+tn-wn,$e+wn],[Ee(mn)+tn-wn,mn-wn],[Ee(mn)+wn,mn-wn]],Ur,Ho)}else{let Ne=$t(nt.w,nt.glass);Ne.position.set(0,.8,Fe*2),Se.add(Ne)}for(let Ne of[-1,1]){let Ee=Fe*2+Ne*2.4;pn(new Re(5,5,.8),J,nt.w-6,105,Ee),pn(new Re(5,5,.8),J,nt.w-6,98,Ee),pn(new Re(1.6,1.6,4),J,nt.w-6,105,Ee+Ne*2),pn(new Re(13,1.6,1.4),J,nt.w-11.7,105,Ee+Ne*4)}D.set(nt.id,Ne=>{let Ee=Ln.degToRad(Ne),tn=nt.closed[0]*Math.cos(Ee)+nt.swing[0]*Math.sin(Ee),$e=nt.closed[1]*Math.cos(Ee)+nt.swing[1]*Math.sin(Ee);Se.rotation.y=Math.atan2(-$e,tn)})}{let nt=ir,xt=$t(nt.y1-nt.y0,nt.glass),St=(nt.y1-nt.y0)/2;xt.rotation.y=-Math.PI/2,d.add(xt);let Rt=new Me;d.add(Rt);let At=(Gt,Kt,ee)=>{let ae=new Ge(new _e(Gt,Gt,Kt,28).rotateZ(Math.PI/2),ee);return Rt.add(ae),ae};At(2.9,4.5,J),At(2.2,4.7,v(3816253,{roughness:.5}));for(let Gt of[-1,1])At(2.2,.2,J).position.set(Gt*2.36,0,0),Rt.children.at(-1).scale.z=.35;let Et=nt.y1-nt.y0+nt.travel+6,qt=X(B,[.13,Et/100]);qt.map.center.set(.5,.5),qt.map.rotation=Math.PI/2;let Ct=A(new Re(7.5,13,Et),qt);Ct.position.set(nt.x+.2,_n+1,(nt.y0+nt.y1-nt.travel)/2),ne(xt,"door",nt.id),xt.userData.wall=Rt.userData.wall=Ct.userData.wall=[0,nt.x];let Zt=[-1,1].map(Gt=>[Gt,A(new Re(1.5,16,4),J)]);for(let[,Gt]of Zt)Gt.userData.wall=[0,nt.x];D.set(nt.id,Gt=>{let Kt=(nt.y0+nt.y1)/2-Gt*nt.travel;xt.position.set(nt.x+1.8,4,Kt-St);for(let[ee,ae]of Zt)ae.position.set(nt.x-.7,_n-1,Kt+ee*28);Rt.position.set(nt.x+1.8,103,Kt+St-6)})}let S=new le({color:10474741,transparent:!0,opacity:.32,roughness:.1,depthWrite:!1}),ht=v(15921388,{roughness:.4}),st=(nt,xt,St,Rt,At=[[St,nt-St]])=>{let Et=new ye;Et.moveTo(0,0),Et.lineTo(nt,0),Et.lineTo(nt,xt),Et.lineTo(0,xt),Et.closePath();for(let[Ct,Zt]of At){let Gt=new xn;Gt.moveTo(Ct,St),Gt.lineTo(Ct,xt-St),Gt.lineTo(Zt,xt-St),Gt.lineTo(Zt,St),Gt.closePath(),Et.holes.push(Gt)}let qt=new Ge(new De(Et,{depth:Rt,bevelEnabled:!1}).translate(0,0,-Rt/2),V);return qt.castShadow=qt.receiveShadow=!0,qt},tt=(nt,xt)=>{let St=new Ge(new ke(nt,xt),S);return St.position.set(nt/2,xt/2,0),St},ft=(nt,xt,St,Rt,At,Et,qt,Ct)=>{let Zt=new Ge(new Re(xt,St,Rt),Ct);return Zt.position.set(At,Et,qt),Zt.castShadow=Zt.receiveShadow=!0,nt.add(Zt),Zt},vt=(()=>{let nt=document.createElement("canvas");nt.width=256,nt.height=32;let xt=nt.getContext("2d");return xt.drawImage(q,0,0,256,256,0,0,256,32),xt.fillStyle="rgba(255,230,180,.35)",xt.fillRect(0,2,256,5),xt.fillStyle="rgba(50,25,0,.55)",xt.fillRect(0,26,256,6),nt})();for(let nt of Zn){let[xt,St,Rt,At]=nt.rect,Et=nt.outer==="n"||nt.outer==="s",qt=Et?Rt-xt:At-St,Ct=nt.z1-nt.z0,Zt=ne(new Me,"shutter",nt.id),[Gt,Kt,ee]={n:[xt,St,0],s:[Rt,At,Math.PI],e:[Rt,St,-Math.PI/2],w:[xt,At,Math.PI/2]}[nt.outer];Zt.position.set(Gt,nt.z0,Kt),Zt.rotation.y=ee,Zt.userData.wall=Et?[1,St]:[0,xt],d.add(Zt);let ae=nt.outer==="s"||nt.outer==="w",ue=nt.sashes.length,me=qt/ue,Se=nt.sashes.map(($e,mn)=>[mn*me,(mn+1)*me]),Ye=st(qt,Ct,6,7,Se.map(([$e,mn],wn)=>[$e+(wn?3:6),mn-(wn<ue-1?3:6)]));Ye.position.z=nt.depth,Zt.add(Ye),nt.sashes.forEach(($e,mn)=>{let[wn,Ur]=Se[ae?ue-1-mn:mn],Ho=wn+(wn===0?4:1),ad=Ur-(Ur===qt?4:1),ol=ad-Ho,al=Ct-8;if(!$e){let ll=tt(ol,al);ll.position.set((Ho+ad)/2,Ct/2,nt.depth),Zt.add(ll);return}let Go=ne(new Me,"window",$e);Go.position.set(Ho,4,nt.depth+(nt.psk?7.5:4.5));let wg=st(ol,al,nt.psk?8:7,5);Go.add(wg,tt(ol,al));let Eg=wn===0&&ue>1?ol-3.5:3.5;ft(Go,2,12,2.5,Eg,Math.min(al*.45,100),4,J),Zt.add(Go),D.set(`okno:${$e}`,ll=>{Go.rotation.x=Ln.degToRad(ll)})});let Fe=Math.min(17,Ct*.22),pn=nt.depth-4.5,Ne=ne(new Me,"shutter",nt.id);ft(Ne,qt,Fe,pn,qt/2,Ct-Fe/2,pn/2,it);for(let $e of[2,qt-2])ft(Ne,4,Ct-Fe,5,$e,(Ct-Fe)/2,6,it);let Ee=new Un(vt);Ee.colorSpace=fe,Ee.wrapS=Ee.wrapT=An;let tn=ft(Ne,qt-6,1,2,qt/2,0,6,m.apply(new le({map:Ee,roughness:.6})));if(Zt.add(Ne),D.set(`roleta:${nt.id}`,$e=>{let mn=Math.max(0,Math.min(1,$e))*(Ct-Fe);tn.visible=mn>.5,tn.scale.y=Math.max(mn,.5),tn.position.y=Ct-Fe-mn/2,Ee.repeat.set(1,mn/5.5)}),nt.z0>0&&nt.id!=="kuchnia"){let $e=Et?At-St:Rt-xt;ft(Zt,qt+8,3,14,qt/2,1.5,$e+2,nt.id.startsWith("pokoj_")||nt.id==="kotlownia"?it:ht)}}let lt=new Ta(16777215,10131087,1.9);p.add(lt);let mt=new So(16774374,1.15);mt.position.set(-600,1400,700),mt.castShadow=!0,mt.shadow.mapSize.set(2048,2048),Object.assign(mt.shadow.camera,{left:-950,right:950,top:950,bottom:-950,near:200,far:3200}),mt.shadow.bias=-4e-4,mt.shadow.normalBias=1.2,p.add(mt);let Tt=new So(16777215,.75);Tt.position.set(-350,1400,500),p.add(Tt);{let xt=[[2,2],[Pe.w-2,2],[Pe.w-2,Pe.d-2],[932.5,Pe.d-2],[932.5,892],[383.5,892],[383.5,Pe.d-2],[2,Pe.d-2]],St=new Ge(new Oi(new ye(xt.map(([Rt,At])=>new Dt(Rt,-At)))).rotateX(-Math.PI/2),new on({colorWrite:!1,depthWrite:!1,side:we}));if(St.position.set(-Pe.w/2,e-.8,-Pe.d/2),l&&(St.scale.x=-1,St.position.x*=-1),St.castShadow=!0,p.add(St),u!==void 0){let Rt=ui.over,At=new ye([[-Rt,-Rt],[Pe.w+Rt,-Rt],[Pe.w+Rt,Pe.d+Rt],[-Rt,Pe.d+Rt]].map(([Zt,Gt])=>new Dt(Zt,-Gt)));At.holes.push(new xn(xt.map(([Zt,Gt])=>new Dt(Zt,-Gt))));let Et=new Ge(new Oi(At).rotateX(-Math.PI/2),St.material);Et.position.copy(St.position).setY(ui.soffit),Et.scale.copy(St.scale),Et.castShadow=!0;let qt=[];for(let{dir:Zt,pts:Gt}of Yf(e)){let[Kt,ee]=[0,1].map(me=>(Gt[0][me]+Gt[2][me])/2),ae=[Kt+Zt[0]*5,ee+Zt[1]*5];if(!Zt[2]&&Gt.some(me=>me[2]>0)&&(ae[0]<0||ae[1]<0||ae[0]>Pe.w||ae[1]>Pe.d||ae[0]>383.5&&ae[0]<932.5&&ae[1]>894))for(let me of[0,1,2,0,2,3])qt.push(Gt[me][0]-Zt[0]*4,Gt[me][2],Gt[me][1]-Zt[1]*4)}let Ct=new Ge(new Be().setAttribute("position",new he(qt,3)),St.material);Ct.position.copy(St.position).setY(0),Ct.scale.copy(St.scale),Ct.castShadow=!0,p.add(Et,Ct)}}let Ht=new ti(24,1,100,2e4),rt=[];for(let nt of[-Pe.w/2,Pe.w/2])for(let xt of[-Pe.d/2-260,Pe.d/2+120])for(let St of[-47,e])rt.push(new or(nt,St,xt));let bt=[];{let nt=Pe.w/2+ui.over+5,xt=Pe.d/2+ui.over+5;for(let St of[-nt,nt])for(let Rt of[-xt,xt])for(let At of[-47,ui.fascia])bt.push(new or(St,At,Rt));for(let St of[-190,190])bt.push(new or(St,627,0))}let Mt=!1,kt=!1,Ft=new or(0,0,-50),Jt=3e3,te=(nt,xt)=>{let St=Ln.degToRad(nt),Rt=Ln.degToRad(xt);Ht.position.set(Math.sin(Rt)*Math.cos(St),Math.sin(St),Math.cos(Rt)*Math.cos(St)).multiplyScalar(Jt).add(Ft),Ht.lookAt(Ft),Ht.updateMatrixWorld()},Bt=50,Pt=nt=>{let[xt,St,Rt,At]=Qt.rect,Et=[];for(let qt of[xt,Rt])for(let Ct of[St,At])for(let Zt of[0,e])Et.push(d.localToWorld(new or(qt,Zt,Ct)));d.localToWorld(Ft.set((xt+Rt)/2,e*.36,(St+At)/2)),Jt=1500;for(let qt=0;qt<6;qt++){let Ct=0;for(let Zt=0;Zt<360;Zt+=30){te(Bt,Zt);for(let Gt of Et){let Kt=Gt.clone().project(Ht);Ct=Math.max(Ct,Math.abs(Kt.x),Math.abs(Kt.y))}}Jt*=Ct/.9}te(Bt,nt)},Ut=()=>{if(Qt)return Pt($.getAzimuthalAngle()*Ln.RAD2DEG);let nt=Mt?9:n,xt=Mt?24:s,St=Mt?bt:rt;Ft.set(0,0,-50);for(let Rt=0;Rt<8;Rt++){te(nt,xt);let At=St.map(Kt=>Kt.clone().project(Ht)),Et=At.map(Kt=>Kt.x),qt=At.map(Kt=>Kt.y),Ct=(Math.max(...Et)+Math.min(...Et))/2,Zt=(Math.max(...qt)+Math.min(...qt))/2,Gt=Math.tan(Ln.degToRad(Ht.fov/2))*Jt;Ft.addScaledVector(new or().setFromMatrixColumn(Ht.matrixWorld,0),Ct*Gt*Ht.aspect),Ft.addScaledVector(new or().setFromMatrixColumn(Ht.matrixWorld,1),Zt*Gt),Jt*=Math.max((Math.max(...Et)-Math.min(...Et))/2,(Math.max(...qt)-Math.min(...qt))/2)/.96}te(nt,xt)},Xt=0,jt=()=>{Xt||(Xt=requestAnimationFrame(()=>{Xt=0,ko()}))},de=d.children.filter(nt=>nt.isSprite),Qt=null,Qe=0,yn=0;p.traverse(nt=>{nt.isLight&&nt.layers.enable(1)});let Ii=[[1,0],[0,1],[-1,0],[0,-1]].map(([nt,xt])=>new qn(new or(nt,0,xt),0)),oi=new Ge(new ke(2,2),new gi({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{a:{value:0}},vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:"uniform float a;void main(){gl_FragColor=vec4(.035,.045,.06,a);}"}));oi.frustumCulled=!1;let Fo=new gr;Fo.add(oi);let ns=[],Lr=[];d.updateWorldMatrix(!0,!0);{let nt=d.matrixWorld.clone().invert(),xt=new Ui;d.traverse(Rt=>{Rt.isMesh&&!Rt.userData.solid&&(xt.setFromObject(Rt).applyMatrix4(nt),Lr.push({o:Rt,a:[xt.min.x,xt.min.z],z:[xt.min.y,xt.max.y],b:[xt.max.x,xt.max.z]}))});let St=Rt=>{if(Rt.isMesh&&!Rt.userData.wall&&!Rt.userData.keep){let{min:At,max:Et}=xt.setFromObject(Rt).applyMatrix4(nt),qt=At.y>20&&$f((At.x+Et.x)/2,(At.z+Et.z)/2,20),Ct=qt&&qh(qt).rect;Ct&&[[Et.x-Ct[0],At.x-Ct[0]],[Et.z-Ct[1],At.z-Ct[1]],[Ct[2]-At.x,Ct[2]-Et.x],[Ct[3]-At.z,Ct[3]-Et.z]].forEach(([Zt,Gt],Kt)=>{Zt>0&&(Zt<3.95||Zt<12&&Zt+Gt<1)&&(Rt.userData.wall=[Kt%2,Ct[Kt]])})}Rt.userData.wall?ns.push(Rt):Rt.children.forEach(St)};St(d)}let Bo=new gr,hr=Bo.add(new Me).children[0];hr.matrixAutoUpdate=!1,hr.matrix.copy(d.matrixWorld);let Os=[0,1,2,3].map(()=>{let nt=new Ge(new ke(1,e),new on({color:4146509,side:we}));return nt.visible=!1,hr.add(nt),nt}),nl=[[903.5,965.5,0,e],[877,903.5,_n,e]].map(([nt,xt,St,Rt])=>{let At=new Ge(new ke(xt-nt,Rt-St),Os[0].material);return At.position.set((nt+xt)/2,(St+Rt)/2,578.85),At.visible=!1,hr.add(At),At}),zo=nt=>{let xt=nt.userData.wall;return xt&&[xt[0],xt[0]+2].some(St=>Qt.near[St]&&Math.abs(xt[1]-Qt.rect[St])<40)},Fs=()=>{let nt=d.worldToLocal(Ht.position.clone()),{rect:xt,walls:St}=Qt;Qt.near=[],Qt.at=[],Ii.forEach((Rt,At)=>{let Et=At<2?-1:1,qt=Et*((At%2?nt.z:nt.x)-xt[At])>0,Ct=xt[At]+Et*(qt?-.2:St[At]&&St[At]-.3);Qt.near[At]=qt,Qt.at[At]=Ct,Rt.normal.set(At%2?0:-Et,0,At%2?-Et:0),Rt.constant=Et*Ct,Rt.applyMatrix4(d.matrixWorld)})},il=66,sl=96,Dr=new Map,eu=(nt,xt)=>{let St=nt+xt,{rect:Rt,walls:At}=qh(nt),Et=xt%2;if(Dr.has(St))return Dr.get(St);let qt=ue=>xt<2?ue.b[Et]-Rt[xt]:Rt[xt]-ue.a[Et],Ct=ue=>xt<2?ue.a[Et]-Rt[xt]:Rt[xt]-ue.b[Et],Zt=(ue,me)=>(ue.a[me]+ue.b[me])/2,Gt=(ue,me,Se)=>Math.min(ue.b[Se],me.b[Se])-Math.max(ue.a[Se],me.a[Se]),Kt=At[xt]?Lr.filter(ue=>(ue.o.userData.stands??xt)===xt&&ue.z[1]>4&&ue.z[0]<215&&qt(ue)>0&&qt(ue)<=sl&&[0,1].every(me=>Zt(ue,me)>Rt[me]&&Zt(ue,me)<Rt[me+2])):[],ee=new Set(Kt.filter(ue=>ue.z[1]>90&&ue.z[0]<150&&(qt(ue)<=il||Ct(ue)<8)));for(let ue=!0;ue;){ue=!1;for(let me of Kt){if(ee.has(me))continue;let Se=Ye=>[0,1].every(Fe=>Zt(me,Fe)>Ye.a[Fe]-3&&Zt(me,Fe)<Ye.b[Fe]+3)||qt(me)<=il&&[0,1].every(Fe=>Gt(me,Ye,Fe)>Math.min(1,(me.b[Fe]-me.a[Fe])/2));[...ee].some(Se)&&(ee.add(me),ue=!0)}}let ae=[...ee].map(ue=>ue.o);return Dr.set(St,ae),ae},rl=()=>new Set(Qt.near.flatMap((nt,xt)=>nt?eu(Qt.id,xt):[])),nu=nt=>{let xt=[...new Set([...nt].flatMap(St=>St.material))].map(St=>[St,{blending:St.blending,blendSrc:St.blendSrc,blendDst:St.blendDst,blendSrcAlpha:St.blendSrcAlpha,blendDstAlpha:St.blendDstAlpha,blendAlpha:St.blendAlpha,colorWrite:St.colorWrite,depthWrite:St.depthWrite}]);Ht.layers.set(1);for(let[St]of xt)Object.assign(St,{colorWrite:!1,depthWrite:!0});f.render(p,Ht);for(let[St,Rt]of xt)Object.assign(St,{colorWrite:Rt.colorWrite,depthWrite:!1,blending:Rc,blendSrc:Ic,blendDst:Lc,blendSrcAlpha:Cc,blendDstAlpha:Pc,blendAlpha:.3});f.render(p,Ht);for(let[St,Rt]of xt)Object.assign(St,Rt);Ht.layers.set(0)},ko=()=>{if(f.render(p,Ht),!Qt||!Qe)return;Fs();let nt=f.shadowMap.autoUpdate;f.autoClear=!1,f.shadowMap.autoUpdate=!1,oi.material.uniforms.a.value=.74*Qe,f.render(Fo,Ht),f.clearDepth(),f.clippingPlanes=Ii;let xt=ns.filter(Et=>Et.visible&&zo(Et));xt.forEach(Et=>{Et.visible=!1});let St=0;for(let Et=0;Et<4;Et++)for(let qt of[(Et+1)%4,(Et+3)%4]){if(Qt.near[Et]||!Qt.walls[Et]||!Qt.near[qt]||!Qt.walls[qt])continue;let Ct=Os[St++],Zt=Et<2?-1:1,Gt=Qt.rect[Et]+Zt*(Qt.walls[Et]-.8)/2,Kt=Qt.at[qt]+(qt<2?-.05:.05);Ct.scale.x=Qt.walls[Et]+.8,Ct.rotation.y=Et%2?Math.PI/2:0,Ct.position.set(Et%2?Kt:Gt,e/2,Et%2?Gt:Kt),Ct.visible=!0}let Rt=Qt.id==="jadalnia"&&Qt.near[3];for(let Et of nl)Et.visible=Rt;let At=rl();At.forEach(Et=>Et.layers.set(1)),f.render(p,Ht),At.size&&nu(At),At.forEach(Et=>Et.layers.set(0));for(let Et of xt)Et.visible=!0;f.clippingPlanes=[],f.render(Bo,Ht);for(let Et of Os)Et.visible=!1;f.autoClear=!0,f.shadowMap.autoUpdate=nt},$=new Rh(Ht,f.domElement);$.enabled=a,$.enablePan=!1,$.minPolarAngle=.02,$.maxPolarAngle=Math.PI/2.6,$.addEventListener("change",jt);let wt=()=>{$.maxPolarAngle=Mt?Ln.degToRad(99):Qt?Ln.degToRad(84):Math.PI/2.6,$.minDistance=Qt?Jt*.35:0,$.maxDistance=Qt?Jt*1.4:1/0},Wt=()=>{let nt=new $s().setFromVector3(Ht.position.clone().sub($.target));return{t:$.target.clone(),r:nt.radius,el:90-nt.phi*Ln.RAD2DEG,az:nt.theta*Ln.RAD2DEG}},It=(nt,xt=!0)=>{cancelAnimationFrame(yn),yn=0;let St=Wt(),Rt=Qe,At=nt?1:0,Et=Qt;Qt=nt?{id:nt,...qh(nt)}:null,se=!1,Ut();let qt={t:Ft.clone(),r:Jt,el:nt?Bt:n,az:nt?yi.find(Kt=>Kt.id===nt).view??St.az:s};qt.az=St.az+((qt.az-St.az+540)%360+360)%360-180,Qt??=Et,de.forEach(Kt=>{Kt.visible=!nt&&!Mt});let Ct=performance.now(),Zt=Ln.lerp,Gt=Kt=>{let ee=xt?Math.min(1,Math.max(0,Kt-Ct)/650):1,ae=ee*ee*(3-2*ee);if(Ft.lerpVectors(St.t,qt.t,ae),Jt=Zt(St.r,qt.r,ae),Qe=Zt(Rt,At,ae),te(Zt(St.el,qt.el,ae),Zt(St.az,qt.az,ae)),ee<1){$.enabled=!1,yn=requestAnimationFrame(Gt),ko();return}yn=0,nt||(Qt=null),$.target.copy(Ft),wt(),$.enabled=a,$.update(),jt()};Gt(Ct)},Lt=0,se=!1;$.addEventListener("start",()=>{se=!0});let pe=()=>{let nt=i.clientWidth,xt=i.clientHeight;!nt||!xt||(f.setSize(nt,xt),Ht.aspect=nt/xt,Ht.updateProjectionMatrix(),!se&&!yn&&(Ut(),$.target.copy(Ft),wt(),$.update()),jt())},ie=Sm({wash:m,oak:q,wallHeight:e}),re=u===void 0?null:xm(d,e),be={},Ce={},He=new Map,ge=null,ze=null,fn=!0;re&&(re.cover(d),re.cover(ie.group),Object.assign(mt.shadow.camera,{left:-1010,right:1010,top:1010,bottom:-1010}));let sn=new oe(10335452),rn=new oe(16777215),Gn=new oe(14673646),xe=new oe(15791615),Xn=()=>{let{azimuth:nt,elevation:xt,weather:St}=ge,Rt=hm(xt,St),At=re.uniforms;fn&&(ze=pm(be,Ce),re.fill(ze),fn=!1);let Et=xe.clone().lerp(Gn,St.clouds);if(At.uDark.value.copy(sn).lerp(rn,Rt.dusk*.6).multiplyScalar(.33),At.uDayIn.value.copy(Et).multiplyScalar(Rt.day*.78),At.uDayOut.value.copy(sn).multiplyScalar(.263*(1-Rt.dusk)).add(Et.multiplyScalar(Rt.day)),lt.intensity=1.9,lt.color.set(16777215),Tt.intensity=.75,zt.emissiveIntensity=.32*(.35+.65*Rt.day),xt>-.6){let[qt,Ct,Zt]=lm(nt,Math.max(xt,.5),u);mt.position.set(l?-qt:qt,Ct,Zt).multiplyScalar(1700),mt.color.set(16774114).lerp(new oe(16751698),Rt.warm**2),mt.intensity=2.3*Rt.direct}else mt.position.set(-600,1400,700),mt.color.set(11453678),mt.intensity=.22*(1-Rt.dusk);for(let[qt,Ct]of He){let Zt=yi.find(Kt=>Kt.id===qt),Gt=.33+.78*Rt.day*mm(ze,Zt.rect);if(Math.abs((g[qt]??1)-Gt)>.02){g[qt]=Gt;for(let Kt of Ct.values())Kt()}}},qe=(nt,xt,St)=>{re&&(He.has(nt)||He.set(nt,new Map),He.get(nt).set(xt,St)),St()},_s={lustro_wc:"wc",sypialnia_1:"sypialnia",sypialnia_2:"sypialnia",panele_pn:"pokoj_pn",pasek_pd:"pokoj_pd"},En=()=>{if(ge)return Xn();let nt=Mt&&kt;lt.intensity=nt?.5:1.9,lt.color.set(nt?10335452:16777215),mt.intensity=nt?.22:1.15,mt.color.set(nt?11453678:16774374),Tt.intensity=nt?.1:.75},Nr=nt=>{nt!==Mt&&(Qt&&It(null,!1),Mt=nt,nt?d.add(ie.group):d.remove(ie.group),de.forEach(xt=>{xt.visible=!nt}),m.uniforms.uOutside.value=nt?1:0,pt(),En(),se=!1,pe())},ki=new ResizeObserver(pe);ki.observe(i);let Li=new Ia,We=null,Tn=0,pi=sm();return f.domElement.addEventListener("pointerdown",nt=>{We=[nt.clientX,nt.clientY],Tn=nt.timeStamp}),f.domElement.addEventListener("pointerup",nt=>{if(!We||Math.hypot(nt.clientX-We[0],nt.clientY-We[1])>6||yn)return;let xt=f.domElement.getBoundingClientRect(),St=([Gt,Kt])=>Li.setFromCamera(new Dt((nt.clientX+Gt-xt.left)/xt.width*2-1,1-(nt.clientY+Kt-xt.top)/xt.height*2),Ht);Qt&&Fs();let Rt=Qt?rl():null,At=Gt=>{if(Rt.has(Gt))return!0;for(;Gt;Gt=Gt.parent)if(zo(Gt))return!0;return!1},Et=Gt=>{for(;Gt;Gt=Gt.parent)if(!Gt.visible)return!1;return!0},qt=Gt=>Li.intersectObjects(Gt,!0).find(Kt=>!Kt.object.isSprite&&Et(Kt.object)&&(!Qt||Ii.every(ee=>ee.distanceToPoint(Kt.point)>=0)&&!At(Kt.object)));St([0,0]);let Ct=qt(d.children);if(Ct&&h&&!Mt&&!Qt&&nt.timeStamp-Tn<500){let Gt=Ct.point.clone();Ct.face&&Gt.addScaledVector(Ct.face.normal.clone().transformDirection(Ct.object.matrixWorld),20),d.worldToLocal(Gt);let Kt=$f(Gt.x,Gt.z);Kt&&h(Kt);return}let Zt=Ja(Ct?.object);if(!Zt||Zt[0]==="surface"){let Gt=[];d.traverse(Kt=>{im(Kt.userData.tap)&&Gt.push(Kt)});for(let Kt of nm){St(Kt);let ee=qt(Gt);if(ee&&Ja(qt(d.children)?.object)===Ja(ee.object)){Zt=Ja(ee.object);break}}}if(Qt&&nt.isPrimary&&!Ct&&!Zt){St([0,0]);let Gt=d.worldToLocal(Li.ray.origin.clone()),Kt=d.worldToLocal(Li.ray.at(1,new ot)).sub(Gt);if(!Em([Gt.x,Gt.z,Gt.y],[Kt.x,Kt.z,Kt.y],Qt.at,Qt.walls.map(ee=>!ee&&wm.includes(Qt.id)),e)){pi(nt.clientX,nt.clientY,nt.timeStamp)&&h?.(null);return}}pi(),Zt&&c?.(...Zt)}),f.domElement.addEventListener("dblclick",()=>{se=!1,pe()}),{set(nt,xt){if(D.get(nt)?.(xt),pt(),re&&!nt.startsWith("okno:")){let St=nt.startsWith("roleta:"),Rt=Rr.find(At=>At.id===nt);St?be[nt.slice(7)]=xt:Ce[nt]=Math.min(1,.015*((Rt??ir).glass??0)+(Rt?xt/60:xt)),fn=!0,ge&&!Lt&&(Lt=requestAnimationFrame(()=>{Lt=0,En(),jt()}))}jt()},setNature(nt){re&&(ge=nt,En(),jt())},setRoomLight(nt,xt,St=[255,253,250],Rt=1){let At=k.get(nt)?.material;if(!At)return;At.emissive.setRGB(St[0]/255,St[1]/255,St[2]/255,fe),At.emissiveMap=At.map;let Et=xt?.25+.55*Rt:0;At.emissiveIntensity=Et*(Uh.includes(nt)?.08:1);let qt={wc:G.setPlafon,spizarnia:Y.setCeiling,kotlownia:et.setCeiling,lazienka:U.setCeiling,wiatrolap:W.setCeiling,garderoba:H.setCeiling,salon:at.setCeiling,pokoj_pd:I.setCeiling,pokoj_pn:w.setCeiling}[nt];qt&&qe(nt,"sufit",()=>qt(xt,St,Rt)),jt()},setLamp(nt,xt,St,Rt){let At={lustro_wc:G.setLamp,panele_pn:w.setTiles,pasek_pd:I.setStrip}[nt]??(D0.includes(nt)&&((...Et)=>Z.setLamp(nt,...Et)));Tm.includes(nt)?at.setLamp(nt,xt,St,Rt):nt==="pasek_pd"?(At(xt,St,Rt),qe("pokoj_pd",nt,I.adapt)):At&&qe(_s[nt],nt,()=>At(xt,St,Rt)),jt()},setPicture(nt,xt){I.setPicture(nt,xt),jt()},setOutside:Nr,zoomTo(nt){Mt||It(nt)},setNight(nt){nt!==kt&&(kt=nt,En(),jt())},setOutdoor(nt,xt,St,Rt){(Ki.some(At=>At.id===nt)?gt:ie).set(nt,xt,St,Rt),jt()},setLeds(nt,xt){Tm.includes(nt)?at.setLeds(nt,xt):(nt==="pasek_pd"?I:ie).setLeds(xt),jt()},setTv(nt,xt){at.setTv(nt,xt),jt()},setAquarium(nt,xt){at.setAquarium(nt,xt),jt()},setTime(nt,xt){for(let St of[at,w,I,Z])St.setTime(nt,xt);jt()},setSeason(nt){ie.setSeason(nt),at.setSeason(nt),jt()},dispose(){ki.disconnect(),cancelAnimationFrame(Xt),cancelAnimationFrame(Lt),cancelAnimationFrame(yn),$.dispose(),f.dispose(),f.forceContextLoss(),f.domElement.remove()}}}var wb=i=>Math.round(Math.asin(9/i)*1800/Math.PI)/10,Yh=[...Rr.map(i=>({id:i.id,key:i.id,kind:"door",open:15,idle:15})),{id:ir.id,key:ir.id,kind:"door",open:.25,idle:.25},...Zn.flatMap(i=>i.sashes.filter(Boolean).map(t=>({id:t,key:`okno:${t}`,kind:"window",open:wb(i.z1-i.z0),idle:0})))],$h=Zn.map(i=>i.id);function Cm(i,t,e){let n=e?.state;return n==="on"||n==="open"?t?.open_angle??t?.tilt_angle??i.open:n==="off"||n==="closed"||t?.entity?0:i.idle}function Pm(i){let t=i?.attributes?.current_position;return typeof t=="number"?1-t/100:i?.state==="closed"?1:0}function Im(i){let t=i?.attributes||{};return t.effect&&!/^(none|off|solid)$/i.test(t.effect)?null:t.rgb_color??[255,214,170]}function Lm(i,t){return t[i?.season]?.state==="on"}function Ds(i,t){return t[i?.entity]?.state==="on"&&(!i.master||t[i.master]?.state==="on")}function Dm(i,t,e){let n=t[i?.entity]?.state;return n===void 0?e:n==="below_horizon"||n==="on"}function Zh(i){return i instanceof Uint8Array||ArrayBuffer.isView(i)&&i.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in i&&i.BYTES_PER_ELEMENT===1}var jh=i=>i?`"${i}" `:"";function Nm(i,t=""){if(typeof i!="boolean")throw new TypeError(jh(t)+"expected boolean, got type="+typeof i);return i}function Zf(i,t=""){if(typeof i!="number")throw new TypeError(jh(t)+"expected number, got "+typeof i);if(!Number.isSafeInteger(i)||i<0)throw new RangeError(jh(t)+"expected integer >= 0, got "+i);return i}function bi(i,t,e=""){if(Zh(i)&&(t===void 0||i.length===t))return i;t!==void 0&&Zf(t,"length");let n=Zh(i),s=t!==void 0?` of length ${t}`:"",r=n?`length=${i.length}`:`type=${typeof i}`,o=jh(e)+"expected Uint8Array"+s+", got "+r;throw n?new RangeError(o):new TypeError(o)}function Kh(i){return new Uint32Array(i.buffer,i.byteOffset,Math.floor(i.byteLength/4))}var ar=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Eb(i){return i<<24&4278190080|i<<8&16711680|i>>>8&65280|i>>>24&255}function Tb(i){for(let t=0;t<i.length;t++)i[t]=Eb(i[t]);return i}var Jh=ar?i=>i:Tb;function Pr(i,t){return!i.byteLength||!t.byteLength?!1:i.buffer===t.buffer&&i.byteOffset<t.byteOffset+t.byteLength&&t.byteOffset<i.byteOffset+i.byteLength}function Um(i,t){if(i=bi(i),t=bi(t),i.length!==t.length)return!1;let e=0;for(let n=0;n<i.length;n++)e|=i[n]^t[n];return e===0}function jf(i,t,e=0){for(let n=e;n<i.length;n++)if(Zh(i[n]))throw new TypeError(t?"AAD expected as a single argument":"AAD not supported")}function Ab(i){if(!i)return!0;let t=new Error("cannot encrypt() twice with same key + nonce");throw Object.defineProperty(t,"code",{value:"ERR_CIPHER_ENCRYPT_TWICE"}),t}var Om=(i,t)=>{function e(n,...s){if(bi(n,void 0,"key"),i.nonceLength!==void 0){let u=s[0];bi(u,i.varSizeNonce?void 0:i.nonceLength,"nonce"),s[0]=zm(u)}let r=i.tagLength,o=i.nonceLength!==void 0?1:0;i.withAAD||jf(s,!1,o),i.withAAD&&s[o]!==void 0&&bi(s[o],void 0,"AAD");let l=t(n,...s),a=(u,f)=>{if(f!==void 0){if(u!==2)throw new TypeError("cipher output not supported");bi(f,void 0,"output")}},c=!1;return{encrypt(u,f){return c=Ab(c),bi(u,void 0,"data"),a(l.encrypt.length,f),l.encrypt(u,f)},decrypt(u,f){if(bi(u,void 0,"data"),r&&u.length<r)throw new Error('"ciphertext" expected length >= tagLength='+r);return a(l.decrypt.length,f),l.decrypt(u,f)}}}return Object.assign(e,i),e};function Fm(i,t,e=!0){if(Zf(i,"expectedLength"),Nm(e,"onlyAligned"),t===void 0)return new Uint8Array(i);if(bi(t,i,"output"),e&&!Bm(t))throw new Error("invalid output, must be aligned");return t}function Bm(i){return i.byteOffset%4===0}function zm(i){bi(i);let t=new Uint8Array(i.length);return t.set(i),t}function je(i,t){return i<<t|i>>>32-t}function Kf(i,t,e,n,s){let r=Fm(i,t,!1);if(t&&(Pr(r,e)||Pr(r,n)))throw new RangeError("output overlapping key or nonce is not supported");if(t&&s&&Pr(r,s))throw new RangeError("output overlapping AAD is not supported");return r}var km=4194304,Mi=1/4194304,Cb=1/4294967296;function Hm(i,t){let e=0;for(let r=0;r<5;r++){let o=i[t+r]+e;e=Math.floor(o*Mi),i[t+r]=o-e*km}let n=i[t+5]+e;e=Math.floor(n/1048576),i[t+5]=n-e*1048576;let s=i[t]+e*5;e=Math.floor(s*Mi),i[t]=s-e*km;for(let r=1;r<5;r++){let o=i[t+r]+e;e=o>>>22,i[t+r]=o&4194303}n=i[t+5]+e,e=n>>>20,i[t+5]=n&1048575,s=i[t]+e*5,e=s>>>22,i[t]=s&4194303,i[t+1]+=e}function Pb(i){let t=i[6],e=i[7],n=i[8],s=i[9],r=i[10],o=i[11],l=20*e,a=20*n,c=20*s,h=20*r,u=20*o;i[12]=t*t+e*u+n*h+s*c+r*a+o*l,i[13]=t*e+e*t+n*u+s*h+r*c+o*a,i[14]=t*n+e*e+n*t+s*u+r*h+o*c,i[15]=t*s+e*n+n*e+s*t+r*u+o*h,i[16]=t*r+e*s+n*n+s*e+r*t+o*u,i[17]=t*o+e*r+n*s+s*n+r*e+o*t,Hm(i,12)}function Jf(i,t,e){let n=i[0],s=i[1],r=i[2],o=i[3],l=i[4],a=i[5],c=i[6],h=i[7],u=i[8],f=i[9],p=i[10],d=i[11],y=i[12],m=i[13],g=i[14],_=i[15],R=i[16],v=i[17],A=20*h,E=20*u,x=20*f,M=20*p,Q=20*d,b=20*m,L=20*g,G=20*_,F=20*R,z=20*v;for(let C=0;C<e;C+=8){let P=t[C],N=t[C+1],O=t[C+2],T=t[C+3],k=t[C+4],Z=t[C+5],w=t[C+6],I=t[C+7];n+=P&4194303,s+=(P>>>22|N<<10)&4194303,r+=(N>>>12|O<<20)&4194303,o+=O>>>2&4194303,l+=(O>>>24|T<<8)&4194303,a+=T>>>14|262144;let U=k&4194303,W=(k>>>22|Z<<10)&4194303,H=(Z>>>12|w<<20)&4194303,Y=w>>>2&4194303,et=(w>>>24|I<<8)&4194303,at=I>>>14|262144,gt=n*y+s*z+r*F+o*G+l*L+a*b+U*c+W*Q+H*M+Y*x+et*E+at*A,pt=n*m+s*y+r*z+o*F+l*G+a*L+U*h+W*c+H*Q+Y*M+et*x+at*E,yt=n*g+s*m+r*y+o*z+l*F+a*G+U*u+W*h+H*c+Y*Q+et*M+at*x,ut=n*_+s*g+r*m+o*y+l*z+a*F+U*f+W*u+H*h+Y*c+et*Q+at*M,X=n*R+s*_+r*g+o*m+l*y+a*z+U*p+W*f+H*u+Y*h+et*c+at*Q,q=n*v+s*R+r*_+o*g+l*m+a*y+U*d+W*p+H*f+Y*u+et*h+at*c,B=gt*Mi|0,V=pt*Mi|0,it=yt*Mi|0,j=ut*Mi|0,J=X*Mi|0,ct=q*Mi|0,_t=(gt&4194303)+ct*20,dt=(pt&4194303)+B,K=(yt&4194303)+V,Vt=(ut&4194303)+it,Ot=(X&4194303)+j,zt=(q&4194303)+J;n=(_t&4194303)+(zt>>>22)*20,s=(dt&4194303)+(_t>>>22),r=(K&4194303)+(dt>>>22),o=(Vt&4194303)+(K>>>22),l=(Ot&4194303)+(Vt>>>22),a=(zt&4194303)+(Ot>>>22)}i[0]=n,i[1]=s,i[2]=r,i[3]=o,i[4]=l,i[5]=a}function Qh(i,t,e,n,s,r=262144){let o=i[6],l=i[7],a=i[8],c=i[9],h=i[10],u=i[11],f=20*l,p=20*a,d=20*c,y=20*h,m=20*u,g=i[0]+(t&4194303),_=i[1]+((t>>>22|e<<10)&4194303),R=i[2]+((e>>>12|n<<20)&4194303),v=i[3]+(n>>>2&4194303),A=i[4]+((n>>>24|s<<8)&4194303),E=i[5]+(s>>>14|r),x=g*o+_*m+R*y+v*d+A*p+E*f,M=g*l+_*o+R*m+v*y+A*d+E*p,Q=g*a+_*l+R*o+v*m+A*y+E*d,b=g*c+_*a+R*l+v*o+A*m+E*y,L=g*h+_*c+R*a+v*l+A*o+E*m,G=g*u+_*h+R*c+v*a+A*l+E*o,F=x*Mi|0,z=M*Mi|0,C=Q*Mi|0,P=b*Mi|0,N=L*Mi|0,O=G*Mi|0,T=(x&4194303)+O*20,k=(M&4194303)+F,Z=(Q&4194303)+z,w=(b&4194303)+C,I=(L&4194303)+P,U=(G&4194303)+N;i[0]=(T&4194303)+(U>>>22)*20,i[1]=(k&4194303)+(T>>>22),i[2]=(Z&4194303)+(k>>>22),i[3]=(w&4194303)+(Z>>>22),i[4]=(I&4194303)+(w>>>22),i[5]=(U&4194303)+(I>>>22)}function Qf(i,t,e,n,s,r){t&=268435455,e&=268435452,n&=268435452,s&=268435452,i.fill(0,0,6),i[6]=t&4194303,i[7]=(t>>>22|e<<10)&4194303,i[8]=(e>>>12|n<<20)&4194303,i[9]=n>>>2&4194303,i[10]=(n>>>24|s<<8)&4194303,i[11]=s>>>14,r&&Pb(i)}function Gm(i,t,e,n){Hm(i,0);let s=i[0],r=i[1],o=i[2],l=i[3],a=i[4],c=i[5],h=s+5,u=h>>>22;h&=4194303;let f=r+u;u=f>>>22,f&=4194303;let p=o+u;u=p>>>22,p&=4194303;let d=l+u;u=d>>>22,d&=4194303;let y=a+u;u=y>>>22,y&=4194303;let m=c+u;u=m>>>20,m&=1048575;let g=-u,_=~g;s=s&_|h&g,r=r&_|f&g,o=o&_|p&g,l=l&_|d&g,a=a&_|y&g,c=c&_|m&g;let R=0;for(let v=0;v<4;v++){R=(v===0?(s|r<<22)>>>0:v===1?(r>>>10|o<<12)>>>0:v===2?(o>>>20|l<<2|a<<24)>>>0:(a>>>8|c<<14)>>>0)+t[v]+Math.floor(R*Cb);let E=R|0;e[n+v*4]=E,e[n+v*4+1]=E>>>8,e[n+v*4+2]=E>>>16,e[n+v*4+3]=E>>>24}}function tl(i,t,e,n,s,r=20){let o=i[0],l=i[1],a=i[2],c=i[3],h=t[0],u=t[1],f=t[2],p=t[3],d=t[4],y=t[5],m=t[6],g=t[7],_=s,R=e[0],v=e[1],A=e[2],E=o,x=l,M=a,Q=c,b=h,L=u,G=f,F=p,z=d,C=y,P=m,N=g,O=_,T=R,k=v,Z=A;for(let I=0;I<r;I+=2)E=E+b|0,O=je(O^E,16),z=z+O|0,b=je(b^z,12),E=E+b|0,O=je(O^E,8),z=z+O|0,b=je(b^z,7),x=x+L|0,T=je(T^x,16),C=C+T|0,L=je(L^C,12),x=x+L|0,T=je(T^x,8),C=C+T|0,L=je(L^C,7),M=M+G|0,k=je(k^M,16),P=P+k|0,G=je(G^P,12),M=M+G|0,k=je(k^M,8),P=P+k|0,G=je(G^P,7),Q=Q+F|0,Z=je(Z^Q,16),N=N+Z|0,F=je(F^N,12),Q=Q+F|0,Z=je(Z^Q,8),N=N+Z|0,F=je(F^N,7),E=E+L|0,Z=je(Z^E,16),P=P+Z|0,L=je(L^P,12),E=E+L|0,Z=je(Z^E,8),P=P+Z|0,L=je(L^P,7),x=x+G|0,O=je(O^x,16),N=N+O|0,G=je(G^N,12),x=x+G|0,O=je(O^x,8),N=N+O|0,G=je(G^N,7),M=M+F|0,T=je(T^M,16),z=z+T|0,F=je(F^z,12),M=M+F|0,T=je(T^M,8),z=z+T|0,F=je(F^z,7),Q=Q+b|0,k=je(k^Q,16),C=C+k|0,b=je(b^C,12),Q=Q+b|0,k=je(k^Q,8),C=C+k|0,b=je(b^C,7);let w=0;n[w++]=o+E|0,n[w++]=l+x|0,n[w++]=a+M|0,n[w++]=c+Q|0,n[w++]=h+b|0,n[w++]=u+L|0,n[w++]=f+G|0,n[w++]=p+F|0,n[w++]=d+z|0,n[w++]=y+C|0,n[w++]=m+P|0,n[w++]=g+N|0,n[w++]=_+O|0,n[w++]=R+T|0,n[w++]=v+k|0,n[w++]=A+Z|0}var Ns=Uint32Array.of(1634760805,857760878,2036477234,1797285236),di=new Uint32Array(8),ts=new Uint32Array(3),lr=new Uint32Array(4),Ib=lr.subarray(1),cr=new Uint8Array(64),dn=new Uint32Array(cr.buffer),Km=new Uint8Array(4096),Vm=new Int32Array(Km.buffer),Us=new Float64Array(18),Ir=new Uint32Array(4),td=new Uint8Array(16);function Nn(i,t){return i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24}var Lb=4294967294*64;function Wm(i){if(i>Lb)throw new Error("arx: counter overflow")}function Xm(i,t,e){i.length!==32&&bi(i,32,"arx key");for(let n=0;n<8;n++)di[n]=Nn(i,n*4);if(e){if(t.length!==24)throw new Error("arx: extended nonce must be 24 bytes");for(let n=0;n<4;n++)lr[n]=Nn(t,n*4);tl(Ns,di,Ib,dn,lr[0]),di[0]=dn[0]-Ns[0]|0,di[1]=dn[1]-Ns[1]|0,di[2]=dn[2]-Ns[2]|0,di[3]=dn[3]-Ns[3]|0,di[4]=dn[12]-lr[0]|0,di[5]=dn[13]-lr[1]|0,di[6]=dn[14]-lr[2]|0,di[7]=dn[15]-lr[3]|0,ts[0]=0,ts[1]=Nn(t,16),ts[2]=Nn(t,20)}else{if(t.length!==12)throw new Error("arx: nonce must be 12 or 16 bytes");ts[0]=Nn(t,0),ts[1]=Nn(t,4),ts[2]=Nn(t,8)}}function qm(i,t){let e=i.length,n=e-e%64,s=1;if(n>0)if(ar&&((i.byteOffset|t.byteOffset)&3)===0){let o=Kh(i),l=Kh(t),a=n/4;for(let c=0;c<a;c+=16,s++){tl(Ns,di,ts,dn,s);for(let h=0;h<16;h++)l[c+h]=o[c+h]^dn[h]}}else for(let o=0;o<n;o+=64,s++){tl(Ns,di,ts,dn,s),ar||Jh(dn);for(let l=0;l<64;l++)t[o+l]=i[o+l]^cr[l]}let r=e-n;if(r>0){tl(Ns,di,ts,dn,s),ar||Jh(dn);for(let o=0;o<r;o++)t[n+o]=i[n+o]^cr[o]}}function Ym(i){let t=i.length,e=0;if(t>=128&&ar){let r=t-t%32;if((i.byteOffset&3)===0)Jf(Us,new Int32Array(i.buffer,i.byteOffset,r/4),r/4),e=r;else{for(;e<r;){let o=Math.min(4096,r-e);Km.set(i.subarray(e,e+o)),Jf(Us,Vm,o>>>2),e+=o}Vm.fill(0)}}let n=t-t%16;for(;e<n;e+=16)Qh(Us,Nn(i,e),Nn(i,e+4),Nn(i,e+8),Nn(i,e+12));let s=t-n;if(s>0){dn.fill(0,0,4);for(let r=0;r<s;r++)cr[r]=i[n+r];Qh(Us,Nn(cr,0),Nn(cr,4),Nn(cr,8),Nn(cr,12))}}function $m(i,t,e,n,s){let r=t?t.length:0,o=ar&&(i.length>=128||r>=128);if(s){for(let l=0;l<4;l++)Ir[l]=Nn(s,16+l*4)>>>0;Qf(Us,Nn(s,0),Nn(s,4),Nn(s,8),Nn(s,12),o)}else tl(Ns,di,ts,dn,0),Ir[0]=dn[4],Ir[1]=dn[5],Ir[2]=dn[6],Ir[3]=dn[7],Qf(Us,dn[0]|0,dn[1]|0,dn[2]|0,dn[3]|0,o);r>0&&Ym(t),i.length>0&&Ym(i),Qh(Us,r|0,Math.floor(r/4294967296)|0,i.length|0,Math.floor(i.length/4294967296)|0),Gm(Us,Ir,e,n)}function Zm(i){di.fill(0),ts.fill(0),lr.fill(0),dn.fill(0),Us.fill(0),Ir.fill(0),i&&td.fill(0)}function jm(i){return i===void 0?void 0:bi(i,void 0,"AAD").subarray(0,i.length)}function Db(i){return(t,e,n,...s)=>(jf(s,!0),{encrypt(r,o){let l=jm(n),a=r.length;Wm(a);let c=Kf(a+16,o,t,e,l),h=c.subarray(0,a);try{Xm(t,e,i);let u=r;return o&&Pr(r,h)&&r.byteOffset<h.byteOffset&&(h.set(r),u=h),qm(u,h),$m(h,l,c,a),c}finally{Zm(!1)}},decrypt(r,o){let l=jm(n),a=r.length-16;Wm(a);let c=Kf(a,o,t,e),h=r.subarray(0,a),u=r.subarray(a);try{if(Xm(t,e,i),$m(h,l,td,0),!Um(u,td))throw new Error("invalid tag");let f=h;return o&&Pr(h,c)&&h.byteOffset<c.byteOffset&&(c.set(h),f=c),qm(f,c),c}finally{Zm(!0)}}})}var Jm=Om({blockSize:64,nonceLength:24,tagLength:16,withAAD:!0},Db(!0));var Qm=24,Nb=i=>{if(!/^[0-9a-f]{64}$/i.test(i))throw new Error("pictures_key: 64 znaki szesnastkowe");return Uint8Array.from(i.match(/../g),t=>parseInt(t,16))};function tg(i,t){let e=new Uint8Array(i),n=t?Jm(Nb(t),e.subarray(0,Qm)).decrypt(e.subarray(Qm)):e;return JSON.parse(new TextDecoder().decode(n))}function eg(i,t){let e=[...String(i).matchAll(/rgb\((\d+),(\d+),(\d+)\)/g)].map(n=>[+n[1],+n[2],+n[3]]);return e.length?t?Array.from({length:t},(n,s)=>e[Math.min(e.length-1,Math.floor((s+.5)*e.length/t))]):e:null}var Ub=100,Ob=6e3;function ng(i,t){let e,n,s,r=0,o=!1,l=Date.now(),a=()=>{l=Date.now();let h=new URL(`/api/wled_ws/${encodeURIComponent(i)}`,location.href);h.protocol=h.protocol==="https:"?"wss:":"ws:";let u=e=new WebSocket(h);u.onmessage=f=>{o||u!==e||(l=Date.now(),n=f.data,r||(r=setTimeout(()=>{r=0,!o&&n!==s&&t(s=n)},Ub)))}},c=setInterval(()=>{if(document.hidden){l=0,e?.close();return}Date.now()-l<Ob||(s&&t(s=null),e?.close(),a())},2e3);return a(),()=>{o=!0,clearInterval(c),clearTimeout(r),e?.close()}}var Fb={light:["mdi:lightbulb-outline","💡"],input_boolean:["mdi:toggle-switch-outline","⚙️"],sensor:["mdi:thermometer","🌡️"],climate:["mdi:thermostat","🌡️"],switch:["mdi:power-plug-outline","🔌"],cover:["mdi:window-shutter","▤"]},Bb=500,zb=700,kb=5*6e4,sg=1e3,Hb={heat:"Grzanie",off:"Wył.",cool:"Chłodzenie",auto:"Auto",heat_cool:"Auto",dry:"Osuszanie",fan_only:"Nawiew"},Gb={none:"Zwykły",away:"Poza domem",activity:"Aktywność",home:"W domu",eco:"Eko",comfort:"Komfort",sleep:"Sen",boost:"Boost"},Vb={auto:"Auto",quiet:"Cichy",low:"Niski",medium_low:"Średnio niski",medium:"Średni",medium_high:"Średnio wysoki",high:"Wysoki",turbo:"Turbo"},No=i=>typeof i=="string"?{entity:i}:i,Wb=({kind:i,entity:t,slider:e,toggle:n,hold:s,modes:r})=>{if(i)return i;let o=t.split(".")[0];return s?"gate":o==="cover"?"cover":o==="climate"&&r?"modes":o==="light"?e?"slider":"switch":o==="climate"?"thermostat":o==="input_boolean"||o==="switch"&&n?"switch":o==="sensor"?"chip":"info"},ig=i=>String(i??"–").replace(".",","),xs=i=>!i||i.state==="unavailable"||i.state==="unknown",tu=i=>({opening:"otwiera się",closing:"zamyka się"})[i?.state];function el(i,t,e){let n=!1,s;i.addEventListener("pointerdown",()=>{n=!1,clearTimeout(s),e&&(s=setTimeout(()=>{n=!0,e()},Bb))});for(let r of["pointerup","pointerleave","pointercancel"])i.addEventListener(r,()=>clearTimeout(s));i.addEventListener("contextmenu",r=>r.preventDefault()),i.addEventListener("click",()=>{n||t(),n=!1})}function es({entity:i,icon:t},e){let[n,s]=Fb[i?.split(".")[0]]??["mdi:circle-small","•"],r=customElements.get("ha-icon"),o=Object.assign(document.createElement(r?"ha-icon":"span"),{className:"icon"});r?o.setAttribute("icon",t||n):o.textContent=s,e.appendChild(o)}var Xb=(i,t)=>i?.state==="active"&&i.attributes?.finishes_at?Math.max(0,Math.round((new Date(i.attributes.finishes_at)-t)/1e3)):0,qb=i=>[...i>=3600?[Math.floor(i/3600)]:[],Math.floor(i/60)%60,i%60].map((t,e)=>e?String(t).padStart(2,"0"):t).join(":"),Yb=i=>String(i||"").split(":").reduce((t,e)=>t*60+ +e,0);function $b(i,t,e,n=96){let s=i.map(p=>[(p.lu??p.lc)*1e3,parseFloat(p.s)]).filter(p=>Number.isFinite(p[1])&&Number.isFinite(p[0]));if(!s.length)return null;let r=[],o=0,l=s[0][1];for(let p=0;p<n;p++){let d=t+(e-t)*(p+1)/n,y=0,m=0;for(;o<s.length&&s[o][0]<=d;)l=s[o++][1],y+=l,m++;r.push(m?y/m:l)}let a=Math.min(...r),c=Math.max(...r),h=Math.max(.1,(c-a)*.1),u=a-h,f=c+h;return{low:a,high:c,points:r.map((p,d)=>[d/(n-1),(p-u)/(f-u)])}}function ed(i,{onToggle:t,onMore:e,onCall:n,onHistory:s,onHide:r,dock:o=!1}){let l=i.appendChild(document.createElement("div"));l.className=o?"popup dock":"popup",l.hidden=!0;let a=(b,L,G,F={})=>G.appendChild(Object.assign(document.createElement(b),{className:L},F)),c=a("div","sheet",l),h=a("header","",c),u=a("b","",h),f=a("button","close",h,{type:"button",textContent:"✕"}),p=a("div","list",c);f.setAttribute("aria-label","Zamknij");let d=null,y=null,m=[],g=null,_=0,R=()=>{l.hidden=!0,clearInterval(g),m.forEach(b=>b.stop?.())};f.onclick=()=>{R(),r?.()},l.onclick=b=>{b.target===l&&R()};for(let b of["pointerdown","pointermove","keydown"])l.addEventListener(b,()=>{_=Date.now()});let v=({entity:b,name:L})=>L||y?.states[b]?.attributes?.friendly_name||b,A=xs,E=(b,L,G)=>el(b,G,()=>e(L)),x=(b,L)=>{let G=a("div",`choice wide ${b}`,p),F=L&&a("small","",G,{textContent:L}),z=a("div","row",G),C=null,P=0,N,O=[];return{set(T,k,Z,w=!1){G.hidden=!T?.length,F&&(F.hidden=G.hidden);let I=JSON.stringify(T);I!==N&&(N=I,z.replaceChildren(),O=(T||[]).map(W=>{let H=a("button","option",z,{type:"button"});return W.icon&&es({icon:W.icon},H),a("span","",H,{textContent:W.name}),H.onclick=()=>{C=W.value,P=Date.now()+4e3,U(),H.send(W.value)},H}));let U=()=>O.forEach((W,H)=>{let Y=T[H].value===(C??k);W.classList.toggle("on",Y),W.setAttribute("aria-pressed",Y)});(C===k||Date.now()>P)&&(C=null),O.forEach(W=>{W.disabled=w,W.send=Z}),U()}}},M={chip(b){let L=a("button","chip",p,{type:"button"});es(b,L);let G=a("span","",L);E(L,b.entity,()=>e(b.entity));let F=()=>{let z=y?.states[b.entity];G.textContent=A(z)?`${v(b)}: niedostępne`:`${z.state} ${z.attributes?.unit_of_measurement??""}`.trim(),L.title=v(b)};return b.graph?[{draw:F},M.graph(b)]:{draw:F}},graph(b){let L=a("button","tile wide graph",p,{type:"button"}),G=a("div","top",L),F=a("span","name",G),z=a("span","value",G),C=L.appendChild(document.createElementNS("http://www.w3.org/2000/svg","svg"));C.setAttribute("viewBox","0 0 300 70"),C.setAttribute("preserveAspectRatio","none");let[P,N]=["fill","line"].map(Z=>{let w=document.createElementNS("http://www.w3.org/2000/svg","path");return w.setAttribute("class",Z),C.appendChild(w),w});E(L,b.entity,()=>e(b.entity));let O=!0,T=async()=>{let Z=Date.now(),w=Z-24*36e5;try{let I=(await s(b.entity,new Date(w),new Date(Z)))?.[b.entity]||[],U=$b(I,w,Z);if(!O)return;if(!U){z.textContent="brak danych";return}let W=U.points.map(([H,Y],et)=>`${et?"L":"M"}${(H*300).toFixed(1)} ${(68-Y*64).toFixed(1)}`).join("");N.setAttribute("d",W),P.setAttribute("d",W+"L300 70L0 70Z"),z.textContent=`${U.low.toFixed(1)}–${U.high.toFixed(1)} ${y?.states[b.entity]?.attributes?.unit_of_measurement??""}`}catch{O&&(z.textContent="brak historii")}};T();let k=setInterval(T,kb);return{draw(){F.textContent=`${v(b)}, 24 h`},stop(){O=!1,clearInterval(k)}}},info(b){let L=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});es(b,L);let G=a("span","name",L),F=a("span","value",L);return E(L,b.entity,()=>e(b.entity)),{draw(){let z=y?.states[b.entity];G.textContent=v(b),L.classList.toggle("on",z?.state==="on"),F.textContent=A(z)?"niedostępne":z.state==="on"?"wł.":z.state==="off"?"wył.":z.state}}},switch(b){let L=a("button",`tile${b.wide?" wide":""}`,p,{type:"button"});es(b,L);let G=a("span","name",L),F=a("span","value",L);E(L,b.entity,()=>{A(y?.states[b.entity])||t(b.entity)});let z=b.timer&&a("div","timer wide",p),C=z&&a("i","",z),P=z&&a("span","",z),N=()=>{if(!z)return;let O=y?.states[b.timer],T=Xb(O,Date.now()),k=Yb(O?.attributes?.duration);z.hidden=y?.states[b.entity]?.state!=="on"||!T,P.textContent=`${v(b)}: zostało ${qb(T)}`,C.style.width=`${k?Math.min(100,T/k*100):0}%`};return{tick:N,draw(){let O=y?.states[b.entity],T=O?.state==="on",k=O?.attributes?.brightness;G.textContent=v(b),L.classList.toggle("on",T),L.disabled=A(O),F.textContent=A(O)?"niedostępne":T?k?`${Math.round(k/2.55)}%`:"wł.":"wył.",N()}}},slider(b){let L=a("div",`tile slider${b.wide?" wide":""}`,p),G=a("i","",L),F=a("span","name",L),z=a("span","value",L),C=a("input","",L,{type:"range",min:0,max:100,step:1}),P=a("button","power",L,{type:"button"});es(b,P),C.setAttribute("aria-label",v(b)),P.setAttribute("aria-label",`${v(b)}: włącz lub wyłącz`);let N=0,O=k=>{G.style.width=`${k}%`,z.textContent=k?`${k}%`:"wył.",L.classList.toggle("on",k>0)};C.oninput=()=>{N=Date.now()+6e4,O(+C.value)},C.onchange=()=>{N=Date.now()+1500;let k=+C.value;n("light",k?"turn_on":"turn_off",{entity_id:b.entity,...k&&{brightness_pct:k}})},E(P,b.entity,()=>{N=0,t(b.entity)});let T=()=>{let k=y?.states[b.entity];if(F.textContent=v(b),C.disabled=P.disabled=A(k),A(k)){G.style.width=0,z.textContent="niedostępne";return}if(Date.now()<N)return;let Z=k.state==="on"?Math.max(1,Math.round((k.attributes?.brightness??255)/2.55)):0;C.value=Z,O(Z)};return{draw:T,tick:T}},thermostat(b){let L=a("div","tile wide thermostat",p);es(b,L);let G=a("button","name",L,{type:"button"}),F=a("span","",G),z=a("small","",G),[C,P,N]=[a("button","step",L,{type:"button",textContent:"−"}),a("span","target",L),a("button","step",L,{type:"button",textContent:"+"})];C.setAttribute("aria-label","Zmniejsz temperaturę"),N.setAttribute("aria-label","Zwiększ temperaturę"),E(G,b.entity,()=>e(b.entity));let O=null,T=null,k=0,Z=I=>{let U=y?.states[b.entity]?.attributes||{},W=U.target_temp_step||.5,H=O??U.temperature;H!=null&&(O=+Math.min(U.max_temp??99,Math.max(U.min_temp??0,H+I*W)).toFixed(2),k=1/0,w(),clearTimeout(T),T=setTimeout(()=>{T=null,k=Date.now()+3e3,n("climate","set_temperature",{entity_id:b.entity,temperature:O})},zb))};C.onclick=()=>Z(-1),N.onclick=()=>Z(1);let w=()=>{let I=y?.states[b.entity],U=I?.attributes||{};O!==null&&(Date.now()>k||k!==1/0&&U.temperature===O)&&(O=null),F.textContent=b.modes?"Temperatura":v(b),C.disabled=N.disabled=A(I)||(U.temperature??null)===null,z.textContent=A(I)?"niedostępne":`teraz ${ig(U.current_temperature)} °C, ${I.state==="off"?"wyłączone":{heating:"grzeje",cooling:"chłodzi",drying:"osusza",fan:"wieje"}[U.hvac_action]||(I.state==="heat"?"nie grzeje":"czeka")}`,P.textContent=`${ig(O??U.temperature)} °C`};return{draw:w,tick:w}},modes(b){let L=M.thermostat(b),G=[["hvac_modes","",Hb,"set_hvac_mode","hvac_mode"],["preset_modes","Program",Gb,"set_preset_mode","preset_mode"],["fan_modes","Wentylator",Vb,"set_fan_mode","fan_mode"]].map(([z,C,P,N,O])=>({row:x(z,C),key:z,names:P,service:N,field:O})),F=()=>{L.draw();let z=y?.states[b.entity],C=z?.attributes||{};for(let{row:P,key:N,names:O,service:T,field:k}of G)P.set((C[N]||[]).map(Z=>({value:Z,name:O[Z]||Z})),k==="hvac_mode"?z?.state:C[k],Z=>n("climate",T,{entity_id:b.entity,[k]:Z}),A(z))};return{draw:F,tick:F}},cover(b){let L=a("div","tile slider wide cover",p),G=a("i","",L),F=a("span","name",L,{textContent:"Otwarcie"}),z=a("span","value",L),C=a("input","",L,{type:"range",min:0,max:100,step:5});C.setAttribute("aria-label",`${v(b)}: otwarcie`);let P=a("div","row wide",p),N=0,O=(w,I)=>n("cover",w,{entity_id:b.entity,...I}),T=[["Otwórz","open_cover"],["Stop","stop_cover"],["Zamknij","close_cover"]].map(([w,I])=>a("button","option",P,{type:"button",textContent:w,onclick:()=>{N=0,O(I)}})),k=w=>{G.style.width=`${w}%`,z.textContent=w?`${w}%`:"zamknięta"};C.oninput=()=>{N=Date.now()+6e4,k(+C.value)},C.onchange=()=>{N=Date.now()+2e3,O("set_cover_position",{position:+C.value})};let Z=()=>{let w=y?.states[b.entity];if(C.disabled=A(w),T.forEach(U=>{U.disabled=A(w)}),F.textContent=tu(w)||"Otwarcie",A(w)){G.style.width=0,z.textContent="niedostępna";return}if(Date.now()<N)return;let I=w.attributes?.current_position??(w.state==="closed"?0:100);C.value=I,k(I)};return{draw:Z,tick:Z}},gate(b){let L=a("button","confirm wide",p,{type:"button"}),G=a("i","",L),F=a("span","",L),z=a("button","option wide",p,{type:"button",textContent:"Stop"}),C=!b.entity.startsWith("cover."),P=null,N=0,O=()=>{let w=y?.states[b.entity];P=null,L.classList.remove("go"),!A(w)&&(C?n("homeassistant","turn_on",{entity_id:b.entity}):n("cover",w.state==="closed"?"open_cover":"close_cover",{entity_id:b.entity}),N=Date.now()+2500,Z())},T=()=>{clearTimeout(P),P=null,L.classList.remove("go")},k=()=>{L.disabled||P||(L.classList.add("go"),P=setTimeout(O,sg))};L.addEventListener("pointerdown",k),L.addEventListener("contextmenu",w=>w.preventDefault()),L.addEventListener("keydown",w=>{(w.key===" "||w.key==="Enter")&&(w.preventDefault(),w.repeat||k())});for(let w of["pointerup","pointerleave","pointercancel","keyup","blur"])L.addEventListener(w,T);z.onclick=()=>n("cover","stop_cover",{entity_id:b.entity});let Z=()=>{let w=y?.states[b.entity],I=tu(w);z.hidden=C||!I,L.disabled=A(w)||!!I||Date.now()<N,F.textContent=A(w)?"Niedostępna":I?I[0].toUpperCase()+I.slice(1):Date.now()<N?"Wysłano":`Przytrzymaj, aby ${C||w.state==="closed"?"otworzyć":"zamknąć"}`};return{draw:Z,tick:Z,stop:T}},ventilation(b){let L=T=>y?.states[T],G=T=>L(T)?.state==="on",F=(T,k=1)=>{let Z=L(T);return A(Z)?"–":`${Number.isFinite(+Z.state)?(+Z.state).toFixed(k).replace(".",","):Z.state} ${Z.attributes?.unit_of_measurement??""}`.trim()},z=a("div","row wide vent",p),C=[["power","ON/OFF","mdi:power"],["bypass","Bypass","mdi:arrow-decision"],["winter","Zima","mdi:snowflake"],["auto","Auto","mdi:home-floor-a"]].filter(([T])=>b[T]).map(([T,k,Z])=>{let w=a("button","option",z,{type:"button"}),I=a("span","mark",w),U=a("span","",w),W;return E(w,b[T],()=>t(b[T])),()=>{let H=G(b[T]),Y=T==="winter";w.disabled=A(L(b[T])),w.classList.toggle("on",H||Y),w.classList.toggle("off",T==="power"&&!H);let et=Y&&!H?"mdi:weather-sunny":Z;et!==W&&(W=et,I.replaceChildren(),es({icon:et},I)),U.textContent=Y&&!H?"Lato":k}}),P=a("div","flow wide",p);P.innerHTML=`<svg viewBox="0 0 360 212" role="img" aria-label="Przepływ powietrza przez rekuperator">
        <defs><linearGradient id="vent-in"><stop offset=".25" stop-color="#5aa9ff"/><stop offset=".75" stop-color="#ffb35c"/></linearGradient><linearGradient id="vent-out"><stop offset=".25" stop-color="#8fa3bd"/><stop offset=".75" stop-color="#ff7d66"/></linearGradient></defs>
        <rect class="unit" x="106" y="30" width="148" height="116" rx="12"/><path class="core" d="M180 42L226 88L180 134L134 88Z"/>
        <path class="pipe" stroke="url(#vent-in)" d="M8 54H132L228 122H352"/><path class="pipe" stroke="url(#vent-out)" d="M352 54H228L132 122H8"/>
        <path class="tip" fill="#ffb35c" d="M344 115L356 122L344 129Z"/><path class="tip" fill="#8fa3bd" d="M16 115L4 122L16 129Z"/>
        <g class="text"><text x="6" y="18">Czerpnia</text><text class="v" data-k="outdoor" x="6" y="42"/><text x="354" y="18" text-anchor="end">Wywiew</text><text class="v" data-k="extract" x="354" y="42" text-anchor="end"/>
        <text x="6" y="104">Wyrzutnia</text><text class="v" data-k="exhaust" x="6" y="148"/><text x="354" y="104" text-anchor="end">Nawiew</text><text class="v" data-k="supply" x="354" y="148" text-anchor="end"/>
        <text class="d" data-k="extract_flow" x="354" y="76" text-anchor="end"/><text class="d" data-k="supply_flow" x="354" y="166" text-anchor="end"/>
        <text x="180" y="18" text-anchor="middle" data-k="consumption"/><text class="flag" data-f="bypass_open" x="98" y="180" text-anchor="end">Bypass</text><text class="flag" data-f="frost" x="98" y="200" text-anchor="end">Ochrona FPX</text>
        <text class="v" data-k="recovered" x="180" y="172" text-anchor="middle"/><text data-k="efficiency" x="180" y="194" text-anchor="middle"/></g></svg>`;let N=(T,k)=>{P.querySelector(`[data-k=${T}]`).textContent=k},O=x("vent","");return{draw(){C.forEach(T=>T());for(let T of["outdoor","extract","supply","exhaust"])N(T,F(b[T]));for(let T of["supply","extract"])N(`${T}_flow`,`${F(b[`${T}_flow`],0)}${b[`${T}_speed`]?` · ${F(b[`${T}_speed`],0)}`:""}`);N("consumption",A(L(b.consumption))?"":`pobiera ${F(b.consumption,0)}`),N("recovered",`odzysk ${F(b.recovered,0)}`),N("efficiency",`sprawność ${F(b.efficiency)}`);for(let T of["bypass_open","frost"]){let k=L(b[T])?.state;P.querySelector(`[data-f=${T}]`).classList.toggle("lit",k==="on"||k==="1")}P.classList.toggle("run",b.running?G(b.running):G(b.power)),O.set((b.modes||[]).map(T=>typeof T=="string"?{value:T,name:T}:{value:T.option,name:T.name||T.option,icon:T.icon}),L(b.mode)?.state,T=>n("select","select_option",{entity_id:b.mode,option:T}),A(L(b.mode)))}}}},Q=()=>{l.hidden||m.forEach(b=>b.draw())};return{open(b){R(),d=b,p.replaceChildren(),u.textContent=b.title||"Akwarium",m=(b.entities||[]).map(No).flatMap(L=>M[Wb(L)](L)),l.hidden=!1,c.scrollTop=0,_=Date.now(),Q(),g=setInterval(()=>{m.forEach(L=>L.tick?.()),d.auto_close&&Date.now()-_>d.auto_close*1e3&&R()},1e3)},update(b){y=b,Q()},hide:R,height:()=>l.hidden?0:c.offsetHeight+14}}var rg=`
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
  .popup .confirm i{position:absolute;inset:0;background:#a8641b;transform:scaleX(0);transform-origin:left}.popup .confirm.go i{transform:scaleX(1);transition:transform ${sg}ms linear}
  .popup .flow svg{height:auto;margin:4px 0}.popup .flow .unit{fill:#1a2436;stroke:rgba(var(--a),.35)}.popup .flow .core{fill:#0f1623;stroke:rgba(var(--a),.35)}
  .popup .flow .pipe{fill:none;stroke-width:9;stroke-linejoin:round;opacity:.35}.popup .flow.run .pipe{opacity:.95}.popup .flow text{fill:#b7c3d4;font-size:13px}.popup .flow .v{fill:#f4f7ff;font-size:17px;font-weight:650}.popup .flow .flag{opacity:.4}.popup .flow .flag.lit{opacity:1;fill:#ffa53c;font-weight:650}`;var Uo=86,Oo=99,og=Oo*.75,Zb=56,ag=4,lg="43,2 84,26 84,73 43,97 2,73 2,26",jb={cover:"mdi:window-shutter",climate:"mdi:thermometer",light:"mdi:lightbulb-outline",script:"mdi:play-circle-outline",input_boolean:"mdi:toggle-switch-outline",switch:"mdi:power",media_player:"mdi:television",sensor:"mdi:gauge",binary_sensor:"mdi:window-open-variant"},id=i=>i.entity?.split(".")[0],nd=i=>Number.isFinite(i)?`${i.toFixed(1).replace(".",",")}°`:"–";function Kb(i){let t=[];for(let e=0;t.length<i;e++){let n=e%2?3:2,s=Math.min(n,i-t.length);for(let r=0;r<s;r++)t.push([r+(3-s)-(n===2?.5:0),e])}return t}var cg=(i,t)=>[...i.slice(0,ag),t,...i.slice(ag)],sd=(i,t)=>i.master?Ds(i,t):t[i.entity]?.state==="on",rd=i=>!xs(i)&&i.state!=="closed",Jb=i=>i?.attributes?.current_position??(rd(i)?100:0);function hg(i,t){let e=t[i.entity],n=e?.attributes||{},s=id(i),r={label:i.name||n.friendly_name||i.entity,icon:i.icon||jb[s],tone:""};if(s==="script")return{...r,sub:e?.state==="on"?"trwa":i.hold?"otwórz":"uruchom"};if(xs(e))return{...r,sub:"brak",tone:"dead"};if(s==="cover"){let l=rd(e),a=tu(e);if(i.hold)return{...r,sub:a||(l?"otwarta":"zamknięta"),tone:l?"bad":""};let c=Jb(e);return{...r,...c>0&&{big:`${c}%`,icon:null},sub:a||(l?i.all?"otwarte":"otwarta":i.all?"zamknięte":"zamknięta"),tone:l?"on":"",fill:1-c/100}}if(s==="climate"){let l=e.state==="off";return{...r,icon:null,big:nd(n.current_temperature),sub:l?"wył.":`cel ${nd(n.temperature)}`,tone:n.hvac_action==="heating"?"heat":l?"":n.hvac_action==="cooling"?"on":""}}if(s==="binary_sensor")return{...r,sub:e.state==="on"?i.text||"otwarte":"zamknięte",tone:e.state==="on"?"bad":""};if(s==="sensor")return{...r,big:e.state,icon:null,sub:n.unit_of_measurement||""};let o=s==="media_player"?e.state!=="off"&&e.state!=="standby":sd(i,t);return{...r,sub:o?"wł.":"wył.",tone:o?"on":""}}var Qb=(i,t)=>(i||[]).map(No).filter(e=>{let n=t[e.entity];return!xs(n)&&!["off","closed"].includes(n.state)});function tM(i,t){let e=Qb(i,t),n={label:"Menu",icon:"mdi:menu",tone:""};if(!e.length)return n;if(e.length>1)return{...n,icon:"mdi:alert-outline",sub:`otwarte: ${e.length}`,tone:"bad"};let{label:s,icon:r,sub:o}=hg({hold:!0,...e[0]},t);return{label:s,icon:r,sub:o,tone:"bad"}}function eM(i,t){let e=(i.items||[]).map(No),n={label:i.name,icon:i.icon,tone:"",sub:""};if(i.popup){let a=t[i.entity];return{...n,sub:xs(a)?"":a.state}}let s=a=>e.filter(c=>id(c)===a),r=s("cover"),o=s("climate"),l=s("light");if(r.length){let a=r.filter(c=>rd(t[c.entity])).length;return{...n,sub:a?`otwarte: ${a}`:"zamknięte",tone:a?i.hold?"bad":"on":""}}if(o.length)return{...n,sub:nd(t[o[0].entity]?.attributes?.current_temperature),tone:o.some(a=>t[a.entity]?.attributes?.hvac_action==="heating")?"heat":""};if(l.length){let a=[...l,...s("switch")].filter(c=>sd(c,t)).length;return{...n,sub:a?`świeci: ${a}`:"zgaszone",tone:a?"on":""}}return n}function ug(i,t,{onToggle:e,onOff:n,onMore:s,onPick:r,onUnpick:o,onPopup:l,onOpen:a}){let c=(C,P,N)=>N.appendChild(Object.assign(document.createElement(C),{className:P})),h=c("div","hive-dim",i),u=c("nav","hive",i);u.setAttribute("aria-label","Sterowanie domem");let f={},p=null,d=null,y=null,m=[],g=null,_=0,R=t.groups||[],v=()=>(t.rooms?.[p]||[]).map(No),A=C=>({view:()=>hg(C,f),item:C,hold:()=>s(C.entity),tap:()=>{let P=id(C);["cover","climate"].includes(P)||C.hold?(y=C,r(C),Q()):["light","switch","input_boolean","script"].includes(P)?xs(f[C.entity])||e(C):s(C.entity)}}),E=C=>()=>{d=C,M(),G(!0)},x=()=>{if(!d)return[{nav:!0,view:()=>tM(t.alerts,f),tap:E("home")}];if(d==="home"){let N=p?v():[],O=N.length?N.map(A):R.map(T=>({view:()=>eM(T,f),tap:T.popup?()=>{F(),l(T.popup)}:E(T)}));return cg(O,{nav:!0,view:()=>({label:"Zamknij",icon:"mdi:close"}),tap:E(null)})}let C=d.items.map(No).map(N=>({...d.hold&&{hold:!0},...N})),P=[];return d.all&&P.push(A({entity:d.all,name:"Wszystkie",all:!0})),d.off&&P.push({view:()=>({label:"Zgaś",sub:"te światła",icon:"mdi:lightbulb-off-outline"}),tap:()=>{let N=C.filter(O=>sd(O,f));N.length&&n(N)}}),cg([...P,...C.map(A)],{nav:!0,view:()=>({label:"Wróć",icon:"mdi:chevron-left"}),tap:E("home")})},M=()=>{y&&(y=null,o())},Q=()=>m.forEach(C=>C.node.classList.toggle("sel",!!y&&C.item?.entity===y.entity)),b=()=>{let C=i.getBoundingClientRect(),P=C.width<700,N=Kb(m.length),T=(N.at(-1)?.[1]??0)*og+Oo,k=(a(!!d)||2)+16,Z=C.height-12-(P?_||(d?Zb:0):0),w=Math.max(.6,Math.min(1,(Z-k)/T));h.hidden=!d||!P,u.style.transform=`scale(${w})`,u.style.height=`${T}px`,u.style.top=`${Z-T*w}px`,m.forEach((I,U)=>{let[W,H]=d?N[U]:[2,0];I.node.style.left=`${W*Uo}px`,I.node.style.top=`${H*og}px`})},L=()=>{for(let C of m)C.draw()},G=C=>{u.replaceChildren(),m=x().map((P,N)=>{let O=c("button",`cell${P.nav?" nav":""}`,u);O.type="button",C?O.style.animationDelay=`${N*20}ms`:O.style.animation="none",O.innerHTML=`<svg viewBox="0 0 ${Uo} ${Oo}" aria-hidden="true"><polygon class="face" points="${lg}"/><g class="slats"></g><polygon class="edge" points="${lg}"/></svg><span class="in"></span>`;let T=O.querySelector(".in"),k=O.querySelector(".slats"),Z;return el(O,P.tap,P.hold),{...P,node:O,draw(){let w=P.view(),I=JSON.stringify(w);if(I===Z)return;Z=I;for(let W of["on","heat","bad","dead"])O.classList.toggle(W,w.tone===W);T.replaceChildren();let U=c("span","top",T);T.classList.toggle("short",!w.sub),w.big?c("b","",U).textContent=w.big:es({entity:P.item?.entity,icon:w.icon},U),c("span","label",T).textContent=w.label,w.sub&&(c("small","sub",T).textContent=w.sub),k.innerHTML=w.fill>0?`<rect width="${Uo}" height="${Oo*w.fill}"/>`+Array.from({length:9},(W,H)=>H*11+8).filter(W=>W<Oo*w.fill).map(W=>`<path d="M0 ${W}H${Uo}"/>`).join(""):""}}}),L(),Q(),b()},F=()=>{d=null,M(),G(!1)};h.onclick=F;let z=new ResizeObserver(b);return z.observe(i),G(!1),{update(C){C?.states!==g&&(g=C?.states,f=g||{},L())},show(C){C!==p&&(p=C,M(),d&&(d="home"),G(!!d))},open(C){let P=R.find(N=>N.name===C);P&&(M(),d=P,G(!0))},dock(C){_=C,C||(y=null),Q(),b()},close:F,dispose:()=>z.disconnect()}}var fg=`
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
  .hive b{font-size:19px;line-height:1.05;font-weight:650;font-variant-numeric:tabular-nums}.hive .label{line-height:1.1;max-width:74px;overflow-wrap:anywhere}.hive small{font-size:12px;line-height:1.1;color:#c3cfdf}`;var nM=(i,t)=>i.normal===void 0||!xs(t[i.entity])&&t[i.entity].state!==String(i.normal),iM=(i,t)=>new RegExp("^"+t.replaceAll(".","\\.").replaceAll("*",".*")+"$").test(i),dg=(i,t,e=[])=>Object.keys(t).filter(n=>n.startsWith(i+".")&&!xs(t[n])&&!["off","closed"].includes(t[n].state)&&!e.some(s=>iM(n,s))).sort();function pg(i,t,{onOpen:e,onMore:n,onToggle:s}){let r=i.appendChild(Object.assign(document.createElement("div"),{className:"badges",hidden:!0})),o=null,l=t.map(a=>{let c=r.appendChild(Object.assign(document.createElement("button"),{type:"button",className:a.normal===void 0?"":"alert",title:a.name||""}));c.setAttribute("aria-label",a.name||a.entity),es(a,c);let h=0,u=a.double?()=>{h?(clearTimeout(h),h=0,s(a.double)):h=setTimeout(()=>{h=0,e(a)},280)}:()=>e(a);return el(c,u,a.entity&&(()=>n(a.entity))),c.hidden=a.normal!==void 0,()=>{c.hidden=!nM(a,o)}});return{update(a){a?.states!==o&&(o=a?.states||{},l.forEach(c=>c()))},show(a){r.hidden=!a},height:()=>r.hidden?0:r.offsetHeight}}var mg=`
.badges{position:absolute;left:10px;top:10px;right:10px;display:flex;flex-wrap:wrap;justify-content:center;gap:6px;pointer-events:none;z-index:1}
  .badges button{pointer-events:auto;display:flex;align-items:center;justify-content:center;width:38px;height:38px;padding:0;border-radius:50%;color:#b4b4b4;background:#2a2a2a;border:0;cursor:pointer;animation:hive-in .2s both;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
  .badges[hidden],.badges button[hidden]{display:none}.badges .alert{color:#f00}.badges .icon{display:flex;--mdc-icon-size:21px}.badges button:active{background:#444}
  @media(prefers-reduced-motion:reduce){.badges button{animation:none}}@container (min-width:700px){.badges button{width:44px;height:44px}}`;var gg=i=>Yh.filter(t=>t.kind===i).map(t=>t.id),sM={rooms:["Pomieszczenie",yi.map(i=>i.id)],doors:["Drzwi",gg("door")],windows:["Okno",gg("window")],shutters:["Roleta",$h],lamps:["Lampa",Dh],outdoor:["Światło zewnętrzne",Za]},rM=/^[a-z_]+\.[a-z0-9_]+$/,oM=["type","name","title","icon","pictures","pictures_key","card_mod","visibility","navigate","text","exclude"];function xg(i){let t={...i},e=[];for(let[n,[s,r]]of Object.entries(sM))i[n]&&(t[n]=Object.fromEntries(Object.entries(i[n]).filter(([o,l])=>r.includes(o)?!0:(e.push({kind:s,id:o,entity:l?.entity??l?.light}),!1))));return{config:t,unknown:e}}function _g(i){let t=new Map,e=(n,s)=>{if(typeof n=="string")rM.test(n)&&!t.has(n)&&t.set(n,s.join(" › "));else if(n&&typeof n=="object")for(let[r,o]of Object.entries(n))oM.includes(r)||e(o,Array.isArray(n)?s:[...s,r])};return e(i,[]),[...t].map(([n,s])=>({entity:n,where:s}))}var yg=(i,t)=>i.filter(({entity:e})=>!t[e]);function vg(i,t){let e=i.appendChild(document.createElement("div"));e.className="popup problems",e.hidden=!0;let n=(h,u,f,p="")=>f.appendChild(Object.assign(document.createElement(h),{className:u,textContent:p})),s=n("div","sheet",e),r=n("header","",s),o=n("div","",s);n("b","",r,"Nieznane encje");let l=n("button","close",r,"✕");l.type="button",l.setAttribute("aria-label","Zamknij");let a=()=>{e.hidden=!0};l.onclick=a,e.onclick=h=>{h.target===e&&a()},t.onclick=()=>{e.hidden=!1};let c;return{hide:a,show(h,u){let f=JSON.stringify([h,u]),p=h.length+u.length;if(f===c)return;c=f,t.hidden=!p,t.textContent=`⚠ Nieznane: ${p}`,p||a();let d=(y,m,g)=>{if(g.length){n("h4","",o,y),n("small","",o,m);for(let[_,R]of g){let v=n("div","problem",o);n("b","",v,_),n("small","",v,R)}}};o.replaceChildren(),d("Nie ma ich w Home Assistant","Encja została usunięta, ma inną nazwę albo jej integracja jeszcze się nie uruchomiła.",u.map(y=>[y.entity,y.where])),d("Tej wersji karty nieznane","Zwykle znaczy to, że aplikacja trzyma w pamięci starszą wersję karty: zamknij ją całkiem i otwórz ponownie. Inaczej sprawdź pisownię.",h.map(y=>[`${y.kind}: ${y.id}`,y.entity||"bez encji"]))}}}var bg=`
  .bar button.warn{background:#5a3d12;border-color:#c98a2b;color:#ffe2b0}
  .problems h4{margin:12px 4px 2px;font-size:16px}.problems small{margin:0 4px}
  .problems .problem{margin-top:8px;padding:9px 12px;border:1px solid rgba(var(--a),.2);border-radius:12px;overflow-wrap:anywhere}.problems .problem b{font-weight:600}.problems .problem small{margin:2px 0 0}`;var Mg=[255,253,250],Sg=(i,t)=>i.lamps?.[t]?.entity??(t.startsWith("sypialnia_")?i.rooms?.sypialnia?.light:void 0),aM={halogen_rogi:"Rogi",halogen_srodki:"Środki",led_front:"LED front",sople:"Sople",taras:"Taras",kinkiet_sypialnia:"Kinkiet",kinkiety_wejscie:"Wejście"},lM=["pasek_pd","pasek_salon","pasek_rtv"],od=class extends HTMLElement{setConfig(t){if(t.view&&!["inside","outside"].includes(t.view))throw new Error("view: inside albo outside");if(t.daylight&&!Number.isFinite(t.daylight.orientation))throw new Error("daylight.orientation: azymut (stopnie), w który patrzy górna krawędź rzutu");let e=xg(t);this._config=e.config,this._unknown=e.unknown,this._used=_g(e.config),this._outside=t.view==="outside",this._zoom=null,this._destroy(),this.isConnected&&this._build()}set hass(t){this._hass=t,this._sync()}connectedCallback(){this._config&&!this._scene&&this._build()}disconnectedCallback(){this._destroy()}getCardSize(){return 8}getGridOptions(){return{columns:"full",rows:8}}static getStubConfig(){return{}}_destroy(){this._zoom=null,clearInterval(this._clock),this._nature=null,this._stopLive(),this._hive?.dispose(),this._hive=this._dock=this._badges=null,this._scene?.dispose(),this._scene=null,this._last=null,this._shownTime=null}_build(){let t=this._config,e=this.shadowRoot||this.attachShadow({mode:"open"});e.innerHTML=`<style>
      :host{display:block;height:100%}
      ha-card,.wrap{display:block;width:100%;height:100%;overflow:hidden}
      .view{width:100%;height:100%;min-height:280px;aspect-ratio:${t.aspect_ratio||"4 / 3"};touch-action:none}
      ha-card{position:relative;container-type:inline-size}
      .bar{position:absolute;left:10px;bottom:10px;display:flex;flex-wrap:wrap;gap:6px;max-width:calc(100% - 20px)}
      .bar button{font:500 13px system-ui,sans-serif;color:#e6ebf2;background:rgba(38,45,56,.86);border:1px solid #4a5569;border-radius:16px;padding:7px 13px;cursor:pointer}
      .bar button.on{background:#e8b04a;border-color:#e8b04a;color:#1d1a12}
      .bar button[hidden],.room[hidden]{display:none}
      .room{align-self:center;margin-left:6px;pointer-events:none;font:600 17px system-ui,sans-serif;color:#e6ebf2;text-shadow:0 1px 4px #000}
      .bar .back{font-size:16px;padding:11px 20px;border-radius:22px}${rg}${bg}${fg}${mg}
    </style><ha-card><div class="view"></div><div class="bar"></div></ha-card>`;let n=e.querySelector(".bar"),s=e.querySelector("ha-card"),r={onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a}),onMore:a=>this._moreInfo(a),onCall:(a,c,h)=>this._hass?.callService(a,c,h),onHistory:(a,c,h)=>this._hass.callWS({type:"history/history_during_period",start_time:c.toISOString(),end_time:h.toISOString(),entity_ids:[a],minimal_response:!0,no_attributes:!0})};t.menu&&(this._hive=ug(s,t.menu,{onToggle:a=>a.master?this._toggle(a):r.onToggle(a.entity),onOff:a=>this._hass?.callService("homeassistant","turn_off",{entity_id:a.map(c=>c.master||c.entity)}),onMore:a=>this._moreInfo(a),onPick:a=>{this._dock.open({title:a.name||this._hass?.states[a.entity]?.attributes?.friendly_name||a.entity,entities:[{...a,modes:!0}]}),this._hive.dock(this._dock.height())},onUnpick:()=>{this._dock.hide(),this._hive?.dock(0)},onPopup:a=>this._openPopup(a),onOpen:a=>(this._badges?.show(a),this._badges?.height()||0)}),t.menu.badges?.length&&(this._badges=pg(s,t.menu.badges,{onOpen:a=>this._openBadge(a),onMore:a=>this._moreInfo(a),onToggle:a=>this._hass?.callService("homeassistant","toggle",{entity_id:a})})),this._dock=ed(s,{...r,dock:!0,onHide:()=>this._hive.dock(0)})),this._popup=ed(s,r);let o=(a,c)=>n.appendChild(Object.assign(document.createElement("button"),{type:"button",textContent:a,onclick:c}));this._backButton=o("← Powrót",()=>this._zoomTo(null)),this._backButton.className="back",this._roomTitle=n.appendChild(Object.assign(document.createElement("div"),{className:"room"})),this._viewButton=o("",()=>{this._outside=!this._outside,this._showView()}),this._chips=Za.filter(a=>t.outdoor?.[a]?.entity).map(a=>[a,o(aM[a],()=>this._toggle(t.outdoor[a]))]);let l=o("");l.className="warn",l.hidden=!0,this._problems=vg(e.querySelector("ha-card"),l);try{this._scene=Rm(e.querySelector(".view"),{wallHeight:Math.max(Ph,t.wall_height??Ph),elevation:t.elevation??70,azimuth:t.azimuth??0,labels:t.labels??!0,names:Object.fromEntries(Object.entries(t.rooms||{}).map(([a,c])=>[a,c.name])),mirror:t.mirror??!1,orientation:t.daylight?.orientation,interactive:t.interactive??!0,onZoom:t.room_zoom===!1?void 0:a=>this._zoomTo(a),onTap:(a,c)=>{let h=this._config;if(a==="surface"){if(Uh.includes(c))return;a="room"}if(a==="aquarium"&&h.aquarium){this._popup.open(h.aquarium);return}if(a==="lamp"&&h.lamps?.[c]?.master){this._toggle(h.lamps[c]);return}let u={room:h.rooms?.[c]?.light,door:h.doors?.[c]?.entity,window:h.windows?.[c]?.entity??h.shutters?.[Zn.find(f=>f.sashes.includes(c))?.id]?.entity,shutter:h.shutters?.[c]?.entity,lamp:Sg(h,c),outdoor:h.outdoor?.[c]?.entity,tv:h.tv?.entity}[a];u&&(["room","lamp","outdoor"].includes(a)?this._hass?.callService("homeassistant","toggle",{entity_id:u}):this._moreInfo(u))}})}catch(a){console.error("floorplan-3d-card",a),n.remove(),this._sync();let c=e.querySelector(".view");c.style.cssText="display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;text-align:center;color:var(--primary-text-color,#cfd6df)",c.textContent=`Nie udało się uruchomić widoku 3D: ${a.message}`;return}this._clock=setInterval(()=>{this._tick(),this._syncNature()},5e3),this._sync(),this._showView(),this._loadPictures(this._scene)}async _loadPictures(t){let e=this._config.pictures;if(e)try{let n=typeof e=="string"?await fetch(e):null;if(n&&!n.ok)throw new Error(`${e}: ${n.status}`);let s=n?tg(await n.arrayBuffer(),this._config.pictures_key):e;await Promise.all(E0.filter(r=>String(s[r]).startsWith("data:image/")).map(async r=>{let o=await Am(s[r]);this._scene===t?t.setPicture(r,o):o.dispose()}))}catch(n){console.warn("floorplan-3d-card: nie wczytano obrazów",n)}}_tick(){let t=P0(new Date,this._hass?.config?.time_zone);t.join()!==this._shownTime&&(this._shownTime=t.join(),this._scene.setTime(...t))}_moreInfo(t){this.dispatchEvent(new CustomEvent("hass-more-info",{detail:{entityId:t},bubbles:!0,composed:!0}))}_openPopup(t){let e=this._config[t];e&&this._popup.open(t==="ventilation"?{title:e.title||"Rekuperacja",entities:[{...e,kind:"ventilation"}]}:e)}_navigate(t){history.pushState(null,"",t),window.dispatchEvent(new CustomEvent("location-changed",{detail:{replace:!1}}))}_openBadge(t){t.open?this._openPopup(t.open):t.group?this._hive.open(t.group):t.list?this._popup.open({title:t.name,entities:dg(t.list,this._hass?.states||{},t.exclude)}):t.navigate?this._navigate(t.navigate):this._moreInfo(t.entity)}_toggle(t){this._hass?.callService("homeassistant",Ds(t,this._hass.states)?"turn_off":"turn_on",{entity_id:t.master||t.entity}),t.master&&this._hass?.states[t.entity]?.state==="off"&&this._hass.callService("homeassistant","turn_on",{entity_id:t.entity})}_zoomTo(t){this._popup.hide(),this._problems.hide(),this._zoom=t,this._hive?.show(t),this._scene.zoomTo(t),this._showView()}_showView(){this._scene.setOutside(this._outside),this._backButton.hidden=this._roomTitle.hidden=!this._zoom,this._roomTitle.textContent=this._zoom?this._config.rooms?.[this._zoom]?.name||yi.find(t=>t.id===this._zoom).name:"",this._viewButton.hidden=!!this._zoom||this._config.view_switch===!1,this._viewButton.textContent=this._outside?"Pokaż wnętrze":"Pokaż z zewnątrz";for(let[t,e]of this._chips)e.hidden=!this._outside||t==="sople"&&!this._season;this._syncLive()}_syncLive(){let t=this._config,e=this._hass?.states||{},n=t.outdoor?.led_front,s=r=>e[r.live]?.attributes?.entry_id;this._watch("led_front",this._outside&&Ds(n,e)?s(n):void 0,30);for(let r of lM)this._watch(r,!this._outside&&Ds(t.lamps?.[r],e)?s(t.lamps[r]):void 0)}_watch(t,e,n){let s=this._live[t];if(s?.entryId===e||(s?.end(),delete this._live[t],s?.leds&&this._plain(t),!e))return;let r=this._live[t]={entryId:e,leds:null};r.end=ng(e,o=>{r.leds=o&&eg(o,n),r.leds?this._scene.setLeds(t,r.leds):this._plain(t)})}_stopLive(){for(let t of Object.values(this._live||{}))t.end();this._live={}}_plain(t){t==="led_front"?this._plainLeds():this._plainLamp(t)}_plainLeds(){let t=this._config.outdoor?.led_front,e=this._hass?.states||{},n=e[t?.entity]?.attributes;this._scene.setOutdoor("led_front",Ds(t,e),n?.rgb_color??void 0,(n?.brightness??255)/255)}_plainLamp(t){let e=this._config,n=this._hass?.states[Sg(e,t)],s=e.lamps?.[t]?.master,r=t==="lustro_wc"?Im(n):n?.attributes?.rgb_color??e.lamps?.[t]?.color??Mg;this._scene.setLamp(t,n?.state==="on"&&(!s||this._hass.states[s]?.state==="on"),r,(n?.attributes?.brightness??255)/255)}_syncNature(){let t=this._config.daylight,e=this._hass;if(!t||!e||!this._scene)return;let n=e.config,s=e.states[t.sun]?.attributes,r=Number.isFinite(n?.latitude)&&!t.sun?gm(new Date,n.latitude,n.longitude):s;if(!Number.isFinite(r?.elevation))return;let o={azimuth:r.azimuth,elevation:r.elevation,weather:cm(e.states[t.weather])},l=this._nature;l&&Math.abs(l.azimuth-o.azimuth)<.5&&Math.abs(l.elevation-o.elevation)<.15&&l.weather.clouds===o.weather.clouds&&l.weather.wet===o.weather.wet||(this._nature=o,this._scene.setNature(o))}_sync(){for(let c of[this._popup,this._dock,this._badges,this._hive])c?.update(this._hass);if(!this._scene)return;this._tick(),this._syncNature(),this._problems.show(this._unknown,this._hass?yg(this._used,this._hass.states):[]);let t=this._config,e=this._hass?.states||{},s=[...Object.values(t.rooms||{}).map(c=>c.light),...["doors","windows","shutters","lamps","outdoor"].flatMap(c=>Object.values(t[c]||{}).flatMap(h=>[h.entity,h.master,h.live])),t.outdoor?.sople?.season,t.night?.entity,t.tv?.entity,t.tv?.ambilight,t.aquarium?.light].map(c=>e[c]);if(this._last&&s.every((c,h)=>c===this._last[h]))return;this._last=s;for(let[c,{light:h,color:u}]of Object.entries(t.rooms||{})){let f=e[h];this._scene.setRoomLight(c,f?.state==="on",f?.attributes?.rgb_color??u??Mg,(f?.attributes?.brightness??255)/255)}for(let c of Dh)(!this._live[c]?.leds||!Ds(t.lamps[c],e))&&this._plainLamp(c);let r=e[t.tv?.ambilight],o=r?.attributes?.rgb_color,l=e[t.aquarium?.light];this._scene.setTv(q0(e[t.tv?.entity]),r?.state==="on"&&(o&&/manual|custom_color/i.test(r.attributes.effect||"")?[...o]:!0)),this._scene.setAquarium(l?.state==="on",(l?.attributes?.brightness??255)/255);let a=Za.map(c=>{let h=e[t.outdoor?.[c]?.entity],u=Ds(t.outdoor?.[c],e);return c==="led_front"?(!u||!this._live.led_front?.leds)&&this._plainLeds():this._scene.setOutdoor(c,u,h?.attributes?.rgb_color??void 0,(h?.attributes?.brightness??255)/255),this._chips.find(([f])=>f===c)?.[1].classList.toggle("on",u),u});this._season=Lm(t.outdoor?.sople,e),this._scene.setSeason(this._season),this._scene.setNight(Dm(t.night,e,a.some(Boolean))),this._showView();for(let c of Yh){let h=(c.kind==="door"?t.doors:t.windows)?.[c.id];this._scene.set(c.key,Cm(c,h,e[h?.entity]))}for(let c of $h)this._scene.set(`roleta:${c}`,Pm(e[t.shutters?.[c]?.entity]))}};customElements.get("floorplan-3d-card")||(customElements.define("floorplan-3d-card",od),window.customCards=window.customCards||[],window.customCards.push({type:"floorplan-3d-card",name:"Rzut domu 2,5D",description:"Własny widok domu z góry"}));})();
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
